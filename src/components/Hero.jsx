import meImage from "../assets/mevector.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-image">
        <img src={meImage} alt="Azimusshan Siddiqui" />
        </div>

        <div className="hero-text">
          <h1>AZIMUSSHAN SIDDIQUI</h1>
          <p>Computer Science student.</p>
          <p>Learning full-stack development.</p>
          <p>Focused on building real things.</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
