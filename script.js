// Data to manage the portfolio content
const portfolioData = {
    header: {
        name: "Muhammed Salih",
        links: [
            { text: "Home", url: "#home" },
            { text: "Projects", url: "#projects" },
            { text: "Experience", url: "#experience" },
            { text: "Blog", url: "#blog" }
        ]
    },
    home: {
        subheading: "Software Engineer / Backend Developer",
        bio: [
            "Hi, I'm <strong>Muhammed Salih</strong>, a backend software developer passionate about building scalable, reliable, and high-performance systems.",
            "While my primary focus is on core backend architecture, I also have strong experience developing applications that interface with the physical world. I've worked on integrating IoT devices, managing real-time monitoring dashboards, and building over-the-air (OTA) firmware update systems.",
            "I enjoy solving complex engineering challenges, whether that means architecting scalable <strong>MQTT brokers</strong> for seamless device-to-server messaging, or migrating legacy systems to <strong>WebSocket</strong> protocols for low-latency bidirectional communication.",
            "Beyond infrastructure, I also have an interest in data-driven solutions and have built predictive models for solar power systems to estimate irradiance and power outputs.",
            "My core stack revolves around <strong>Node.js</strong>, <strong>Express.js</strong>, and modern backend practices, ensuring the APIs and services I build are secure, highly maintainable, and built to scale effortlessly."
        ],
        techStack: "<strong>Tech Stack:</strong> Node.js, JavaScript, TypeScript, Express.js, PostgreSQL, MQTT (Mosquitto), WebSockets, REST APIs, IoT Integrations, Docker, Redis, Git.",
        profileImage: "./profile.jpg" // Put your picture in the portfolio folder and name it 'profile.jpg'
    },
    projects: {
        title: "Personal projects",
        description: "This page lists some of my personal projects.",
        githubUrl: "https://github.com/yourusername",
        items: [
            { date: "Apr 2026", name: "rconceptnet", url: "#", description: "A simple, performant ConceptNet CLI and server implementation in Rust. Uses SQLite for data." },
            { date: "Feb 2026", name: "approve-pr-creation-from-issue", url: "#", description: "A GitHub Action that forces potential contributors to receive an explicit approval from an Issue discussion before they can raise a PR." },
            { date: "Jan 2026", name: "oat", url: "#", description: "Ultra-lightweight, zero dependency, semantic HTML, CSS, JS UI library. ~8KB min+gz." },
            { date: "Jan 2026", name: "tinyi18n-rs", url: "#", description: "A tiny Rust i18n library that loads JSON language maps (modeled after vue-i18n)" },
            { date: "Apr 2025", name: "tinyrouter.js", url: "#", description: "A tiny, zero-dependency lib for frontend routing and navigation on top of `window.history`" },
            { date: "Mar 2025", name: "highlighted-input.js", url: "#", description: "Super tiny, zero dep Javascript lib that highlights specific keywords and tags in an &lt;input&gt; field." }
        ]
    },
    experience: {
        title: "Experience",
        description: "My professional journey and work history.",
        items: [
            {
                date: "Jul 2024 - Feb 2026",
                role: "Software Engineer",
                company: "Mecwin Technologies India Pvt Ltd",
                location: "Bengaluru, India (On-site)",
                duration: "1 yr 8 mos",
                description: [
                    "Maintained and optimized the MecwinNethra web application that integrated with IoT devices for monitoring and control.",
                    "Ideated and developed a predictive model to estimate the irradiance, expected power, voltage and current outputs of a solar power system in a specific location.",
                    "Ideated and developed an OTA firmware update system for RMS EC-200 modem, integrating HTTP and MQTT for seamless remote firmware management and updates without physical intervention.",
                    "Redesigned the ticketing system chat functionality of MecwinNethra by migrating from existing HTTP Protocol to WebSocket Protocol, resulting in real-time, bidirectional communication and improved user experience with reduced latency.",
                    "Set up the MQTT broker using Mosquitto to enable seamless communication between devices and the server.",
                    "Designed and developed an in-house web application for Quality Control system."
                ]
            }
        ]
    },
    blog: {
        title: "Blog",
        description: "Thoughts, tutorials, and insights on software engineering.",
        posts: [] // Empty for now as requested
    }
};

// Function to render the common header
function renderHeader() {
    const headerContainer = document.getElementById('header-container');
    const navLinks = portfolioData.header.links.map(link => `<li><a href="${link.url}">${link.text}</a></li>`).join('');
    
    headerContainer.innerHTML = `
        <h1>${portfolioData.header.name}</h1>
        <nav>
            <ul>
                ${navLinks}
            </ul>
        </nav>
    `;
}

// Function to render the Home page
function renderHome() {
    const mainContent = document.getElementById('main-content');
    const data = portfolioData.home;
    const bioParagraphs = data.bio.map(p => `<p>${p}</p>`).join('');

    mainContent.innerHTML = `
        <h2 class="subheading">${data.subheading}</h2>
        <div class="content-grid">
            <div class="bio">
                ${bioParagraphs}
                <p class="tech-stack">${data.techStack}</p>
            </div>
            <div class="profile-image-container">
                <div class="profile-image-wrapper">
                    <img src="${data.profileImage}" alt="${portfolioData.header.name}" class="profile-image">
                </div>
            </div>
        </div>
    `;
}

// Function to render the Projects page
function renderProjects() {
    const mainContent = document.getElementById('main-content');
    const data = portfolioData.projects;

    const projectList = data.items.map(item => `
        <div class="project-item">
            <div class="project-date">${item.date}</div>
            <div class="project-name"><a href="${item.url}">${item.name}</a></div>
            <div class="project-description"><p>${item.description}</p></div>
        </div>
    `).join('');

    mainContent.innerHTML = `
        <div class="projects-header">
            <h2>${data.title}</h2>
            <p>${data.description}</p>
        </div>
        
        <h3 class="projects-subheader">Projects on <a href="${data.githubUrl}">GitHub</a></h3>
        
        <div class="projects-list">
            ${projectList}
        </div>
    `;
}

// Function to render the Experience page
function renderExperience() {
    const mainContent = document.getElementById('main-content');
    const data = portfolioData.experience;

    const experienceList = data.items.map(item => {
        const descList = item.description.map(d => `<li>${d}</li>`).join('');
        return `
            <div class="experience-item">
                <div class="experience-date">
                    ${item.date}<br>
                    <small>${item.duration}</small>
                </div>
                <div class="experience-details">
                    <h3 class="experience-role">${item.role}</h3>
                    <div class="experience-company">${item.company} &middot; ${item.location}</div>
                    <ul class="experience-description">
                        ${descList}
                    </ul>
                </div>
            </div>
        `;
    }).join('');

    mainContent.innerHTML = `
        <div class="projects-header" style="margin-bottom: 50px;">
            <h2>${data.title}</h2>
            <p>${data.description}</p>
        </div>
        
        <div class="experience-list">
            ${experienceList}
        </div>
    `;
}

// Function to render the Blog page
function renderBlog() {
    const mainContent = document.getElementById('main-content');
    const data = portfolioData.blog;

    mainContent.innerHTML = `
        <div class="projects-header">
            <h2>${data.title}</h2>
            <p>${data.description}</p>
        </div>
        
        <div class="blog-list">
            <p style="color: #777; font-style: italic; margin-top: 40px;">No posts yet. Coming soon!</p>
        </div>
    `;
}

// Router function to handle navigation
function router() {
    const hash = window.location.hash || '#home';
    
    if (hash === '#projects') {
        renderProjects();
    } else if (hash === '#experience') {
        renderExperience();
    } else if (hash === '#blog') {
        renderBlog();
    } else {
        // Default to home
        renderHome();
    }
}

// Initialize rendering on load and hash change
window.addEventListener('hashchange', router);
document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    router();
});
