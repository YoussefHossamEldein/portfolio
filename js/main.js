// ===========================
//   DATA
// ===========================
const DATA = {
    en: {
        nav: {
            home: "Home", about: "About", skills: "Skills",
            projects: "Projects", experience: "Experience", certificates: "Certificates", contact: "Contact"
        },
        hero: {
            greeting: "Hi, I'm",
            name: "Youssef Hossam",
            role: "Full Stack .NET Developer",
            tagline: "Building enterprise systems with ASP.NET Core, clean architecture and Angular.",
            cta_projects: "View Projects",
            cta_contact: "Contact Me",
            cta_cv: "View CV",
            stats: [
                { value: "12",    label: "Projects Built" },
                { value: "3.43",  label: "GPA" },
                { value: "Grade A", label: "Graduation Project" }
            ]
        },
        about: {
            title: "About Me", subtitle: "Who I am",
            bio: "Full Stack .NET Developer at Digital Business Systems (DBS MENA), building ERP, Loyalty, POS and Inventory features for an SAP-integrated Retail Management System. I work with ASP.NET Core, Entity Framework Core, SQL Server and Angular, and bring an Electronics & Communication Engineering background with experience in embedded systems.",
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
                { value: "12",      label: "Projects Built",              gradient: "linear-gradient(135deg,#f59e0b,#f97316)" },
                { value: "9",       label: "Certificates",  gradient: "linear-gradient(135deg,#3b82f6,#6366f1)" }
            ],
            languages: [
                { lang: "Arabic",  level: "Native" },
                { lang: "English", level: "Professional" }
            ]
        },
        skills: {
            title: "Skills", subtitle: "Technologies I work with",
            categories: [
                { icon: "🖥️", name: "Backend",           items: ["C#", "ASP.NET Core", ".NET MVC", "Web API", "Entity Framework Core", "LINQ", "JWT", "Identity", "MediatR", "AutoMapper", "FluentValidation"] },
                { icon: "🏗️", name: "System Design & Architecture", items: ["System Design", "Clean / Onion Architecture", "N-Tier", "CQRS", "SOLID", "Design Patterns", "Repository & Unit of Work"] },
                { icon: "🗄️", name: "Database",          items: ["SQL Server", "PostgreSQL", "Redis", "Relational Database Design"] },
                { icon: "🎨", name: "Frontend",           items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Angular", "Micro-Frontends"] },
                { icon: "☁️", name: "Cloud & DevOps",    items: ["AWS (EC2, S3, IAM)", "Load Balancer", "EBS", "Docker", "Linux Administration", "CI/CD Basics"] },
                { icon: "🔧", name: "Tools",              items: ["Git", "GitHub", "Postman", "Swagger"] },
                { icon: "⚙️", name: "Embedded Systems",  items: ["Embedded C", "AVR", "ARM", "STM32", "ESP32", "UART", "SPI", "I2C", "CAN", "LIN", "PCB Design"] },
                { icon: "🌐", name: "Networking",         items: ["OSI Model", "Routing & Switching", "CCNA"] }
            ]
        },
        projects: {
            title: "Projects", subtitle: "Things I've built",
            items: [
                {
                    id: 1,
                    featured: true,
                    name: "E-Commerce Platform",
                    image: "assets/projects/ecommerce-storefront.jpg", page: "projects/ecommerce.html",
                    imageAlt: "E-Commerce Platform: Storefront home page",
                    icon: "🛍️",
                    highlight: "Onion Architecture + Stripe",
                    desc: "Full-stack store with an ASP.NET Core API and an Angular storefront. Uses the Repository, Unit of Work and Specification patterns, Redis baskets, Identity with JWT, and Stripe payments with webhooks.",
                    tech: [
                        "ASP.NET Core 8",
                        "Angular",
                        "EF Core",
                        "SQL Server",
                        "Redis",
                        "Stripe"
                    ],
                    github: "https://github.com/YoussefHossamEldein/E-Commerce_Backend",
                    frontend: "https://github.com/YoussefHossamEldein/ecommerce-frontend",
                    demo: null
                },
                {
                    id: 2,
                    featured: true,
                    name: "Store Management System",
                    image: "assets/projects/store-api.jpg", page: "projects/store.html",
                    imageAlt: "Store Management System: Swagger view of the Store API endpoints",
                    icon: "🛒",
                    highlight: "CQRS + Angular Signals",
                    desc: "Full-stack system for managing products, customers and orders. The API applies CQRS with MediatR, JWT authentication and PostgreSQL, and is containerized with Docker. The Angular dashboard uses signals and route guards.",
                    tech: [
                        "ASP.NET Core 9",
                        "Angular",
                        "CQRS",
                        "MediatR",
                        "PostgreSQL",
                        "Docker"
                    ],
                    github: "https://github.com/YoussefHossamEldein/StoreBackendPreFinal",
                    frontend: "https://github.com/YoussefHossamEldein/StoreManagementFrontend",
                    demo: null
                },
                {
                    id: 3,
                    featured: true,
                    name: "Gym Management System",
                    image: "assets/projects/gym-sessions.jpg", page: "projects/gym.html",
                    imageAlt: "Gym Management System: Training sessions page",
                    icon: "🏋️",
                    highlight: "MVC + N-Tier Architecture",
                    desc: "ASP.NET Core MVC application for managing members, trainers, plans and sessions, with role-based authorization, an analytics view, and the Repository and Unit of Work patterns.",
                    tech: [
                        "ASP.NET Core MVC",
                        "EF Core",
                        "SQL Server",
                        "Identity",
                        "AutoMapper"
                    ],
                    github: "https://github.com/YoussefHossamEldein/GymManagementSystem",
                    frontend: null,
                    demo: "http://gymwebapplicaiton.runasp.net/"
                },
                {
                    id: 4,
                    featured: false,
                    name: "Bank Management System",
                    image: "assets/projects/bank-console.jpg", page: "projects/bank.html",
                    imageAlt: "Bank Management System: Console screens for adding a customer and opening an account",
                    icon: "🏦",
                    highlight: "EF Core + SQL Server",
                    desc: "Console banking application for managing customers, accounts and account status on a relational EF Core data model.",
                    tech: [
                        "C#",
                        "SQL Server",
                        "EF Core"
                    ],
                    github: "https://github.com/YoussefHossamEldein/BankManagementSystem",
                    frontend: null,
                    demo: null
                },
                {
                    id: 5,
                    featured: false,
                    name: "Library Management System",
                    icon: "📚",
                    highlight: "OOP Design",
                    desc: "Console-based library system applying core OOP principles to manage books, members and borrowing records.",
                    tech: [
                        "C#",
                        "OOP"
                    ],
                    github: "https://github.com/YoussefHossamEldein/LibrarySystem",
                    frontend: null,
                    demo: null
                },
                {
                    id: 6,
                    featured: false,
                    name: "Product Management System",
                    icon: "📦",
                    highlight: "Vanilla JavaScript",
                    desc: "CRUD application with a responsive UI and dynamic product handling, built with vanilla JavaScript.",
                    tech: [
                        "JavaScript",
                        "HTML",
                        "CSS"
                    ],
                    github: "https://github.com/YoussefHossamEldein/Product-Management-System",
                    frontend: null,
                    demo: null
                },
                {
                    id: 7,
                    featured: false,
                    name: "Omnifood Website",
                    icon: "🍔",
                    highlight: "Responsive Design",
                    desc: "Responsive landing page for a food delivery service, built with HTML and CSS.",
                    tech: [
                        "HTML",
                        "CSS"
                    ],
                    github: "https://github.com/YoussefHossamEldein/Omnifood-",
                    frontend: null,
                    demo: null
                },
                {
                    id: 8,
                    featured: false,
                    name: "Vehicle Control System",
                    icon: "🚗",
                    highlight: "Automotive Embedded",
                    desc: "Simulation of vehicle control logic based on engine state and sensor readings, written in C.",
                    tech: [
                        "C"
                    ],
                    github: "https://github.com/YoussefHossamEldein/-C-Programming-Language-Vehicle-Control-System",
                    frontend: null,
                    demo: null
                },
                {
                    id: 9,
                    featured: false,
                    name: "Stopwatch System",
                    icon: "⏱️",
                    highlight: "Interrupt-based",
                    desc: "Interrupt-driven stopwatch on ATmega32 with a 7-segment display.",
                    tech: [
                        "Embedded C",
                        "AVR",
                        "ATmega32"
                    ],
                    github: "https://github.com/YoussefHossamEldein/Stopwatch_ATmega32",
                    frontend: null,
                    demo: null
                },
                {
                    id: 10,
                    featured: false,
                    name: "Fan Controller",
                    icon: "🌡️",
                    highlight: "ADC & PWM",
                    desc: "Temperature-controlled fan using ADC for sensing and PWM for speed control on ATmega32.",
                    tech: [
                        "Embedded C",
                        "ATmega32",
                        "ADC",
                        "PWM"
                    ],
                    github: "https://github.com/YoussefHossamEldein/Fan_Control_System_ATmega32",
                    frontend: null,
                    demo: null
                },
                {
                    id: 11,
                    featured: false,
                    name: "Distance Measuring System",
                    icon: "📏",
                    highlight: "Ultrasonic Sensor",
                    desc: "Measures distance with an ultrasonic sensor and shows it on an LCD.",
                    tech: [
                        "Embedded C",
                        "ATmega32"
                    ],
                    github: "https://github.com/YoussefHossamEldein/DistanceMeasuringSystem_ATmega32",
                    frontend: null,
                    demo: null
                },
                {
                    id: 12,
                    featured: false,
                    name: "Door Locker System",
                    icon: "🔐",
                    highlight: "EEPROM + Keypad",
                    desc: "Door lock using two ATmega32 microcontrollers, keypad entry and an EEPROM-stored password.",
                    tech: [
                        "Embedded C",
                        "ATmega32",
                        "EEPROM"
                    ],
                    github: "https://github.com/YoussefHossamEldein/SmartDoorLockingSystem_Atmega32",
                    frontend: null,
                    demo: null
                }
            ]
        },
        experience: {
            title: "Experience & Training", subtitle: "My journey",
            items: [
                {
                    role: "Full Stack Engineer (.NET & Angular)",
                    company: "Digital Business Systems – DBS MENA",
                    period: "Jul 2026 – Present",
                    type: "work",
                    cert: null,
                    points: [
                        "Develop an enterprise Retail Management System integrated with SAP, using .NET, CQRS and Angular micro-frontends.",
                        "ERP: purchase orders, goods receipts and vendor invoices, from API to Angular screens.",
                        "Loyalty: customer tiers, coupons, product categories, material groups, bulk import and export, and points redemption.",
                        "POS: warranty management, plus fixes across online orders, cash clearances, incentives and promotions.",
                        "Inventory and Authorization: bulk QR codes, stock and expiry count improvements, and department user assignment."
                    ]
                },
                {
                    role: "Full Stack .NET Developer Intern",
                    company: "Digital Business Systems – DBS MENA",
                    period: "Apr 2026 – Jul 2026",
                    type: "work",
                    cert: "https://drive.google.com/file/d/1Px4t6LvVJMErPvaXgT-Z6xaMfQxoWi_K/view",
                    points: [
                        "Developed backend services and RESTful APIs with C# and ASP.NET Core, using SQL Server and Entity Framework Core.",
                        "Collaborated through Git with branching strategies and code reviews."
                    ]
                },
                {
                    role: "Back-End .NET Diploma — Top Achiever",
                    company: "Route Academy",
                    period: "Nov 2025 – Jul 2026",
                    type: "training",
                    cert: "https://drive.google.com/file/d/1AYR0TPtHvM8CgaKkDc8_8gTpysmNH91d/view",
                    points: [
                        "Covered C#, OOP, SOLID, EF Core, ASP.NET Core MVC and Web APIs through hands-on projects."
                    ]
                },
                {
                    role: "AWS DevOps Training",
                    company: "Cloud Native Base Camp",
                    period: "Jan 2026 – Mar 2026",
                    type: "training",
                    cert: "https://drive.google.com/file/d/18sA1_liwRBGLepN1B7gA5GnHMRo6OAju/view",
                    points: [
                        "Hands-on training with EC2, S3, IAM, Load Balancer and EBS, plus Linux administration and CI/CD basics."
                    ]
                },
                {
                    role: "Embedded Systems Diploma",
                    company: "Edges for Training",
                    period: "Jun 2023 – Nov 2023",
                    type: "training",
                    cert: "https://drive.google.com/file/d/1eYXPQ8Sr9ofYG5KoCAM64YXN_woICgnT/view",
                    points: [
                        "Embedded C, AVR and ARM microcontrollers, and the UART, SPI, I2C, CAN and LIN protocols."
                    ]
                },
                {
                    role: "CCNA Training",
                    company: "Telecom Egypt (WE)",
                    period: "Jul 2022",
                    type: "training",
                    cert: "https://drive.google.com/file/d/1Z73clBy5OrL_IQ2QICBB5UUp4V5qMlER/view",
                    points: [
                        "Introduction to Networks, and Switching, Routing and Wireless Essentials."
                    ]
                },
                {
                    role: "Web Development",
                    company: "Udacity",
                    period: "Jul 2022 – Sep 2022",
                    type: "training",
                    cert: null,
                    points: [
                        "Frontend fundamentals with HTML, CSS and JavaScript."
                    ]
                }
            ]
        },
        certificates: {
            title: "Certificates", subtitle: "Verified learning",
            items: [
                {
                    name: "Back-End .NET Core Diploma — Top Achiever",
                    issuer: "Route Academy",
                    date: "Aug 2026",
                    img: "assets/certificates/route.jpg",
                    url: "https://drive.google.com/file/d/1AYR0TPtHvM8CgaKkDc8_8gTpysmNH91d/view"
                },
                {
                    name: "Full Stack Developer Internship",
                    issuer: "Digital Business Systems (DBS MENA)",
                    date: "Jul 2026",
                    img: "assets/certificates/dbs.jpg",
                    url: "https://drive.google.com/file/d/1Px4t6LvVJMErPvaXgT-Z6xaMfQxoWi_K/view"
                },
                {
                    name: "AWS DevOps",
                    issuer: "Cloud Native Base Camp",
                    date: "Mar 2026",
                    img: "assets/certificates/aws.jpg",
                    url: "https://drive.google.com/file/d/18sA1_liwRBGLepN1B7gA5GnHMRo6OAju/view"
                },
                {
                    name: "Building Responsive Real-World Websites with HTML and CSS",
                    issuer: "Udemy",
                    date: "Jan 2026",
                    img: null,
                    url: "https://www.udemy.com/certificate/UC-93d7c497-92ae-46c3-afe8-32bd0f096126/"
                },
                {
                    name: "Red Hat System Administration I",
                    issuer: "Mahara-Tech (ITI)",
                    date: "Oct 2025",
                    img: "assets/certificates/redhat.jpg",
                    url: "https://drive.google.com/file/d/1NPR7yd3DdyoCN2qA1XbiYpMRP3W0e4qY/view"
                },
                {
                    name: "Standard Embedded Systems Diploma",
                    issuer: "Edges for Training",
                    date: "Oct 2023",
                    img: "assets/certificates/embedded.jpg",
                    url: "https://drive.google.com/file/d/1eYXPQ8Sr9ofYG5KoCAM64YXN_woICgnT/view"
                },
                {
                    name: "CCNA v7 Training — ITN & SRWE",
                    issuer: "Telecom Egypt",
                    date: "Jul 2022",
                    img: "assets/certificates/ccna.jpg",
                    url: "https://drive.google.com/file/d/1Z73clBy5OrL_IQ2QICBB5UUp4V5qMlER/view"
                },
                {
                    name: "PCB Design in Altium & CNC Fabrication",
                    issuer: "AMIT Learning",
                    date: "Jul 2021",
                    img: "assets/certificates/pcb.jpg",
                    url: "https://drive.google.com/file/d/1xSimC1wv2nPNn_tCHcGofx35Io--WeAr/view"
                },
                {
                    name: "Introduction to Software Testing",
                    issuer: "Mahara-Tech (ITI)",
                    date: "",
                    img: "assets/certificates/testing.jpg",
                    url: "https://drive.google.com/file/d/1ZHo0dtrp2qpaHpl1wIXMXzMXjlbce7iI/view"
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
        if (proj.image) return `
        <a class="project-card-banner project-card-shot" href="${proj.page}">
          <img src="${proj.image}" alt="${proj.imageAlt}" loading="lazy">
        </a>`;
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
              ${proj.github ? `<a href="${proj.github}" target="_blank" class="proj-icon-btn"               title="${proj.frontend ? "Backend on GitHub" : "GitHub"}">${githubSVG}</a>`  : ""}
            </div>
          </div>
          ${proj.highlight ? `<div class="project-highlight">✦ ${proj.highlight}</div>` : ""}
          <div class="project-name">${proj.name}</div>
          <p class="project-desc">${proj.desc}</p>
          <div class="project-tags">
            ${proj.tech.map(tech => `<span class="tag">${tech}</span>`).join("")}
          </div>
          <div class="project-demo-strip">
            <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="demo-strip-link">${githubSVG} ${proj.frontend ? "Backend" : "Source Code"}</a>
            ${proj.frontend ? `<a href="${proj.frontend}" target="_blank" rel="noopener noreferrer" class="demo-strip-link">${githubSVG} Frontend</a>` : ""}
            ${proj.demo ? `<a href="${proj.demo}" target="_blank" rel="noopener noreferrer" class="demo-strip-link">${demoSVG} Live Demo</a>` : ""}
          </div>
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

function renderCertificates() {
    const c = t("certificates");
    document.getElementById("certs-subtitle").textContent = c.subtitle;
    document.getElementById("certs-title").textContent    = c.title;
    document.getElementById("certs-grid").innerHTML = c.items.map(cert => `
        <div class="col-md-6 col-lg-4">
          <a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="cert-card reveal">
            <div class="cert-card-media">
              ${cert.img
                ? `<img src="${cert.img}" alt="${cert.name} certificate" loading="lazy" />`
                : `<span class="cert-card-placeholder">${cert.issuer}</span>`}
            </div>
            <div class="cert-card-body">
              <div class="cert-card-name">${cert.name}</div>
              <div class="cert-card-issuer">${cert.issuer}</div>
              <div class="cert-card-foot">
                <span>${cert.date}</span>
                <span class="cert-card-view">View certificate →</span>
              </div>
            </div>
          </a>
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
    if (cvDesc)  cvDesc.textContent  = "Want to know more about my experience and skills? Check out my full CV.";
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
    renderCertificates();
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
