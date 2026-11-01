export interface ParsedOcrResult {
  simpleText: string;
  formattedMarkdown: string;
  formattedHtml: string;
  csv: string;
  hasTable: boolean;
  hasHeadings: boolean;
  hasLists: boolean;
  wordCount: number;
}

/**
 * Parses raw OCR output into Simple Text vs Structured Formatted Text (Tables, Lists, Headings)
 */
export function parseOcrLayout(rawText: string): ParsedOcrResult {
  if (!rawText || !rawText.trim()) {
    return {
      simpleText: '',
      formattedMarkdown: '',
      formattedHtml: '',
      csv: '',
      hasTable: false,
      hasHeadings: false,
      hasLists: false,
      wordCount: 0,
    };
  }

  // Filter out stray noise lines (e.g. "\ ...", "---", stray punctuation on photo backgrounds)
  const rawLines = rawText.split('\n');
  const cleanedLines = rawLines
    .map(l => l.trimEnd())
    .filter(line => {
      const trimmed = line.trim();
      if (!trimmed) return true; // keep empty line separators between paragraphs
      // Discard lines consisting purely of punctuation / stray slashes
      if (/^[\\\/_~\-–—•\.\,\:\;\s\^\|\*\#\$\@\!]+$/.test(trimmed) && trimmed.length < 8) {
        return false;
      }
      return true;
    });
  
  // 1. Generate Simple OCR Text without any stray '#' markdown markers
  // Sentence smoothing: merge lines that don't end with sentence terminators or empty lines
  const simpleParagraphs: string[] = [];
  let currentSimplePara: string[] = [];

  cleanedLines.forEach(line => {
    // Strip leading markdown hashes (#, ##, ###) and stray hashes from lines
    let trimmed = line.replace(/^\s*#+\s*/g, '').replace(/(?:^|\s)#[A-Za-z0-9_-]*/g, '').replace(/#/g, '').trim();
    if (!trimmed) {
      if (currentSimplePara.length > 0) {
        simpleParagraphs.push(currentSimplePara.join(' '));
        currentSimplePara = [];
      }
    } else {
      currentSimplePara.push(trimmed);
    }
  });
  if (currentSimplePara.length > 0) {
    simpleParagraphs.push(currentSimplePara.join(' '));
  }
  const simpleText = simpleParagraphs.join('\n\n').replace(/^\s*#+\s*/gm, '');

  // 2. Generate Formatted Text (Headings, Tables, Lists, Paragraphs) with Google Fonts & Smart Bolding
  const isDevanagari = /[\u0900-\u097F]/.test(rawText);
  const isGujarati = /[\u0A80-\u0AFF]/.test(rawText);
  const isChinese = /[\u4E00-\u9FFF]/.test(rawText);
  const isArabic = /[\u0600-\u06FF\u0750-\u077F]/.test(rawText);
  const isJapanese = /[\u3040-\u309F\u30A0-\u30FF]/.test(rawText);
  const isCyrillic = /[\u0400-\u04FF]/.test(rawText);

  let fontClass = "font-['Lora','Playfair_Display',Georgia,serif]";
  let dirAttr = '';
  if (isArabic) {
    fontClass = "font-['Amiri',serif]";
    dirAttr = ' dir="rtl"';
  } else if (isGujarati) {
    fontClass = "font-['Noto_Sans_Gujarati',sans-serif]";
  } else if (isDevanagari) {
    fontClass = "font-['Noto_Sans_Devanagari',sans-serif]";
  } else if (isChinese) {
    fontClass = "font-['Noto_Sans_SC',sans-serif]";
  } else if (isJapanese) {
    fontClass = "font-['Noto_Sans_JP',sans-serif]";
  } else if (isCyrillic) {
    fontClass = "font-['Roboto',sans-serif]";
  }

  let hasTable = false;
  let hasHeadings = false;
  let hasLists = false;

  const markdownBlocks: string[] = [];
  const htmlBlocks: string[] = [];
  const csvRows: string[][] = [];

  let inTable = false;
  let currentTableRows: string[][] = [];

  function flushTable() {
    if (currentTableRows.length > 0) {
      hasTable = true;
      const maxCols = Math.max(...currentTableRows.map(r => r.length));
      if (maxCols >= 2) {
        const paddedRows = currentTableRows.map(row => {
          const r = [...row];
          while (r.length < maxCols) r.push('');
          return r;
        });

        // Markdown Table
        const mdHeader = '| ' + paddedRows[0].join(' | ') + ' |';
        const mdSep = '| ' + Array(maxCols).fill('---').join(' | ') + ' |';
        const mdBody = paddedRows.slice(1).map(r => '| ' + r.join(' | ') + ' |').join('\n');
        markdownBlocks.push(`${mdHeader}\n${mdSep}\n${mdBody}`);

        // HTML Table
        let htmlTable = '<table class="w-full text-xs border-collapse border border-[#ebebeb] my-3">\n<thead>\n<tr class="bg-[#fafafa]">';
        paddedRows[0].forEach(cell => {
          htmlTable += `<th class="border border-[#ebebeb] px-3 py-2 text-left font-bold text-[#171717]">${escapeHtml(cell)}</th>`;
        });
        htmlTable += '</tr>\n</thead>\n<tbody>';
        paddedRows.slice(1).forEach(row => {
          htmlTable += '<tr>';
          row.forEach(cell => {
            htmlTable += `<td class="border border-[#ebebeb] px-3 py-2 text-[#4d4d4d]">${escapeHtml(cell)}</td>`;
          });
          htmlTable += '</tr>';
        });
        htmlTable += '\n</tbody>\n</table>';
        htmlBlocks.push(htmlTable);

        // CSV Rows
        paddedRows.forEach(r => csvRows.push(r));
      }
      currentTableRows = [];
    }
    inTable = false;
  }

  for (let i = 0; i < cleanedLines.length; i++) {
    const line = cleanedLines[i];
    let trimmed = line.trim();

    if (!trimmed) {
      flushTable();
      continue;
    }

    // Clean stray '#'
    trimmed = trimmed.replace(/^\s*#+\s*/g, '');

    // Check if line looks like a table row: has 2+ columns separated by 2+ spaces, tabs, or pipes
    const isPipeDelimited = trimmed.includes('|') && trimmed.split('|').filter(p => p.trim()).length >= 2;
    const isSpaceOrTabColumns = trimmed.split(/\t|\s{2,}/).filter(p => p.trim()).length >= 2;

    if (isPipeDelimited || isSpaceOrTabColumns) {
      const cols = isPipeDelimited
        ? trimmed.split('|').map(c => c.trim()).filter(Boolean)
        : trimmed.split(/\t|\s{2,}/).map(c => c.trim()).filter(Boolean);

      if (cols.length >= 2) {
        inTable = true;
        currentTableRows.push(cols);
        continue;
      }
    }

    // If we were in a table and this line is not table columns, flush table first
    if (inTable) {
      flushTable();
    }

    // Check if line looks like a List Item: starting with -, *, •, or number like 1., 2)
    const listMatch = trimmed.match(/^([-*•+]|\d+[\.\)])\s+(.*)/);
    if (listMatch) {
      hasLists = true;
      const content = listMatch[2];
      markdownBlocks.push(`- ${content}`);
      htmlBlocks.push(`<li class="ml-4 list-disc text-xs sm:text-sm text-[#171717] my-1 formatted-line">${escapeHtml(content)}</li>`);
      continue;
    }

    // Check for author / attribution / source citation (e.g. "— Confucius", "- Spanish Short Quotes", "XI'S MOMENTS")
    const isAttribution = /^[\-\—\–\~]\s*[A-Za-z\u00C0-\u024F\u0400-\u04FF\u0900-\u097F\u4E00-\u9FFF]/.test(trimmed) || 
                          /^(by|author|source|quotes?):/i.test(trimmed) || 
                          /^[A-Z0-9\s'\-]{3,20}$/.test(trimmed) && trimmed.length < 18;

    if (isAttribution) {
      markdownBlocks.push(`*${trimmed}*`);
      htmlBlocks.push(`<p class="text-xs sm:text-sm italic text-[#666666] my-1.5 formatted-line formatted-attribution">${escapeHtml(trimmed)}</p>`);
      continue;
    }

    // Improved Engine for when to bold and when not to:
    // Prominent quote title / Header:
    // - First line if short (< 65 chars)
    // - Short line (< 55 chars) not ending with terminal period
    // - All-caps line
    const isShort = trimmed.length < 65;
    const noTrailingPunct = !/[.,:;]$/.test(trimmed);
    const prevEmpty = i === 0 || !cleanedLines[i - 1].trim();
    const nextEmpty = i === cleanedLines.length - 1 || !cleanedLines[i + 1].trim();
    const isHeadingCandidate = (isShort && noTrailingPunct && (prevEmpty || nextEmpty)) || (i === 0 && isShort);

    if (isHeadingCandidate && trimmed.length > 2) {
      hasHeadings = true;
      markdownBlocks.push(`## ${trimmed}`);
      htmlBlocks.push(`<h2 class="text-sm sm:text-base font-bold text-[#111111] leading-snug my-2 formatted-line formatted-heading">${escapeHtml(trimmed)}</h2>`);
      continue;
    }

    // Normal Paragraph line
    markdownBlocks.push(trimmed);
    htmlBlocks.push(`<p class="text-xs sm:text-sm font-normal text-[#333333] leading-relaxed my-1.5 formatted-line formatted-body">${escapeHtml(trimmed)}</p>`);
  }

  flushTable();

  // Construct Formatted Markdown
  const formattedMarkdown = markdownBlocks.join('\n\n');

  // Construct Formatted HTML with Google Font styling wrapper
  const formattedHtml = `<div class="space-y-2 ${fontClass}"${dirAttr} id="formatted-preview-container">\n${htmlBlocks.join('\n')}\n</div>`;

  // Construct CSV output (fallback to lines if no tables detected)
  let csvText = '';
  if (csvRows.length > 0) {
    csvText = csvRows
      .map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(','))
      .join('\n');
  } else {
    // Convert lines with spaces to CSV
    csvText = rawLines
      .filter(l => l.trim())
      .map(l => `"${l.trim().replace(/"/g, '""')}"`)
      .join('\n');
  }

  // Accurate multi-script word count: Latin/Cyrillic words + CJK/Indic individual characters
  const cjkCount = (simpleText.match(/[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0E00-\u0E7F]/g) || []).length;
  const nonCjkWords = simpleText.replace(/[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0E00-\u0E7F]/g, ' ')
    .split(/\s+/).filter(Boolean).length;
  const wordCount = cjkCount + nonCjkWords;

  return {
    simpleText,
    formattedMarkdown,
    formattedHtml,
    csv: csvText,
    hasTable,
    hasHeadings,
    hasLists,
    wordCount,
  };
}

/**
 * Generates clean formatted Word (.docx) HTML string
 */
export function generateWordDocumentHtml(formattedHtml: string, title = 'Imglingo Extracted Document'): string {
  return `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>${escapeHtml(title)}</title>
      <style>
        body { font-family: 'Calibri', Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #222; }
        h1 { font-size: 18pt; font-weight: bold; color: #111; margin-top: 18pt; margin-bottom: 6pt; }
        h2 { font-size: 14pt; font-weight: bold; color: #111; margin-top: 14pt; margin-bottom: 4pt; }
        p { margin-top: 0; margin-bottom: 8pt; }
        table { border-collapse: collapse; width: 100%; margin-top: 10pt; margin-bottom: 10pt; }
        th { background-color: #f2f2f2; border: 1px solid #ccc; padding: 6pt; font-weight: bold; text-align: left; }
        td { border: 1px solid #ccc; padding: 6pt; }
        ul, ol { margin-top: 0; margin-bottom: 8pt; padding-left: 20pt; }
        li { margin-bottom: 3pt; }
      </style>
    </head>
    <body>
      ${formattedHtml}
    </body>
    </html>
  `.trim();
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
