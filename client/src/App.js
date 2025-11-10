import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [quiz, setQuiz] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/api/quiz`)
      .then(res => setQuiz(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>Quiz App</h1>
      {quiz.map((q, i) => (
        <div key={i}>
          <h3>{q.question}</h3>
          <ul>
            {q.options.map((o, idx) => <li key={idx}>{o}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;
