import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const links = ["About", "Skills", "Projects", "Experience", "Contact"];
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const button = useRef(null);
  const progress = useRef(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    function highlight() {
      const range = document.documentElement.scrollHeight - innerHeight;
      const ratio = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      progress.current.style.transform = `scaleX(${ratio})`;
      const last = sections
        .filter((el) => el.getBoundingClientRect().top < innerHeight * 0.4)
        .pop();
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "contact"
          : last?.id,
      );
    }
    highlight();
    window.addEventListener("scroll", highlight, { passive: true });
    window.addEventListener("resize", highlight);
    return () => {
      window.removeEventListener("scroll", highlight);
      window.removeEventListener("resize", highlight);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function close(e) {
      if (e.target !== button.current) setOpen(false);
    }
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current.focus();
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header>
      <div className="progress" ref={progress} aria-hidden="true" />
      <div className="wrap bar">
        <a className="brand" href="#top">
          <b>AT</b> Ahmed Tarek
        </a>
        <nav id="nav" className={open ? "open" : ""}>
          {links.map((name) => {
            const id = name.toLowerCase();
            return (
              <a
                key={id}
                href={"#" + id}
                className={active === id ? "active" : ""}
                aria-current={active === id ? "location" : undefined}
              >
                {name}
              </a>
            );
          })}
        </nav>
        <a className="btn" href="#contact">
          Contact Me
        </a>
        <button
          ref={button}
          aria-label="Toggle navigation"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}

function Reveal({ as: Tag = "section", className = "", ...props }) {
  const ref = useRef(null);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (
      el.getBoundingClientRect().top <= innerHeight ||
      !window.IntersectionObserver
    )
      return;
    setHidden(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHidden(false);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={className + (hidden ? " waiting" : "")}
      {...props}
    />
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <code>
          <strong>❯_</strong> &lt;developer /&gt;
        </code>
        <h1>
          Hi, I’m
          <br />
          <span className="name">Ahmed Tarek</span>
          <span>.</span>
        </h1>
        <p>
          Front-end developer building fast, responsive websites and web apps
          with React.
        </p>
        <div className="actions">
          <a className="btn" href="#projects">
            View My Work ↓
          </a>
          <a className="btn ghost" href="Ahmed_Tarek_CV.pdf" download>
            Download CV{" "}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5" />
            </svg>
          </a>
        </div>
      </div>
      <figure>
        <div
          className="frame"
          onPointerMove={tiltPortrait}
          onPointerLeave={resetPortrait}
          onPointerCancel={resetPortrait}
        >
          <img src="profile.jpg" alt="Ahmed Tarek" fetchPriority="high" />
        </div>
        <figcaption>
          Cairo · Egypt <em>Available for work</em>
        </figcaption>
      </figure>
    </section>
  );
}
function About() {
  return (
    <Reveal id="about" className="split">
      <div>
        <small>01 / About</small>
        <h2>From API data to responsive interfaces</h2>
      </div>
      <div>
        <p>
          I’m Ahmed Tarek Abdelfattah, a front-end developer based in Cairo. I
          work with React and JavaScript to turn data into interfaces people can
          use, from searching a product catalog to checking a local forecast.
        </p>
        <p>
          During my internship at Web Masters, I worked on React components,
          integrated REST APIs and learned how to improve my code through team
          reviews.
        </p>
        <div className="stats">
          <div>
            <b>7+</b>Personal projects
          </div>
          <div>
            <b>98.51%</b>Diploma score
          </div>
        </div>
      </div>
    </Reveal>
  );
}
function Skills() {
  return (
    <Reveal id="skills">
      <small>02 / Skills</small>
      <h2>Core Technologies</h2>
      <div className="grid skills">
        <Reveal as="article">
          <i>&lt;/&gt;</i>HTML<p>Semantic markup</p>
        </Reveal>
        <Reveal as="article">
          <i>#</i>CSS<p>Responsive layouts</p>
        </Reveal>
        <Reveal as="article">
          <i>JS</i>JavaScript<p>Async functions &amp; local storage</p>
        </Reveal>
        <Reveal as="article">
          <i>⚛</i>React.js<p>Components, hooks &amp; state</p>
        </Reveal>
        <Reveal as="article">
          <i>≈</i>Tailwind CSS<p>Utility-first styling</p>
        </Reveal>
        <Reveal as="article">
          <i>&#123; &#125;</i>REST APIs<p>Axios &amp; React Query</p>
        </Reveal>
        <Reveal as="article">
          <i>⑂</i>Git<p>Version control</p>
        </Reveal>
        <Reveal as="article">
          <i>▦</i>UI Libraries<p>Bootstrap &amp; Chakra UI</p>
        </Reveal>
      </div>
    </Reveal>
  );
}
function Projects() {
  return (
    <Reveal id="projects">
      <small>03 / Projects</small>
      <h2>Selected Work</h2>
      <div className="grid projects">
        <Reveal as="article">
          <img src="project0.jpg" loading="lazy" alt="E-Shop storefront" />
          <div>
            <h3>E-Commerce Website</h3>
            <p>
              Browse and search a product catalog, inspect individual items and
              manage a shopping cart.
            </p>
            <label>React · JavaScript · REST APIs</label>
            <a href="https://m-eco.vercel.app/">Live Demo ↗</a>
          </div>
        </Reveal>
        <Reveal as="article">
          <img
            src="project2.jpg"
            loading="lazy"
            alt="Link shortener landing page"
          />
          <div>
            <h3>Short Links</h3>
            <p>
              Turn a long URL into a short link with input validation and
              feedback from the shortening API.
            </p>
            <label>React · CSS · REST API</label>
            <a href="https://short-links-ivory.vercel.app/">Live Demo ↗</a>{" "}
            <a href="https://github.com/ahmed1tarek2/shortLinks">GitHub ↗</a>
          </div>
        </Reveal>
        <Reveal as="article">
          <div className="art weather" aria-hidden="true">
            <div>
              ☀︎
              <br />
              <strong>Cairo</strong> 26°
            </div>
            <div>
              Humidity　 42%
              <br />
              Wind　 12 km/h
            </div>
          </div>
          <div>
            <h3>Weather Application</h3>
            <p>
              Search for a city and check current conditions, wind speed,
              humidity and daily forecasts from Open-Meteo.
            </p>
            <label>React · Chakra UI · React Query</label>
            <a href="https://github.com/ahmed1tarek2/wether">GitHub ↗</a>
          </div>
        </Reveal>
        <Reveal as="article">
          <div className="art social" aria-hidden="true">
            <div>
              <b>AT</b> Ahmed Tarek
              <hr />
              Just shared a new post!
              <hr />♡ 12　　 ◯ 3
            </div>
          </div>
          <div>
            <h3>Social Media Platform</h3>
            <p>
              A social feed with user profiles, sign-in, posts and comments.
              Users can create, edit and delete their own content.
            </p>
            <label>JavaScript · Bootstrap · REST API</label>
          </div>
        </Reveal>
      </div>
    </Reveal>
  );
}
function Experience() {
  return (
    <Reveal id="experience" className="split">
      <div>
        <small>04 / Experience</small>
        <h2>Experience &amp; Education</h2>
      </div>
      <div className="timeline">
        <div>
          <small>September 2025</small>
          <h3>Front-End Development Intern</h3>Web Masters
          <p>
            Built React components, managed state and connected interfaces to
            APIs during a month of supervised assignments.
          </p>
        </div>
        <div>
          <small>April 2025</small>
          <h3>Front-End Web Development Diploma</h3>Software Engineering Future
          <p>
            Completed four months of React training with a final score of
            98.51%.
          </p>
        </div>
        <div>
          <small>2023</small>
          <h3>Bachelor’s in Computer and Information Systems</h3>Menoufia
          University, Egypt
        </div>
      </div>
    </Reveal>
  );
}
function Contact() {
  return (
    <Reveal id="contact">
      <small>05 / Contact</small>
      <h2>Let’s work together</h2>
      <p>Have a project in mind or an opening on your front-end team?</p>
      <div className="actions">
        <a className="btn" href="mailto:ahmedbatika123@gmail.com">
          ahmedbatika123@gmail.com ↗
        </a>
        <a className="btn ghost" href="https://github.com/ahmed1tarek2">
          GitHub ↗
        </a>
        <a
          className="btn ghost"
          href="https://www.linkedin.com/in/ahmed-tarek-4a9189288/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn ↗
        </a>
      </div>
    </Reveal>
  );
}
function tiltPortrait(event) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const frame = event.currentTarget;
  const rect = frame.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  frame.style.setProperty("--pitch", `${-y * 8}deg`);
  frame.style.setProperty("--yaw", `${x * 10}deg`);
}

function resetPortrait(event) {
  event.currentTarget.style.removeProperty("--pitch");
  event.currentTarget.style.removeProperty("--yaw");
}

function App() {
  return (
    <>
      <Header />
      <main className="wrap">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <footer>
          © Ahmed Tarek <a href="#top">Back to top ↑</a>
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
