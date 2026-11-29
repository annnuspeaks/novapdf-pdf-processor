export type ToolCategory = 'Convert Files' | 'Organize PDF' | 'Edit PDF' | 'Extract Content' | 'PDF Security';

export type Tool = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  formats: string;
  endpoint: string;
  mode?: 'single' | 'multiple';
  accept?: string;
  category: ToolCategory;
  active: boolean;
};

// Keep active=true only for tools with working pages and backend integrations.
export const tools: Tool[] = [
  { slug: 'images-to-pdf', title: 'Images to PDF', description: 'Turn JPG or PNG images into one clean PDF.', icon: '▧', formats: 'JPG · PNG → PDF', endpoint: '/api/tools/images-to-pdf', mode: 'multiple', accept: 'image/jpeg,image/png', category: 'Convert Files', active: true },
  { slug: 'pdf-to-image', title: 'PDF to Image', description: 'Convert PDF pages into downloadable images.', icon: '▧', formats: 'PDF → JPG / PNG', endpoint: '', category: 'Convert Files', active: false },
  { slug: 'pdf-to-word', title: 'PDF to Word', description: 'Turn PDF documents into editable Word files.', icon: 'W', formats: 'PDF → DOCX', endpoint: '', category: 'Convert Files', active: false },
  { slug: 'word-to-pdf', title: 'Word to PDF', description: 'Convert Word documents into PDF files.', icon: 'W', formats: 'DOCX → PDF', endpoint: '', category: 'Convert Files', active: false },
  { slug: 'ppt-to-pdf', title: 'PPT to PDF', description: 'Convert presentations into easy-to-share PDFs.', icon: '▤', formats: 'PPTX → PDF', endpoint: '', category: 'Convert Files', active: false },
  { slug: 'excel-to-pdf', title: 'Excel to PDF', description: 'Export spreadsheets as PDF documents.', icon: '▦', formats: 'XLSX → PDF', endpoint: '', category: 'Convert Files', active: false },
  { slug: 'markdown-to-pdf', title: 'Markdown to PDF', description: 'Create a polished PDF from Markdown content.', icon: 'M', formats: 'MD → PDF', endpoint: '', category: 'Convert Files', active: false },
  { slug: 'pdf-to-markdown', title: 'PDF to Markdown', description: 'Extract document content into Markdown format.', icon: 'M', formats: 'PDF → MD', endpoint: '', category: 'Convert Files', active: false },

  { slug: 'merge-pdfs', title: 'Merge PDFs', description: 'Combine multiple PDF files in the order you choose.', icon: '⇢', formats: 'PDF + PDF → PDF', endpoint: '/api/tools/merge-pdfs', mode: 'multiple', accept: 'application/pdf,.pdf', category: 'Organize PDF', active: true },
  { slug: 'split-extract-pdf', title: 'Split / Extract Pages', description: 'Create smaller PDFs from the page ranges you need.', icon: '⤢', formats: 'PDF → PDF / ZIP', endpoint: '/api/tools/extract-pages', mode: 'single', accept: 'application/pdf,.pdf', category: 'Organize PDF', active: true },
  { slug: 'delete-pdf-pages', title: 'Delete PDF Pages', description: 'Remove selected pages from a PDF document.', icon: '⌫', formats: 'PDF → PDF', endpoint: '', category: 'Organize PDF', active: false },
  { slug: 'reorder-pdf-pages', title: 'Reorder PDF Pages', description: 'Rearrange pages into the order you need.', icon: '☷', formats: 'PDF → PDF', endpoint: '', category: 'Organize PDF', active: false },

  { slug: 'rotate-pdf', title: 'Rotate PDF Pages', description: 'Rotate all pages or selected pages by 90° increments.', icon: '⟳', formats: 'PDF → PDF', endpoint: '/api/tools/rotate-pdf', mode: 'single', accept: 'application/pdf,.pdf', category: 'Edit PDF', active: true },
  { slug: 'compress-pdf', title: 'Compress PDF', description: 'Reduce PDF file size for easier sharing.', icon: '⇲', formats: 'PDF → Smaller PDF', endpoint: '', category: 'Edit PDF', active: false },

  { slug: 'extract-text', title: 'Extract Text', description: 'Export selectable PDF text to a plain-text file.', icon: 'T', formats: 'PDF → TXT', endpoint: '/api/extract-text', mode: 'single', accept: 'application/pdf,.pdf', category: 'Extract Content', active: true },
  { slug: 'protect-pdf', title: 'Protect PDF', description: 'Protect PDF documents with a password.', icon: '♙', formats: 'PDF → Protected PDF', endpoint: '', category: 'PDF Security', active: false },
];
