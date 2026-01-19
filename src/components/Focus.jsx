function Focus() {
  return (
    <section className="focus-section">
      <div className="focus-inner">
        <div className="contact-divider"></div>

        <h3 className="focus-title">Areas of focus</h3>

        <ul className="focus-list">
          <li>
            <span className="focus-heading">MERN Stack Development</span>
            <span className="focus-desc">
              Building full-stack web applications using MongoDB, Express,
              React, and Node.js.
            </span>
          </li>

          <li>
            <span className="focus-heading">Data Structures & Algorithms</span>
            <span className="focus-desc">
              Strengthening problem-solving skills and core computer science
              fundamentals.
            </span>
          </li>

          <li>
            <span className="focus-heading">Frontend Fundamentals</span>
            <span className="focus-desc">
              Creating clean, responsive interfaces with modern CSS and
              component-based UI.
            </span>
          </li>

          <li>
            <span className="focus-heading">APIs & Backend Basics</span>
            <span className="focus-desc">
              Working with REST APIs, data flow, and backend logic.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Focus;
