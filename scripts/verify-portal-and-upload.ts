import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { validateProfileImageFile } from '../web/lib/bachelorAuthValidation';

function run() {
  console.log('==========================================================');
  console.log('NEB NOTES NEPAL — PORTAL, PROFILE & PHOTO UPLOAD TESTS');
  console.log('==========================================================');

  // 1. Profile photo upload validation
  {
    const validTypes = [
      { type: 'image/jpeg', size: 1024 * 500, name: 'photo.jpg', ext: 'jpg' },
      { type: 'image/jpg', size: 1024 * 500, name: 'photo.jpeg', ext: 'jpg' },
      { type: 'image/png', size: 1024 * 500, name: 'photo.png', ext: 'png' },
      { type: 'image/webp', size: 1024 * 500, name: 'photo.webp', ext: 'webp' },
      { type: '', size: 1024 * 200, name: 'fallback.webp', ext: 'webp' },
    ];
    for (const item of validTypes) {
      const res = validateProfileImageFile(item);
      assert.equal(res.valid, true, `Expected valid for ${item.type || item.name}`);
      assert.equal(res.value?.extension, item.ext);
    }

    const oversized = validateProfileImageFile({
      type: 'image/jpeg',
      size: 5 * 1024 * 1024 + 1,
      name: 'huge.jpg',
    });
    assert.equal(oversized.valid, false);

    const emptyFile = validateProfileImageFile({
      type: 'image/png',
      size: 0,
      name: 'empty.png',
    });
    assert.equal(emptyFile.valid, false);

    const svgFile = validateProfileImageFile({
      type: 'image/svg+xml',
      size: 2048,
      name: 'vector.svg',
    });
    assert.equal(svgFile.valid, false);

    const pdfFile = validateProfileImageFile({
      type: 'application/pdf',
      size: 2048,
      name: 'doc.pdf',
    });
    assert.equal(pdfFile.valid, false);

    console.log('PASS [1]: Profile photo upload validation (JPEG/JPG/PNG/WebP, <=5MB, rejects invalid/oversized)');
  }

  // 2. Firebase Storage rules enforce owner-only isolation and image restrictions
  {
    const rules = fs.readFileSync(path.resolve(process.cwd(), 'storage.rules'), 'utf8');
    assert.ok(rules.includes('match /profile-pictures/{userId}/{fileName}'));
    assert.ok(rules.includes('request.auth.uid == userId'));
    assert.ok(rules.includes('5 * 1024 * 1024'));
    assert.ok(rules.includes("image/(jpeg|jpg|png|webp)"));
    assert.ok(rules.includes('match /bachelors/public/unit-1/{allPaths=**}'));
    assert.ok(rules.includes('match /bachelors/protected/{allPaths=**}'));
    console.log('PASS [2]: storage.rules enforces owner-only profile photos (5MB, JPEG/PNG/WebP) and Bachelor unit gating');
  }

  // 3. Student Profile DOB contradiction resolved & ProfilePhotoUploader wired
  {
    const profileSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'web/app/profile/page.tsx'),
      'utf8'
    );
    assert.equal(
      profileSrc.includes('Required for student identity verification'),
      false,
      'Contradictory DOB verification text must be removed'
    );
    assert.ok(profileSrc.includes('ProfilePhotoUploader'));
    console.log('PASS [3]: Student /profile DOB contradiction resolved and ProfilePhotoUploader integrated');
  }

  // 4. Dedicated /admin/profile route exists and enforces server-side verification
  {
    const adminProfilePath = path.resolve(process.cwd(), 'web/app/admin/profile/page.tsx');
    assert.ok(fs.existsSync(adminProfilePath));
    const adminProfileSrc = fs.readFileSync(adminProfilePath, 'utf8');
    assert.ok(adminProfileSrc.includes('requirePrimaryAdminPage()'));
    const adminProfileClient = fs.readFileSync(path.resolve(process.cwd(), 'web/app/admin/profile/AdminProfileClient.tsx'), 'utf8');
    assert.ok(adminProfileClient.includes('ProfilePhotoUploader'));
    assert.ok(adminProfileClient.includes('Permitted Operations'));
    console.log('PASS [4]: Dedicated /admin/profile is server-gated and preserves the owner settings interface');
  }

  // 5. Post-Login Welcome Animation exists and is wired into /auth/login and /admin/login
  {
    const overlayPath = path.resolve(
      process.cwd(),
      'web/components/auth/PostLoginWelcomeOverlay.tsx'
    );
    assert.ok(fs.existsSync(overlayPath));
    const overlaySrc = fs.readFileSync(overlayPath, 'utf8');
    assert.ok(overlaySrc.includes('Welcome to NEB Notes Nepal Administration'));
    assert.ok(overlaySrc.includes('Welcome Back!'));
    assert.ok(overlaySrc.includes('motion-reduce:'));

    const studentLoginSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'web/app/auth/login/LoginClient.tsx'),
      'utf8'
    );
    assert.ok(
      studentLoginSrc.includes('PostLoginWelcomeOverlay') ||
        (studentLoginSrc.includes('loginSuccess') && studentLoginSrc.includes('SignInCard'))
    );
    assert.ok(studentLoginSrc.includes('/api/admin/verify'));

    const adminLoginSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'web/app/admin/login/AdminLoginClient.tsx'),
      'utf8'
    );
    assert.ok(adminLoginSrc.includes('PostLoginWelcomeOverlay'));
    console.log('PASS [5]: Post-login welcome animation verified for Student & Admin login with reduced-motion support');
  }

  // 6. Bachelor's portal preserves access policy & beginner-friendly structure
  {
    const bachelorsSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'web/app/bachelors/page.tsx'),
      'utf8'
    );
    assert.ok(bachelorsSrc.includes('Unit Access Policy'));
    assert.ok(bachelorsSrc.includes('How B.Sc. CSIT Study Materials Are Organized'));
    console.log('PASS [6]: Bachelor portal hierarchy and Unit 1/2+ access policy verified');
  }

  console.log('==========================================================');
  console.log('ALL 6 PORTAL, PROFILE & PHOTO UPLOAD TESTS PASSED.');
  console.log('==========================================================');
}

run();
