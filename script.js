const translations = {
    en: {
        pageTitle: "Louis — Nguyen Huu Tan | IT / Full-stack Developer",
        pageDescription: "Portfolio of Louis, Nguyen Huu Tan — IT / Full-stack Developer focused on internal systems, APIs, databases, admin platforms, and workflow automation.",
        viewDetails: "View Details",
        privateSource: "Private Source",
        sourceCode: "Source Code",
        liveDemo: "Live Demo",
        role: "Role",
        focus: "Focus",
        overview: "Overview",
        context: "Problem / Context",
        contributions: "Key Contributions",
        flow: "System Flow",
        technicalHighlights: "Technical Highlights",
        techStack: "Tech Stack",
        learning: "What I Learned",
        confidentiality: "Confidentiality Note",
        company: "Company Project",
        personal: "Personal Project",
        inDevelopment: "In development",
        productionInternal: "Internal system",
        publicProject: "Public project",
        companyConfidentiality: "Company project source code and sensitive business data are private due to confidentiality. This case study focuses on responsibilities, technologies, and technical contributions without exposing internal information."
    },
    vi: {
        pageTitle: "Louis — Nguyễn Hữu Tấn | IT / Full-stack Developer",
        pageDescription: "Portfolio của Louis, Nguyễn Hữu Tấn — IT / Full-stack Developer tập trung vào hệ thống nội bộ, API, cơ sở dữ liệu, nền tảng quản trị và tự động hóa quy trình.",
        viewDetails: "Xem chi tiết",
        privateSource: "Source riêng tư",
        sourceCode: "Mã nguồn",
        liveDemo: "Xem live",
        role: "Vai trò",
        focus: "Trọng tâm",
        overview: "Tổng quan",
        context: "Bối cảnh / Vấn đề",
        contributions: "Đóng góp chính",
        flow: "Luồng hệ thống",
        technicalHighlights: "Điểm kỹ thuật nổi bật",
        techStack: "Công nghệ",
        learning: "Bài học rút ra",
        confidentiality: "Ghi chú bảo mật",
        company: "Dự án công ty",
        personal: "Dự án cá nhân",
        inDevelopment: "Đang phát triển",
        productionInternal: "Hệ thống nội bộ",
        publicProject: "Dự án public",
        companyConfidentiality: "Source code và dữ liệu nghiệp vụ của dự án công ty là riêng tư do yêu cầu bảo mật. Case study này chỉ mô tả vai trò, công nghệ và đóng góp kỹ thuật mà không tiết lộ thông tin nội bộ."
    }
};

const caseStudies = [
    {
        id: "lng-fulfillment-platform",
        type: "company",
        status: "productionInternal",
        title: "LNG Fulfillment Platform v2",
        summary: {
            en: "Multi-tenant fulfillment and shipment management platform for orders, tracking events, carrier accounts, tenant API keys, and audit logs.",
            vi: "Nền tảng fulfillment và shipment đa tenant dùng để quản lý đơn hàng, tracking events, carrier accounts, API key theo tenant và audit logs."
        },
        role: "IT / Full-stack Developer",
        focus: "API Integration · Webhook · Database · Admin Workflow",
        flow: ["Order", "Shipment", "Carrier API", "Webhook", "Admin Dashboard"],
        tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "REST API", "Webhook"],
        overview: {
            en: "A fulfillment platform designed to centralize order intake, shipment creation, tracking updates, carrier configuration, tenant isolation, and operational monitoring.",
            vi: "Một nền tảng fulfillment được xây dựng để tập trung hóa order intake, tạo shipment, cập nhật tracking, cấu hình carrier, phân tách tenant và theo dõi vận hành."
        },
        context: {
            en: "The company needed a structured system to reduce manual fulfillment work, improve shipment visibility, support carrier integration, and track operational events more reliably.",
            vi: "Công ty cần một hệ thống có cấu trúc hơn để giảm thao tác fulfillment thủ công, tăng khả năng theo dõi shipment, hỗ trợ tích hợp carrier và ghi nhận sự kiện vận hành đáng tin cậy hơn."
        },
        contributions: {
            en: [
                "Developed backend features using Next.js Route Handlers, TypeScript, Prisma, and PostgreSQL with a modular service/repository structure.",
                "Integrated YunExpress OMS workflows including order lookup, label creation, webhook receiver, tracking updates, fee updates, and abnormal event intake.",
                "Implemented SKU-to-shipping-method mapping, Excel import, shipment cost/rate table features, and batch shipment operations.",
                "Built admin modules for orders, shipments, webhook monitoring, automation settings, and shipping cost management."
            ],
            vi: [
                "Phát triển backend features bằng Next.js Route Handlers, TypeScript, Prisma và PostgreSQL theo cấu trúc service/repository.",
                "Tích hợp workflow YunExpress OMS gồm tra cứu đơn, tạo label, webhook receiver, cập nhật tracking, fee update và ghi nhận abnormal events.",
                "Triển khai mapping SKU-to-shipping-method, import Excel, shipment cost/rate table và batch shipment operations.",
                "Xây dựng các admin modules cho orders, shipments, webhook monitoring, automation settings và shipping cost management."
            ]
        },
        highlights: ["Multi-tenant Architecture", "Webhook Handling", "Carrier API Integration", "Shipment Cost Model", "Audit Trail"],
        learning: {
            en: "Improved my understanding of integration workflows, tenant-aware data design, webhook reliability, and how fulfillment systems connect technical logic with business operations.",
            vi: "Tôi hiểu sâu hơn về integration workflow, thiết kế dữ liệu theo tenant, độ tin cậy của webhook và cách hệ thống fulfillment kết nối logic kỹ thuật với vận hành thực tế."
        }
    },
    {
        id: "lng-hr-portal",
        type: "company",
        status: "productionInternal",
        title: "LNG HR Management Portal",
        summary: {
            en: "Internal HR management system for employees, attendance, leave/OT requests, payroll, announcements, approvals, and notifications.",
            vi: "Hệ thống HR nội bộ quản lý nhân viên, chấm công, đơn nghỉ/OT, payroll, thông báo, phê duyệt và notifications."
        },
        role: "IT / Full-stack Developer",
        focus: "HR Workflow · Approval Flow · Socket.IO · MongoDB",
        flow: ["Employee", "Attendance", "Leave/OT", "Approval", "Payroll"],
        tech: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB", "Mongoose", "Socket.IO", "JWT"],
        overview: {
            en: "An internal HR portal built to support employee profile management, attendance data, leave and overtime workflows, payroll features, announcements, and realtime notifications.",
            vi: "Một HR portal nội bộ hỗ trợ quản lý hồ sơ nhân viên, dữ liệu chấm công, workflow nghỉ phép/OT, payroll, announcements và realtime notifications."
        },
        context: {
            en: "Manual HR operations required better visibility, approval tracking, structured employee data, and smoother communication between employees, HR, and administrators.",
            vi: "Các nghiệp vụ HR thủ công cần khả năng theo dõi tốt hơn, quản lý phê duyệt rõ ràng, dữ liệu nhân sự có cấu trúc và giao tiếp mượt hơn giữa nhân viên, HR và admin."
        },
        contributions: {
            en: [
                "Built frontend pages and reusable components using ReactJS, Vite, Ant Design, Tailwind CSS, Axios, and React Router.",
                "Developed RESTful APIs with NodeJS, ExpressJS, MongoDB, and Mongoose for HR workflows and system management.",
                "Implemented JWT authentication, role-based access control, approval workflows, Excel import/export, and realtime notifications with Socket.IO.",
                "Supported debugging, API integration, UI improvement, and deployment configuration for internal business use."
            ],
            vi: [
                "Xây dựng frontend pages và reusable components bằng ReactJS, Vite, Ant Design, Tailwind CSS, Axios và React Router.",
                "Phát triển RESTful APIs với NodeJS, ExpressJS, MongoDB và Mongoose cho HR workflows và system management.",
                "Triển khai JWT authentication, role-based access control, approval workflows, Excel import/export và realtime notifications bằng Socket.IO.",
                "Hỗ trợ debug, tích hợp API, cải thiện UI và cấu hình deploy cho nhu cầu nội bộ."
            ]
        },
        highlights: ["Approval Workflow", "Excel Import/Export", "Realtime Notification", "JWT Authentication", "MongoDB Models"],
        learning: {
            en: "Learned how HR workflows require careful status handling, permission boundaries, clear UI feedback, and reliable data structures.",
            vi: "Tôi học được rằng các workflow HR cần xử lý trạng thái cẩn thận, phân quyền rõ ràng, phản hồi UI dễ hiểu và cấu trúc dữ liệu đáng tin cậy."
        }
    },
    {
        id: "lng-system",
        type: "company",
        status: "inDevelopment",
        title: "LNG System — Internal Management Platform",
        summary: {
            en: "New internal management platform planned to unify operations portal, HR system, RBAC, admin dashboards, and business modules into one centralized system.",
            vi: "Nền tảng quản trị nội bộ mới, định hướng hợp nhất operations portal, HR system, RBAC, admin dashboards và các module nghiệp vụ vào một hệ thống tập trung."
        },
        role: "IT / Frontend Developer",
        focus: "Admin UI · RBAC · TanStack Query · Feature-based Structure",
        flow: ["Auth", "RBAC", "Modules", "API", "Admin UI"],
        tech: ["ReactJS", "Vite", "MUI", "TanStack Query", "Zustand", "React Hook Form", "Zod"],
        overview: {
            en: "A modern internal management platform under development, designed to become a centralized system for business operations, HR-related modules, RBAC, and admin workflows.",
            vi: "Một nền tảng quản trị nội bộ hiện đại đang phát triển, được định hướng trở thành hệ thống tập trung cho vận hành, các module HR, RBAC và admin workflows."
        },
        context: {
            en: "As internal systems grew, the company needed a more scalable frontend foundation with protected routes, modular pages, consistent UI patterns, and reusable data-fetching logic.",
            vi: "Khi các hệ thống nội bộ mở rộng, công ty cần một frontend foundation dễ mở rộng hơn với protected routes, modular pages, UI patterns nhất quán và logic fetch dữ liệu có thể tái sử dụng."
        },
        contributions: {
            en: [
                "Developed frontend modules for a platform planned to unify operations and HR systems.",
                "Implemented protected routes, RBAC-based navigation, unauthorized pages, profile, department, order, listing, vendor, design task, scale, and QC modules.",
                "Integrated RESTful APIs using Axios and TanStack Query with query keys, mutations, loading/error states, and data normalization.",
                "Built reusable admin UI patterns with MUI, Tailwind CSS, React Router, Zustand, React Hook Form, and Zod."
            ],
            vi: [
                "Phát triển frontend modules cho nền tảng định hướng hợp nhất hệ thống operations và HR.",
                "Triển khai protected routes, navigation theo RBAC, unauthorized pages, profile, department, order, listing, vendor, design task, scale và QC modules.",
                "Tích hợp RESTful APIs bằng Axios và TanStack Query với query keys, mutations, loading/error states và data normalization.",
                "Xây dựng reusable admin UI patterns với MUI, Tailwind CSS, React Router, Zustand, React Hook Form và Zod."
            ]
        },
        highlights: ["RBAC Navigation", "Protected Routes", "Reusable Admin UI", "Data Fetching Patterns", "Form Validation"],
        learning: {
            en: "Strengthened my frontend architecture mindset, especially around route protection, permission-based UI, query organization, and reusable admin components.",
            vi: "Tôi cải thiện tư duy kiến trúc frontend, đặc biệt về route protection, UI theo phân quyền, tổ chức query và reusable admin components."
        }
    },
    {
        id: "lng-operations-portal",
        type: "company",
        status: "productionInternal",
        title: "LNG Internal Operations Portal",
        summary: {
            en: "Internal e-commerce operations portal supporting order management, fulfillment workflows, team management, design tasks, vendor operations, and role-based access.",
            vi: "Portal vận hành e-commerce nội bộ hỗ trợ quản lý đơn hàng, fulfillment workflows, team management, design tasks, vendor operations và phân quyền theo vai trò."
        },
        role: "IT / Full-stack Developer",
        focus: "Operations Workflow · Team Management · REST API · MongoDB",
        flow: ["Order", "Scale/QC", "Vendor", "Team", "Reporting"],
        tech: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB", "Ant Design", "Axios"],
        overview: {
            en: "An operations portal used to support e-commerce workflows, including orders, fulfillment tasks, design operations, vendor-related data, team management, and access control.",
            vi: "Một operations portal hỗ trợ các workflow e-commerce như orders, fulfillment tasks, design operations, vendor data, team management và access control."
        },
        context: {
            en: "The operations team needed a centralized tool to manage different business workflows and reduce fragmented manual handling across order, design, vendor, and team processes.",
            vi: "Đội vận hành cần một công cụ tập trung để quản lý nhiều workflow nghiệp vụ và giảm việc xử lý thủ công rời rạc giữa order, design, vendor và team processes."
        },
        contributions: {
            en: [
                "Developed frontend features with ReactJS, Vite, Ant Design, Tailwind CSS, and Axios.",
                "Built backend RESTful APIs using NodeJS, ExpressJS, and MongoDB for internal management workflows.",
                "Implemented team management features including create/update/delete teams, member assignment, expandable tables, form validation, and API integration.",
                "Worked with role-based access, internal admin pages, and operational data flows."
            ],
            vi: [
                "Phát triển frontend features với ReactJS, Vite, Ant Design, Tailwind CSS và Axios.",
                "Xây dựng backend RESTful APIs bằng NodeJS, ExpressJS và MongoDB cho các workflow quản trị nội bộ.",
                "Triển khai team management gồm tạo/sửa/xóa team, gán thành viên, expandable tables, form validation và API integration.",
                "Làm việc với role-based access, admin pages nội bộ và các luồng dữ liệu vận hành."
            ]
        },
        highlights: ["Team Management", "Role-Based Access", "Admin Dashboard", "Form Validation", "Operational Data Flow"],
        learning: {
            en: "Learned how internal operations software must balance usability, permission logic, and business process accuracy.",
            vi: "Tôi học được rằng phần mềm vận hành nội bộ cần cân bằng giữa usability, logic phân quyền và độ chính xác của quy trình nghiệp vụ."
        }
    },
    {
        id: "naschool",
        type: "personal",
        status: "publicProject",
        title: "Naschool — AI English Learning App",
        summary: {
            en: "AI-powered English learning web application that generates stories, exercises, and learning content using Gemini API.",
            vi: "Ứng dụng web học tiếng Anh sử dụng AI để tạo stories, bài tập và nội dung học tập bằng Gemini API."
        },
        role: "Full-stack Developer",
        focus: "AI Content · Auth · Database · Learning Workflow",
        flow: ["Prompt", "Gemini API", "Story", "Exercise", "Learning"],
        tech: ["Next.js", "Prisma", "PostgreSQL", "Gemini API", "NextAuth", "Tailwind CSS"],
        links: [{ type: "source", href: "https://github.com/nguyenluan12/na-stories" }],
        overview: {
            en: "A personal project for practicing full-stack development and AI integration through an English learning workflow.",
            vi: "Dự án cá nhân để luyện tập full-stack development và tích hợp AI trong workflow học tiếng Anh."
        },
        context: {
            en: "The goal was to explore how AI can support language learning by generating structured content instead of static exercises.",
            vi: "Mục tiêu là khám phá cách AI hỗ trợ học ngôn ngữ bằng cách tạo nội dung có cấu trúc thay vì các bài tập tĩnh."
        },
        contributions: {
            en: [
                "Built an AI-powered English learning app that generates stories and exercises using Gemini API.",
                "Implemented authentication with NextAuth and database management using PostgreSQL and Prisma.",
                "Developed responsive user interfaces with Next.js and Tailwind CSS."
            ],
            vi: [
                "Xây dựng ứng dụng học tiếng Anh dùng Gemini API để tạo stories và exercises.",
                "Triển khai authentication bằng NextAuth và quản lý dữ liệu với PostgreSQL và Prisma.",
                "Phát triển giao diện responsive bằng Next.js và Tailwind CSS."
            ]
        },
        highlights: ["AI Integration", "NextAuth", "PostgreSQL", "Prisma", "Responsive UI"],
        learning: {
            en: "Improved my ability to connect AI APIs with product workflows, authentication, and database-backed features.",
            vi: "Tôi cải thiện khả năng kết nối AI APIs với product workflow, authentication và các tính năng có database phía sau."
        }
    },
    {
        id: "explore-gallery",
        type: "personal",
        status: "publicProject",
        title: "Explore Gallery",
        summary: {
            en: "Responsive image gallery built with Next.js App Router, Route Handlers, SWR, reusable UI components, and automated tests.",
            vi: "Image gallery responsive được xây dựng với Next.js App Router, Route Handlers, SWR, reusable UI components và automated tests."
        },
        role: "Frontend / Full-stack Developer",
        focus: "Frontend Architecture · API Simulation · Testing",
        flow: ["Route Handler", "SWR", "Gallery UI", "Filters", "Tests"],
        tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "SWR", "Vitest", "Playwright"],
        links: [
            { type: "live", href: "https://explore-gallery-adof3qmk5-nguyenluan12s-projects.vercel.app/" },
            { type: "source", href: "https://github.com/nguyenluan12/Explore-Gallery" }
        ],
        overview: {
            en: "A personal project focused on clean UI structure, client-side data fetching, API simulation, and automated testing.",
            vi: "Dự án cá nhân tập trung vào cấu trúc UI rõ ràng, client-side data fetching, mô phỏng API và automated testing."
        },
        context: {
            en: "The project was created to practice modern Next.js patterns and strengthen frontend reliability through tests.",
            vi: "Dự án được tạo để luyện tập các pattern hiện đại của Next.js và tăng độ tin cậy frontend thông qua testing."
        },
        contributions: {
            en: [
                "Developed a responsive image gallery using Next.js App Router and reusable UI components.",
                "Simulated API behavior with Next.js Route Handlers and handled client-side data fetching using SWR.",
                "Added unit testing with Vitest and end-to-end testing with Playwright."
            ],
            vi: [
                "Phát triển image gallery responsive bằng Next.js App Router và reusable UI components.",
                "Mô phỏng API bằng Next.js Route Handlers và xử lý client-side data fetching với SWR.",
                "Thêm unit test bằng Vitest và end-to-end test bằng Playwright."
            ]
        },
        highlights: ["Next.js App Router", "SWR", "Vitest", "Playwright", "Reusable Components"],
        learning: {
            en: "Strengthened my understanding of testing, data-fetching patterns, and maintainable frontend component structure.",
            vi: "Tôi củng cố hiểu biết về testing, data-fetching patterns và cấu trúc component frontend dễ bảo trì."
        }
    }
];

let currentLanguage = localStorage.getItem("language") || "en";
let activeCaseStudyId = null;

function getLocalized(value, lang = currentLanguage) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
        return value[lang] || value.en || "";
    }
    return value || "";
}

function setStaticLanguage(lang) {
    document.querySelectorAll("[data-en], [data-vi]").forEach((el) => {
        const value = el.dataset[lang];
        if (value !== undefined) {
            el.textContent = value;
        }
    });

    document.documentElement.setAttribute("lang", lang);
    document.title = translations[lang].pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", translations[lang].pageDescription);

    document.querySelectorAll(".lang-btn").forEach((button) => {
        button.classList.toggle("active", button.dataset.lang === lang);
    });

    localStorage.setItem("language", lang);
}

function renderFlow(flow) {
    return flow
        .map((step, index) => `
            <span class="flow-step">${step}</span>
            ${index < flow.length - 1 ? '<span class="flow-arrow">→</span>' : ''}
        `)
        .join("");
}

function renderTechBadges(tech) {
    return tech.map((item) => `<span class="tech-badge">${item}</span>`).join("");
}

function renderCaseLinks(caseStudy) {
    if (!caseStudy.links || caseStudy.links.length === 0) {
        return `<span class="btn btn-outline" aria-disabled="true">${translations[currentLanguage].privateSource}</span>`;
    }

    return caseStudy.links
        .map((link) => {
            const label = link.type === "live" ? translations[currentLanguage].liveDemo : translations[currentLanguage].sourceCode;
            return `<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${label}</a>`;
        })
        .join("");
}

function renderCaseStudies() {
    const grid = document.getElementById("case-studies-grid");
    if (!grid) return;

    grid.innerHTML = caseStudies
        .map((caseStudy) => {
            const typeLabel = translations[currentLanguage][caseStudy.type];
            const statusLabel = translations[currentLanguage][caseStudy.status];
            return `
                <article class="case-card">
                    <div class="case-card__topline">
                        <span class="case-card__type">${typeLabel}</span>
                        <span class="case-card__status">${statusLabel}</span>
                    </div>
                    <h3>${caseStudy.title}</h3>
                    <p class="case-card__summary">${getLocalized(caseStudy.summary)}</p>
                    <div class="case-flow" aria-label="System flow">
                        ${renderFlow(caseStudy.flow)}
                    </div>
                    <div class="case-card__meta">
                        <span><strong>${translations[currentLanguage].role}:</strong> ${caseStudy.role}</span>
                        <span><strong>${translations[currentLanguage].focus}:</strong> ${caseStudy.focus}</span>
                    </div>
                    <div class="case-card__tech">
                        ${renderTechBadges(caseStudy.tech.slice(0, 5))}
                    </div>
                    <div class="case-card__actions">
                        <button type="button" class="btn btn-primary" data-case-id="${caseStudy.id}">${translations[currentLanguage].viewDetails}</button>
                        ${renderCaseLinks(caseStudy)}
                    </div>
                </article>
            `;
        })
        .join("");

    grid.querySelectorAll("[data-case-id]").forEach((button) => {
        button.addEventListener("click", () => openCaseModal(button.dataset.caseId));
    });
}

function openCaseModal(caseId) {
    const caseStudy = caseStudies.find((item) => item.id === caseId);
    const modal = document.getElementById("case-modal");
    const modalBody = document.getElementById("case-modal-body");
    if (!caseStudy || !modal || !modalBody) return;

    activeCaseStudyId = caseId;

    modalBody.innerHTML = `
        <p class="modal-kicker">${translations[currentLanguage][caseStudy.type]} · ${translations[currentLanguage][caseStudy.status]}</p>
        <h3 id="case-modal-title" class="modal-title">${caseStudy.title}</h3>
        <p class="modal-summary">${getLocalized(caseStudy.summary)}</p>

        <div class="modal-tech-stack">
            ${renderTechBadges(caseStudy.tech)}
        </div>

        <section class="modal-section">
            <h4>${translations[currentLanguage].overview}</h4>
            <p>${getLocalized(caseStudy.overview)}</p>
        </section>

        <section class="modal-section">
            <h4>${translations[currentLanguage].context}</h4>
            <p>${getLocalized(caseStudy.context)}</p>
        </section>

        <section class="modal-section">
            <h4>${translations[currentLanguage].contributions}</h4>
            <ul>
                ${getLocalized(caseStudy.contributions).map((item) => `<li>${item}</li>`).join("")}
            </ul>
        </section>

        <section class="modal-section">
            <h4>${translations[currentLanguage].flow}</h4>
            <div class="case-flow">${renderFlow(caseStudy.flow)}</div>
        </section>

        <section class="modal-section">
            <h4>${translations[currentLanguage].technicalHighlights}</h4>
            <div class="modal-tech-stack">
                ${renderTechBadges(caseStudy.highlights)}
            </div>
        </section>

        <section class="modal-section">
            <h4>${translations[currentLanguage].learning}</h4>
            <p>${getLocalized(caseStudy.learning)}</p>
        </section>

        ${caseStudy.type === "company" ? `
        <section class="modal-section">
            <h4>${translations[currentLanguage].confidentiality}</h4>
            <p class="confidential-note">${translations[currentLanguage].companyConfidentiality}</p>
        </section>` : ""}
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeButton = modal.querySelector(".case-modal__close");
    if (closeButton) closeButton.focus();
}

function closeCaseModal() {
    const modal = document.getElementById("case-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeCaseStudyId = null;
}

function setupLanguageSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((button) => {
        button.addEventListener("click", () => {
            currentLanguage = button.dataset.lang;
            setStaticLanguage(currentLanguage);
            renderCaseStudies();
            if (activeCaseStudyId) openCaseModal(activeCaseStudyId);
        });
    });

    setStaticLanguage(currentLanguage);
}

function setupThemeSwitcher() {
    const themeSwitcher = document.getElementById("theme-switcher");
    const body = document.body;
    const sunIcon = document.querySelector(".icon-sun");
    const moonIcon = document.querySelector(".icon-moon");

    if (!themeSwitcher || !sunIcon || !moonIcon) return;

    const applyInitialTheme = (theme) => {
        body.classList.remove("light-mode", "dark-mode");
        body.classList.add(theme);
        localStorage.setItem("theme", theme);
        sunIcon.style.display = theme === "light-mode" ? "none" : "block";
        moonIcon.style.display = theme === "light-mode" ? "block" : "none";
    };

    applyInitialTheme(localStorage.getItem("theme") || "dark-mode");

    themeSwitcher.addEventListener("click", () => {
        if (sunIcon.classList.contains("animating") || moonIcon.classList.contains("animating")) return;

        const isLightMode = body.classList.contains("light-mode");
        sunIcon.classList.add("animating");
        moonIcon.classList.add("animating");

        if (isLightMode) {
            moonIcon.classList.add("exit-up");
            sunIcon.style.display = "block";
            sunIcon.classList.add("enter-up");
            body.classList.remove("light-mode");
            body.classList.add("dark-mode");
            localStorage.setItem("theme", "dark-mode");
        } else {
            sunIcon.classList.add("exit-down");
            moonIcon.style.display = "block";
            moonIcon.classList.add("enter-down");
            body.classList.add("light-mode");
            body.classList.remove("dark-mode");
            localStorage.setItem("theme", "light-mode");
        }

        setTimeout(() => {
            sunIcon.classList.remove("animating", "exit-down", "enter-up");
            moonIcon.classList.remove("animating", "exit-up", "enter-down");
            sunIcon.style.display = body.classList.contains("light-mode") ? "none" : "block";
            moonIcon.style.display = body.classList.contains("light-mode") ? "block" : "none";
        }, 400);
    });
}

function setupMobileMenu() {
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener("click", () => {
        const expanded = hamburger.getAttribute("aria-expanded") === "true";
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
        hamburger.setAttribute("aria-expanded", String(!expanded));
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        });
    });
}

function setupModal() {
    document.querySelectorAll("[data-close-modal]").forEach((element) => {
        element.addEventListener("click", closeCaseModal);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeCaseModal();
    });
}

function setupAnimations() {
    if (window.feather) {
        feather.replace();
    }

    if (!window.ScrollReveal) return;

    const sr = ScrollReveal({
        origin: "top",
        distance: "42px",
        duration: 900,
        delay: 120,
        easing: "ease-out",
    });

    sr.reveal(".hero__content", { origin: "bottom" });
    sr.reveal(".hero__panel", { origin: "right" });
    sr.reveal(".highlight-card", { interval: 90 });
    sr.reveal(".about__image-wrap", { origin: "left" });
    sr.reveal(".about__content", { origin: "right" });
    sr.reveal(".timeline-item", { interval: 120 });
    sr.reveal(".case-card", { interval: 120 });
    sr.reveal(".skill-card", { interval: 100 });
    sr.reveal(".info-card", { interval: 100 });
    sr.reveal(".contact__inner", { origin: "bottom" });
}

document.addEventListener("DOMContentLoaded", () => {
    setupLanguageSwitcher();
    setupThemeSwitcher();
    setupMobileMenu();
    setupModal();
    renderCaseStudies();
    setupAnimations();
});
