document.addEventListener("DOMContentLoaded", () => {

    // 1. HAMBURGER MENU TOGGLE
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // 2. DARK/LIGHT MODE TOGGLE (LocalStorage Engine)
    const themeToggle = document.getElementById("theme-toggle");
    const currentTheme = localStorage.getItem("theme");

    if (currentTheme === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggle) themeToggle.textContent = "☀️ Light Mode";
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                themeToggle.textContent = "☀️ Light Mode";
            } else {
                localStorage.setItem("theme", "light");
                themeToggle.textContent = "🌙 Dark Mode";
            }
        });
    }

    // 3. BACK TO TOP BUTTON MONITOR
    const backToTopBtn = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        if (backToTopBtn) {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = "block";
            } else {
                backToTopBtn.style.display = "none";
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 4. IMAGE CAROUSEL SLIDER ENGINE (Only executes if slider exists on page)
    const slides = document.querySelectorAll(".slide");
    const nextBtn = document.getElementById("next-slide");
    const prevBtn = document.getElementById("prev-slide");
    let currentSlide = 0;
    let slideInterval;

    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove("active"));
            if (index >= slides.length) currentSlide = 0;
            if (index < 0) currentSlide = slides.length - 1;
            slides[currentSlide].classList.add("active");
        }

        function nextSlide() {
            currentSlide++;
            showSlide(currentSlide);
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                nextSlide();
                resetTimer();
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                currentSlide--;
                showSlide(currentSlide);
                resetTimer();
            });
        }

        function startTimer() { slideInterval = setInterval(nextSlide, 3000); }
        function resetTimer() { clearInterval(slideInterval); startTimer(); }
        startTimer();
    }

    // 5. MODAL POPUP ENGINE
    const openModalBtn = document.getElementById("open-modal-btn");
    const modalOverlay = document.getElementById("modal-overlay");
    const closeModalBtn = document.getElementById("close-modal-btn");

    if (openModalBtn && modalOverlay && closeModalBtn) {
        openModalBtn.addEventListener("click", () => { modalOverlay.classList.add("open"); });
        closeModalBtn.addEventListener("click", () => { modalOverlay.classList.remove("open"); });
        window.addEventListener("click", (e) => {
            if (e.target === modalOverlay) { modalOverlay.classList.remove("open"); }
        });
    }

    // 6. REAL-TIME VALIDATION REGEX CONTROL
    const form = document.getElementById("consultation-form");
    const username = document.getElementById("username");
    const useremail = document.getElementById("useremail");
    const userphone = document.getElementById("userphone");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/; 

    function validateField(input, condition, errorElement, msg) {
        if (!input || !errorElement) return false;
        if (condition) {
            errorElement.textContent = "";
            input.style.borderColor = "#cbd5e1";
            return true;
        } else {
            errorElement.textContent = msg;
            input.style.borderColor = "#ef4444";
            return false;
        }
    }

    if (username) {
        username.addEventListener("input", () => {
            validateField(username, username.value.trim().length >= 3, document.getElementById("name-error"), "Name must be at least 3 characters.");
        });
    }
    if (useremail) {
        useremail.addEventListener("input", () => {
            validateField(useremail, emailRegex.test(useremail.value.trim()), document.getElementById("email-error"), "Enter a valid email address.");
        });
    }
    if (userphone) {
        userphone.addEventListener("input", () => {
            validateField(userphone, phoneRegex.test(userphone.value.trim()), document.getElementById("phone-error"), "Phone number must be exactly 10 digits.");
        });
    }

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const isNameValid = username ? username.value.trim().length >= 3 : true;
            const isEmailValid = useremail ? emailRegex.test(useremail.value.trim()) : true;
            const isPhoneValid = userphone ? phoneRegex.test(userphone.value.trim()) : true;

            if (isNameValid && isEmailValid && isPhoneValid) {
                alert("Form Submitted Successfully!");
                form.reset();
                if (modalOverlay) modalOverlay.classList.remove("open");
            } else {
                alert("Please fix errors before submitting.");
            }
        });
    }

    // EXTRA: ANIMATED COUNTERS 
    const counters = document.querySelectorAll(".counter");
    let animated = false;

    if (counters.length > 0) {
        function startCounters() {
            counters.forEach(counter => {
                const target = +counter.getAttribute("data-target");
                const updateCount = () => {
                    const count = +counter.innerText;
                    const speed = target / 50; 
                    if (count < target) {
                        counter.innerText = Math.ceil(count + speed);
                        setTimeout(updateCount, 30);
                    } else {
                        counter.innerText = target + "+";
                    }
                };
                updateCount();
            });
        }

        window.addEventListener("scroll", () => {
            const counterSection = document.getElementById("counter-section");
            if (!counterSection) return;
            const sectionPos = counterSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight;

            if (sectionPos < screenPos && !animated) {
                startCounters();
                animated = true;
            }
        });
    }
});