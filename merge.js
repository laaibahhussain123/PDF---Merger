const PDFMerger = require('pdf-merger-js');
const fs = require('fs');

const mergePdfs = (async (p1, p2) => {
  const merger = new PDFMerger();

  try {
    await merger.add(p1); // Add first file
    await merger.add(p2); // Add second file
    await merger.save('public/merged.pdf'); // Save merged file
    console.log('PDFs merged successfully!');
  } catch (error) {
    console.error('❌ Error during PDF merge:', error.message);
    process.exit(1); // Explicitly exit with failure code
  }
});
module.exports = mergePdfs
