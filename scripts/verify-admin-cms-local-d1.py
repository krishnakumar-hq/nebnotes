"""Exercise the built worker against an isolated local D1 database only."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import time
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / 'web'
WRANGLER = ROOT / 'node_modules/wrangler/bin/wrangler.js'
CACHE = ROOT / 'node_modules/.cache'
CACHE.mkdir(parents=True, exist_ok=True)
BASE = 'http://127.0.0.1:8794'


def request(path, data=None):
    payload = json.dumps(data).encode() if data is not None else None
    headers = {'Content-Type': 'application/json'} if payload else {}
    req = urllib.request.Request(BASE + path, data=payload, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            return response.status, json.load(response)
    except urllib.error.HTTPError as error:
        return error.code, json.load(error)


with tempfile.TemporaryDirectory(prefix='nebnotes-d1-', dir=CACHE, ignore_cleanup_errors=True) as directory:
    state = Path(directory)
    env = {**os.environ, 'WRANGLER_SEND_METRICS': 'false', 'WRANGLER_HIDE_BANNER': 'true',
           'XDG_CONFIG_HOME': str(state / 'config'), 'TEMP': str(state), 'TMP': str(state)}
    common = ['--config', 'wrangler.worker.toml', '--env', 'preview', '--local', '--persist-to', str(state)]

    def wrangler(args):
        subprocess.run(['node', str(WRANGLER), *args], cwd=WEB, env=env, check=True, input='y\n', text=True, stdout=subprocess.DEVNULL)

    def execute(sql):
        path = state / 'fixture.sql'
        path.write_text(sql, encoding='utf-8')
        wrangler(['d1', 'execute', 'nebnotes-analytics-preview', *common, '--file', str(path), '--yes'])

    wrangler(['d1', 'migrations', 'apply', 'nebnotes-analytics-preview', *common])
    execute("""
      INSERT INTO managed_static_content_visibility
      (source_identifier,source_content_id,destination_type,destination_id,is_visible,updated_by_uid,updated_at)
      VALUES ('physics:g11-phy-c25:mcq-25-1','physics:g11-phy-c25:mcq-25-1','chapter','g11-phy-c25',0,'local-test','2026-01-01'),
      ('math:g11-mat-text-c01:mcq-1-l1','math:g11-mat-text-c01:mcq-1-l1','chapter','g11-mat-text-c01',0,'local-test','2026-01-01'),
      ('computer:g11-cs-c01:u01-mcq-01','computer:g11-cs-c01:u01-mcq-01','chapter','g11-cs-c01',0,'local-test','2026-01-01');
      INSERT INTO managed_site_content
      (id,content_type,destination_type,destination_id,title,body,status,version,created_by_uid,updated_by_uid,created_at,updated_at,subtype,metadata_json)
      VALUES ('site_local_published','question','chapter','g11-phy-c25','Local replacement','Local replacement','published',1,'local-test','local-test','2026-01-01','2026-01-01','mcq',
      '{"sourceType":"static-json","sourceIdentifier":"physics:g11-phy-c25:mcq-25-1","mcqA":"One","mcqB":"Two","mcqC":"Three","mcqD":"Four","mcqCorrect":"B","mcqExplanation":"Local explanation"}');
      INSERT INTO managed_site_content
      (id,content_type,destination_type,destination_id,title,body,status,version,created_by_uid,updated_by_uid,created_at,updated_at,subtype,metadata_json)
      VALUES ('site_local_draft','question','chapter','g11-phy-c25','Private draft','Private draft','draft',1,'local-test','local-test','2026-01-01','2026-01-01','mcq',
      '{"mcqA":"One","mcqB":"Two","mcqC":"Three","mcqD":"Four","mcqCorrect":"B"}');
      INSERT INTO school_contests
      (id,title,start_date,end_date,status,created_by_uid,updated_by_uid,created_at,updated_at)
      VALUES ('local-public','Public contest','2026-12-01','2026-12-02','upcoming','local-test','local-test','now','now'),
      ('local-draft','Private contest','2026-12-01','2026-12-02','draft','local-test','local-test','now','now'),
      ('local-archived','Archived contest','2026-12-01','2026-12-02','archived','local-test','local-test','now','now');
    """)

    with (state / 'worker.log').open('w', encoding='utf-8') as log:
        process = subprocess.Popen(['node', str(WRANGLER), 'dev', *common, '--port', '8794', '--ip', '127.0.0.1'],
                                   cwd=WEB, env=env, stdout=log, stderr=subprocess.STDOUT)
        try:
            for _ in range(120):
                if process.poll() is not None:
                    raise RuntimeError('Local worker exited before becoming ready.')
                try:
                    status, _ = request('/api/public-contests')
                    if status == 200:
                        break
                except (OSError, ValueError):
                    pass
                time.sleep(1)
            else:
                raise RuntimeError('Local worker did not become ready.')
            status, data = request('/api/school-lesson-mcqs?chapterId=g11-phy-c25')
            assert status == 200, status
            ids = {item['id'] for item in data['items']}
            assert 'physics:g11-phy-c25:mcq-25-1' not in ids
            assert 'site_local_published' in ids and 'site_local_draft' not in ids
            assert all('correctOptionKey' not in item and 'mcqExplanation' not in item for item in data['items'])
            assert request('/api/school-lesson-mcqs', {'chapterId': 'g11-phy-c25', 'id': 'physics:g11-phy-c25:mcq-25-1', 'option': 'A'})[0] == 404
            assert request('/api/school-lesson-mcqs', {'chapterId': 'g11-phy-c25', 'id': 'site_local_published', 'option': 'B'})[1]['correctOption'] == 'B'
            for chapter, hidden in [('g11-mat-text-c01', 'math:g11-mat-text-c01:mcq-1-l1'),
                                    ('g11-cs-c01', 'computer:g11-cs-c01:u01-mcq-01')]:
                status, data = request('/api/school-lesson-mcqs?chapterId=' + chapter)
                assert status == 200 and data['items'] and hidden not in {item['id'] for item in data['items']}
                assert request('/api/school-lesson-mcqs', {'chapterId': chapter, 'id': hidden, 'option': 'A'})[0] == 404
            status, data = request('/api/public-contests')
            assert status == 200 and {item['id'] for item in data['contests']} == {'local-public'}
            assert request('/api/admin/contests')[0] in (401, 403)
            print('PASS: local D1 public MCQ visibility, draft isolation, grading, contest visibility and unauthenticated admin rejection')
            if os.environ.get('NEBNOTES_TEST_BROWSER') or os.name == 'nt':
                subprocess.run(['node', str(ROOT / 'scripts/verify-admin-cms-browser.cjs')], cwd=ROOT, env=env, check=True)
        finally:
            if os.name == 'nt' and process.poll() is None:
                subprocess.run(['taskkill', '/PID', str(process.pid), '/T', '/F'],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
            elif process.poll() is None:
                process.terminate()
            try:
                process.wait(timeout=15)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()
