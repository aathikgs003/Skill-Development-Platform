import fs from 'fs';
import path from 'path';

export const loadTemplate = (templatePath) => {
  try {
    const fullPath = path.resolve(templatePath);
    return fs.readFileSync(fullPath, 'utf8');
  } catch (error) {
    throw new Error(`Failed to load template: ${error.message}`);
  }
};

export const compileTemplate = (templateString, variables = {}) => {
  let compiled = templateString;
  Object.keys(variables).forEach((key) => {
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
    compiled = compiled.replace(regex, variables[key] ?? '');
  });
  return compiled;
};

export const compileTemplateFromFile = (templatePath, variables = {}) => {
  const template = loadTemplate(templatePath);
  return compileTemplate(template, variables);
};

export default {
  loadTemplate,
  compileTemplate,
  compileTemplateFromFile,
};