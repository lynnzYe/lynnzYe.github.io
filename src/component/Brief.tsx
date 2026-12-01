import { useEffect, useRef, useState } from "react";
import SocialLinks from "./SocialLinks";

const Brief = () => {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const shortNameRef = useRef<HTMLSpanElement>(null);
  const [showFullName, setShowFullName] = useState(false);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const name = shortNameRef.current;
      if (!name) return;

      const rect = name.getBoundingClientRect();
      const insetX = rect.width * 0.12;
      const insetY = rect.height * 0.18;
      const isNear =
        event.clientX >= rect.left + insetX &&
        event.clientX <= rect.right - insetX &&
        event.clientY >= rect.top + insetY &&
        event.clientY <= rect.bottom - insetY;
      setShowFullName((current) => current === isNear ? current : isNear);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="home-brief">
      <h1 className={`home-brief__name${showFullName ? " home-brief__name--revealed" : ""}`} ref={nameRef}>
        <span className="home-brief__given-name">
          <span className="home-brief__given-name-measure" aria-hidden="true">Linzan</span>
          <span className="home-brief__given-name-short" ref={shortNameRef}>Lynn</span>
          <span className="home-brief__given-name-full">Linzan</span>
        </span>
        <span>Ye</span>
      </h1>
      <p className="home-brief__intro">
        <span>Hello! I&apos;m Linzan (Lynn).</span>
        <span>I am obsessed with music.</span>
        <span>I am also a researcher and engineer.</span>
        <span className="home-brief__quote">
          <i>“Music as moments of transcendence”</i>
        </span>
      </p>
      <SocialLinks
        twitterUrl="https://x.com/0Kurono_0"
        githubUrl="https://github.com/lynnzye/"
        scholarUrl="https://scholar.google.com/citations?user=f41vmXgAAAAJ&hl=en&oi=ao"
        emailAddress="kurono_s@outlook.com"
      />
    </div>
  );
};

export default Brief;
