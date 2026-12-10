
/* ==========================================
   RAVITEJA - GENAI ENGINEERING PORTFOLIO
   DAY 1 TO DAY 38
   ========================================== */


/* 1. PORTFOLIO CONFIGURATION */

const portfolioConfig = {
    githubUrl: "https://github.com/ravitejakorada1143-byte",
    email: ""
};


/* 2. PROJECT DETAILS */

const projects = [

    {
        day: 1,
        title: "Python API Interfacing",
        description: "Connected Python with an external REST API and retrieved JSON data.",
        technology: "Python, Requests"
    },
    {
        day: 2,
        title: "LLM Prompt Templates",
        description: "Worked with reusable prompt templates for Large Language Models.",
        technology: "Python, GenAI"
    },
    {
        day: 3,
        title: "XML Prompt Framework",
        description: "Developed an XML-based framework for organizing AI prompts.",
        technology: "Python, XML, GenAI"
    },
    {
        day: 4,
        title: "Strict Schema Mapping & Serialization Defense",
        description: "Structured data mapping and serialization validation.",
        technology: "Python, JSON"
    },
    {
        day: 5,
        title: "Self-Healing Recursive JSON Repair Engine",
        description: "Worked on recursive JSON repair and structured data correction.",
        technology: "Python, JSON, GenAI"
    },
    {
        day: 6,
        title: "SheetDB REST API Data Persistence",
        description: "Integrated SheetDB REST APIs for data storage and retrieval.",
        technology: "Python, REST API, SheetDB"
    },
    {
        day: 7,
        title: "End-to-End Extraction & SheetDB Pipeline",
        description: "Connected data extraction with SheetDB persistence.",
        technology: "Python, SheetDB, APIs"
    },
    {
        day: 8,
        title: "Batch Ingestion & Defensive Data Validation",
        description: "Worked on batch data ingestion and defensive validation.",
        technology: "Python, JSON, Validation"
    },
    {
        day: 9,
        title: "System Audit Logging & Telemetry Tracking",
        description: "Implemented concepts for audit logs and application telemetry.",
        technology: "Python, Logging, Telemetry"
    },
    {
        day: 10,
        title: "Automated Validation & Audit Logging Pipeline",
        description: "Combined automated data validation and audit logging.",
        technology: "Python, Validation, Logging"
    },
    {
        day: 11,
        title: "ActivityWatch Local Deployment & API Discovery",
        description: "Explored ActivityWatch deployment and local API capabilities.",
        technology: "ActivityWatch, REST API"
    },
    {
        day: 12,
        title: "Developer Focus Timeline Extraction",
        description: "Worked on extracting developer activity and focus timelines.",
        technology: "Python, ActivityWatch"
    },
    {
        day: 13,
        title: "Hourly Focus Metrics Sync to Firebase",
        description: "Worked on synchronizing hourly focus metrics with Firebase.",
        technology: "Python, Firebase"
    },
    {
        day: 14,
        title: "Security Hardening & Credential Audit",
        description: "Reviewed credential handling and application security practices.",
        technology: "Python, Security"
    },
    {
        day: 15,
        title: "Audio Engineering Standards & Signal Sampling",
        description: "Explored audio engineering standards and signal sampling concepts.",
        technology: "Python, Audio Processing"
    },
    {
        day: 16,
        title: "Speech-to-Text Transcription via Whisper API",
        description: "Worked on converting audio into text using the Whisper API.",
        technology: "Python, Whisper API"
    },
    {
        day: 17,
        title: "Acoustic Anomaly & Log Probability Thresholding",
        description: "Explored acoustic anomaly detection and log probability thresholds.",
        technology: "Python, Audio Analysis"
    },
    {
        day: 18,
        title: "Azure Speech SDK Setup & Configuration",
        description: "Configured Azure Speech SDK for speech processing.",
        technology: "Python, Azure Speech SDK"
    },
    {
        day: 19,
        title: "Azure Pronunciation Assessment API Integration",
        description: "Integrated Azure pronunciation assessment capabilities.",
        technology: "Python, Azure, Speech API"
    },
    {
        day: 20,
        title: "Unscripted Speaking Evaluation Pipeline",
        description: "Worked on an automated workflow for evaluating unscripted speech.",
        technology: "Python, Speech Processing, AI"
    },
    {
        day: 21,
        title: "Computer Vision & Real-time Frame Processing with OpenCV",
        description: "Explored real-time video frame processing using OpenCV.",
        technology: "Python, OpenCV"
    },
    {
        day: 22,
        title: "Facial Landmark Tracking & Iris Coordinate Mapping",
        description: "Worked on facial landmark tracking and iris coordinate mapping.",
        technology: "Python, OpenCV, Computer Vision"
    },
    {
        day: 23,
        title: "Computer Vision Gaze Math",
        description: "Explored mathematical calculations for gaze direction detection.",
        technology: "Python, Computer Vision"
    },
    {
        day: 24,
        title: "Multi-Threaded Execution Loops",
        description: "Worked on concurrent execution and multithreaded processing.",
        technology: "Python, Multithreading"
    },
    {
        day: 25,
        title: "Centralized Proctor Alert Engine",
        description: "Worked on organizing and managing proctoring alerts.",
        technology: "Python, Alert Management"
    },
    {
        day: 26,
        title: "Firebase Telemetry Sync",
        description: "Worked on synchronizing application telemetry with Firebase.",
        technology: "Python, Firebase"
    },
    {
        day: 27,
        title: "Frontend Telemetry Display",
        description: "Worked on presenting telemetry data through a frontend interface.",
        technology: "HTML, CSS, JavaScript"
    },
    {
        day: 28,
        title: "System Optimizations",
        description: "Focused on system performance and application optimization.",
        technology: "Python, Performance Optimization"
    },
    {
        day: 29,
        title: "LLM Tool Calling Concepts",
        description: "Explored LLM tool declarations and function-calling concepts.",
        technology: "Python, LLM, Tool Calling"
    },
    {
        day: 30,
        title: "Tool Execution Routing",
        description: "Worked on routing model-selected tools to their execution functions.",
        technology: "Python, APIs, LLM"
    },
    {
        day: 31,
        title: "Asset Pilot AI",
        description: "Worked on an AI-based IT asset automation task.",
        technology: "Python, AI, Asset Management"
    },
    {
        day: 32,
        title: "Context.dev Web Scraping",
        description: "Explored web content collection using Context.dev.",
        technology: "Python, Context.dev"
    },
    {
        day: 33,
        title: "Autonomous AI Job Matching Agent",
        description: "Worked on AI-powered job discovery and candidate-job matching.",
        technology: "Python, GenAI, APIs"
    },
    {
        day: 34,
        title: "Resume Based Job Matching Agent",
        description: "Worked on extracting resume information and identifying suitable job opportunities.",
        technology: "Python, GenAI, Resume Processing"
    },
    {
        day: 35,
        title: "Fail-Safe Safeguards",
        description: "Implemented iteration counter protection to stop runaway agent loops.",
        technology: "Python, Agentic AI"
    },
    {
        day: 36,
        title: "Ticketing REST APIs",
        description: "Developed a custom HelpDesk frontend with Flask ticket creation, retrieval and status-update APIs.",
        technology: "HTML, CSS, JavaScript, Flask"
    },
    {
        day: 37,
        title: "AI Help Desk Agent",
        description: "Integrated OpenRouter with a custom HelpDesk application to generate and save AI support responses.",
        technology: "Python, Flask, OpenRouter"
    },
    {
        day: 38,
        title: "PII Data Cleansing",
        description: "Built a Python module to detect and mask email, mobile, Aadhaar and PAN information before sending sanitized text to OpenRouter.",
        technology: "Python, Regex, OpenRouter"
    }

];


/* 3. DISPLAY PROJECTS */

const projectsGrid = document.getElementById("projectsGrid");
const projectSearch = document.getElementById("projectSearch");
const projectNote = document.getElementById("projectNote");


function displayProjects(projectList) {

    if (!projectsGrid) return;

    projectsGrid.replaceChildren();

    if (projectList.length === 0) {

        const emptyCard = document.createElement("div");
        emptyCard.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = "No Projects Found";

        const description = document.createElement("p");
        description.textContent =
            "Try searching with another project name or day number.";

        emptyCard.append(title, description);
        projectsGrid.appendChild(emptyCard);

        if (projectNote) {
            projectNote.textContent = "No matching projects found.";
        }

        return;
    }

    projectList.forEach(project => {

        const card = document.createElement("article");
        card.className = "project-card";

        const day = document.createElement("div");
        day.className = "project-day";
        day.textContent =
            `DAY ${String(project.day).padStart(2, "0")}`;

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const technology = document.createElement("span");
        technology.className = "project-technology";
        technology.textContent = project.technology;

        card.append(day, title, description, technology);

        projectsGrid.appendChild(card);

    });

    if (projectNote) {
        projectNote.textContent =
            `Showing ${projectList.length} of ${projects.length} listed projects.`;
    }
}


/* 4. SEARCH PROJECTS */

if (projectSearch) {

    projectSearch.addEventListener("input", function () {

        const searchValue = this.value.toLowerCase().trim();

        const filteredProjects = projects.filter(project => {

            return (
                project.title.toLowerCase().includes(searchValue) ||
                project.description.toLowerCase().includes(searchValue) ||
                project.technology.toLowerCase().includes(searchValue) ||
                String(project.day).includes(searchValue)
            );

        });

        displayProjects(filteredProjects);
    });
}


/* 5. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });
}


/* 6. GITHUB CONNECTION */

function setupGithubLinks() {

    const githubLink = document.getElementById("githubLink");
    const contactGithub = document.getElementById("contactGithub");

    const githubUrl = portfolioConfig.githubUrl;

    [githubLink, contactGithub].forEach(link => {

        if (link && githubUrl) {

            link.href = githubUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

        }

    });
}


/* 7. EMAIL CONNECTION */

function setupEmailLink() {

    const emailLink = document.getElementById("emailLink");

    if (emailLink && portfolioConfig.email) {

        emailLink.href = `mailto:${portfolioConfig.email}`;

        emailLink.textContent = portfolioConfig.email;

    }
}


/* 8. INITIALIZE PORTFOLIO */

document.addEventListener("DOMContentLoaded", function () {

    displayProjects(projects);

    setupGithubLinks();

    setupEmailLink();

    console.log("Raviteja Portfolio Loaded Successfully");

    console.log("Total project entries:", projects.length);

});
