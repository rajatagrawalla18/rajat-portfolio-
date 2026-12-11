import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;
    const cleanups: Array<() => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const rect = elem.getBoundingClientRect();

      const onMouseMove = (e: MouseEvent) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          link.style.setProperty("--siLeft", `${x}px`);
          link.style.setProperty("--siTop", `${y}px`);
        } else {
          link.style.setProperty("--siLeft", `${rect.width / 2}px`);
          link.style.setProperty("--siTop", `${rect.height / 2}px`);
        }
      };

      elem.addEventListener("mousemove", onMouseMove);
      cleanups.push(() => elem.removeEventListener("mousemove", onMouseMove));
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/rajatagrawalla18"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Rajat's GitHub profile"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/rajat-agrawalla-907285296/"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Rajat's LinkedIn profile"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="https://www.instagram.com/_rajat_agr_.01"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Rajat's Instagram profile"
          >
            <FaInstagram />
          </a>
        </span>
      </div>
      <a className="resume-button" href="mailto:rajatagrawalla18@gmail.com">
        <HoverLinks text="CONTACT" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
