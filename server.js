const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
const submissionsFile = path.join(__dirname, 'submissions.csv');

if (!fs.existsSync(submissionsFile)) {
  fs.writeFileSync(submissionsFile, 'Student Name,Email ID,Section,Type,Question,Selected Answer,Correct\n', 'utf8');
}

app.use(express.json());
app.use(express.static(__dirname));

app.post('/submit', (req, res) => {
  try {
    const { studentName, studentEmail, answers } = req.body;

    const lines = answers.map((item) => [
      JSON.stringify(studentName),
      JSON.stringify(studentEmail),
      JSON.stringify(item.section),
      JSON.stringify(item.type),
      JSON.stringify(item.question),
      JSON.stringify(item.answer),
      item.correct ? 'Yes' : 'No'
    ].join(','));

    fs.appendFileSync(submissionsFile, `${lines.join('\n')}\n`, 'utf8');

    res.json({ ok: true, file: 'submissions.csv', count: lines.length });
  } catch (error) {
    console.error('Submission failed:', error);
    res.status(500).json({ ok: false, error: 'Unable to save submission.' });
  }
});

app.get('/submissions', (_req, res) => {
  res.sendFile(submissionsFile);
});

app.listen(port, () => {
  console.log(`Quiz app running at http://localhost:${port}`);
  console.log(`Submissions file: ${submissionsFile}`);
});
