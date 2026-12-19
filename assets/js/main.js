// Hirenya Enterprises | Shared interactions
(() => {
    "use strict";

    const desktopNav = window.matchMedia("(min-width: 992px)");
    const productDropdown = document.querySelector(".navbar .nav-item.dropdown");
    const productToggle = productDropdown?.querySelector(".dropdown-toggle");
    const productMenu = productDropdown?.querySelector(".dropdown-menu");

    // Desktop: open the Products menu on hover. Mobile: keep Bootstrap's tap menu.
    const configureProductDropdown = () => {
        if (!productDropdown || !productToggle || !productMenu) return;

        if (desktopNav.matches) {
            productToggle.removeAttribute("data-bs-toggle");

            productDropdown.addEventListener("mouseenter", showProductMenu);
            productDropdown.addEventListener("mouseleave", hideProductMenu);
            productDropdown.addEventListener("focusin", showProductMenu);
            productDropdown.addEventListener("focusout", (event) => {
                if (!productDropdown.contains(event.relatedTarget)) {
                    hideProductMenu();
                }
            });
        } else {
            productToggle.setAttribute("data-bs-toggle", "dropdown");
            productDropdown.removeEventListener("mouseenter", showProductMenu);
            productDropdown.removeEventListener("mouseleave", hideProductMenu);
            productDropdown.removeEventListener("focusin", showProductMenu);
            productDropdown.removeEventListener("focusout", hideProductMenu);
            hideProductMenu();
        }
    };

    const showProductMenu = () => {
        if (!productDropdown || !productToggle || !productMenu) return;
        productMenu.classList.add("show");
        productToggle.setAttribute("aria-expanded", "true");
    };

    const hideProductMenu = () => {
        if (!productDropdown || !productToggle || !productMenu) return;
        productMenu.classList.remove("show");
        productToggle.setAttribute("aria-expanded", "false");
    };

    configureProductDropdown();
    desktopNav.addEventListener("change", configureProductDropdown);

    // Mark the current page in the main navigation.
    const currentPage = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar .nav-link").forEach((link) => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    // Reveal content as it enters the viewport.
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("visible"));
    }

    // Back-to-top control.
    const backTop = document.querySelector(".back-top");

    if (backTop) {
        window.addEventListener("scroll", () => {
            backTop.classList.toggle("show", window.scrollY > 450);
        });

        backTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Demo form feedback. Connect to an email or CRM endpoint before launch.
    document.querySelectorAll("[data-demo-form]").forEach((form) => {
        form.addEventListener("submit", (event) => {
            event.preventDefault();

            if (!form.reportValidity()) return;

            const alertBox = form.querySelector(".form-feedback");

            if (alertBox) {
                alertBox.classList.remove("d-none");
                alertBox.textContent =
                    "Thank you! Your details have been captured in this demo. " +
                    "Please connect this form to your email or CRM to receive live enquiries.";
            }

            form.reset();
        });
    });
})();
