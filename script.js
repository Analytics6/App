const questionBank = [
  {
    section: 'ADF',
    type: 'MCQ',
    prompt: 'Which Azure Data Factory activity is used to copy data from a source to a destination in a pipeline?',
    options: ['Copy Activity', 'Lookup Activity', 'If Condition', 'Wait Activity'],
    answer: 'Copy Activity'
  },
  {
    section: 'ADF',
    type: 'MCQ',
    prompt: 'What is the main purpose of a trigger in Azure Data Factory?',
    options: ['To define the schedule or event that starts a pipeline run', 'To store datasets', 'To transform data', 'To create linked services'],
    answer: 'To define the schedule or event that starts a pipeline run'
  },
  {
    section: 'ADF',
    type: 'MCQ',
    prompt: 'Which component in ADF stores the metadata for data sources and sinks?',
    options: ['Dataset', 'Linked Service', 'Pipeline', 'Trigger'],
    answer: 'Dataset'
  },
  {
    section: 'ADF',
    type: 'MCQ',
    prompt: 'A linked service in ADF is primarily used to connect to a:',
    options: ['Data source or compute resource', 'Presentation layer', 'Dashboard', 'Notebook'],
    answer: 'Data source or compute resource'
  },
  {
    section: 'ADF',
    type: 'Scenario',
    prompt: 'A team wants to run a pipeline every night at 11 PM. Which ADF feature best fits this requirement?',
    options: ['Schedule trigger', 'Event trigger', 'Tumbling window trigger', 'Control flow activity'],
    answer: 'Schedule trigger'
  },
  {
    section: 'ADF',
    type: 'Scenario',
    prompt: 'You need to move files from Blob Storage to SQL Database after validating file existence. Which two ADF components are essential?',
    options: ['Dataset and pipeline', 'Notebook and trigger', 'Function app and dataset', 'Spark job and linked service'],
    answer: 'Dataset and pipeline'
  },
  {
    section: 'ADF',
    type: 'MCQ',
    prompt: 'In ADF, what is the purpose of a parameter?',
    options: ['To make pipelines reusable and dynamic', 'To store data permanently', 'To create a dashboard', 'To monitor costs'],
    answer: 'To make pipelines reusable and dynamic'
  },
  {
    section: 'ADF',
    type: 'MCQ',
    prompt: 'Which ADF feature helps you chain activities and control execution flow?',
    options: ['Mapping data flow', 'Control flow', 'Linked service', 'Dataset'],
    answer: 'Control flow'
  },
  {
    section: 'ADF',
    type: 'Scenario',
    prompt: 'A file arrives in Blob Storage and should only be processed when the file name matches a pattern. Which ADF pattern can support this decision?',
    options: ['If Condition activity', 'Wait activity', 'Copy activity', 'Notebook activity'],
    answer: 'If Condition activity'
  },
  {
    section: 'ADF',
    type: 'MCQ',
    prompt: 'What is the role of a pipeline in ADF?',
    options: ['It orchestrates one or more activities', 'It stores data in a table', 'It creates trigger events', 'It only works with SQL'],
    answer: 'It orchestrates one or more activities'
  },
  {
    section: 'PySpark',
    type: 'MCQ',
    prompt: 'Which function creates a Spark DataFrame from a list of rows?',
    options: ['spark.createDataFrame()', 'spark.read.csv()', 'spark.sql()', 'spark.range()'],
    answer: 'spark.createDataFrame()'
  },
  {
    section: 'PySpark',
    type: 'MCQ',
    prompt: 'What does the collect() action do on a PySpark DataFrame?',
    options: ['Returns all rows to the driver program', 'Writes data to disk', 'Creates a temporary view', 'Deletes duplicate rows'],
    answer: 'Returns all rows to the driver program'
  },
  {
    section: 'PySpark',
    type: 'MCQ',
    prompt: 'Which method is used to filter rows in PySpark?',
    options: ['filter()', 'select()', 'groupBy()', 'orderBy()'],
    answer: 'filter()'
  },
  {
    section: 'PySpark',
    type: 'MCQ',
    prompt: 'What is the purpose of repartition() in PySpark?',
    options: ['To change the number of partitions', 'To rename columns', 'To sort the DataFrame', 'To join two tables'],
    answer: 'To change the number of partitions'
  },
  {
    section: 'PySpark',
    type: 'Scenario',
    prompt: 'You need to compute total sales by region from a huge dataset. Which PySpark operation should you use first?',
    options: ['groupBy("region").sum("sales")', 'collect()', 'show(5)', 'limit(10)'],
    answer: 'groupBy("region").sum("sales")'
  },
  {
    section: 'PySpark',
    type: 'Scenario',
    prompt: 'A DataFrame has many partitions and you want to reduce them for better performance. Which method is appropriate?',
    options: ['coalesce()', 'cache()', 'collect()', 'sample()'],
    answer: 'coalesce()'
  },
  {
    section: 'PySpark',
    type: 'MCQ',
    prompt: 'What does cache() do in PySpark?',
    options: ['Stores the DataFrame in memory for reuse', 'Removes all partitions', 'Exports CSV', 'Creates a new schema'],
    answer: 'Stores the DataFrame in memory for reuse'
  },
  {
    section: 'PySpark',
    type: 'MCQ',
    prompt: 'Which function is used to create a temporary SQL view from a DataFrame?',
    options: ['createOrReplaceTempView()', 'registerTempTable()', 'show()', 'write().parquet()'],
    answer: 'createOrReplaceTempView()'
  },
  {
    section: 'PySpark',
    type: 'Scenario',
    prompt: 'You want to keep only rows where department equals HR and salary is greater than 50000. Which operation fits?',
    options: ['filter((col("department") == "HR") & (col("salary") > 50000))', 'groupBy("department")', 'join()', 'union()'],
    answer: 'filter((col("department") == "HR") & (col("salary") > 50000))'
  },
  {
    section: 'PySpark',
    type: 'MCQ',
    prompt: 'What is the purpose of the select() operation?',
    options: ['To choose columns from a DataFrame', 'To count rows', 'To write to storage', 'To remove duplicates'],
    answer: 'To choose columns from a DataFrame'
  }
];

const questionSets = Array.from({ length: 5 }, () => shuffleArray([...questionBank]));
let currentSetIndex = 0;
let timerId = null;
let totalSeconds = 25 * 60;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getQuizSet(index) {
  return questionSets[index % questionSets.length];
}

function renderQuestions() {
  const list = document.getElementById('question-list');
  const set = getQuizSet(currentSetIndex);
  list.innerHTML = set.map((q, index) => `
    <article class="question-card">
      <p class="badge">${q.section} • ${q.type}</p>
      <label class="question-label" for="q-${index}">
        <strong>${index + 1}. ${q.prompt}</strong>
        <span class="muted-text">Choose the best answer.</span>
      </label>
      <div class="option-grid">
        ${q.options.map((option) => `
          <label class="option-chip">
            <input type="radio" name="q-${index}" value="${option}" />
            <span>${option}</span>
          </label>
        `).join('')}
      </div>
    </article>
  `).join('');
}

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    totalSeconds -= 1;
    if (totalSeconds < 0) {
      clearInterval(timerId);
      submitAssessment(true);
      return;
    }
    updateTimerLabel();
  }, 1000);
  updateTimerLabel();
}

function updateTimerLabel() {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  document.getElementById('timer').textContent = `${minutes}:${seconds}`;
}

function collectAnswers() {
  const set = getQuizSet(currentSetIndex);
  const answers = set.map((q, index) => {
    const value = document.querySelector(`input[name="q-${index}"]:checked`)?.value || 'No answer';
    return { question: q.prompt, section: q.section, type: q.type, answer: value, correct: value === q.answer };
  });

  return answers;
}

function downloadCsv(studentName, studentEmail, answers) {
  const lines = [
    'Student Name,Email ID,Section,Type,Question,Selected Answer,Correct',
    ...answers.map((item) => [
      JSON.stringify(studentName),
      JSON.stringify(studentEmail),
      JSON.stringify(item.section),
      JSON.stringify(item.type),
      JSON.stringify(item.question),
      JSON.stringify(item.answer),
      item.correct ? 'Yes' : 'No'
    ].join(','))
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${studentName.replace(/\s+/g, '_')}_assessment.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

async function submitAssessment(forceExpired = false) {
  const studentName = document.getElementById('student-name').value.trim();
  const studentEmail = document.getElementById('student-email').value.trim();
  const answers = collectAnswers();
  const correctCount = answers.filter((item) => item.correct).length;
  const totalQuestions = answers.length;

  try {
    const response = await fetch('/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentName, studentEmail, answers })
    });

    const result = await response.json();
    if (!response.ok || !result.ok) {
      throw new Error(result.error || 'Submission failed');
    }

    document.getElementById('quiz-card').classList.add('hidden');
    document.getElementById('result-card').classList.remove('hidden');

    document.getElementById('result-text').textContent = `${studentName || 'Student'} (${studentEmail}) completed ${totalQuestions} questions with ${correctCount} correct answers.${forceExpired ? ' Time expired.' : ' Submission saved to submissions.csv in the repo.'}`;

    downloadCsv(studentName, studentEmail, answers);
  } catch (error) {
    document.getElementById('result-text').textContent = `Submission could not be saved automatically: ${error.message}. Please download the CSV manually.`;
    document.getElementById('quiz-card').classList.add('hidden');
    document.getElementById('result-card').classList.remove('hidden');
    downloadCsv(studentName, studentEmail, answers);
  }
}

function resetAssessment() {
  document.getElementById('student-form').reset();
  document.getElementById('quiz-card').classList.add('hidden');
  document.getElementById('result-card').classList.add('hidden');
  document.getElementById('student-card').classList.remove('hidden');
  clearInterval(timerId);
  totalSeconds = 25 * 60;
  updateTimerLabel();
}

function startAssessment(event) {
  event.preventDefault();
  const name = document.getElementById('student-name').value.trim();
  const email = document.getElementById('student-email').value.trim();

  if (!name || !email) return;

  currentSetIndex = Math.floor(Math.random() * questionSets.length);
  renderQuestions();
  document.getElementById('student-card').classList.add('hidden');
  document.getElementById('quiz-card').classList.remove('hidden');
  document.getElementById('result-card').classList.add('hidden');

  document.getElementById('quiz-meta').textContent = `Student: ${name} • ${email} • Randomized Set ${currentSetIndex + 1} of ${questionSets.length}`;
  startTimer();
}

window.addEventListener('DOMContentLoaded', () => {
  updateTimerLabel();
  renderQuestions();
  document.getElementById('student-form').addEventListener('submit', startAssessment);
  document.getElementById('submit-btn').addEventListener('click', () => submitAssessment(false));
  document.getElementById('reset-btn').addEventListener('click', resetAssessment);
  document.getElementById('download-btn').addEventListener('click', () => {
    const answers = collectAnswers();
    const studentName = document.getElementById('student-name').value.trim();
    const studentEmail = document.getElementById('student-email').value.trim();
    downloadCsv(studentName, studentEmail, answers);
  });
});
