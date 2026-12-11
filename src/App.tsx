const projects = [
  {
    number: "01",
    name: "SumWorth",
    category: "FINTECH / PERSONAL FINANCE",
    description:
      "A personal finance application designed to give users a clearer picture of their available money and overall net worth.",
    stack: ["React Native", "TypeScript", "Flask", "SQLite"],
    link: "https://github.com/WellT-Trades/SumWorth",
    status: "Building",
  },
  {
    number: "02",
    name: "HTF Candle Overlay",
    category: "TRADING TECHNOLOGY",
    description:
      "A TradingView indicator that brings higher-timeframe candle information directly onto lower-timeframe charts.",
    stack: ["Pine Script", "TradingView"],
    link: "https://github.com/WellT-Trades/HTF-Candle-Overlay",
    status: "Published Project",
  },
  {
    number: "03",
    name: "Killzone Indicator",
    category: "TRADING TECHNOLOGY",
    description:
      "A TradingView indicator project focused on identifying key trading sessions and visualising market activity during important trading windows.",
    stack: ["Pine Script", "TradingView"],
    link: "",
    status: "In Development",
  },
  {
    number: "04",
    name: "Python Learning",
    category: "SOFTWARE DEVELOPMENT",
    description:
      "Practical programming exercises and projects documenting my progression in Python and software development.",
    stack: ["Python", "Git", "GitHub"],
    link: "https://github.com/WellT-Trades/Python",
    status: "Learning",
  },
];

const experience = [
  {
    role: "Logistics Controller",
    company: "PeaceRyde Logistics Limited",
    period: "Current",
    description:
      "Contributing to logistics coordination and operational activities.",
  },
  {
    role: "Fellow",
    company: "Learn2Earn Labs — NJFP",
    period: "2026",
    description:
      "Developing programming, technical and problem-solving skills through practical technology training.",
  },
  {
    role: "Operational Coordinator",
    company: "Mayberry Nigeria Limited",
    period: "Professional Experience",
    description:
      "Supporting business operations and organisational coordination.",
  },
  {
    role: "Science Educator",
    company: "Wonderful Model College, Ekiti",
    period: "2024",
    description:
      "Teaching science and supporting students through structured learning.",
  },
];

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Development",
    skills: ["React", "React Native", "Expo", "Flask"],
  },
  {
    title: "Tools & Data",
    skills: ["Git", "GitHub", "SQLite", "VS Code"],
  },
];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F3ED] text-[#171A17]">

      {/* NAVIGATION */}
      <nav className="flex items-center justify-between border-b border-[#C9CDC1]/60 px-6 py-6 md:px-16">
        <a href="#" className="text-2xl font-bold tracking-tighter">
          WD<span className="text-[#82936A]">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm md:flex">
          <a href="#about" className="transition hover:text-[#82936A]">
            About
          </a>
          <a href="#skills" className="transition hover:text-[#82936A]">
            Skills
          </a>
          <a href="#projects" className="transition hover:text-[#82936A]">
            Projects
          </a>
          <a href="#experience" className="transition hover:text-[#82936A]">
            Experience
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-full bg-[#171A17] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#354333]"
        >
          LET'S TALK ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="relative px-6 pb-32 pt-28 md:px-16 md:pb-40 md:pt-40">

        <div className="absolute right-[-100px] top-20 h-80 w-80 rounded-full bg-[#A3B18A]/20 blur-3xl" />

        <div className="relative z-10">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#82936A]" />
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#68715E]">
              Developer / Problem Solver / Builder
            </p>
          </div>

          <h1 className="max-w-6xl text-6xl font-semibold leading-[0.95] tracking-[-0.07em] md:text-[110px]">
            Wellington
            <br />
            Dede<span className="text-[#82936A]">.</span>
          </h1>

          <div className="mt-14 flex flex-col justify-between gap-10 md:flex-row md:items-end">

            <p className="max-w-xl text-lg leading-8 text-[#60645A] md:text-xl">
              Exploring the intersection of technology, creativity and
              problem-solving. Building practical digital solutions while
              growing into a full-stack software developer.
            </p>

            <a
              href="#projects"
              className="group flex w-fit items-center gap-4 border-b border-[#82936A] pb-3 text-sm font-medium"
            >
              EXPLORE MY WORK
              <span className="transition group-hover:translate-x-2">
                ↗
              </span>
            </a>

          </div>
        </div>

        <div className="mt-24 flex flex-wrap gap-3 border-t border-[#C9CDC1] pt-6 text-xs uppercase tracking-[0.18em] text-[#777D6E]">
          <span>Based in Nigeria</span>
          <span>·</span>
          <span>Software Development</span>
          <span>·</span>
          <span>Continuous Learning</span>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="border-t border-[#C9CDC1] px-6 py-28 md:px-16"
      >
        <p className="mb-10 text-xs font-medium uppercase tracking-[0.25em] text-[#82936A]">
          01 / ABOUT
        </p>

        <h2 className="max-w-5xl text-3xl font-medium leading-relaxed tracking-tight md:text-5xl">
          I believe technology is most powerful when it transforms ideas
          into solutions that make a difference.
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2">

          <p className="leading-8 text-[#60645A]">
            My professional background spans science education, logistics
            and business operations. These experiences have shaped my
            approach to responsibility, communication, critical thinking
            and problem-solving.
          </p>

          <p className="leading-8 text-[#60645A]">
            My growing interest in software development has led me into
            programming and application development. I enjoy learning
            through practical projects, experimenting with ideas and
            developing solutions that address real-world problems.
          </p>

        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="bg-[#E3E8DC] px-6 py-28 md:px-16"
      >
        <p className="mb-10 text-xs font-medium uppercase tracking-[0.25em] text-[#687B54]">
          02 / TECHNICAL TOOLKIT
        </p>

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Tools & technologies.
          </h2>

          <p className="max-w-sm text-sm leading-7 text-[#60645A]">
            Technologies I am exploring and applying through learning
            and practical development projects.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="border-t border-[#AEB7A5] pt-6"
            >
              <p className="mb-8 text-xs text-[#82936A]">
                0{index + 1}
              </p>

              <h3 className="mb-7 text-2xl font-semibold">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[#AEB7A5] px-4 py-3 text-sm transition hover:bg-[#354333] hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="px-6 py-28 md:px-16"
      >
        <p className="mb-10 text-xs font-medium uppercase tracking-[0.25em] text-[#82936A]">
          03 / SELECTED WORK
        </p>

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-4xl font-semibold tracking-tight md:text-7xl">
            Ideas into reality.
          </h2>

          <a
            href="https://github.com/WellT-Trades"
            target="_blank"
            rel="noreferrer"
            className="w-fit border-b border-[#82936A] pb-2 text-sm"
          >
            MORE ON GITHUB ↗
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex min-h-[350px] flex-col justify-between border border-[#C9CDC1] bg-white/40 p-7 transition duration-300 hover:border-[#82936A] hover:bg-[#E3E8DC] md:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs tracking-[0.15em] text-[#82936A]">
                    {project.number} / {project.category}
                  </span>

                  <span className="rounded-full border border-[#C9CDC1] px-3 py-2 text-[10px] uppercase tracking-wider text-[#68715E]">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-14 text-3xl font-semibold tracking-tight md:text-4xl">
                  {project.name}
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#60645A]">
                  {project.description}
                </p>
              </div>

              <div className="mt-12">
                <div className="mb-7 flex flex-wrap gap-2">
                  {project.stack.map((technology) => (
                    <span
                      key={technology}
                      className="bg-[#E3E8DC] px-3 py-2 text-xs text-[#485341]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 text-sm font-medium transition group-hover:text-[#687B54]"
                  >
                    EXPLORE PROJECT <span>↗</span>
                  </a>
                ) : (
                  <span className="text-sm font-medium text-[#82936A]">
                    CURRENTLY IN DEVELOPMENT
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="border-t border-[#C9CDC1] px-6 py-28 md:px-16"
      >
        <p className="mb-10 text-xs font-medium uppercase tracking-[0.25em] text-[#82936A]">
          04 / EXPERIENCE
        </p>

        <h2 className="mb-16 text-4xl font-semibold tracking-tight md:text-6xl">
          My professional journey.
        </h2>

        <div className="max-w-5xl">
          {experience.map((job, index) => (
            <article
              key={job.role + job.company}
              className="grid gap-5 border-t border-[#C9CDC1] py-9 md:grid-cols-[80px_1fr_1.5fr]"
            >
              <span className="text-sm text-[#82936A]">
                0{index + 1}
              </span>

              <div>
                <h3 className="text-xl font-semibold">{job.role}</h3>
                <p className="mt-2 text-xs text-[#82936A]">
                  {job.period}
                </p>
              </div>

              <div>
                <p className="font-medium">{job.company}</p>
                <p className="mt-3 text-sm leading-7 text-[#60645A]">
                  {job.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer
        id="contact"
        className="bg-[#171A17] px-6 py-24 text-[#F4F3ED] md:px-16 md:py-32"
      >
        <p className="mb-10 text-xs font-medium uppercase tracking-[0.25em] text-[#A3B18A]">
          05 / CONTACT
        </p>

        <h2 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-8xl">
          Let's create
          <br />
          something
          <br />
          meaningful<span className="text-[#A3B18A]">.</span>
        </h2>

        <p className="mt-10 max-w-xl leading-8 text-[#B8BEB2]">
          Open to opportunities, collaborations and conversations
          around technology, software development and innovation.
        </p>

        <a
          href="mailto:wellingtondede73@gmail.com"
          className="mt-12 inline-flex items-center gap-4 rounded-full bg-[#A3B18A] px-7 py-4 text-sm font-semibold text-[#171A17] transition hover:bg-[#F4F3ED]"
        >
          GET IN TOUCH ↗
        </a>

        <div className="mt-24 flex flex-wrap gap-8 border-t border-[#454B40] pt-8 text-sm text-[#D1D6CA]">
          <a
            href="https://github.com/WellT-Trades"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#A3B18A]"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/wellttrades/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#A3B18A]"
          >
            LinkedIn ↗
          </a>

          <a
            href="mailto:wellingtondede73@gmail.com"
            className="transition hover:text-[#A3B18A]"
          >
            Email ↗
          </a>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-[#454B40] pt-7 text-xs text-[#92998B] md:flex-row">
          <p>© 2026 Wellington Dede. All rights reserved.</p>
          <p>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</p>
        </div>
      </footer>
    </main>
  );
}

export default App;
