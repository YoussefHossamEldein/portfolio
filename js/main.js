// ===========================
//   DATA
// ===========================
const DATA = {
    en: {
        nav: {
            home: "Home", about: "About", skills: "Skills",
            projects: "Projects", experience: "Experience", contact: "Contact"
        },
        hero: {
            greeting: "Hi, I'm",
            name: "Youssef Hossam",
            role: "Backend .NET Developer",
            tagline: "Building scalable systems & high-performance RESTful APIs.",
            cta_projects: "View Projects",
            cta_contact: "Contact Me",
            cta_cv: "View CV",
            stats: [
                { value: "9+",    label: "Projects Built" },
                { value: "3.43",  label: "GPA" },
                { value: "Grade A", label: "Graduation Project" }
            ]
        },
        about: {
            title: "About Me", subtitle: "Who I am",
            bio: "Electronics & Communication Engineering graduate with a strong focus on Backend Software Engineering. Experienced in building scalable systems using C#, .NET, and Entity Framework Core, with a deep understanding of system optimization derived from Embedded Systems development.",
            info: [
                { icon: "📍", text: "Sheikh Zayed, Giza, Egypt" },
                { icon: "🎓", text: "BSc Electronics & Communication Engineering — Misr University for Science and Technology (2019–2024)" },
                { icon: "⭐", text: "GPA: 3.43 | Graduation Project: ADAS Based on V2X — Grade A (Team Leader)" },
                { icon: "🌐", text: "Languages: Arabic (Native) · English (Professional)" },
                { icon: "🪖", text: "Military Service: Completed" }
            ],
            stats: [
                { value: "3.43",    label: "GPA",                        gradient: "linear-gradient(135deg,#0ea5e9,#06b6d4)" },
                { value: "Grade A", label: "Graduation Project",          gradient: "linear-gradient(135deg,#10b981,#14b8a6)" },
                { value: "9+",      label: "Projects Built",              gradient: "linear-gradient(135deg,#f59e0b,#f97316)" },
                { value: "6+",      label: "Certifications & Trainings",  gradient: "linear-gradient(135deg,#3b82f6,#6366f1)" }
            ],
            languages: [
                { lang: "Arabic",  level: "Native" },
                { lang: "English", level: "Professional" }
            ]
        },
        skills: {
            title: "Skills", subtitle: "Technologies I work with",
            categories: [
                { icon: "🖥️", name: "Backend",           items: ["C#", "ASP.NET Core", ".NET MVC", "Web API", "Entity Framework Core", "LINQ", "JWT", "Identity Framework"] },
                { icon: "🗄️", name: "Database",          items: ["SQL Server", "Relational Database Design", "SQL"] },
                { icon: "🎨", name: "Frontend",           items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Angular"] },
                { icon: "☁️", name: "Cloud & DevOps",    items: ["AWS (EC2, S3, IAM)", "Load Balancer", "EBS", "Linux Administration", "CI/CD Basics"] },
                { icon: "🔧", name: "Tools",              items: ["Git", "GitHub", "Postman"] },
                { icon: "⚙️", name: "Embedded Systems",  items: ["Embedded C", "AVR", "ARM", "STM32", "ESP32", "UART", "SPI", "I2C", "CAN", "LIN", "PCB Design"] },
                { icon: "🌐", name: "Networking",         items: ["OSI Model", "Routing & Switching", "CCNA"] }
            ]
        },
        projects: {
            title: "Projects", subtitle: "Things I've built",
            items: [
                items: [
    {
        id: 10,
        featured: true,
        name: "Store Management System",
        icon: "🛒",
        highlight: "ASP.NET Core + Angular + CQRS",
        desc: "Full-stack Store Management System built with ASP.NET Core Web API and Angular. Implements CQRS architecture using MediatR, Entity Framework Core, SQL Server, and RESTful APIs. Features product, category, inventory and stock management with a modern responsive Angular frontend.",
        tech: ["ASP.NET Core", "Angular", "CQRS", "MediatR", "EF Core", "SQL Server"],
        github: "https://github.com/YoussefHossamEldein/StoreManagementSystem",
        demo: "https://store-management-frontend-ib8izelf4.vercel.app/dashboard"
    },

    {
        id: 11,
        featured: true,
        name: "Gym Management System",
        icon: "🏋️",
        highlight: "MVC + N-Tier Architecture",
        desc: "Gym Management System built with ASP.NET Core MVC using N-Tier Architecture. Implements Repository and Service patterns to manage members, trainers, memberships, sessions, schedules and plans using Entity Framework Core and SQL Server.",
        tech: ["ASP.NET Core MVC", "EF Core", "SQL Server", "N-Tier", "Repository Pattern"],
        github: "https://github.com/YoussefHossamEldein/GymManagementSystem",
        demo: null
    },

    {
        id: 1,
        featured: true,
        name: "Bank Management System",
        icon: "🏦",
        highlight: "EF Core + SQL Server",
        desc: "Database-driven banking system with full CRUD operations, Entity Framework Core, and SQL Server integration. Implements OOP principles and relational database design.",
        tech: ["C#", "SQL Server", "EF Core"],
        github: "https://github.com/YoussefHossamEldein/BankManagementSystem",
        demo: null
    },

    {
        id: 2,
        featured: false,
        name: "Library Management System",
        icon: "📚",
        highlight: "OOP Design",
        desc: "Console-based library management system implementing core OOP principles with clean and modular architecture for managing books, members, and borrowing records.",
        tech: ["C#", "OOP"],
        github: "https://github.com/YoussefHossamEldein/LibrarySystem",
        demo: null
    },

    {
        id: 3,
        featured: false,
        name: "Product Management System",
        icon: "📦",
        highlight: "Responsive UI",
        desc: "CRUD application with responsive UI and dynamic product handling. Built with vanilla JavaScript for fast and lightweight performance.",
        tech: ["JavaScript", "HTML", "CSS"],
        github: "https://github.com/YoussefHossamEldein/Product-Management-System",
        demo: null
    },

    {
        id: 4,
        featured: false,
        name: "Omnifood Website",
        icon: "🍔",
        highlight: "100% Responsive",
        desc: "Fully responsive modern landing page for a food delivery service, built with pure HTML/CSS featuring smooth animations and mobile-first design.",
        tech: ["HTML", "CSS"],
        github: "https://github.com/YoussefHossamEldein/Omnifood-",
        demo: null
    },

    {
        id: 5,
        featured: false,
        name: "Vehicle Control System",
        icon: "🚗",
        highlight: "Automotive Embedded",
        desc: "Automotive simulation system implementing embedded control logic for vehicle management with modular C-language architecture.",
        tech: ["C Language"],
        github: "https://github.com/YoussefHossamEldein/-C-Programming-Language-Vehicle-Control-System",
        demo: null
    },

    {
        id: 6,
        featured: false,
        name: "Stopwatch System",
        icon: "⏱️",
        highlight: "Interrupt-based",
        desc: "Interrupt-based timer system using GPIO and ATmega32. Implements accurate timekeeping with 7-segment display output.",
        tech: ["Embedded C", "AVR", "ATmega32"],
        github: "https://github.com/YoussefHossamEldein/Stopwatch_ATmega32",
        demo: null
    },

    {
        id: 7,
        featured: false,
        name: "Fan Controller",
        icon: "🌡️",
        highlight: "ADC & PWM",
        desc: "Temperature-controlled fan system using ADC for temperature sensing and PWM for fan speed control with ATmega32.",
        tech: ["Embedded C", "ATmega32", "ADC", "PWM"],
        github: "https://github.com/YoussefHossamEldein/Fan_Controller_System_ATmega32",
        demo: null
    },

    {
        id: 8,
        featured: false,
        name: "Distance Measuring System",
        icon: "📏",
        highlight: "Ultrasonic Sensor",
        desc: "Ultrasonic sensor integration with LCD display output for real-time distance measurement.",
        tech: ["Embedded Systems"],
        github: "https://github.com/YoussefHossamEldein/DistanceMeasuringSystem_ATmega32",
        demo: null
    },

    {
        id: 9,
        featured: false,
        name: "Door Locker System",
        icon: "🔐",
        highlight: "EEPROM + Keypad",
        desc: "Secure locking system with EEPROM-based password storage and keypad authentication for access control.",
        tech: ["Embedded Systems"],
        github: "https://github.com/YoussefHossamEldein/SmartDoorLockingSystem_ATmega32",
        demo: null
    }
]
            ]
        },
        experience: {
            title: "Experience & Training", subtitle: "My journey",
            items: [
                {
                    role: "Backend Intern", company: "Digital Business Systems – MENA",
                    period: "March 2026 – Present", type: "work",
                    cert: null,
                    points: [
                        "Develop backend services using C#, .NET, and ASP.NET Core Web APIs.",
                        "Design and manage databases using SQL Server and Entity Framework Core.",
                        "Build and test RESTful APIs following best practices.",
                        "Collaborate via Git and GitHub with branch strategies and code reviews."
                    ]
                },
                {
                    role: "Backend .NET Diploma", company: "Route Academy",
                    period: "2025 – Present", type: "training",
                    cert: null,
                    points: [
                        "Comprehensive .NET backend training covering C#, OOP, SOLID, EF Core, ASP.NET Core MVC & Web APIs.",
                        "Hands-on projects building scalable RESTful APIs and database-driven applications."
                    ]
                },
                {
                    role: "AWS Cloud & CI/CD Training", company: "Cloud Native Base Camp",
                    period: "2024", type: "training",
                    cert: null,
                    points: [
                        "Hands-on training with AWS services: EC2, S3, IAM, Load Balancer, EBS.",
                        "Linux administration and CI/CD pipeline basics."
                    ]
                },
                {
                    role: "Embedded Systems Diploma", company: "Edges for Training",
                    period: "2023 – 2024", type: "training",
                    cert: null,
                    points: [
                        "Deep dive into embedded C, AVR/ARM/STM32/ESP32 microcontrollers.",
                        "Communication protocols: UART, SPI, I2C, CAN, LIN. Multiple hands-on projects."
                    ]
                },
                {
                    role: "CCNA Training", company: "WE Egypt",
                    period: "2023", type: "training",
                    cert: null,
                    points: [
                        "OSI model, routing & switching fundamentals, and network configuration basics."
                    ]
                },
                {
                    role: "Web Development", company: "Udacity",
                    period: "2022", type: "training",
                    cert: null,
                    points: [
                        "Frontend web development fundamentals including HTML, CSS, and JavaScript."
                    ]
                }
            ]
        },
        contact: {
            title: "Contact", subtitle: "Let's work together",
            description: "I'm currently open to new opportunities. Feel free to reach out!",
            info: [
                { icon: "✉️", label: "Email",    value: "youssefhossameldeinn@gmail.com", href: "mailto:youssefhossameldeinn@gmail.com" },
                { icon: "📞", label: "Phone",    value: "+20 100 017 7992",                href: "tel:+201000177992" },
                { icon: "📍", label: "Location", value: "Sheikh Zayed, Giza, Egypt",      href: null }
            ]
        },
        footer: { made: "Made with ❤️ by Youssef Hossam", rights: "All rights reserved." }
    }
};

// ===========================
//   STATE
// ===========================
let currentLang  = "en";
let currentTheme = "dark";

function t(path) {
    const keys = path.split(".");
    let val = DATA[currentLang];
    for (const k of keys) { val = val?.[k]; }
    return val;
}

// ===========================
//   THEME
// ===========================
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-btn");
    if (!btn) return;
    btn.innerHTML = theme === "dark"
        ? `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="5"/><path stroke-linecap="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
           </svg>`
        : `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
           </svg>`;
    btn.title = theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
}

function initTheme() {
    applyTheme(currentTheme);
    document.getElementById("theme-btn").addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem("yh_theme", currentTheme);
        applyTheme(currentTheme);
    });
}

// ===========================
//   RENDER FUNCTIONS
// ===========================
function renderNav() {
    const nav = t("nav");
    document.querySelectorAll("[data-nav]").forEach(el => {
        el.textContent = nav[el.dataset.nav];
    });
}

function renderHero() {
    const h = t("hero");
    document.getElementById("hero-greeting").textContent = h.greeting;
    document.getElementById("hero-name").textContent     = h.name;
    document.getElementById("hero-tagline").textContent  = h.tagline;
    document.getElementById("hero-cta-projects").textContent = h.cta_projects;
    document.getElementById("hero-cta-contact").textContent  = h.cta_contact;
    document.getElementById("hero-cta-cv").innerHTML =
        `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
         </svg> ${h.cta_cv}`;

    const roleEl = document.getElementById("hero-role");
    roleEl.textContent = "";
    roleEl.style.borderRight = "2px solid var(--primary-light)";
    let i = 0;
    const fullText = h.role;
    clearInterval(window._typewriterInterval);
    window._typewriterInterval = setInterval(() => {
        roleEl.textContent = fullText.slice(0, ++i);
        if (i >= fullText.length) {
            clearInterval(window._typewriterInterval);
            let blink = true;
            window._blinkInterval = setInterval(() => {
                roleEl.style.borderRight = blink ? "2px solid var(--primary-light)" : "2px solid transparent";
                blink = !blink;
            }, 530);
        }
    }, 60);

    document.getElementById("hero-stats").innerHTML = h.stats.map(s => `
        <div>
          <div class="hero-stat-num">${s.value}</div>
          <div class="hero-stat-label">${s.label}</div>
        </div>
    `).join("");
}

function renderAbout() {
    const a = t("about");
    document.getElementById("about-subtitle").textContent = a.subtitle;
    document.getElementById("about-title").textContent    = a.title;
    document.getElementById("about-bio").textContent      = a.bio;

    document.getElementById("about-info").innerHTML = a.info.map((item, idx) => `
        <div class="about-info-item reveal-left" style="transition-delay:${idx * 0.08}s">
          <span class="about-info-icon">${item.icon}</span>
          <span class="about-info-text">${item.text}</span>
        </div>
    `).join("");

    document.getElementById("about-langs").innerHTML = a.languages.map(l => `
        <div class="lang-chip reveal-pop">
          <span class="lang-chip-name">${l.lang}</span>
          <span class="lang-chip-sep">·</span>
          <span class="lang-chip-level">${l.level}</span>
        </div>
    `).join("");

    document.getElementById("about-stats").innerHTML = a.stats.map((s, i) => `
        <div class="${i < 2 ? 'col-6' : 'col-6'}">
          <div class="stat-card reveal-stat" style="animation-delay:${i * 0.1}s">
            <div class="stat-card-num" style="background:${s.gradient};-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">
              ${s.value}
            </div>
            ${s.sub ? `<div class="stat-card-sub">${s.sub}</div>` : ""}
            <div class="stat-card-label">${s.label}</div>
          </div>
        </div>
    `).join("");
}

function renderSkills() {
    const s = t("skills");
    document.getElementById("skills-subtitle").textContent = s.subtitle;
    document.getElementById("skills-title").textContent    = s.title;
    document.getElementById("skills-grid").innerHTML = s.categories.map((cat, i) => `
        <div class="col-md-6 col-lg-4">
          <div class="skill-card reveal-skill" style="animation-delay:${i * 0.1}s">
            <div class="skill-icon">${cat.icon}</div>
            <div class="skill-name">${cat.name}</div>
            <div class="tags-wrap">
              ${cat.items.map(item => `<span class="tag">${item}</span>`).join("")}
            </div>
          </div>
        </div>
    `).join("");
}

function renderProjects() {
    const p = t("projects");
    document.getElementById("projects-subtitle").textContent = p.subtitle;
    document.getElementById("projects-title").textContent    = p.title;

    const featured = p.items.filter(x => x.featured);
    const rest     = p.items.filter(x => !x.featured);

    const githubSVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>`;

    const demoSVG = `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
    </svg>`;

    const bannerStyles = [
        { bg: "linear-gradient(135deg,#001f3d 0%,#00457c 40%,#012a4a 100%)", dots: "rgba(14,165,233,0.6)",  dots2: "rgba(6,182,212,0.3)" },
        { bg: "linear-gradient(135deg,#0c1a0f 0%,#052e16 40%,#0a2818 100%)", dots: "rgba(16,185,129,0.5)",  dots2: "rgba(52,211,153,0.3)" },
        { bg: "linear-gradient(135deg,#1c1008 0%,#431407 40%,#1f0a00 100%)", dots: "rgba(245,158,11,0.5)",  dots2: "rgba(249,115,22,0.3)" },
        { bg: "linear-gradient(135deg,#0a1628 0%,#0c2461 40%,#071525 100%)", dots: "rgba(59,130,246,0.5)",  dots2: "rgba(99,102,241,0.3)" },
        { bg: "linear-gradient(135deg,#001a2c 0%,#003554 40%,#012a3a 100%)", dots: "rgba(6,182,212,0.5)",   dots2: "rgba(14,165,233,0.3)" },
        { bg: "linear-gradient(135deg,#0f172a 0%,#1e1b4b 40%,#0f0f23 100%)", dots: "rgba(99,102,241,0.5)", dots2: "rgba(139,92,246,0.3)" },
        { bg: "linear-gradient(135deg,#0a2010 0%,#14532d 40%,#052e16 100%)", dots: "rgba(34,197,94,0.5)",   dots2: "rgba(16,185,129,0.3)" },
        { bg: "linear-gradient(135deg,#1a0505 0%,#450a0a 40%,#1c0808 100%)", dots: "rgba(239,68,68,0.5)",   dots2: "rgba(249,115,22,0.3)" },
        { bg: "linear-gradient(135deg,#001f2d 0%,#003554 40%,#012a3a 100%)", dots: "rgba(14,165,233,0.4)",  dots2: "rgba(6,182,212,0.2)" },
    ];

    const makeBanner = (proj, idx) => {
        const style = bannerStyles[idx % bannerStyles.length];
        return `
        <div class="project-card-banner" style="background:${style.bg}">
          <div class="project-card-banner-inner">
            <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.35" viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice">
              <circle cx="60"  cy="30"  r="55" fill="${style.dots}"  style="filter:blur(20px)"/>
              <circle cx="320" cy="90"  r="65" fill="${style.dots2}" style="filter:blur(25px)"/>
              <circle cx="200" cy="60"  r="40" fill="${style.dots}"  style="filter:blur(15px);opacity:0.4"/>
            </svg>
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.62rem;color:rgba(255,255,255,0.12);position:absolute;bottom:8px;left:14px;letter-spacing:0.06em;line-height:1.6">
              ${proj.tech.slice(0, 2).map(t => `<span>${t}</span>`).join(' · ')}
            </div>
          </div>
        </div>`;
    };

    const makeCard = (proj, idx) => `
    <div class="col-md-6 col-lg-4">
      <div class="project-card reveal">
        ${makeBanner(proj, idx)}
        <div class="project-card-body">
          <div class="project-card-top">
            <div class="project-icon">${proj.icon || "📁"}</div>
            <div class="d-flex gap-2 align-items-start" style="padding-top:0.25rem">
              ${proj.demo   ? `<a href="${proj.demo}"   target="_blank" class="proj-icon-btn demo-icon-btn" title="Live Demo">${demoSVG}</a>` : ""}
              ${proj.github ? `<a href="${proj.github}" target="_blank" class="proj-icon-btn"               title="GitHub">${githubSVG}</a>`  : ""}
            </div>
          </div>
          ${proj.highlight ? `<div class="project-highlight">✦ ${proj.highlight}</div>` : ""}
          <div class="project-name">${proj.name}</div>
          <p class="project-desc">${proj.desc}</p>
          <div class="project-tags">
            ${proj.tech.map(tech => `<span class="tag">${tech}</span>`).join("")}
          </div>
          ${proj.demo ? `
            <div class="project-demo-strip">
              <a href="${proj.demo}" target="_blank" class="demo-strip-link">${demoSVG} Live Demo</a>
            </div>` : ""}
        </div>
      </div>
    </div>`;

    document.getElementById("projects-featured").innerHTML = featured.map((p, i) => makeCard(p, i)).join("");

    const restWrap = document.getElementById("projects-rest");
    restWrap.innerHTML = `<div class="row g-4" style="margin-top:1.5rem">${rest.map((p, i) => makeCard(p, featured.length + i)).join("")}</div>`;
    restWrap.style.display = "none";

    const btn = document.getElementById("show-more-btn");
    btn.textContent = `Show ${rest.length} more projects`;
    btn.onclick = () => {
        restWrap.style.display = "block";
        btn.style.display = "none";
        observeReveal();
    };
}

function renderExperience() {
    const e = t("experience");
    document.getElementById("exp-subtitle").textContent = e.subtitle;
    document.getElementById("exp-title").textContent    = e.title;

    const certSVG = `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
    </svg>`;

    document.getElementById("timeline").innerHTML = e.items.map((item, idx) => `
        <div class="timeline-item reveal-timeline" style="animation-delay:${idx * 0.12}s">
          <div class="timeline-dot ${item.type}">${item.type === "work" ? "💼" : "📚"}</div>
          <div class="timeline-content">
            <div class="timeline-header">
              <div>
                <div class="timeline-role">${item.role}</div>
                <div class="timeline-company">${item.company}</div>
              </div>
              <div class="timeline-meta">
                <span class="timeline-period">${item.period}</span>
                <span class="timeline-type ${item.type}">
                  ${item.type === "work" ? "Work" : "Training"}
                </span>
              </div>
            </div>
            <ul class="timeline-points">
              ${item.points.map(point => `<li>${point}</li>`).join("")}
            </ul>
            ${item.cert ? `
            <div class="cert-links">
              <a href="${item.cert}" target="_blank" class="cert-btn">${certSVG} Certificate</a>
            </div>` : ""}
          </div>
        </div>
    `).join("");
}

function renderContact() {
    const c = t("contact");
    document.getElementById("contact-subtitle").textContent    = c.subtitle;
    document.getElementById("contact-title").textContent       = c.title;
    document.getElementById("contact-description").textContent = c.description;

    document.getElementById("contact-info").innerHTML = c.info.map(i => `
        <div class="contact-info-item">
          <div class="contact-icon">${i.icon}</div>
          <div>
            <div class="contact-info-label">${i.label}</div>
            ${i.href
                ? `<a href="${i.href}" class="contact-info-value">${i.value}</a>`
                : `<span class="contact-info-value">${i.value}</span>`}
          </div>
        </div>
    `).join("");

    const cvTitle = document.getElementById("cv-cta-title");
    const cvDesc  = document.getElementById("cv-cta-desc");
    if (cvTitle) cvTitle.textContent = "My Resume";
    if (cvDesc)  cvDesc.textContent  = "Want to know more about my experience and skills? Check out my full CV on Google Drive.";
}

function renderFooter() {
    const f = t("footer");
    document.getElementById("footer-made").textContent   = f.made;
    document.getElementById("footer-year").textContent   = new Date().getFullYear();
    document.getElementById("footer-rights").textContent = f.rights;
}

function renderAll() {
    renderNav();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderExperience();
    renderContact();
    renderFooter();
    observeReveal();
}

// ===========================
//   SCROLL ANIMATIONS
// ===========================
function observeReveal() {
    const allSelectors = ".reveal, .reveal-scale, .reveal-left, .reveal-right, .reveal-pop, .reveal-label, .word-split, .reveal-stat, .reveal-skill, .reveal-timeline";
    const observer = new IntersectionObserver(
        (entries) => entries.forEach(e => {
            if (e.isIntersecting) {
                const parent = e.target.closest('.row, .timeline, #skills-grid');
                if (parent) {
                    const siblings = [...parent.querySelectorAll(':scope > * > [class*="reveal"], :scope > [class*="reveal"]')];
                    const idx = siblings.indexOf(e.target);
                    if (idx > -1) {
                        e.target.style.animationDelay  = `${idx * 0.1}s`;
                        e.target.style.transitionDelay = `${idx * 0.1}s`;
                    }
                }
                e.target.classList.add("visible");
            }
        }),
        { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(`${allSelectors}:not(.visible)`).forEach(el => observer.observe(el));
}

// ===========================
//   NAVBAR
// ===========================
function initNavbar() {
    const navbar   = document.getElementById("navbar");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
        let current = "";
        sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
        navLinks.forEach(l => l.classList.toggle("active", l.dataset.section === current));
    });

    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            document.getElementById(link.dataset.section)?.scrollIntoView({ behavior: "smooth" });
            closeMobileMenu();
        });
    });
}

// ===========================
//   MOBILE MENU
// ===========================
function initMobileMenu() {
    const hamburger  = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("open");
        mobileMenu.classList.toggle("open");
        document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
    });
    document.getElementById("close-menu").addEventListener("click", closeMobileMenu);
}
function closeMobileMenu() {
    document.getElementById("hamburger").classList.remove("open");
    document.getElementById("mobile-menu").classList.remove("open");
    document.body.style.overflow = "";
}

// ===========================
//   INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderAll();
    initNavbar();
    initMobileMenu();
});
