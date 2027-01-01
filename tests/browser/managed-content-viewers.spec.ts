import { expect, test, type Route } from '@playwright/test';
import path from 'node:path';

const screenshotDir = path.resolve(__dirname, '../../artifacts/browser-screenshots');

const crc32=(b:Buffer)=>{let c=0xffffffff;for(const x of b){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;};
function zip(files:Record<string,string|Buffer>):Buffer {
 const locals:Buffer[]=[];const centrals:Buffer[]=[];let offset=0;const entries=Object.entries(files);
 for(const [name,value] of entries){
  const n=Buffer.from(name);const d=Buffer.isBuffer(value)?value:Buffer.from(value);const crc=crc32(d);
  const l=Buffer.alloc(30);l.writeUInt32LE(0x04034b50,0);l.writeUInt16LE(20,4);l.writeUInt32LE(crc,14);l.writeUInt32LE(d.length,18);l.writeUInt32LE(d.length,22);l.writeUInt16LE(n.length,26);
  locals.push(l,n,d);
  const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt32LE(crc,16);c.writeUInt32LE(d.length,20);c.writeUInt32LE(d.length,24);c.writeUInt16LE(n.length,28);c.writeUInt32LE(offset,42);
  centrals.push(c,n);offset+=l.length+n.length+d.length;
 }
 const body=Buffer.concat(locals);const directory=Buffer.concat(centrals);const end=Buffer.alloc(22);
 end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(body.length,16);
 return Buffer.concat([body,directory,end]);
}
function pdfBytes():Buffer {
 const stream='BT /F1 18 Tf 28 105 Td (Synthetic PDF page content) Tj ET';
 const objects=[
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 200] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'\nendstream'
 ];
 let out='%PDF-1.4\n';const offsets=[0];objects.forEach((o,i)=>{offsets.push(Buffer.byteLength(out));out+=(i+1)+' 0 obj\n'+o+'\nendobj\n';});
 const xref=Buffer.byteLength(out);out+='xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('');
 out+='trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';return Buffer.from(out,'binary');
}
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/WioAAAAASUVORK5CYII=','base64');
function docxBytes():Buffer {
 const W='http://schemas.openxmlformats.org/wordprocessingml/2006/main',A='http://schemas.openxmlformats.org/drawingml/2006/main',R='http://schemas.openxmlformats.org/officeDocument/2006/relationships',PR='http://schemas.openxmlformats.org/package/2006/relationships';
 const doc='<?xml version="1.0"?><w:document xmlns:w="'+W+'" xmlns:a="'+A+'" xmlns:r="'+R+'"><w:body>'+
 '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>DOCX Synthetic Heading</w:t></w:r></w:p>'+
 '<w:p><w:r><w:t>DOCX Synthetic Paragraph</w:t></w:r></w:p>'+
 '<w:p><w:r><w:drawing><a:blip r:embed="rIdImage" descr="Word embedded synthetic image"/></w:drawing></w:r></w:p>'+
 '<w:tbl><w:tr><w:tc><w:p><w:r><w:t>DOCX table cell</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:sectPr/></w:body></w:document>';
 const rel='<?xml version="1.0"?><Relationships xmlns="'+PR+'"><Relationship Id="rIdImage" Type="image" Target="media/image1.png"/></Relationships>';
 return zip({'word/document.xml':doc,'word/_rels/document.xml.rels':rel,'word/media/image1.png':png});
}
function pptxBytes():Buffer {
 const P='http://schemas.openxmlformats.org/presentationml/2006/main',A='http://schemas.openxmlformats.org/drawingml/2006/main',R='http://schemas.openxmlformats.org/officeDocument/2006/relationships',PR='http://schemas.openxmlformats.org/package/2006/relationships';
 const pres='<?xml version="1.0"?><p:presentation xmlns:p="'+P+'" xmlns:r="'+R+'"><p:sldIdLst><p:sldId id="256" r:id="rId1"/></p:sldIdLst></p:presentation>';
 const presRel='<?xml version="1.0"?><Relationships xmlns="'+PR+'"><Relationship Id="rId1" Type="slide" Target="slides/slide1.xml"/></Relationships>';
 const slide='<?xml version="1.0"?><p:sld xmlns:p="'+P+'" xmlns:a="'+A+'" xmlns:r="'+R+'"><p:cSld><p:spTree><p:sp><a:p><a:r><a:t>Slide one synthetic content</a:t></a:r></a:p></p:sp><p:pic><a:blip r:embed="rIdImg"/></p:pic></p:spTree></p:cSld></p:sld>';
 const slideRel='<?xml version="1.0"?><Relationships xmlns="'+PR+'"><Relationship Id="rIdImg" Type="image" Target="../media/image1.png"/></Relationships>';
 return zip({'ppt/presentation.xml':pres,'ppt/_rels/presentation.xml.rels':presRel,'ppt/slides/slide1.xml':slide,'ppt/slides/_rels/slide1.xml.rels':slideRel,'ppt/media/image1.png':png});
}
const uid='EOEsG9lRroa5NjqAnGLSOU8VWi93';
const key=(name:string)=>'school/'+uid+'/123e4567-e89b-12d3-a456-426614174000-'+name;
const url=(name:string)=>'/api/media/'+key(name).split('/').map(encodeURIComponent).join('/');
const pdf=pdfBytes(),docx=docxBytes(),pptx=pptxBytes(),video=Buffer.from('video-fixture');
const attachments=[
 {id:'pdf-1',label:'Synthetic PDF',url:url('lesson.pdf'),storageKey:key('lesson.pdf'),kind:'pdf',contentType:'application/pdf',size:pdf.length},
 {id:'docx-1',label:'Synthetic DOCX',url:url('lesson.docx'),storageKey:key('lesson.docx'),kind:'document',contentType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',size:docx.length},
 {id:'pptx-1',label:'Synthetic PPTX',url:url('slides.pptx'),storageKey:key('slides.pptx'),kind:'document',contentType:'application/vnd.openxmlformats-officedocument.presentationml.presentation',size:pptx.length},
 {id:'video-1',label:'Synthetic MP4',url:url('clip.mp4'),storageKey:key('clip.mp4'),kind:'video',contentType:'video/mp4',size:video.length}
];
const blocks=[
 {id:'text-before',type:'text',text:'Synthetic text before all media blocks'},
 {id:'pdf-block',type:'attachment',attachmentKey:'pdf-1'},
 {id:'docx-block',type:'attachment',attachmentKey:'docx-1'},
 {id:'pptx-block',type:'attachment',attachmentKey:'pptx-1'},
 {id:'video-block',type:'attachment',attachmentKey:'video-1'},
 {id:'text-after',type:'text',text:'Synthetic text after all media blocks'}
];
async function media(route:Route){
 const p=new URL(route.request().url()).pathname;
 if(p.endsWith('lesson.pdf'))return route.fulfill({status:200,contentType:'application/pdf',body:pdf});
 if(p.endsWith('lesson.docx'))return route.fulfill({status:200,contentType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',body:docx});
 if(p.endsWith('slides.pptx'))return route.fulfill({status:200,contentType:'application/vnd.openxmlformats-officedocument.presentationml.presentation',body:pptx});
 if(p.endsWith('clip.mp4'))return route.fulfill({status:200,contentType:'video/mp4',body:video});
 return route.fulfill({status:404,body:'not found'});
}
test('public calendar page displays events from administrator calendar publishing', async ({ page }) => {
  await page.route('**/api/public-calendar-events?**', async (route) => {
    const requestUrl = new URL(route.request().url());
    const from = requestUrl.searchParams.get('from') || '2026-12-01';
    const to = requestUrl.searchParams.get('to') || '2026-12-31';
    const dateIso = new Date((Date.parse(from + 'T12:00:00Z') + Date.parse(to + 'T12:00:00Z')) / 2)
      .toISOString().slice(0, 10);
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        source: 'synthetic-browser-test',
        events: [{
          id: 'synthetic-calendar-event',
          title: 'Synthetic Calendar Event Check',
          nepaliTitle: 'परीक्षण पात्रो कार्यक्रम',
          description: 'A synthetic public-calendar integration event.',
          category: 'Academic Deadlines',
          dateIso,
          endDateIso: null,
          dateBS: 'वि.सं. २०८३',
          applicableGrade: 'All',
          scope: 'Nationwide',
          officialSource: 'Synthetic CI fixture',
          sourceUrl: null,
          lastVerifiedDate: dateIso,
          verificationStatus: 'official',
        }],
      }),
    });
  });
  await page.goto('/calendar', { waitUntil: 'domcontentloaded' });
  const eventDateCell = page.getByRole('button', { name: /Synthetic Calendar Event Check/ });
  await expect(eventDateCell).toBeVisible({ timeout: 15000 });
  await eventDateCell.click();
  const selectedDate = page.locator('section[aria-labelledby="calendar-selected-day-title"]');
  await expect(selectedDate.getByText('Synthetic Calendar Event Check', { exact: true })).toBeVisible({ timeout: 15000 });
  await page.getByRole('button', { name: 'Full date details' }).click();
  const eventDialog = page.getByRole('dialog');
  await expect(eventDialog).toBeVisible();
  await expect(eventDialog.getByText('Synthetic Calendar Event Check', { exact: true })).toBeVisible();
  await expect(eventDialog.getByText('A synthetic public-calendar integration event.')).toBeVisible();
  await page.screenshot({ path: path.join(screenshotDir, 'managed-calendar-month-desktop.png'), fullPage: true, animations: 'disabled' });
});

test('admin route remains protected and directs unauthenticated visitors to admin login', async ({ page }) => {
  await page.goto('/admin', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.getByRole('heading', { name: /admin/i })).toBeVisible();
});

test('public feed renders synthetic PDF DOCX PPTX and preserves the persisted block sequence',async({page})=>{
 await page.route('**/api/public-content?**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({items:[{
  id:'synthetic-studio-item',contentType:'resource',destinationType:'notices',destinationId:'notice-board',
  title:'Synthetic ordered media verification record',summary:'Synthetic test record only.',
  body:'Legacy fallback body',status:'published',version:1,updatedAt:new Date().toISOString(),publishedAt:new Date().toISOString(),
  metadata:{},attachments,blocks
 }]})}));
 await page.route('**/api/media/**',media);
 await page.goto('/notices',{waitUntil:'domcontentloaded'});
 const article=page.locator('section[aria-label="Additional published resources"] article').filter({hasText:'Synthetic ordered media verification record'});
 await expect(article).toBeVisible();
 await expect(article.getByText('Synthetic text before all media blocks',{exact:true})).toBeVisible();
 await expect(article.getByRole('img',{name:'PDF page 1'})).toBeVisible({timeout:20000});
 await expect(article.getByText('DOCX Synthetic Heading',{exact:true})).toBeVisible();
 await expect(article.getByText('DOCX Synthetic Paragraph',{exact:true})).toBeVisible();
 await expect(article.getByText('DOCX table cell',{exact:true})).toBeVisible();
 await article.getByAltText('Word embedded synthetic image').scrollIntoViewIfNeeded();
 const wordImage = article.getByAltText('Word embedded synthetic image');
 await wordImage.scrollIntoViewIfNeeded();
 await expect(wordImage).toBeVisible();
 await expect(article.getByText(/PowerPoint slide reader/)).toBeVisible();
 await expect(article.getByText('Slide one synthetic content',{exact:true})).toBeVisible();
 await article.getByAltText('PowerPoint slide image').scrollIntoViewIfNeeded();
 const slideImage = article.getByAltText('PowerPoint slide image');
 await slideImage.scrollIntoViewIfNeeded();
 await expect(slideImage).toBeVisible();
 await expect(article.locator('video[aria-label="Synthetic MP4"]')).toBeAttached();
 await expect(article.getByText('Synthetic text after all media blocks',{exact:true})).toBeVisible();
 const orderedElements = [
  article.getByText('Synthetic text before all media blocks',{exact:true}),
  article.getByRole('img',{name:'PDF page 1'}),
  article.locator('section[aria-label="Synthetic DOCX"]'),
  article.locator('section[aria-label="Synthetic PPTX"]'),
  article.locator('video[aria-label="Synthetic MP4"]'),
  article.getByText('Synthetic text after all media blocks',{exact:true}),
 ];
 const orderedBoxes = await Promise.all(orderedElements.map((element) => element.boundingBox()));
 expect(orderedBoxes.every((box) => box !== null)).toBe(true);
 const tops = orderedBoxes.map((box) => box!.y);
 expect(tops).toEqual([...tops].sort((a,b)=>a-b), 'rendered media/text must match the persisted block order');
 await page.screenshot({path:path.join(screenshotDir,'managed-content-viewers-desktop.png'),fullPage:true,animations:'disabled'});
});
