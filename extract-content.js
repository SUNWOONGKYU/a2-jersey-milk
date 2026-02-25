const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  console.log('🌐 웹사이트 로드 중...');
  await page.goto('https://www.a2jerseymilk.com/', {
    waitUntil: 'networkidle2',
    timeout: 60000
  });

  await new Promise(r => setTimeout(r, 3000));

  // 페이지에서 모든 콘텐츠 추출
  const content = await page.evaluate(() => {
    const result = {
      title: document.title,
      headings: [],
      texts: [],
      images: [],
      links: [],
      buttons: [],
      sections: []
    };

    // 모든 제목 추출 (h1, h2, h3, h4, h5, h6)
    document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(el => {
      const text = el.textContent.trim();
      if (text && text.length > 0) {
        result.headings.push({
          level: el.tagName,
          text: text
        });
      }
    });

    // 모든 단락(p 태그) 추출
    document.querySelectorAll('p').forEach(el => {
      const text = el.textContent.trim();
      if (text && text.length > 0 && text.length < 500) {
        result.texts.push(text);
      }
    });

    // 모든 이미지 추출
    document.querySelectorAll('img').forEach(img => {
      const src = img.src || img.getAttribute('data-src');
      const alt = img.alt || '';
      if (src && !src.includes('data:')) {
        result.images.push({
          src: src,
          alt: alt,
          width: img.width,
          height: img.height
        });
      }
    });

    // 모든 링크 추출
    document.querySelectorAll('a').forEach(a => {
      const text = a.textContent.trim();
      const href = a.href;
      if (text && text.length > 0 && text.length < 100) {
        result.links.push({
          text: text,
          href: href
        });
      }
    });

    // 모든 버튼 추출
    document.querySelectorAll('button, [role="button"]').forEach(btn => {
      const text = btn.textContent.trim();
      if (text && text.length > 0 && text.length < 100) {
        result.buttons.push(text);
      }
    });

    // 섹션별 콘텐츠 추출
    document.querySelectorAll('section, [role="region"], .section, [class*="section"]').forEach((section, idx) => {
      const sectionContent = {
        id: idx,
        headings: [],
        texts: [],
        images: [],
        html: section.innerHTML.substring(0, 300) // 처음 300글자만
      };

      section.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(h => {
        const text = h.textContent.trim();
        if (text) sectionContent.headings.push(text);
      });

      section.querySelectorAll('p').forEach(p => {
        const text = p.textContent.trim();
        if (text && text.length < 300) sectionContent.texts.push(text);
      });

      section.querySelectorAll('img').forEach(img => {
        const src = img.src || img.getAttribute('data-src');
        if (src && !src.includes('data:')) sectionContent.images.push(src);
      });

      if (sectionContent.headings.length > 0 || sectionContent.texts.length > 0) {
        result.sections.push(sectionContent);
      }
    });

    return result;
  });

  // 결과 저장
  const output = {
    timestamp: new Date().toISOString(),
    url: 'https://www.a2jerseymilk.com/',
    content: content
  };

  const jsonPath = './a2-jersey-milk-content.json';
  fs.writeFileSync(jsonPath, JSON.stringify(output, null, 2));
  console.log(`✅ 콘텐츠 추출됨: ${jsonPath}`);

  // 요약 출력
  console.log('\n📊 추출 요약:');
  console.log(`- 제목: ${content.headings.length}개`);
  console.log(`- 텍스트: ${content.texts.length}개`);
  console.log(`- 이미지: ${content.images.length}개`);
  console.log(`- 링크: ${content.links.length}개`);
  console.log(`- 버튼: ${content.buttons.length}개`);
  console.log(`- 섹션: ${content.sections.length}개`);

  await browser.close();
})().catch(err => {
  console.error('❌ 오류 발생:', err);
  process.exit(1);
});
