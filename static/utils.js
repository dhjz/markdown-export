function generateTemplateCSS(config) {
  const { colors, fonts, sizes, spacing } = config;
  return `
    .preview-content h1 { color: ${colors.title}; font-family: ${fonts.title}; font-size: ${sizes.h1}pt; margin: 24px 0 16px 0; font-weight: 600; }
    .preview-content h2 { color: ${colors.title}; font-family: ${fonts.title}; font-size: ${sizes.h2}pt; margin: 20px 0 12px 0; font-weight: 600; }
    .preview-content h3 { color: ${colors.title}; font-family: ${fonts.title}; font-size: ${sizes.h3}pt; margin: 16px 0 10px 0; font-weight: 600; }
    .preview-content h4, .preview-content h5, .preview-content h6 { color: ${colors.title}; font-family: ${fonts.title}; margin: 12px 0 8px 0; font-weight: 600; }
    .preview-content p { color: ${colors.text}; font-family: ${fonts.text}; font-size: ${sizes.text}pt; line-height: ${spacing.lineHeight}; margin: 0 0 ${spacing.paragraphMargin}px 0; }
    .preview-content a { color: ${colors.link}; text-decoration: none; }
    .preview-content a:hover { text-decoration: underline; }
    .preview-content code { font-family: ${fonts.code}; background: ${colors.codeBg}; padding: 2px 6px; border-radius: 4px; font-size: ${sizes.text - 1}pt; }
    .preview-content pre { background: ${colors.codeBg}; padding: 16px; border-radius: 8px; overflow-x: auto; margin: 0 0 ${spacing.paragraphMargin}px 0; }
    .preview-content pre code { background: transparent; padding: 0; }
    .preview-content blockquote { border-left: 4px solid ${colors.quoteBorder}; padding: 12px 16px; margin: 0 0 ${spacing.paragraphMargin}px 0; background: ${colors.codeBg}; border-radius: 0 8px 8px 0; }
    .preview-content blockquote p { color: ${colors.quoteColor}; margin: 0; }
    .preview-content ul, .preview-content ol { color: ${colors.text}; font-family: ${fonts.text}; font-size: ${sizes.text}pt; line-height: ${spacing.lineHeight}; margin: 0 0 ${spacing.paragraphMargin}px 0; padding-left: 24px; }
    .preview-content li { margin: 4px 0; }
    .preview-content hr { border: none; border-top: 1px solid ${colors.quoteBorder}; margin: 24px 0; }
    .preview-content table { border-collapse: collapse; width: 100%; margin: 0 0 ${spacing.paragraphMargin}px 0; font-size: ${sizes.text}pt; }
    .preview-content th, .preview-content td { border: 1px solid ${colors.quoteBorder}; padding: 8px 12px; text-align: left; }
    .preview-content th { background: ${colors.codeBg}; font-weight: 600; }
    .preview-content img { max-width: 100%; height: auto; border-radius: 4px; }
    .preview-content strong { font-weight: 600; }
    .preview-content em { font-style: italic; }
  `;
}

function generateDocxCSS(config) {
  const { colors, fonts, sizes, spacing } = config;
  return `
    h1 { color: ${colors.title}; font-family: ${fonts.title}; font-size: ${sizes.h1}pt; margin: 24px 0 16px 0; font-weight: bold; }
    h2 { color: ${colors.title}; font-family: ${fonts.title}; font-size: ${sizes.h2}pt; margin: 20px 0 12px 0; font-weight: bold; }
    h3 { color: ${colors.title}; font-family: ${fonts.title}; font-size: ${sizes.h3}pt; margin: 16px 0 10px 0; font-weight: bold; }
    h4, h5, h6 { color: ${colors.title}; font-family: ${fonts.title}; margin: 12px 0 8px 0; font-weight: bold; }
    p { color: ${colors.text}; font-family: ${fonts.text}; font-size: ${sizes.text}pt; line-height: ${spacing.lineHeight}; margin: 0 0 ${spacing.paragraphMargin}px 0; }
    a { color: ${colors.link}; text-decoration: underline; }
    code { font-family: ${fonts.code}; background: ${colors.codeBg}; padding: 2px 6px; font-size: ${sizes.text - 1}pt; }
    pre { background: ${colors.codeBg}; padding: 16px; margin: 0 0 ${spacing.paragraphMargin}px 0; }
    pre code { background: transparent; padding: 0; }
    blockquote { border-left: 4px solid ${colors.quoteBorder}; padding: 12px 16px; margin: 0 0 ${spacing.paragraphMargin}px 0; background: ${colors.codeBg}; }
    blockquote p { color: ${colors.quoteColor}; margin: 0; }
    ul, ol { color: ${colors.text}; font-family: ${fonts.text}; font-size: ${sizes.text}pt; line-height: ${spacing.lineHeight}; margin: 0 0 ${spacing.paragraphMargin}px 0; padding-left: 24px; }
    li { margin: 4px 0; }
    hr { border: none; border-top: 1px solid ${colors.quoteBorder}; margin: 24px 0; }
    table { border-collapse: collapse; width: 100%; margin: 0 0 ${spacing.paragraphMargin}px 0; font-size: ${sizes.text}pt; }
    th, td { border: 1px solid ${colors.quoteBorder}; padding: 8px 12px; text-align: left; }
    th { background: ${colors.codeBg}; font-weight: bold; }
    img { max-width: 100%; height: auto; }
    strong, b { font-weight: bold; }
    em, i { font-style: italic; }
  `;
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportAsHTML(htmlContent, cssContent) {
  const fullHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown 文档</title>
  <style>
    body { font-family: 'Microsoft YaHei', sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; }
    ${cssContent}
  </style>
</head>
<body>
  <div class="preview-content">
    ${htmlContent}
  </div>
</body>
</html>`;
  downloadFile(fullHTML, 'markdown-document.html', 'text/html;charset=utf-8');
}

async function exportAsPDF(element, filename) {
  const opt = {
    margin: [10, 10, 10, 10],
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
  await html2pdf().set(opt).from(element).save();
}

function exportAsDocx(htmlContent, config) {
  const docxCSS = generateDocxCSS(config);
  
  const fullHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>Markdown 文档</title>
  <style>
    body { font-family: 'Microsoft YaHei', sans-serif; }
    ${docxCSS}
  </style>
</head>
<body>
  ${htmlContent}
</body>
</html>`;

  const converted = htmlDocx.asBlob(fullHTML, {
    orientation: 'portrait',
    margins: {
      top: 1440,
      right: 1800,
      bottom: 1440,
      left: 1800
    }
  });

  const url = URL.createObjectURL(converted);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'markdown-document.docx';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function copyRichText(element) {
  try {
    const html = element.innerHTML;
    await navigator.clipboard.write([
      new ClipboardItem({
        'text/html': new Blob([html], { type: 'text/html' }),
        'text/plain': new Blob([element.innerText], { type: 'text/plain' })
      })
    ]);
    return true;
  } catch (err) {
    try {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(element);
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand('copy');
      selection.removeAllRanges();
      return true;
    } catch (e) {
      return false;
    }
  }
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}
