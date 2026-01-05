import hero from "/hero.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Build Smarter Websites with AI</h1>
        <p>
          Create stunning landing pages using AI-powered design, content, and
          development tools.
        </p>
        <button>Get Started</button>
      </div>

      <div className="hero-image">
        <img src={hero} alt="AI Generated Hero" />
      </div>
    </section>
  );
};

export default Hero;
