import { buildCsvString } from './csvExporter.js';
import fs from 'fs';

export const exportToExcel = async (filePath, rows = [], headers = null) => {
  const csvContent = buildCsvString(rows, headers);
  fs.writeFileSync(filePath, csvContent, 'utf8');
  return filePath;
};

export default {
  exportToExcel,
};