import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./HomeNavBar.css";
import cv from "../assets/cv.pdf";

const HomeNav: React.FC = () => {
  const location = useLocation();
  const [isNearPiano, setIsNearPiano] = useState(false);

  useEffect(() => {
    let frame = 0;
    const updateVisibility = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const piano = document.querySelector<HTMLElement>(".piano-frame__piano");
        setIsNearPiano(Boolean(piano && piano.getBoundingClientRect().top <= window.innerHeight * 0.9));
      });
    };

    updateVisibility();
    const routeSettleTimer = window.setTimeout(updateVisibility, 260);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(routeSettleTimer);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [location.pathname]);

  return (
    <aside className={`sidebar${isNearPiano ? " sidebar--hidden" : ""}`} aria-label="Main navigation">
      <nav className="sidebar__nav">
        <ul>
          <li className="sidebar-link">
            <NavLink
              to="/home"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Home
            </NavLink>
          </li>
          <li className="sidebar-link">
            <NavLink
              to="/publications"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Publications
            </NavLink>
          </li>
          <li className="sidebar-link">
            <NavLink
              to="/projects"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Projects
            </NavLink>
          </li>
          <li className="sidebar-link">
            <NavLink
              to="/music"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Music
            </NavLink>
          </li>
          <li className="sidebar-link">
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              About
            </NavLink>
          </li>
          <li className="sidebar-link">
            <a href={cv} target="_blank" rel="noopener noreferrer">
              CV
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default HomeNav;
