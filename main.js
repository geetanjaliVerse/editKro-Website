// assets/js/main.js

document.addEventListener("DOMContentLoaded", () => {

    /*=============== NAVIGATION MENU TOGGLE ===============*/
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            menuToggle.classList.toggle("open");
        });
    }

    /*=============== SMOOTH SCROLL ===============*/
    const links = document.querySelectorAll('a[href^="#"]');
    for (let link of links) {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 60,
                    behavior: "smooth"
                });
            }
        });
    }

    /*=============== ACTIVE LINK HIGHLIGHT ON SCROLL ===============*/
    const sections = document.querySelectorAll("section[id]");
    window.addEventListener("scroll", () => {
        const scrollY = window.pageYOffset;
        sections.forEach((current) => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 80;
            const sectionId = current.getAttribute("id");

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document
                    .querySelector(".nav-menu a[href*=" + sectionId + "]")
                    ?.classList.add("active-link");
            } else {
                document
                    .querySelector(".nav-menu a[href*=" + sectionId + "]")
                    ?.classList.remove("active-link");
            }
        });
    });

    /*=============== EMAIL SUBSCRIPTION FORM HANDLER ===============*/
    const emailForm = document.querySelector("#emailForm");
    if (emailForm) {
        emailForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const email = emailForm.querySelector("input[type='email']").value;
            if (!email) return alert("Please enter a valid email address!");

            const scriptURL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
            const formData = new FormData(emailForm);

            try {
                await fetch(scriptURL, { method: "POST", body: formData });
                emailForm.reset();
                alert("✅ Thank you! Your email has been subscribed successfully.");
            } catch (error) {
                alert("❌ Error submitting form. Please try again later.");
            }
        });
    }

    /*=============== CONTACT FORM HANDLER ===============*/
    const contactForm = document.querySelector("#contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const scriptURL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
            const formData = new FormData(contactForm);

            try {
                await fetch(scriptURL, { method: "POST", body: formData });
                contactForm.reset();
                alert("✅ Your message has been sent successfully!");
            } catch (error) {
                alert("❌ There was an error sending your message. Please try again later.");
            }
        });
    }

    /*=============== PORTFOLIO FILTERING ===============*/
    const filterButtons = document.querySelectorAll(".filter-btn");
    const videoItems = document.querySelectorAll(".video-item");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const category = button.dataset.category;

            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            videoItems.forEach((item) => {
                if (category === "all" || item.dataset.category === category) {
                    item.style.display = "block";
                    item.classList.add("fade-in");
                } else {
                    item.style.display = "none";
                    item.classList.remove("fade-in");
                }
            });
        });
    });

    /*=============== SCROLL REVEAL ANIMATIONS ===============*/
    const revealElements = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add("visible");
            } else {
                el.classList.remove("visible");
            }
        });
    };
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    /*=============== BACK TO TOP BUTTON ===============*/
    const backToTop = document.querySelector(".back-to-top");
    if (backToTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /*=============== DARK/LIGHT MODE TOGGLE ===============*/
    const themeToggle = document.querySelector("#themeToggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            themeToggle.classList.toggle("active");
        });
    }

});
