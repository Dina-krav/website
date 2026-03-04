import React, { useContext } from "react";
import { Fade } from "react-reveal";
import "./Greeting.scss";

import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const { isDark } = useContext(StyleContext);

  if (!greeting.displayGreeting) {
    return null;
  }

  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1 className={isDark ? "dark-mode greeting-text" : "greeting-text"}>
                Hi, I'm Dina 👋
              </h1>

              <p
                className={
                  isDark ? "dark-mode greeting-text-p" : "greeting-text-p subTitle"
                }
              >
                BI Developer & Data Analyst — turning data into clear decisions.
              </p>

              <SocialMedia />

              <div className="button-greeting-div">
                <Button text="Contact" href="#contact" />
                {greeting.resumeLink && (
                  <a
                    href={greeting.resumeLink}
                    download="Dina_Kravchik_CV.pdf"
                    className="download-link-button"
                  >
                    <Button text="Resume" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}