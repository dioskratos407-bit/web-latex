export interface ConversionOptions {
  translate: boolean;
  sourceLang: string;
  targetLang: string;
  convertFormat: boolean;
  citationFormat: 'APA' | 'IEEE' | 'Chicago' | 'MLA' | 'Harvard' | 'ACM';
  extractImages: boolean;
}

export interface UploadedFile {
  name: string;
  size: number;
  type: string;
  base64?: string;
  textContent?: string;
  isSample?: boolean;
}

export interface ExtractedImage {
  id: string;
  caption: string;
  format: string;
  url: string;
  placeholderRef: string;
}

export interface LaTeXSection {
  title: string;
  type: 'abstract' | 'section' | 'subsection' | 'math' | 'table' | 'bibliography';
  content: string;
}

export interface ConversionResult {
  title: string;
  latexCode: string;
  sections: LaTeXSection[];
  images: ExtractedImage[];
  detectedLanguage: string;
  wordCount: number;
  equationsCount: number;
  citationsCount: number;
  targetFormat: string;
  logs: string[];
}

export interface VideoDemoItem {
  id: string;
  title: string;
  description: string;
  progressPercent: number;
  duration: string;
  videoBadge: string;
  previewCode: string;
  detailedExplanation: string[];
}
