/* this connects to endpoints ==> 
GET /api/answers/:questionId
POST /api/answers/:questionId */

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/axios";

function QuestionDetailPage() {
  const { id } = useParams();

  const [answers, setAnswers] = useState([]);
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    fetchAnswers();
  }, []);

  const fetchAnswers = async () => {
    const res = await API.get(`/answers/${id}`);
    setAnswers(res.data.answers);
  };

  const submitAnswer = async () => {
    await API.post(`/answers/${id}`, {
      answers: answer,
    });

    fetchAnswers();
  };

  return (
    <div className="container mt-4">
      <h2>Answers</h2>

      <textarea
        className="form-control mb-3"
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button className="btn btn-success mb-4" onClick={submitAnswer}>
        Submit Answer
      </button>

      {answers.map((a) => (
        <div key={a._id} className="card mb-2">
          <div className="card-body">
            <p>{a.answers}</p>
            <small>{a.userId?.name}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

export default QuestionDetailPage;
