
const translations = {
    pt: {
        languageLabel: "Selecione seu idioma",
        navAbout: "Sobre",
        navSkills: "Habilidades",
        navProjects: "Projetos",
        navContact: "Contato",
        eyebrow: "DESENVOLVIMENTO DIGITAL",
        heroTitle: 'Transformando ideias em <span>soluções digitais.</span>',
        heroDescription: "Desenvolvimento de bots, scripts e websites com foco em criatividade, funcionalidade e qualidade.",
        heroButton: "Explorar projetos ↗",
        contactButton: "Entrar em contato",
        aboutEyebrow: "01 / SOBRE MIM",
        aboutTitle: "Um pouco sobre mim.",
        aboutDescription: "Tenho interesse em desenvolvimento de software e criação de soluções digitais. Trabalho com projetos como bots para Discord, scripts no Roblox Studio e websites, utilizando JavaScript e tecnologias web como HTML e CSS. Estou sempre explorando novas ferramentas e desenvolvendo minhas habilidades.",
        skillsEyebrow: "02 / HABILIDADES",
        skillsTitle: "O que eu desenvolvo.",
        discordDescription: "Bots personalizados, sistemas e automações para servidores.",
        robloxDescription: "Scripts e sistemas para experiências dentro do Roblox.",
        webDescription: "Criação de websites utilizando tecnologias modernas.",
        projectsEyebrow: "03 / PORTFÓLIO",
        projectsTitle: "Projetos selecionados.",
        projectsDescription: "Uma seleção de projetos e trabalhos desenvolvidos.",
        emptyProjects: "Novos projetos serão adicionados em breve.",
        contactEyebrow: "04 / CONTATO",
        contactTitle: "Vamos criar algo juntos?",
        contactDescription: "Tem uma ideia ou projeto em mente? Entre em contato.",
        discordButton: "Meu Discord ↗",
        footer: "Todos os direitos reservados."
    },

    en: {
        languageLabel: "Select your language",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navContact: "Contact",
        eyebrow: "DIGITAL DEVELOPMENT",
        heroTitle: 'Turning ideas into <span>digital solutions.</span>',
        heroDescription: "Development of bots, scripts and websites focused on creativity, functionality and quality.",
        heroButton: "Explore projects ↗",
        contactButton: "Get in touch",
        aboutEyebrow: "01 / ABOUT ME",
        aboutTitle: "A little about me.",
        aboutDescription: "I am interested in software development and creating digital solutions. I work on projects such as Discord bots, Roblox Studio scripts and websites, using JavaScript and web technologies such as HTML and CSS. I am always exploring new tools and developing my skills.",
        skillsEyebrow: "02 / SKILLS",
        skillsTitle: "What I develop.",
        discordDescription: "Custom bots, systems and automations for servers.",
        robloxDescription: "Scripts and systems for experiences within Roblox.",
        webDescription: "Website development using modern technologies.",
        projectsEyebrow: "03 / PORTFOLIO",
        projectsTitle: "Selected projects.",
        projectsDescription: "A selection of projects and work.",
        emptyProjects: "New projects will be added soon.",
        contactEyebrow: "04 / CONTACT",
        contactTitle: "Let's create something together?",
        contactDescription: "Have an idea or project in mind? Get in touch.",
        discordButton: "My Discord ↗",
        footer: "All rights reserved."
    }
};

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
}

languageSelect.addEventListener("change", event => {
    changeLanguage(event.target.value);
});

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
    number.textContent = String(index + 1).padStart(2, "0") + " / " +
        (project.category || "PROJECT").toUpperCase();

    visual.appendChild(number);

    if (project.media_url) {
        let mediaElement;

        if (project.media_type === "video") {
            mediaElement = document.createElement("video");
            mediaElement.controls = true;
            mediaElement.preload = "metadata";
        } else {
            mediaElement = document.createElement("img");
            mediaElement.alt = project.title;
            mediaElement.loading = "lazy";
        }

        mediaElement.src = project.media_url;
        mediaElement.className = project.media_type === "video"
            ? "project-video"
            : "project-image";

        visual.appendChild(mediaElement);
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

    info.append(categoryElement, titleElement, descriptionElement);
    article.append(visual, info);

    return article;
}

async function loadProjects() {
    if (!db || !projectGrid) {
        projectGrid.textContent = "Não foi possível conectar ao portfólio.";
        return;
    }

    projectGrid.innerHTML = "<p class='section-description'>Carregando projetos...</p>";

    const { data, error } = await db
        .from("projects")
        .select("id, title, category, description, media_url, media_type, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Erro ao carregar projetos:", error);
        projectGrid.textContent = "Não foi possível carregar os projetos.";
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
        projectGrid.appendChild(createProjectElement(project, index));
    });

    observeRevealElements();
}

loadProjects();
