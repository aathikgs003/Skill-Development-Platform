import PDFDocument from 'pdfkit';
import fs from 'fs';

export const generateSimplePdf = (filePath, content = {}) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });
      const stream = fs.createWriteStream(filePath);
      doc.pipe(stream);

      if (content.title) {
        doc.fontSize(20).text(content.title, { align: 'center' }).moveDown();
      }

      if (content.subtitle) {
        doc.fontSize(14).text(content.subtitle, { align: 'center' }).moveDown();
      }

      if (Array.isArray(content.lines)) {
        content.lines.forEach((line) => {
          doc.fontSize(12).text(line).moveDown(0.5);
        });
      }

      doc.end();

      stream.on('finish', () => resolve(filePath));
      stream.on('error', (err) => reject(err));
    } catch (error) {
      reject(error);
    }
  });
};

export default {
  generateSimplePdf,
};