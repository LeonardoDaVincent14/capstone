
import './Navbar.css'
import '../../pages/pagestyle/About.css'


const About = () => {
  return (
    <body className="aboutbody">
    <div className="about-header">      
        <h1>About Our System</h1>
        <p>
          A smart and reliable Course Recommendation System designed to guide
          Senior High School students in choosing the best college path.
        </p>
      

      {/* MAIN CONTENT */}
      <section className="about-content">
        <div className="about-box">
          <h2>📘 What Is This System?</h2>
          <p>
            This web-based recommendation system helps SHS students determine the most
            suitable college course based on their academic performance, strand, and
            personal preferences.
          </p>
        </div>

        <div className="about-box">
          <h2>🧠 How It Works</h2>
          <p>
            Using a combination of <strong>Rule-Based Logic</strong> and
            <strong> Decision Tree algorithms</strong>, the system analyzes the student's
            profile to provide personalized and data-driven course suggestions.
          </p>
        </div>

        <div className="about-box">
          <h2>🎯 Our Goal</h2>
          <p>
            To help students make confident decisions about their future by giving
            accurate, meaningful, and easy-to-understand recommendations.
          </p>
        </div>

        <div className="about-box">
          <h2>👨‍🎓 Who Is This For?</h2>
          <p>
            This system is specifically designed for Grade 11 and 12 students who are
            preparing to enter college and want guidance in choosing the right course.
          </p>
        </div>
      </section>

      <footer className="about-footer">
      <p>© 2025 College Course Recommendation System</p>
      <p>Developed by ACLC College of Taytay Students</p>
      </footer>

    </div>
    </body>
    
  );
};

export default About;