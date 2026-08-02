const projects = [
  { no: "01", name: "Pawbie", type: "AI COMPANION ROBOT", desc: "Multimodal AI · VLM · Local LLM", tone: "warm" },
  { no: "02", name: "LocalAll", type: "COMMUNITY AI AGENT", desc: "Local service intelligence", tone: "blue" },
  { no: "03", name: "Misunderstood", type: "AI GAME PRODUCT", desc: "Hackathon winner · AIGC", tone: "dark" },
  { no: "04", name: "Smart Learning", type: "AGENT EDUCATION", desc: "Product design · Backend", tone: "lime" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="主导航">
        <a className="brand" href="#top" aria-label="返回首页">SH<span>®</span></a>
        <div className="nav-links"><a href="#about">ABOUT</a><a href="#work">WORK</a><a href="#contact">CONTACT</a></div>
        <a className="availability" href="mailto:974211462@qq.com"><i /> OPEN TO CONNECT</a>
      </nav>

      <section className="hero shell" id="top">
        <div className="eyebrow"><span>AI PRODUCT MANAGER</span><span>BASED IN BEIJING · CN</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hello">HELLO, I&apos;M</p>
            <h1>SOREN<br /><em>胡朔</em></h1>
            <p className="statement">I turn emerging AI<br />into <u>human products.</u></p>
          </div>
          <div className="portrait" aria-label="Soren 个人照片占位区域">
            <div className="portrait-noise" />
            <span className="portrait-initial">S</span>
            <div className="portrait-caption"><span>PORTRAIT / 2026</span><span>01—02</span></div>
          </div>
        </div>
        <div className="hero-foot">
          <p>AI products, Agent systems,<br />and intelligent experiences.</p>
          <a href="#about">SCROLL TO DISCOVER <span>↓</span></a>
        </div>
      </section>

      <section className="about shell" id="about">
        <div className="section-label"><span>01</span><p>ABOUT / 关于我</p></div>
        <div className="about-lead">
          <p className="about-kicker">BUILDER · THINKER · EXPLORER</p>
          <h2>Curious about<br />what comes <i>next.</i></h2>
          <p className="about-text">I&apos;m Soren Hu, an AI product manager and software engineer. I care about the space where technology meets real human needs—and how thoughtful products can make that encounter feel natural.</p>
        </div>
        <div className="fact-grid">
          <article><span>01 / EDUCATION</span><h3>北京邮电大学</h3><p>软件工程 · 硕士<br />2024 — 2027</p></article>
          <article><span>02 / FOUNDATION</span><h3>北京交通大学</h3><p>软件工程 · 本科<br />2020 — 2024</p></article>
          <article><span>03 / FOCUS</span><h3>AI Product</h3><p>Agent Design · LLM Evaluation<br />Multimodal AI · Human–AI Interaction</p></article>
          <article><span>04 / TOOLKIT</span><h3>Builder</h3><p>Python · Java · React<br />Spring Boot · Machine Learning</p></article>
        </div>
      </section>

      <section className="work" id="work">
        <div className="shell">
          <div className="section-label light"><span>02</span><p>SELECTED WORK / 代表项目</p></div>
          <div className="work-head"><h2>Things I&apos;ve<br /><i>helped build.</i></h2><p>A selection of AI products and experiments—from companion robotics to community intelligence and playful learning.</p></div>
          <div className="project-grid">
            {projects.map((project) => <article className={`project ${project.tone}`} key={project.name}>
              <div className="project-top"><span>{project.no}</span><span>↗</span></div>
              <div className="project-mark">{project.name.slice(0, 1)}</div>
              <div><p>{project.type}</p><h3>{project.name}</h3><span>{project.desc}</span></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="journey shell">
        <div className="section-label"><span>03</span><p>JOURNEY / 成长路径</p></div>
        <div className="timeline">
          <div className="year active"><strong>2027</strong><span>Master&apos;s Graduation</span><p>Beijing University of Posts and Telecommunications</p></div>
          <div className="year"><strong>2026</strong><span>AI Product Manager</span><p>NewsBreak</p></div>
          <div className="year"><strong>2025</strong><span>AI Product Manager</span><p>Mianbi Intelligence</p></div>
          <div className="year"><strong>2024</strong><span>Bachelor&apos;s Graduation</span><p>Beijing Jiaotong University</p></div>
          <div className="year"><strong>2020</strong><span>The beginning</span><p>Started Software Engineering</p></div>
        </div>
      </section>

      <footer id="contact">
        <div className="shell contact">
          <p className="contact-label">HAVE AN IDEA? LET&apos;S TALK.</p>
          <h2>Let&apos;s build something<br /><i>intelligent.</i></h2>
          <a className="email" href="mailto:974211462@qq.com">974211462@qq.com <span>↗</span></a>
          <div className="footer-meta"><span>SOREN HU · 胡朔</span><span>BORN 2002.01</span><span>BEIJING · CHINA</span><span>© 2026</span></div>
        </div>
      </footer>
    </main>
  );
}
