import multer from 'multer';
import path from 'path';
import fs from 'fs';
import ApiError from '../utils/apiError.js';

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const buildStorage = (folder = 'uploads/temp') => {
  ensureDir(folder);
  return multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, folder);
    },
    filename: function (req, file, cb) {
      const ext = path.extname(file.originalname);
      const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      cb(null, filename);
    },
  });
};

const buildFileFilter = (allowedExtensions = []) => {
  return (req, file, cb) => {
    if (!allowedExtensions.length) return cb(null, true);
    const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
    if (allowedExtensions.includes(ext)) {
      cb(null, true);
    } else {
      cb(new ApiError(400, `Only ${allowedExtensions.join(', ')} files are allowed`), false);
    }
  };
};

export const uploadProfilePhoto = multer({
  storage: buildStorage('uploads/profiles'),
  fileFilter: buildFileFilter(['jpg', 'jpeg', 'png', 'webp']),
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const uploadDocument = multer({
  storage: buildStorage('uploads/documents'),
  fileFilter: buildFileFilter(['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png']),
  limits: { fileSize: 10 * 1024 * 1024 },
});

export const uploadCertificate = multer({
  storage: buildStorage('uploads/certificates'),
  fileFilter: buildFileFilter(['pdf']),
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const uploadMaterial = multer({
  storage: buildStorage('uploads/materials'),
  fileFilter: buildFileFilter(['pdf', 'ppt', 'pptx', 'doc', 'docx', 'mp4', 'zip']),
  limits: { fileSize: 50 * 1024 * 1024 },
});

export const uploadAny = multer({
  storage: buildStorage('uploads/temp'),
  limits: { fileSize: 20 * 1024 * 1024 },
});

export default uploadAny;