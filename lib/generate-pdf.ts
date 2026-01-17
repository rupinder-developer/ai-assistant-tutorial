import { marked } from 'marked';
import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs/promises';
import { PdfGenerationResult } from '@/lib/types';

export async function generatePdf(
  content: string,
  filename: string
): Promise<PdfGenerationResult> {
  try {
    // Simulate processing time (fake delay)
    await new Promise((resolve) => setTimeout(resolve, 5000));

    // Convert markdown to HTML
    const htmlContent = await marked(content);

    // Wrap HTML with proper styling
    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
              line-height: 1.6;
              max-width: 800px;
              margin: 0 auto;
              padding: 40px;
              color: #333;
            }
            h1, h2, h3, h4, h5, h6 {
              margin-top: 1.5em;
              margin-bottom: 0.5em;
              color: #1a1a1a;
            }
            h1 { font-size: 2em; border-bottom: 2px solid #eee; padding-bottom: 0.3em; }
            h2 { font-size: 1.5em; border-bottom: 1px solid #eee; padding-bottom: 0.3em; }
            p { margin: 1em 0; }
            code {
              background: #f4f4f4;
              padding: 0.2em 0.4em;
              border-radius: 3px;
              font-family: 'SF Mono', Monaco, 'Courier New', monospace;
              font-size: 0.9em;
            }
            pre {
              background: #f4f4f4;
              padding: 1em;
              border-radius: 5px;
              overflow-x: auto;
            }
            pre code {
              background: none;
              padding: 0;
            }
            blockquote {
              border-left: 4px solid #ddd;
              margin: 1em 0;
              padding-left: 1em;
              color: #666;
            }
            ul, ol {
              margin: 1em 0;
              padding-left: 2em;
            }
            li { margin: 0.5em 0; }
            table {
              border-collapse: collapse;
              width: 100%;
              margin: 1em 0;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 0.5em 1em;
              text-align: left;
            }
            th { background: #f4f4f4; }
            a { color: #0066cc; }
            hr { border: none; border-top: 1px solid #eee; margin: 2em 0; }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `;

    // Ensure filename has .pdf extension
    const pdfFilename = filename.endsWith('.pdf')
      ? filename
      : `${filename}.pdf`;

    // Define the output path
    const publicPath = path.join(process.cwd(), 'public', 'pdfs');
    const outputPath = path.join(publicPath, pdfFilename);

    // Ensure the pdfs directory exists
    await fs.mkdir(publicPath, { recursive: true });

    // Launch Puppeteer and generate PDF
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: 'networkidle0' });

    await page.pdf({
      path: outputPath,
      format: 'A4',
      margin: {
        top: '20mm',
        right: '20mm',
        bottom: '20mm',
        left: '20mm',
      },
      printBackground: true,
    });

    await browser.close();

    // Return the public URL path
    const publicUrl = `/pdfs/${pdfFilename}`;

    return {
      success: true,
      url: publicUrl,
      filename: pdfFilename,
      message: `PDF generated successfully.`,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}
