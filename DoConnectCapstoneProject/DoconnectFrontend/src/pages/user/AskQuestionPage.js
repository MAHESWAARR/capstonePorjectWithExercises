// This page connects api ==> POST /api/questions
import { useState } from "react";
import API from "../../api/axios";
import { toast } from "react-toastify";

function AskQuestionPage() {

  const [formData, setFormData] = useState({
    title:"",
    description:"",
    topic:""
  });

  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{
      await API.post("/questions",formData);
      toast.success("Question submitted for approval");

      setFormData({
        title:"",
        description:"",
        topic:""
      });

    }catch(err){
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  return(

    <div className="container-fluid py-5 bg-light min-vh-100">

      <div className="row justify-content-center">

        <div className="col-lg-6 col-md-8 col-12">

          <div className="card shadow-lg border-0">

            {/* Header */}
            <div className="card-header bg-primary text-white text-center">
              <h4 className="mb-0">Ask a Question</h4>
            </div>

            <div className="card-body p-4">

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter question title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Describe your problem..."
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Topic</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Example: React, Java, Node"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-grid">
                  <button className="btn btn-primary btn-lg">
                    Submit Question
                  </button>
                </div>

              </form>

            </div>

            {/* Footer */}
            <div className="card-footer text-center text-muted small">
              Your question will be reviewed by admin before publishing. Thank You :)
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AskQuestionPage;