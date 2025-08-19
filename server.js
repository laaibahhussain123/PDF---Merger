const express = require('express');
const multer = require('multer');
const fs = require('fs');
const mergePdfs = require('./merge');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(express.static('public'));

app.post('/merge', upload.array('pdfs', 2), async (req, res) => {
  console.log("Files received:", req.files); // 🧠 Debug line

  const [file1, file2] = req.files;

  try {
    await mergePdfs(file1.path, file2.path);

    // Optionally delete original files
    fs.unlinkSync(file1.path);
    fs.unlinkSync(file2.path);

    res.send(`<h3>PDFs Merged Successfully ✅</h3><a href="/merged.pdf" download>Download Merged PDF</a>`);
  } catch (err) {
    console.error("❌ Error during PDF merge:", err.message);
    res.status(500).send("Failed to merge PDFs. " + err.message);
  }
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
})