const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  console.log('React 앱 로드 중...');
  await page.goto('http://localhost:5173', {
    waitUntil: 'networkidle2',
    timeout: 30000
  });

  await new Promise(r => setTimeout(r, 2000));

  const screenshotPath = './a2-jersey-milk-app.png';
  await page.screenshot({
    path: screenshotPath,
    fullPage: true,
    type: 'png'
  });

  console.log(`✅ 스크린샷 저장됨: ${screenshotPath}`);

  // 추가 스크린샷 - 위쪽 섹션
  await page.screenshot({
    path: './a2-jersey-milk-top.png',
    type: 'png'
  });
  console.log('✅ 상단 스크린샷 저장됨');

  // 페이지 아래로 스크롤
  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 3));
  await new Promise(r => setTimeout(r, 1000));

  await page.screenshot({
    path: './a2-jersey-milk-middle.png',
    type: 'png'
  });
  console.log('✅ 중간 스크린샷 저장됨');

  // 페이지 끝으로 스크롤
  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 4));
  await new Promise(r => setTimeout(r, 1000));

  await page.screenshot({
    path: './a2-jersey-milk-bottom.png',
    type: 'png'
  });
  console.log('✅ 하단 스크린샷 저장됨');

  await browser.close();
})().catch(err => {
  console.error('❌ 오류 발생:', err);
  process.exit(1);
});
