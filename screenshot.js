const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // 데스크톱 뷰포트 설정
  await page.setViewport({ width: 1920, height: 1080 });

  console.log('웹사이트 로드 중...');
  await page.goto('https://www.a2jerseymilk.com/', {
    waitUntil: 'networkidle2',
    timeout: 60000
  });

  // 페이지 로드 대기
  await new Promise(r => setTimeout(r, 3000));

  // 전체 페이지 스크린샷
  const screenshotPath = './a2-jersey-milk-homepage.png';
  await page.screenshot({
    path: screenshotPath,
    fullPage: true,
    type: 'png'
  });

  console.log(`✅ 스크린샷 저장됨: ${screenshotPath}`);

  await browser.close();
})().catch(err => {
  console.error('❌ 오류 발생:', err);
  process.exit(1);
});
