import React from 'react';
import './Navbar.css';
import '../../pages/pagestyle/Home.css';

const Home = () => {
  return (
    <div className="home-wrapper">

      {/* ITO YUNG HOME SECTION YUNG KULAY BLUE NA GRADIENT */}
      <section className="home">
        <div className="home-content">
          <h1>Discover Your Ideal College Course</h1>
          <p>
            A smart recommendation system that helps Senior High School students 
            find the best college path using rule-based logic and decision tree algorithms.
          </p>

          <a href="/PersonalAcademic" className="get-started-btn" onClick={() => {
              console.log("User will be redirect to Fill up form");
              alert("Fill up the form for more accurate result but you can skip it.");}}>
          
            Get Started
          </a>
        </div>
      </section>

      {/* ITO YUNG FEATURE SECTION YUNG KULAY WHITE NAMAN  */}
      <section className="features">
        <h2>What You Can Do To Our System</h2>

        <div className="feature-grid">
          <div className="feature-box">
            <h3>📊 Input Academic Info</h3>
            <p>Provide your grades, strand, and profile for analysis.</p>
          </div>

          <div className="feature-box">
            <h3>💡Smart Recommendations</h3>
            <p>Get course suggestions based on rule-based and decision tree logic.</p>
          </div>

          <div className="feature-box">
            <h3>🎯 Plan Your Future</h3>
            <p>Discover courses aligned with your skills and strengths.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;