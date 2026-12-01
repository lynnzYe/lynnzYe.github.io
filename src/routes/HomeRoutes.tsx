import { useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import HomeNav from "../component/HomeNavBar";
import About from "../pages/About";
import Home from "../pages/Home";
import Music from "../pages/Music";
import Projects from "../pages/Projects";
import Publications from "../pages/Publications";
import { projs } from "../data/Projects";
import { mur_list } from "../data/Music";
import { ParticleLayout } from "../component/ParticleBackground";
import "../lib/Transition.css";

const HomeRoutes = () => {
  const location = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);

  return (
    <ParticleLayout>
      <HomeNav />
      <SwitchTransition mode="out-in">
        <CSSTransition
          key={location.pathname}
          nodeRef={pageRef}
          classNames="page-fade"
          timeout={220}
        >
          <div ref={pageRef} className="page-transition">
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route
                path="/publications"
                element={<Publications />}
              />
              <Route
                path="/projects"
                element={<Projects projects={projs} />}
              />
              <Route
                path="/music"
                element={<Music music={mur_list} />}
              />
              <Route
                path="/about"
                element={<About />}
              />
            </Routes>
          </div>
        </CSSTransition>
      </SwitchTransition>
    </ParticleLayout>
  );
};

export default HomeRoutes;
