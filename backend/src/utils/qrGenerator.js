import QRCode from 'qrcode';

export const generateQrDataUrl = async (data, options = {}) => {
  try {
    return await QRCode.toDataURL(String(data), {
      errorCorrectionLevel: 'H',
      width: 300,
      margin: 2,
      ...options,
    });
  } catch (error) {
    throw new Error(`QR generation failed: ${error.message}`);
  }
};

export const generateQrBuffer = async (data, options = {}) => {
  try {
    return await QRCode.toBuffer(String(data), {
      errorCorrectionLevel: 'H',
      width: 300,
      margin: 2,
      ...options,
    });
  } catch (error) {
    throw new Error(`QR buffer generation failed: ${error.message}`);
  }
};

export const generateQrToFile = async (data, filePath, options = {}) => {
  try {
    await QRCode.toFile(filePath, String(data), {
      errorCorrectionLevel: 'H',
      width: 300,
      margin: 2,
      ...options,
    });
    return filePath;
  } catch (error) {
    throw new Error(`QR file generation failed: ${error.message}`);
  }
};

export default {
  generateQrDataUrl,
  generateQrBuffer,
  generateQrToFile,
};