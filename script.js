const translations = {
    pt: {
        languageLabel: "Selecione seu idioma",
        navAbout: "Sobre",
        navSkills: "Habilidades",
        navStack: "Tecnologias",
        navProjects: "Projetos",
        navContact: "Contato",

        eyebrow: "DESENVOLVIMENTO DIGITAL",
        heroTitle: 'Transformando ideias em <span>soluções digitais.</span>',
        heroDescription: "Desenvolvimento de bots, sistemas, scripts e websites com foco em funcionalidade e criatividade.",
        heroButton: "Explorar projetos ↗",
        contactButton: "Entrar em contato",
        heroStatus: "Desenvolvendo novas ideias",

        aboutEyebrow: "01 / SOBRE MIM",
        aboutTitle: "Por trás do desenvolvimento.",
        aboutSubtitle: "Sou um desenvolvedor focado na criação de soluções digitais.",
        aboutDescription: "Tenho interesse em desenvolvimento de software e criação de soluções digitais. Trabalho com projetos como bots para Discord, scripts e sistemas no Roblox Studio e websites, utilizando JavaScript e tecnologias web. Gosto de transformar ideias em projetos funcionais, explorar novas ferramentas e continuar evoluindo minhas habilidades.",
        aboutDetailOneTitle: "Desenvolvimento",
        aboutDetailOne: "Criação de projetos digitais e sistemas personalizados.",
        aboutDetailTwoTitle: "Criatividade",
        aboutDetailTwo: "Busca por soluções práticas e experiências bem construídas.",
        aboutDetailThreeTitle: "Evolução",
        aboutDetailThree: "Aprendizado contínuo e exploração de novas tecnologias.",

        skillsEyebrow: "02 / ESPECIALIDADES",
        skillsTitle: "O que eu desenvolvo.",
        skillsIntro: "Diferentes áreas em que trabalho para transformar ideias em projetos digitais.",
        discordDescription: "Bots personalizados, sistemas de tickets, moderação, comandos e automações para servidores.",
        discordTag: "Bots & Sistemas",
        robloxDescription: "Scripts, mecânicas e sistemas para experiências e projetos dentro do Roblox.",
        robloxTag: "Scripts & Gameplay",
        webDescription: "Websites e interfaces com foco em design, organização, responsividade e funcionalidade.",
        webTag: "Websites & Interfaces",

        stackEyebrow: "03 / TECNOLOGIAS",
        stackTitle: "Ferramentas que utilizo.",
        stackDescription: "Tecnologias e ferramentas presentes no meu fluxo de desenvolvimento.",
        jsDescription: "Lógica, interatividade e desenvolvimento de sistemas.",
        htmlDescription: "Estruturação de páginas e conteúdo web.",
        cssDescription: "Estilização, layouts e interfaces responsivas.",
        luaDescription: "Scripts e lógica para projetos no Roblox Studio.",
        discordJsDescription: "Desenvolvimento de bots e integrações para Discord.",
        toolsTitle: "Meu ambiente de trabalho",

        servicesEyebrow: "04 / SERVIÇOS",
        servicesTitle: "Como posso ajudar.",
        servicesDescription: "Algumas das soluções que posso desenvolver de acordo com a necessidade de cada projeto.",
        serviceOne: "Criação de bots para Discord",
        serviceTwo: "Sistemas e scripts para Roblox",
        serviceThree: "Criação de websites",
        serviceFour: "Interfaces e sistemas personalizados",

        projectsEyebrow: "05 / PORTFÓLIO",
        projectsTitle: "Projetos selecionados.",
        projectsDescription: "Uma seleção de projetos e trabalhos desenvolvidos.",
        emptyProjects: "Novos projetos serão adicionados em breve.",

        contactEyebrow: "06 / CONTATO",
        contactTitle: "Vamos criar algo juntos?",
        contactDescription: "Tem uma ideia ou projeto em mente? Entre em contato e vamos conversar.",
        discordButton: "Meu Discord ↗",
        footer: "Todos os direitos reservados.",

        expandImage: "Ampliar imagem",
        closeImage: "Fechar imagem"
    },

    en: {
        languageLabel: "Select your language",
        navAbout: "About",
        navSkills: "Skills",
        navStack: "Technologies",
        navProjects: "Projects",
        navContact: "Contact",

        eyebrow: "DIGITAL DEVELOPMENT",
        heroTitle: 'Turning ideas into <span>digital solutions.</span>',
        heroDescription: "Development of bots, systems, scripts and websites focused on functionality and creativity.",
        heroButton: "Explore projects ↗",
        contactButton: "Get in touch",
        heroStatus: "Building new ideas",

        aboutEyebrow: "01 / ABOUT ME",
        aboutTitle: "Behind the development.",
        aboutSubtitle: "I'm a developer focused on creating digital solutions.",
        aboutDescription: "I am interested in software development and creating digital solutions. I work on projects such as Discord bots, Roblox Studio scripts and systems, and websites using JavaScript and web technologies. I enjoy turning ideas into functional projects, exploring new tools and continuing to develop my skills.",
        aboutDetailOneTitle: "Development",
        aboutDetailOne: "Building digital projects and custom systems.",
        aboutDetailTwoTitle: "Creativity",
        aboutDetailTwo: "Looking for practical solutions and well-built experiences.",
        aboutDetailThreeTitle: "Growth",
        aboutDetailThree: "Continuous learning and exploring new technologies.",

        skillsEyebrow: "02 / SPECIALTIES",
        skillsTitle: "What I develop.",
        skillsIntro: "Different areas I work with to turn ideas into digital projects.",
        discordDescription: "Custom bots, ticket systems, moderation, commands and server automations.",
        discordTag: "Bots & Systems",
        robloxDescription: "Scripts, mechanics and systems for Roblox experiences and projects.",
        robloxTag: "Scripts & Gameplay",
        webDescription: "Websites and interfaces focused on design, organization, responsiveness and functionality.",
        webTag: "Websites & Interfaces",

        stackEyebrow: "03 / TECHNOLOGIES",
        stackTitle: "Tools I use.",
        stackDescription: "Technologies and tools that are part of my development workflow.",
        jsDescription: "Logic, interactivity and system development.",
        htmlDescription: "Structuring web pages and content.",
        cssDescription: "Styling, layouts and responsive interfaces.",
        luaDescription: "Scripts and logic for Roblox Studio projects.",
        discordJsDescription: "Building bots and integrations for Discord.",
        toolsTitle: "My development environment",

        servicesEyebrow: "04 / SERVICES",
        servicesTitle: "How I can help.",
        servicesDescription: "Some of the solutions I can develop according to each project's needs.",
        serviceOne: "Discord bot development",
        serviceTwo: "Roblox systems and scripts",
        serviceThree: "Website development",
        serviceFour: "Custom interfaces and systems",

        projectsEyebrow: "05 / PORTFOLIO",
        projectsTitle: "Selected projects.",
        projectsDescription: "A selection of projects and work.",
        emptyProjects: "New projects will be added soon.",

        contactEyebrow: "06 / CONTACT",
        contactTitle: "Let's create something together?",
        contactDescription: "Have an idea or project in mind? Get in touch and let's talk.",
        discordButton: "My Discord ↗",
        footer: "All rights reserved.",

        expandImage: "Expand image",
        closeImage: "Close image"
    }
};

// IDIOMAS

const languageSelect = document.getElementById("languageSelect");
let currentLanguage = "pt";

function changeLanguage(language) {
    const selectedLanguage = translations[language];

    if (!selectedLanguage) return;

    currentLanguage = language;
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (selectedLanguage[key]) {
            element.innerHTML = selectedLanguage[key];
        }
    });

    const emptyMessage = document.getElementById("emptyProjects");

    if (emptyMessage) {
        emptyMessage.textContent = selectedLanguage.emptyProjects;
    }

    document.querySelectorAll(".expand-image").forEach(button => {
        button.title = selectedLanguage.expandImage;
        button.setAttribute("aria-label", selectedLanguage.expandImage);
    });

    const closeButton = document.getElementById("closeImageViewer");

    if (closeButton) {
        closeButton.title = selectedLanguage.closeImage;
        closeButton.setAttribute("aria-label", selectedLanguage.closeImage);
    }
}

if (languageSelect) {
    languageSelect.addEventListener("change", event => {
        changeLanguage(event.target.value);
    });
}

changeLanguage("pt");

// ANIMAÇÕES

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

function observeRevealElements() {
    document.querySelectorAll(".reveal:not(.visible)").forEach(element => {
        revealObserver.observe(element);
    });
}

observeRevealElements();

// VISUALIZADOR DE IMAGENS

const viewerStyles = document.createElement("style");

viewerStyles.textContent = `
    .project-image {
        cursor: zoom-in;
    }

    .expand-image {
        position: absolute;
        right: 12px;
        bottom: 12px;
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        z-index: 5;
        border: 1px solid rgba(255,255,255,0.15);
        border-radius: 7px;
        background: rgba(0,0,0,0.8);
        color: #ffffff;
        font-size: 23px;
        cursor: pointer;
        transition: background 0.2s;
    }

    .expand-image:hover {
        background: #e32636;
    }

    .image-viewer {
        position: fixed;
        inset: 0;
        margin: auto;
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        padding: 60px 25px 25px;
        border: none;
        background: rgba(0,0,0,0.94);
        color: #ffffff;
        overflow: hidden;
    }

    .image-viewer[open] {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .image-viewer::backdrop {
        background: #000000;
    }

    .viewer-image {
        display: block;
        width: auto;
        height: auto;
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 5px;
    }

    .viewer-close {
        position: absolute;
        top: 15px;
        right: 20px;
        width: 42px;
        height: 42px;
        display: grid;
        place-items: center;
        background: #171717;
        color: #ffffff;
        border: 1px solid rgba(255,255,255,0.15);
        border-radius: 8px;
        font-size: 28px;
        cursor: pointer;
        z-index: 10;
    }

    .viewer-close:hover {
        background: #e32636;
    }

    .expand-image:focus-visible,
    .viewer-close:focus-visible {
        outline: 2px solid #ff4655;
        outline-offset: 3px;
    }

    @media (max-width: 700px) {
        .image-viewer {
            padding: 60px 10px 20px;
        }

        .viewer-close {
            right: 12px;
        }
    }
`;

document.head.appendChild(viewerStyles);

// CRIAÇÃO DO VISUALIZADOR

const imageViewer = document.createElement("dialog");
imageViewer.className = "image-viewer";

const viewerImage = document.createElement("img");
viewerImage.className = "viewer-image";

const viewerClose = document.createElement("button");
viewerClose.id = "closeImageViewer";
viewerClose.className = "viewer-close";
viewerClose.type = "button";
viewerClose.textContent = "×";
viewerClose.setAttribute("aria-label", "Fechar imagem");

imageViewer.append(viewerClose, viewerImage);
document.body.appendChild(imageViewer);

function openImageViewer(url, title) {
    viewerImage.src = url;
    viewerImage.alt = title || "";

    imageViewer.setAttribute(
        "aria-label",
        title || translations[currentLanguage].expandImage
    );

    viewerClose.title = translations[currentLanguage].closeImage;
    viewerClose.setAttribute(
        "aria-label",
        translations[currentLanguage].closeImage
    );

    if (!imageViewer.open) {
        imageViewer.showModal();
    }

    viewerClose.focus();
}

function closeImageViewer() {
    if (imageViewer.open) {
        imageViewer.close();
    }
}

viewerClose.addEventListener("click", closeImageViewer);

imageViewer.addEventListener("click", event => {
    if (event.target === imageViewer) {
        closeImageViewer();
    }
});

let previousOverflow = "";

imageViewer.addEventListener("close", () => {
    document.body.style.overflow = previousOverflow;
    viewerImage.removeAttribute("src");
    viewerImage.alt = "";
});

function expandImage(url, title) {
    previousOverflow = document.body.style.overflow;

    openImageViewer(url, title);

    document.body.style.overflow = "hidden";
}

// PROJETOS DO SUPABASE

const db = window.supabaseClient;
const projectGrid = document.getElementById("projectGrid");

function createProjectElement(project, index) {
    const article = document.createElement("article");
    article.className = "project-card reveal";

    const visual = document.createElement("div");
    visual.className = "project-visual";

    const number = document.createElement("span");
    number.className = "visual-label";

    number.textContent =
        String(index + 1).padStart(2, "0") + " / " +
        (project.category || "PROJECT").toUpperCase();

    visual.appendChild(number);

    if (project.media_url) {
        let mediaElement;

        if (project.media_type === "video") {

            // VÍDEOS

            mediaElement = document.createElement("video");

            mediaElement.controls = true;
            mediaElement.preload = "metadata";
            mediaElement.playsInline = true;
            mediaElement.src = project.media_url;
            mediaElement.className = "project-video";

            visual.appendChild(mediaElement);

        } else {

            // IMAGENS

            mediaElement = document.createElement("img");

            mediaElement.alt = project.title;
            mediaElement.loading = "lazy";
            mediaElement.src = project.media_url;
            mediaElement.className = "project-image";

            mediaElement.addEventListener("click", () => {
                expandImage(project.media_url, project.title);
            });

            visual.appendChild(mediaElement);

            // BOTÃO DE EXPANSÃO

            const expandButton = document.createElement("button");

            expandButton.type = "button";
            expandButton.className = "expand-image";
            expandButton.textContent = "⛶";
            expandButton.title = translations[currentLanguage].expandImage;

            expandButton.setAttribute(
                "aria-label",
                translations[currentLanguage].expandImage
            );

            expandButton.addEventListener("click", () => {
                expandImage(project.media_url, project.title);
            });

            visual.appendChild(expandButton);
        }

    } else {

        const icon = document.createElement("span");

        icon.className = "visual-icon";
        icon.textContent = "F.";

        visual.appendChild(icon);
    }

    const info = document.createElement("div");
    info.className = "project-info";

    const categoryElement = document.createElement("span");
    categoryElement.className = "project-category";
    categoryElement.textContent = project.category || "PROJECT";

    const titleElement = document.createElement("h3");
    titleElement.textContent = project.title;

    const descriptionElement = document.createElement("p");
    descriptionElement.textContent = project.description || "";

    info.append(
        categoryElement,
        titleElement,
        descriptionElement
    );

    article.append(visual, info);

    return article;
}

// CARREGAR PROJETOS

async function loadProjects() {
    if (!db || !projectGrid) {
        if (projectGrid) {
            projectGrid.textContent =
                "Não foi possível conectar ao portfólio.";
        }

        return;
    }

    projectGrid.innerHTML =
        "<p class='section-description'>Carregando projetos...</p>";

    const { data, error } = await db
        .from("projects")
        .select(
            "id, title, category, description, media_url, media_type, created_at"
        )
        .order("created_at", {
            ascending: false
        });

    if (error) {
        console.error("Erro ao carregar projetos:", error);

        projectGrid.textContent =
            "Não foi possível carregar os projetos.";

        return;
    }

    projectGrid.innerHTML = "";

    if (!data || data.length === 0) {
        const empty = document.createElement("p");

        empty.className = "section-description";
        empty.id = "emptyProjects";
        empty.textContent = translations[currentLanguage].emptyProjects;

        projectGrid.appendChild(empty);

        return;
    }

    data.forEach((project, index) => {
        projectGrid.appendChild(
            createProjectElement(project, index)
        );
    });

    observeRevealElements();
}

loadProjects();
