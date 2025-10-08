const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse'); // The new library

async function getPdfText(src) {
  if (!fs.existsSync(src)) {
    console.error(`\nERROR: PDF file not found at path: ${src}`);
    console.error("Please place a PDF file named 'sample.pdf' in the same directory.");
    return;
  }

  try {
    console.log(`\nAttempting to read PDF: ${src}`);

    const dataBuffer = fs.readFileSync(src);

    const data = await pdf(dataBuffer, {});

    const extractedText = data.text;

    console.log(`Total Pages found: ${data.numpages}`);

    console.log('\n=======================================');
    console.log('       FULL EXTRACTED TEXT (pdf-parse)');
    console.log('=======================================');
    console.log(extractedText);
    console.log('=======================================\n');

  } catch (error) {
    console.error('\nAn error occurred during PDF processing.');
    console.error('Error details:', error.message);
    console.error('Possible cause: The PDF might be image-based or corrupted.');
  }
}

(async () => {
  const pdfFilePath = path.join(__dirname, "sample.pdf");
  await getPdfText(pdfFilePath);
})();

