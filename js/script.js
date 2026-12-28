
/* Navigation and page switching for the Dr. V. Sunitha website */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    const pageButtons = document.querySelectorAll("[data-page]");
    const dropdowns = document.querySelectorAll(".dropdown");
    const submenuToggles = document.querySelectorAll(".submenu-toggle");
    const pages = document.querySelectorAll(".page");
    const year = document.getElementById("currentYear");

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Close dropdowns and nested submenus
    function closeDropdowns(except) {

        dropdowns.forEach(function (dropdown) {

            if (dropdown === except) return;

            dropdown.classList.remove("open");

            const toggle = dropdown.querySelector(
                ":scope > .dropdown-toggle"
            );

            if (toggle) {
                toggle.setAttribute("aria-expanded", "false");
            }

            const submenus = dropdown.querySelectorAll(
                ".submenu-content"
            );

            submenus.forEach(function (submenu) {
                submenu.classList.remove("show-submenu");
            });

            const submenuButtons = dropdown.querySelectorAll(
                ".submenu-toggle"
            );

            submenuButtons.forEach(function (button) {

                button.setAttribute("aria-expanded", "false");

                button.textContent =
                    "Research Guidance and Supervision ▸";
            });

        });
    }

    // Close mobile navigation
    function closeMobileMenu() {

        if (navMenu) {
            navMenu.classList.remove("open");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }
    }

    // Display selected page
    function showPage(pageId) {

        const target = document.getElementById(pageId);

        if (!target || !target.classList.contains("page")) {
            return;
        }

        pages.forEach(function (page) {
            page.classList.toggle("active", page === target);
        });

        pageButtons.forEach(function (button) {

            if (button.classList.contains("nav-link")) {
                button.classList.toggle(
                    "active",
                    button.dataset.page === pageId
                );
            }

        });

        closeDropdowns();
        closeMobileMenu();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Desktop mouse navigation
    dropdowns.forEach(function (dropdown) {

        dropdown.addEventListener("pointerenter", function (event) {

            if (!desktopPointer.matches || event.pointerType === "touch") {
                return;
            }

            closeDropdowns(dropdown);

            dropdown.classList.add("open");

            const toggle = dropdown.querySelector(
                ":scope > .dropdown-toggle"
            );

            if (toggle) {
                toggle.setAttribute("aria-expanded", "true");
            }

        });

        dropdown.addEventListener("pointerleave", function (event) {

            if (!desktopPointer.matches || event.pointerType === "touch") {
                return;
            }

            dropdown.classList.remove("open");

            const toggle = dropdown.querySelector(
                ":scope > .dropdown-toggle"
            );

            if (toggle) {
                toggle.setAttribute("aria-expanded", "false");
            }

            const submenus = dropdown.querySelectorAll(
                ".submenu-content"
            );

            submenus.forEach(function (submenu) {
                submenu.classList.remove("show-submenu");
            });

            const submenuButtons = dropdown.querySelectorAll(
                ".submenu-toggle"
            );

            submenuButtons.forEach(function (button) {
                button.setAttribute("aria-expanded", "false");
                button.textContent =
                    "Research Guidance and Supervision ▸";
            });

        });

    });

    // Mobile menu button
    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navMenu.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            closeDropdowns();

        });

    }

    // Main dropdown click
    dropdowns.forEach(function (dropdown) {

        const toggle = dropdown.querySelector(
            ":scope > .dropdown-toggle"
        );

        if (!toggle) return;

        toggle.setAttribute("aria-haspopup", "true");
        toggle.setAttribute("aria-expanded", "false");

        toggle.addEventListener("click", function (event) {

            event.stopPropagation();

            const willOpen = !dropdown.classList.contains("open");

            closeDropdowns(dropdown);

            dropdown.classList.toggle("open", willOpen);

            toggle.setAttribute(
                "aria-expanded",
                String(willOpen)
            );

        });

    });

    // Nested submenu click
    submenuToggles.forEach(function (toggle) {

        toggle.setAttribute("aria-expanded", "false");

        toggle.addEventListener("click", function (event) {

            event.stopPropagation();

            const submenu = toggle.nextElementSibling;

            if (!submenu) return;

            const willOpen =
                !submenu.classList.contains("show-submenu");

            submenu.classList.toggle(
                "show-submenu",
                willOpen
            );

            toggle.setAttribute(
                "aria-expanded",
                String(willOpen)
            );

            toggle.textContent = willOpen
                ? "Research Guidance and Supervision ▾"
                : "Research Guidance and Supervision ▸";

        });

    });

    // Page navigation buttons
    pageButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            const pageId = button.dataset.page;

            if (!pageId) return;

            event.preventDefault();

            showPage(pageId);

        });

    });

    // Close dropdowns when clicking outside navigation
    document.addEventListener("click", function (event) {

        if (!event.target.closest(".nav-menu")) {
            closeDropdowns();
        }

    });

    // Escape key closes menus
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeDropdowns();
            closeMobileMenu();
        }

    });

    // Reset mobile navigation when returning to desktop
    window.addEventListener("resize", function () {

        if (window.innerWidth > 780) {
            closeMobileMenu();
        }

    });

});
