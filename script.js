(() => {
    "use strict";

    // =========================================================
    // 1. PROJECT DETAILS DATA (synced with .text resume)
    // =========================================================
    const PROJECTS = {
        "task-tracker": {
            kicker: "Full-Stack MERN · Cognifyz Internship Deliverable",
            title: "Task Tracker — Modern Productivity Dashboard",
            date: "July 2026 – Aug 2026",
            description:
                "A full-stack productivity dashboard developed and deployed independently during the Web Development Internship at Cognifyz IT Solutions Pvt. Ltd. Built with the MERN stack and RESTful APIs for persistent, responsive task management.",
            highlights: [
                "Developed and deployed a full-stack Task Tracker application using MongoDB, Express.js, React.js, and Node.js.",
                "Implemented complete CRUD operations via RESTful APIs for creating, updating, filtering, organizing, and tracking tasks.",
                "Built a responsive React frontend with dynamic UI components, KPI summary counters, and progress tracking.",
                "Integrated persistent MongoDB storage with clean modular coding and debugging practices.",
                "Independently owned the project end-to-end, ensuring reliability and clean UX across devices."
            ],
            stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "JavaScript", "HTML", "CSS"],
            liveUrl: "https://task-tracker-five-green.vercel.app/",
            repoUrl: "https://github.com/Nasirhussain4/task-tracker-mern"
        },
        "train-reservation": {
            kicker: "Frontend Engineering · React Application",
            title: "Train Reservation System",
            date: "Jan 2026 – Mar 2026",
            description:
                "A full-featured Train Reservation System built with React.js and JavaScript, delivering realistic ticket booking, cancellation, PNR-based status search, and automated waiting-list seat promotion.",
            highlights: [
                "Supports end-to-end ticket booking, cancellation, and PNR-based search with real-time status updates.",
                "Engineered real-time seat allocation and waiting-list management with automatic seat confirmation and promotion upon ticket cancellation.",
                "Built a responsive, component-based architecture using reusable React components and structured form validation for smooth booking workflows."
            ],
            stack: ["React.js", "JavaScript", "HTML", "CSS", "State Management", "Form Validation"],
            liveUrl: "https://railway-reservation-ten.vercel.app",
            repoUrl: "https://github.com/Nasirhussain4/Train-reservation-system"
        }
    };

    // =========================================================
    // 2. HELPERS
    // =========================================================
    const toastEl = document.getElementById("toast");
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove("show");
        }, 2600);
    }

    // =========================================================
    // 3. THEME TOGGLE (Light / Dark with persistence)
    // =========================================================
    const themeToggle = document.getElementById("themeToggle");
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("nasir-portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
        root.setAttribute("data-theme", savedTheme);
    }

    themeToggle?.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", nextTheme);
        localStorage.setItem("nasir-portfolio-theme", nextTheme);
        showToast(nextTheme === "dark" ? "Dark theme enabled" : "Light theme enabled");
    });

    // =========================================================
    // 4. MOBILE NAVIGATION
    // =========================================================
    const hamburger = document.getElementById("hamburger");
    const navLinksWrap = document.getElementById("navLinks");
    const navLinks = document.querySelectorAll(".nav-link");

    function closeMenu() {
        hamburger?.classList.remove("open");
        navLinksWrap?.classList.remove("open");
        hamburger?.setAttribute("aria-expanded", "false");
    }

    hamburger?.addEventListener("click", () => {
        const isOpen = navLinksWrap.classList.toggle("open");
        hamburger.classList.toggle("open", isOpen);
        hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // =========================================================
    // 5. SCROLL PROGRESS, NAVBAR STATE, ACTIVE LINK & BACK-TO-TOP
    // =========================================================
    const navbar = document.getElementById("navbar");
    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    const sections = document.querySelectorAll("main section[id]");

    function onScroll() {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (scrollProgress && docHeight > 0) {
            const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
            scrollProgress.style.width = `${pct}%`;
        }

        navbar?.classList.toggle("scrolled", scrollY > 24);
        backToTop?.classList.toggle("visible", scrollY > 420);

        let activeId = "home";
        sections.forEach((sec) => {
            const top = sec.offsetTop - 130;
            if (scrollY >= top) {
                activeId = sec.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backToTop?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // =========================================================
    // 6. TIME-BASED GREETING
    // =========================================================
    const greetingEl = document.getElementById("greetingText");
    if (greetingEl) {
        const hour = new Date().getHours();
        const greet = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
        greetingEl.textContent = `${greet}, I'm`;
    }

    // =========================================================
    // 7. TYPING ROLE ROTATOR
    // =========================================================
    const typedRole = document.getElementById("typedRole");
    const roles = [
        "Software Engineer",
        "Full-Stack Developer",
        "MERN Stack Developer",
        "DSA Problem Solver"
    ];

    if (typedRole) {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) {
            typedRole.textContent = roles[0];
        } else {
            let roleIdx = 0;
            let charIdx = roles[0].length;
            let deleting = true;

            function tick() {
                const current = roles[roleIdx];
                if (deleting) {
                    charIdx--;
                    typedRole.textContent = current.slice(0, charIdx);
                    if (charIdx === 0) {
                        deleting = false;
                        roleIdx = (roleIdx + 1) % roles.length;
                        setTimeout(tick, 320);
                        return;
                    }
                    setTimeout(tick, 42);
                } else {
                    charIdx++;
                    typedRole.textContent = current.slice(0, charIdx);
                    if (charIdx === current.length) {
                        deleting = true;
                        setTimeout(tick, 1800);
                        return;
                    }
                    setTimeout(tick, 75);
                }
            }

            setTimeout(tick, 1800);
        }
    }

    // =========================================================
    // 8. SCROLL REVEAL & COUNTER ANIMATION
    // =========================================================
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("in-view"));
    }

    const counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const target = parseFloat(el.dataset.count);
                    const decimals = parseInt(el.dataset.decimals || "0", 10);
                    const suffix = el.dataset.suffix || "";
                    const duration = 1100;
                    const start = performance.now();

                    function frame(now) {
                        const progress = Math.min(1, (now - start) / duration);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const value = target * eased;
                        el.textContent = `${value.toFixed(decimals)}${suffix}`;
                        if (progress < 1) {
                            requestAnimationFrame(frame);
                        } else {
                            el.textContent = `${target.toFixed(decimals)}${suffix}`;
                        }
                    }

                    requestAnimationFrame(frame);
                    obs.unobserve(el);
                });
            },
            { threshold: 0.4 }
        );
        counters.forEach((el) => counterObserver.observe(el));
    }

    // =========================================================
    // 9. FILTER TABS (SKILLS & PROJECTS)
    // =========================================================
    function setupFilter(buttonAttr, itemAttr) {
        const buttons = document.querySelectorAll(`[${buttonAttr}]`);
        const items = document.querySelectorAll(`[${itemAttr}]`);

        buttons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const value = btn.getAttribute(buttonAttr);
                buttons.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle("active", active);
                    b.setAttribute("aria-selected", String(active));
                });

                items.forEach((item) => {
                    const match = value === "all" || item.getAttribute(itemAttr) === value;
                    item.classList.toggle("hidden-item", !match);
                    if (match) {
                        item.classList.add("in-view");
                    }
                });
            });
        });
    }

    setupFilter("data-skill-filter", "data-skill-cat");
    setupFilter("data-project-filter", "data-project-cat");

    // =========================================================
    // 10. COPY TO CLIPBOARD
    // =========================================================
    document.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const text = btn.getAttribute("data-copy");
            try {
                await navigator.clipboard.writeText(text);
                showToast(`Copied: ${text}`);
            } catch {
                // Fallback for non-secure local file contexts
                const ta = document.createElement("textarea");
                ta.value = text;
                ta.style.position = "fixed";
                ta.style.opacity = "0";
                document.body.appendChild(ta);
                ta.select();
                document.execCommand("copy");
                ta.remove();
                showToast(`Copied: ${text}`);
            }
        });
    });

    // =========================================================
    // 11. CONTACT FORM (opens pre-filled email draft)
    // =========================================================
    const contactForm = document.getElementById("contactForm");
    contactForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        const nameInput = document.getElementById("senderName");
        const emailInput = document.getElementById("senderEmail");
        const msgInput = document.getElementById("senderMessage");

        const fields = [nameInput, emailInput, msgInput];
        let valid = true;

        fields.forEach((field) => {
            const empty = !field.value.trim();
            const badEmail = field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
            const invalid = empty || badEmail;
            field.classList.toggle("invalid", invalid);
            if (invalid) valid = false;
        });

        if (!valid) {
            showToast("Please fill out all fields with a valid email.");
            return;
        }

        const subject = encodeURIComponent(`Portfolio Inquiry from ${nameInput.value.trim()}`);
        const body = encodeURIComponent(
            `Hi Nasir,\n\n${msgInput.value.trim()}\n\nBest regards,\n${nameInput.value.trim()}\n(${emailInput.value.trim()})`
        );

        window.location.href = `mailto:nasirhussain805864@gmail.com?subject=${subject}&body=${body}`;
        showToast("Opening your email client...");
        contactForm.reset();
    });

    // =========================================================
    // 12. MODALS (PROJECT DETAILS & RESUME PREVIEW)
    // =========================================================
    const projectModal = document.getElementById("projectModal");
    const projectModalContent = document.getElementById("projectModalContent");
    const resumeModal = document.getElementById("resumeModal");
    const printResumeBtn = document.getElementById("printResumeBtn");

    function openModal(modal) {
        if (!modal) return;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function closeAllModals() {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => {
            m.classList.remove("open");
            m.setAttribute("aria-hidden", "true");
        });
        document.body.classList.remove("modal-open");
    }

    document.querySelectorAll("[data-project-modal]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-project-modal");
            const data = PROJECTS[key];
            if (!data || !projectModalContent) return;

            const bulletsHtml = data.highlights.map((h) => `<li>${h}</li>`).join("");
            const stackHtml = data.stack.map((t) => `<span class="skill-tag tag-accent">${t}</span>`).join("");

            projectModalContent.innerHTML = `
                <span class="pm-kicker">${data.kicker}</span>
                <h2 class="pm-title" id="projectModalTitle">${data.title}</h2>
                <p class="pm-date">${data.date}</p>
                <p class="pm-desc">${data.description}</p>
                <h3 class="pm-subtitle">Key Contributions &amp; Features</h3>
                <ul class="pm-list">${bulletsHtml}</ul>
                <h3 class="pm-subtitle">Tech Stack</h3>
                <div class="tag-cloud">${stackHtml}</div>
                <div class="pm-actions">
                    <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live Demo ↗</a>
                    <a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View GitHub Repo ↗</a>
                </div>
            `;
            openModal(projectModal);
        });
    });

    document.querySelectorAll("[data-open-resume]").forEach((btn) => {
        btn.addEventListener("click", () => openModal(resumeModal));
    });

    printResumeBtn?.addEventListener("click", () => {
        window.print();
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", closeAllModals);
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeAllModals();
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeAllModals();
            closeMenu();
        }
    });

    // =========================================================
    // 13. DYNAMIC FOOTER YEAR
    // =========================================================
    const footerCopy = document.getElementById("footerCopy");
    if (footerCopy) {
        footerCopy.innerHTML = `&copy; ${new Date().getFullYear()} Nasir Hussain. All rights reserved.`;
    }
})();
