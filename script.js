
/* ==========================================
   RAVITEJA - GENAI ENGINEERING PORTFOLIO
   ========================================== */


/* 1. PORTFOLIO CONFIGURATION */

const portfolioConfig = {
    githubUrl: "https://github.com/ravitejakorada1143-byte",
    email: ""
};


/* 2. MOBILE NAVIGATION */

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


/* 3. GITHUB CONNECTION */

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


/* 4. EMAIL CONNECTION */

function setupEmailLink() {

    const emailLink = document.getElementById("emailLink");

    if (emailLink && portfolioConfig.email) {

        emailLink.href = `mailto:${portfolioConfig.email}`;

        emailLink.textContent = portfolioConfig.email;

    }
}


/* 5. INITIALIZE PORTFOLIO */

document.addEventListener("DOMContentLoaded", function () {

    setupGithubLinks();

    setupEmailLink();

    console.log("Raviteja Portfolio Loaded Successfully");

});
