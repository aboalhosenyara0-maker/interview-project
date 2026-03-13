import "./App.css";
import NavBar from "./Compnenst/NavBar/NavBar";
import Header from "./Compnenst/Header/Header";
import HeroSection from "./Compnenst/HeroSection/HeroSection";
import Section from "./Compnenst/Section/Section";
import Continer from "./Compnenst/Continer/Continer";
import Footer from "./Compnenst/Footer/Footer";
import { useState } from "react";
import Login from "./Compnenst/login/login";
import SignUp from "./Compnenst/SignUp/SignUp";

function MainSection() {
  const cards = [
    {
      img: "./Card1.png",
      h5: "Alec Whitten • 1 Jan 2023",
      h3: "Bill Walsh leadership lessons",
      imgicon: "./Icon-this.png",
      p: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
    },
    {
      img: "./Card2.png",
      h5: "Demi WIlkinson • 1 Jan 2023",
      h3: "PM mental models",
      imgicon: "./Icon-this.png",
      p: "Mental models are simple expressions of complex processes or relationships.",
    },
    {
      img: "./Card3.png",
      h5: "Candice Wu • 1 Jan 2023",
      h3: "What is Wireframing?",
      imgicon: "./Icon-this.png",
      p: "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
    },
    {
      img: "./Card4.png",
      h5: "Natali Craig • 1 Jan 2023",
      h3: "How collaboration makes us better designers",
      imgicon: "./Icon-this.png",
      p: "Collaboration can make our teams stronger, and our individual designs better.",
    },
    {
      img: "./Card5.png",
      h5: "Drew Cano • 1 Jan 2023",
      h3: "Our top 10 Javascript frameworks to use",
      imgicon: "./Icon-this.png",
      p: "JavaScript frameworks make development easy with extensive features and functionalities.",
    },
    {
      img: "./Card6.png",
      h5: "Orlando Diggs • 1 Jan 2023",
      h3: "Podcast: Creating a better CX Community",
      imgicon: "./Icon-this.png",
      p: "Starting a community doesn’t need to be complicated, but how do you get started?",
    },
  ];
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <>
      <Header>
        <NavBar onOpenPopup={() => setShowSignUp(true)} />
        <HeroSection />
      </Header>

      <Section>
        <h1>All Blog Posts</h1>
        <Continer>
          {cards.map((card, index) => (
            <div className="cardSection" key={index}>
              <div className="img">
                <img src={card.img} />
              </div>
                <h5>{card.h5}</h5>
                <div className="imgAndText">
                  <h3>{card.h3}</h3>
                  <img src={card.imgicon} alt="" />
                </div>
                <p>{card.p}</p>
            </div>
          ))}
        </Continer>
      </Section>
      {showSignUp && (
        <SignUp
          onClose={() => setShowSignUp(false)}
          onOpenPopup={() => {
            setShowSignUp(false);
            setShowLogin(true);
          }}
        />
      )}

      {showLogin &&(
        <Login
          onClose={() => setShowLogin(false)}
          onOpenSignUp={() => {
            setShowLogin(false);
            setShowSignUp(true);
          }}
        />
      )}

      <Footer />
    </>
  );
}

export default MainSection;
