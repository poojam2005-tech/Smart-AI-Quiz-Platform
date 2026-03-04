import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

export const parseFile = async (filePath, fileType) => {
  try {
    let text = '';

    if (fileType === 'pdf') {
      const fileBuffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(fileBuffer);
      text = pdfData.text;
    } else if (fileType === 'docx' || fileType === 'doc') {
      const fileBuffer = fs.readFileSync(filePath);
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      text = result.value;
    } else if (fileType === 'txt') {
      text = fs.readFileSync(filePath, 'utf-8');
    }

    return text;
  } catch (error) {
    throw new Error(`Error parsing file: ${error.message}`);
  }
};

export const cleanText = (text) => {
  // Remove extra whitespace
  text = text.replace(/\s+/g, ' ').trim();
  // Remove special characters but keep basic punctuation
  text = text.replace(/[^\w\s\.\,\?\!\-\(\)]/g, '');
  return text;
};

export const chunkText = (text, chunkSize = 2000) => {
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push(text.slice(i, i + chunkSize));
  }
  return chunks;
};
