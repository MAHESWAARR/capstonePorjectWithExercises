import AppLayout from "../../components/layout/AppLayout";
import { useNavigate } from "react-router-dom";
import "../../assets/styles/home.css";

function HomePage() {

  const navigate = useNavigate();

  return (

    <AppLayout>

      <div className="landing-container">

        <section className="hero">

          <h1>Welcome to DoConnect</h1>

          <p>
            Ask  - Answer -  Connect
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("/feed")}
          >
            Explore Question Feed
          </button>

        </section>

        {/* Feature Bento Grid */}

        <section className="features-grid">

          <div className="feature-card">
            <h3>Ask Questions</h3>
            <p>Post your questions and get answers.</p>
          </div>

          <div className="feature-card">
            <h3>Answer Questions</h3>
            <p>Help others solve their problems.</p>
          </div>

          <div className="feature-card">
            <h3>Real-time Chat</h3>
            <p>Connect instantly with other users.</p>
          </div>

          <div className="feature-card">
            <h3>Likes & Comments</h3>
            <p>Engage with answers and discussions.</p>
          </div>

          <div className="feature-card">
            <h3>Notifications</h3>
            <p>Stay updated with platform activity.</p>
          </div>

          <div className="feature-card">
            <h3>Admin Moderation</h3>
            <p>Maintain a healthy community.</p>
          </div>

        </section>

      </div>

    </AppLayout>

  );
}

export default HomePage;