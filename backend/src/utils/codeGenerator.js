import { generateRandomString } from './stringHelper.js';

export const generateRegistrationNumber = () => {
  const year = new Date().getFullYear();
  return `STU-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateTrainerCode = () => {
  const year = new Date().getFullYear();
  return `TRN-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateCoordinatorCode = () => {
  const year = new Date().getFullYear();
  return `COR-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateOrganizationCode = () => {
  const year = new Date().getFullYear();
  return `ORG-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generatePartnerCode = () => {
  const year = new Date().getFullYear();
  return `IP-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateAgencyCode = () => {
  const year = new Date().getFullYear();
  return `FA-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateBatchCode = () => {
  const year = new Date().getFullYear();
  return `BATCH-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateCertificateNumber = () => {
  const year = new Date().getFullYear();
  return `CERT-${year}-${generateRandomString(8).toUpperCase()}`;
};

export const generateTicketNumber = () => {
  const year = new Date().getFullYear();
  return `TKT-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateProgramCode = () => {
  const year = new Date().getFullYear();
  return `PROG-${year}-${generateRandomString(6).toUpperCase()}`;
};

export const generateCourseCode = () => {
  const year = new Date().getFullYear();
  return `CRS-${year}-${generateRandomString(6).toUpperCase()}`;
};

export default {
  generateRegistrationNumber,
  generateTrainerCode,
  generateCoordinatorCode,
  generateOrganizationCode,
  generatePartnerCode,
  generateAgencyCode,
  generateBatchCode,
  generateCertificateNumber,
  generateTicketNumber,
  generateProgramCode,
  generateCourseCode,
};