import fs from 'fs';

export const exportToCsv = (filePath, rows = [], headers = null) => {
  return new Promise((resolve, reject) => {
    try {
      if (!Array.isArray(rows) || rows.length === 0) {
        fs.writeFileSync(filePath, '');
        return resolve(filePath);
      }

      const cols = headers || Object.keys(rows[0]);
      const headerLine = cols.join(',');
      const dataLines = rows.map((row) =>
        cols
          .map((col) => {
            const value = row[col] === null || row[col] === undefined ? '' : String(row[col]);
            const escaped = value.replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(',')
      );

      const csvContent = [headerLine, ...dataLines].join('\n');
      fs.writeFileSync(filePath, csvContent, 'utf8');
      return resolve(filePath);
    } catch (error) {
      return reject(error);
    }
  });
};

export const buildCsvString = (rows = [], headers = null) => {
  if (!Array.isArray(rows) || rows.length === 0) return '';
  const cols = headers || Object.keys(rows[0]);
  const headerLine = cols.join(',');
  const dataLines = rows.map((row) =>
    cols
      .map((col) => {
        const value = row[col] === null || row[col] === undefined ? '' : String(row[col]);
        const escaped = value.replace(/"/g, '""');
        return `"${escaped}"`;
      })
      .join(',')
  );
  return [headerLine, ...dataLines].join('\n');
};

export default {
  exportToCsv,
  buildCsvString,
};