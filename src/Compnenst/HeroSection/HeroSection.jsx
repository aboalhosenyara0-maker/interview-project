import "./HeroSection.css";

const Hero = () => {
  return (
    <div className="hero">
          <div className="texthero">
              <h1>Stories and interviews</h1>
      <p>
        Subscribe to learn about new product features, the latest in technology,<br></br>
        solutions, and updates.
      </p>
    </div>
      <div className="inputemail">
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>
    </div>
  );
};

export default Hero;
