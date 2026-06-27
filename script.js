/* ===========================================================
   Keegan Wooding Portfolio interactions
   =========================================================== */

/* ---------- DATA (edit these to update the site) ---------- */

// Tech-logo helper: uses Simple Icons CDN (reliable inline SVG logos)
const icon = (slug, color) => `https://cdn.simpleicons.org/${slug}/${color || "9aa3b6"}`;

const SKILLS = {
  Languages: [
    { name: "Python", slug: "python", color: "3776AB" },
    { name: "Java", slug: "openjdk", color: "ea2d2e" },
    { name: "SQL", slug: "postgresql", color: "4169E1" },
    { name: "TypeScript", slug: "typescript", color: "3178C6" },
    { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  ],
  Technical: [
    { name: "React", slug: "react", color: "61DAFB" },
    { name: "Spring Boot", slug: "springboot", color: "6DB33F" },
    { name: "FastAPI", slug: "fastapi", color: "009688" },
    { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
    { name: "MongoDB", slug: "mongodb", color: "47A248" },
    { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
    { name: "Docker", slug: "docker", color: "2496ED" },
    { name: "Kubernetes", slug: "kubernetes", color: "326CE5" },
    { name: "Redis", slug: "redis", color: "FF4438" },
    { name: "Apache Hadoop", slug: "apachehadoop", color: "66CCFF" },
    { name: "AWS", slug: "amazonwebservices", color: "FF9900" },
    { name: "Tailwind", slug: "tailwindcss", color: "06B6D4" },
    { name: "Vercel", slug: "vercel", color: "ffffff" },
  ],
  Strengths: [
    { name: "API Integration" },
    { name: "Database Management" },
    { name: "Distributed Computing" },
    { name: "ETL Pipelines" },
    { name: "Teamwork" },
    { name: "Problem Solving" },
  ],
};

const EXPERIENCE = [
  {
    role: "Software Engineering Co-op",
    company: "Case Medical",
    date: "Feb 2026 – May 2026",
    logo: "assets/case-medical.png",
    initials: "CM",
    points: [
      "Built a FastAPI middleware with SQLAlchemy to poll a SuiteCRM MySQL database and sync accounts, contacts, and leads to ActiveCampaign via REST API wrappers.",
      "Implemented automated contact filtering with job-title matching, email validation, and deduplication for clean data migration between systems.",
      "Scheduled daily polling jobs via Windows Task Scheduler to handle creation, updates, and deletion of records across CRM and marketing platforms.",
    ],
  },
  {
    role: "Backend Software Engineering Intern",
    company: "Springer Capital",
    date: "Jun 2025 – Sep 2025",
    logo: "assets/springer-capital.png",
    initials: "SC",
    points: [
      "Developed backend workflows in Python to extract user and account data from Google Workspace APIs.",
      "Built and optimized ETL pipelines using DLT to process large datasets.",
      "Designed and maintained PostgreSQL database schemas, ensuring accurate and scalable data storage.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Real-Time Chat Server",
    desc: "Horizontally-scalable, real-time chat backend in Spring Boot (Java 21) with STOMP over WebSockets, JWT auth (BCrypt, role-based access), and PostgreSQL via JPA/Flyway. Scaled out statelessly using Redis pub/sub for cross-instance messaging, presence tracking, and rate limiting. Containerized with multi-stage Docker builds behind an Nginx load balancer, deployed to Kubernetes (minikube) with self-healing and autoscaling, plus AWS fundamentals (ECR, ECS, IAM, Lambda, CloudWatch) practiced via LocalStack.",
    tags: ["Spring Boot", "WebSockets", "Redis", "Kubernetes", "Docker"],
    github: "https://github.com/kwooding/SpringBoot_Chat",
    demo: "",
    logo: { slug: "kubernetes", color: "326CE5" },
    grad: "linear-gradient(135deg, #0d1a33, #16233f)",
  },
  {
    title: "Swim Training SaaS Platform",
    desc: "Full-stack training platform with a React (Vite, Tailwind) frontend, Spring Boot (Java 21) REST API, MongoDB, and JWT auth via Spring Security. Containerized with multi-stage Docker builds and deployed via CI/CD on Render + MongoDB Atlas.",
    tags: ["React", "Spring Boot", "MongoDB", "Docker", "Render"],
    github: "https://github.com/kwooding",
    demo: "",
    logo: { slug: "springboot", color: "6DB33F" },
    grad: "linear-gradient(135deg, #0c2a14, #16331c)",
  },
  {
    title: "ATS App",
    desc: "Job-application tracker for applicants built with TypeScript, React, and Node.js. Features user authentication, AI assistance on documents, external API integrations, and inter-user communication backed by CRUD APIs over MongoDB.",
    tags: ["TypeScript", "React", "Node.js", "MongoDB", "Vercel"],
    github: "https://github.com/kwooding",
    demo: "",
    logo: { slug: "react", color: "61DAFB" },
    grad: "linear-gradient(135deg, #07212e, #0e2c3a)",
  },
  {
    title: "Hadoop MapReduce",
    desc: "Deployed a 4-node Hadoop cluster on AWS EC2 (Ubuntu) with HDFS, YARN, and SSH key auth. Wrote a Java MapReduce job processing 568,000 Amazon reviews to find the top 30 words, using a combiner to cut shuffle data 10×.",
    tags: ["Java", "Hadoop", "AWS EC2", "HDFS", "YARN"],
    github: "https://github.com/kwooding",
    demo: "",
    logo: { slug: "apachehadoop", color: "66CCFF" },
    grad: "linear-gradient(135deg, #2a1407, #331c0e)",
  },
];

/* ---------- RENDER ---------- */

function renderSkills() {
  const groups = document.querySelectorAll(".skills__group");
  const keys = Object.keys(SKILLS);
  groups.forEach((group, i) => {
    const chips = group.querySelector(".chips");
    SKILLS[keys[i]].forEach((s) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      if (s.slug) {
        chip.innerHTML = `<img src="${icon(s.slug, s.color)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'chip__dot'}))"/><span>${s.name}</span>`;
      } else {
        chip.innerHTML = `<span class="chip__dot"></span><span>${s.name}</span>`;
      }
      chips.appendChild(chip);
    });
  });
}

function renderExperience() {
  const wrap = document.getElementById("timeline");
  EXPERIENCE.forEach((e) => {
    const item = document.createElement("article");
    item.className = "timeline__item reveal";
    const logoImg = e.logo
      ? `<img src="${e.logo}" alt="${e.company} logo" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${e.initials}'}))"/>`
      : `<span>${e.initials}</span>`;
    item.innerHTML = `
      <div class="timeline__logo">${logoImg}</div>
      <div class="timeline__body">
        <div class="timeline__top">
          <div>
            <div class="timeline__role">${e.role}</div>
            <div class="timeline__company">${e.company}</div>
          </div>
          <div class="timeline__date">${e.date}</div>
        </div>
        <ul class="timeline__list">${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>`;
    wrap.appendChild(item);
  });
}

const githubIcon = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.44 9.63 8.21 11.19.6.11.82-.25.82-.56 0-.28-.01-1.02-.02-2-3.34.71-4.04-1.58-4.04-1.58-.55-1.37-1.34-1.74-1.34-1.74-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.22 1.84 1.22 1.07 1.8 2.81 1.28 3.5.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.84 0-1.29.47-2.34 1.23-3.17-.12-.3-.53-1.51.12-3.15 0 0 1-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.28-1.53 3.29-1.21 3.29-1.21.65 1.64.24 2.85.12 3.15.77.83 1.23 1.88 1.23 3.17 0 4.54-2.81 5.53-5.49 5.83.43.36.81 1.09.81 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.83.56C20.57 21.91 24 17.5 24 12.29 24 5.78 18.63.5 12 .5z"/></svg>`;
const linkIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  PROJECTS.forEach((p) => {
    const card = document.createElement("article");
    card.className = "project reveal";
    const demoLink = p.demo
      ? `<a href="${p.demo}" target="_blank" rel="noopener">${linkIcon} Live Demo</a>`
      : "";
    card.innerHTML = `
      <div class="project__media" style="background:${p.grad}">
        <img class="logo" src="${icon(p.logo.slug, p.logo.color)}" alt="${p.title} framework" loading="lazy"/>
      </div>
      <div class="project__body">
        <h3 class="project__title">${p.title}</h3>
        <p class="project__desc">${p.desc}</p>
        <div class="project__tags">${p.tags.map((t) => `<span class="project__tag">${t}</span>`).join("")}</div>
        <div class="project__links">
          <a href="${p.github}" target="_blank" rel="noopener">${githubIcon} GitHub</a>
          ${demoLink}
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

/* ---------- SPOTLIGHT (cursor follow) ---------- */
const spotlight = document.getElementById("spotlight");
let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let tx = mx, ty = my;

window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });

/* ---------- PROXIMITY GLOW ---------- */
// Each pointer move, update nearby cards with cursor offset + nearness factor.
const proxCards = () => document.querySelectorAll("[data-proximity] .prox-card, [data-proximity] .timeline__item, [data-proximity] .project, [data-proximity] .chip");

let cardCache = [];
function refreshCardCache() {
  cardCache = Array.from(proxCards()).map((el) => ({ el }));
}

function updateProximity(px, py) {
  const RANGE = 360; // px radius of influence
  for (const { el } of cardCache) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    // nearest point on the card to cursor (for the glow position)
    const gx = Math.max(r.left, Math.min(px, r.right)) - r.left;
    const gy = Math.max(r.top, Math.min(py, r.bottom)) - r.top;
    const dx = px - cx, dy = py - cy;
    const dist = Math.hypot(dx, dy);
    const prox = Math.max(0, 1 - dist / RANGE);
    el.style.setProperty("--gx", gx + "px");
    el.style.setProperty("--gy", gy + "px");
    el.style.setProperty("--prox", prox.toFixed(3));
    // gentle lift + scale for the very nearest cards
    if (prox > 0.55) {
      const lift = (prox - 0.55) * 14;
      el.style.transform = `translateY(${-lift}px)`;
    } else if (el.style.transform) {
      el.style.transform = "";
    }
  }
}

/* ---------- MAGNETIC ELEMENTS ---------- */
const magnets = () => document.querySelectorAll(".magnetic");
document.addEventListener("pointermove", (e) => {
  magnets().forEach((m) => {
    const r = m.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist < 90) {
      m.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
    } else {
      m.style.transform = "";
    }
  });
});

/* ---------- ANIMATION LOOP ---------- */
function loop() {
  // smooth spotlight follow
  mx += (tx - mx) * 0.12;
  my += (ty - my) * 0.12;
  spotlight.style.setProperty("--mx", mx + "px");
  spotlight.style.setProperty("--my", my + "px");
  updateProximity(tx, ty);
  requestAnimationFrame(loop);
}

/* ---------- REVEAL ON SCROLL ---------- */
function initReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

/* ---------- NAV SCROLL STATE ---------- */
function initNav() {
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- INIT ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
renderSkills();
renderExperience();
renderProjects();
initReveal();
initNav();
refreshCardCache();
window.addEventListener("resize", refreshCardCache);
// recache once images/layout settle
setTimeout(refreshCardCache, 600);
requestAnimationFrame(loop);
