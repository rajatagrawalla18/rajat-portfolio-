import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My journey <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>NeedHub - Personal Project</h5>
              </div>
              <h3>CONTINUE</h3>
            </div>
            <p>
              Built an end-to-end service and needs platform with responsive
              React interfaces, REST APIs, authentication, and MongoDB data
              management.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>RentLo - Personal Project</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Developed a rental marketplace with product listings, search,
              category filters, user interactions, and a secure Node.js backend.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Developer</h4>
                <h5>E-Commerce App - Personal Project</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Building a complete shopping experience with product management,
              cart and checkout flows, payment integration, authentication, and
              an admin dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
