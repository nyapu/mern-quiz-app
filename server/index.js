const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const quizSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: String
});

const Quiz = mongoose.model('Quiz', quizSchema);

// Routes
app.get('/api/quiz', async (req, res) => {
  const quiz = await Quiz.find();
  res.json(quiz);
});

app.post('/api/quiz', async (req, res) => {
  const newQuiz = new Quiz(req.body);
  await newQuiz.save();
  res.json(newQuiz);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
