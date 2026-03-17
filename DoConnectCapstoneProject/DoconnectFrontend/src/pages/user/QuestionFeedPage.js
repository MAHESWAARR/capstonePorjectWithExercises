import { useEffect, useState } from "react";
import API from "../../api/axios";
import "../../assets/styles/questionFeed.css";
import AnswerCard from "../../components/answer/AnswerCard";
import Navbar from "../../components/layout/Navbar";

function QuestionFeedPage() {
  const [questions, setQuestions] = useState([]);
  const [expandedQuestionId, setExpandedQuestionId] = useState(null);
  const [answers, setAnswers] = useState({});
  const [answerText, setAnswerText] = useState("");

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await API.get("/questions");
      setQuestions(res.data.questions || []);
    } catch (err) {
      console.error(err);
    }
  };

  //GET ANSWERS

  const fetchAnswers = async (questionId) => {
    try {
      const res = await API.get(`/answers/${questionId}`);

      setAnswers((prev) => ({
        ...prev,
        [questionId]: res.data.answersBody,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  //TOGGLE EXPAND

  const toggleAnswerBox = (questionId) => {
    if (expandedQuestionId === questionId) {
      setExpandedQuestionId(null);
      return;
    }

    setExpandedQuestionId(questionId);
    fetchAnswers(questionId);
  };

  //SUBMIT BTN ANSWER

  const submitAnswer = async (questionId) => {
    if (!answerText.trim()) return;

    try {
      await API.post(`/answers/${questionId}`, {
        answers: answerText,
      });

      setAnswerText("");
      fetchAnswers(questionId);
    } catch (err) {
      console.error(err);
    }
  };

  return (
  
    <div className="container mt-4">
      <div><Navbar/></div>
      <h2 className="feet-title text-success">All Questions</h2>

      {questions.map((q) => (
        <div key={q._id} className="card question-card mb-4">
          <div className="card-body">
            <h5 className="question-title">{q.title}</h5>

            <p className="question-desc">{q.description}</p>

            <small className="question-meta">
              Asked by <strong>{q.userId?.name}</strong> • Posted On{" "}
              <strong>{new Date(q.createdAt).toDateString()}</strong>
              {/* Asked by {q.userId?.name} • dayjs(q.createdAt).fromNow() */}
            </small>

            <div className="answer-box mt-3">
              <button
                className="btn btn-outline-primary btn-sm answer-btn"
                onClick={() => toggleAnswerBox(q._id)}
              >
                Answer
              </button>
            </div>

            {/* EXPANDED SECTION */}

            {expandedQuestionId === q._id && (
              <div className="answer-box mt-4">
                {/* ANSWER INPUT */}

                <textarea
                  className="form-control"
                  placeholder="Write your answer..."
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                />

                <button
                  className="btn btn-success btn-sm mt-2 submit-answer"
                  onClick={() => submitAnswer(q._id)}
                >
                  Submit Answer
                </button>

                {/* ANSWERS LIST */}

                <div className="mt-4">
                  <h6 className="answers-title">Answers</h6>

                  {/* {(answers[q._id] || []).length === 0 && (
                    <p className="text-muted">No answers yet</p>
                  )}

                  {(answers[q._id] || []).map((ans) => (
                    <div key={ans._id} className="answer-card p-3 mb-2">
                      <p className="answer-text">{ans.answers}</p>

                      <small className="text-muted">
                        Answered by {ans.userId?.name} •{" "}
                        {new Date(ans.createdAt).toLocaleString()}
                      </small>
                    </div>
                  ))} */}
                  {(answers[q._id] || []).map((ans) => (
                    <AnswerCard key={ans._id} ans={ans} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default QuestionFeedPage;
