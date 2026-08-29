/* =========================================================
   BIOMED TECH - MAIN JAVASCRIPT
   ========================================================= */


/* =========================================================
   WAIT UNTIL PAGE IS LOADED
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       ELEMENTS
       ===================================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    const registrationForm =
        document.getElementById("registrationForm");

    const registrationMessage =
        document.getElementById("registrationMessage");

    const header =
        document.querySelector(".header");

    const navLinks =
        document.querySelectorAll(".nav-link");

    const sections =
        document.querySelectorAll("section[id]");



    /* =====================================================
       WHATSAPP NUMBER
       ===================================================== */

    const whatsappNumber = "919751813346";



    /* =====================================================
       MOBILE MENU
       ===================================================== */

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {

            navbar.classList.toggle("active");

            const isOpen =
                navbar.classList.contains("active");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close Menu"
                    : "Open Menu"
            );

        });


        /* Close menu after clicking navigation */

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open Menu"
                );

            });

        });

    }



    /* =====================================================
       SMOOTH SCROLLING
       ===================================================== */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(function (anchor) {

        anchor.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    const headerHeight =
                        header
                            ? header.offsetHeight
                            : 0;

                    const targetPosition =
                        target.offsetTop -
                        headerHeight -
                        10;

                    window.scrollTo({

                        top: targetPosition,

                        behavior: "smooth"

                    });

                }

            }
        );

    });



    /* =====================================================
       HEADER SCROLL EFFECT
       ===================================================== */

    function handleHeaderScroll() {

        if (!header) {
            return;
        }

        if (window.scrollY > 50) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }

    window.addEventListener(
        "scroll",
        handleHeaderScroll
    );

    handleHeaderScroll();



    /* =====================================================
       ACTIVE NAVIGATION LINK
       ===================================================== */

    function updateActiveNavigation() {

        let currentSection = "";

        const scrollPosition =
            window.scrollY + 150;


        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop;

            const sectionHeight =
                section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition <
                    sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(function (link) {

            link.classList.remove(
                "active"
            );

            const linkTarget =
                link.getAttribute("href");


            if (
                linkTarget ===
                "#" + currentSection
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );

    updateActiveNavigation();



    /* =====================================================
       SCROLL REVEAL ANIMATION
       ===================================================== */

    const animatedElements =
        document.querySelectorAll(
            ".program-card, " +
            ".equipment-card, " +
            ".curriculum-item, " +
            ".method-card, " +
            ".contact-card, " +
            ".about-content, " +
            ".about-logo, " +
            ".registration-content, " +
            ".registration-form"
        );


    if (
        "IntersectionObserver" in window
    ) {

        const observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "show"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.12
                }
            );


        animatedElements.forEach(
            function (element) {

                element.classList.add(
                    "reveal"
                );

                observer.observe(
                    element
                );

            }
        );

    } else {

        animatedElements.forEach(
            function (element) {

                element.classList.add(
                    "show"
                );

            }
        );

    }



    /* =====================================================
       REGISTRATION FORM
       SEND DETAILS TO WHATSAPP
       ===================================================== */

    if (registrationForm) {

        registrationForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /* -----------------------------------------
                   GET FORM VALUES
                   ----------------------------------------- */

                const name =
                    document
                        .getElementById("name")
                        ?.value
                        .trim() || "";


                const email =
                    document
                        .getElementById("email")
                        ?.value
                        .trim() || "";


                const phone =
                    document
                        .getElementById("phone")
                        ?.value
                        .trim() || "";


                const qualification =
                    document
                        .getElementById("qualification")
                        ?.value
                        .trim() || "";


                const message =
                    document
                        .getElementById("message")
                        ?.value
                        .trim() || "";



                /* -----------------------------------------
                   BASIC VALIDATION
                   ----------------------------------------- */

                if (!name) {

                    showFormMessage(
                        "Please enter your full name.",
                        "error"
                    );

                    return;

                }


                if (!email) {

                    showFormMessage(
                        "Please enter your email address.",
                        "error"
                    );

                    return;

                }


                if (!phone) {

                    showFormMessage(
                        "Please enter your WhatsApp number.",
                        "error"
                    );

                    return;

                }


                if (!qualification) {

                    showFormMessage(
                        "Please select your qualification.",
                        "error"
                    );

                    return;

                }



                /* -----------------------------------------
                   PHONE VALIDATION
                   ----------------------------------------- */

                const cleanPhone =
                    phone.replace(
                        /[^0-9]/g,
                        ""
                    );


                if (
                    cleanPhone.length < 10
                ) {

                    showFormMessage(
                        "Please enter a valid WhatsApp number.",
                        "error"
                    );

                    return;

                }



                /* -----------------------------------------
                   WHATSAPP MESSAGE
                   ----------------------------------------- */

                const whatsappMessage =

                    "Hello BioMed Tech,%0A%0A" +

                    "*New Training Enquiry*%0A%0A" +

                    "*Name:* " +
                    encodeURIComponent(name) +

                    "%0A" +

                    "*Email:* " +
                    encodeURIComponent(email) +

                    "%0A" +

                    "*WhatsApp:* " +
                    encodeURIComponent(phone) +

                    "%0A" +

                    "*Qualification:* " +
                    encodeURIComponent(
                        qualification
                    ) +

                    "%0A" +

                    "*Message:* " +
                    encodeURIComponent(
                        message || "No message provided"
                    ) +

                    "%0A%0A" +

                    "I am interested in the BioMed Tech Biomedical Engineering Training Program.";



                /* -----------------------------------------
                   WHATSAPP URL
                   ----------------------------------------- */

                const whatsappURL =
                    "https://wa.me/" +
                    whatsappNumber +
                    "?text=" +
                    whatsappMessage;



                /* -----------------------------------------
                   SUCCESS MESSAGE
                   ----------------------------------------- */

                showFormMessage(
                    "Opening WhatsApp...",
                    "success"
                );



                /* -----------------------------------------
                   OPEN WHATSAPP
                   ----------------------------------------- */

                setTimeout(
                    function () {

                        window.open(
                            whatsappURL,
                            "_blank"
                        );

                    },
                    500
                );

            }
        );

    }



    /* =====================================================
       FORM MESSAGE FUNCTION
       ===================================================== */

    function showFormMessage(
        message,
        type
    ) {

        if (!registrationMessage) {
            return;
        }

        registrationMessage.textContent =
            message;

        registrationMessage.className =
            "";

        registrationMessage.classList.add(
            type
        );

    }



    /* =====================================================
       WHATSAPP BUTTONS
       ===================================================== */

    const whatsappButtons =
        document.querySelectorAll(
            ".whatsapp-button"
        );


    whatsappButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    const message =
                        "Hello BioMed Tech, I would like to know more about the Biomedical Engineering Training Program.";

                    const url =
                        "https://wa.me/" +
                        whatsappNumber +
                        "?text=" +
                        encodeURIComponent(
                            message
                        );

                    window.open(
                        url,
                        "_blank"
                    );

                }
            );

        }
    );



    /* =====================================================
       CURRENT YEAR
       ===================================================== */

    const yearElement =
        document.getElementById("year");


    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }



    /* =====================================================
       BACK TO TOP BUTTON
       ===================================================== */

    let backToTop =
        document.getElementById(
            "backToTop"
        );


    if (!backToTop) {

        backToTop =
            document.createElement(
                "button"
            );

        backToTop.id =
            "backToTop";

        backToTop.type =
            "button";

        backToTop.innerHTML =
            "↑";

        backToTop.setAttribute(
            "aria-label",
            "Back to top"
        );

        document.body.appendChild(
            backToTop
        );

    }


    window.addEventListener(
        "scroll",
        function () {

            if (
                window.scrollY > 500
            ) {

                backToTop.classList.add(
                    "visible"
                );

            } else {

                backToTop.classList.remove(
                    "visible"
                );

            }

        }
    );


    backToTop.addEventListener(
        "click",
        function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );



    /* =====================================================
       EQUIPMENT PAGE LINK
       ===================================================== */

    const equipmentLinks =
        document.querySelectorAll(
            'a[href="equipment.html"]'
        );


    equipmentLinks.forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    window.location.href =
                        "equipment.html";

                }
            );

        }
    );



    /* =====================================================
       WHATSAPP NUMBER AUTO FORMAT
       ===================================================== */

    const phoneInput =
        document.getElementById("phone");


    if (phoneInput) {

        phoneInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value.replace(
                        /[^0-9+\-\s]/g,
                        ""
                    );

            }
        );

    }



    /* =====================================================
       PREVENT EMPTY # LINKS
       ===================================================== */

    document.querySelectorAll(
        'a[href="#"]'
    ).forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                }
            );

        }
    );



    /* =====================================================
       CONSOLE INFORMATION
       ===================================================== */

    console.log(
        "BioMed Tech website loaded successfully."
    );

    console.log(
        "WhatsApp: +91 97518 13346"
    );

});



/* =========================================================
   END OF SCRIPT
   ========================================================= */