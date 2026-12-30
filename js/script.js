
/* Navigation and page switching for the Dr. V. Sunitha website */

// ========================================
// 1. DOM CONTENT LOADED
// Start website setup after the HTML has been loaded.
// ========================================
document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // 2. DOM ELEMENT SELECTION
    // Get the elements used by navigation, pages and menus.
    // ========================================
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

    // ========================================
    // 3. CURRENT YEAR
    // Keep the copyright year up to date.
    // ========================================
    // Update footer year
    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ==========================================
    // SUBMENU LABEL INITIALIZATION
    // ==========================================

    submenuToggles.forEach(function (button) {

        const originalLabel = button.textContent
            .trim()
            .replace(/[▸▾]\s*$/, "")
            .trim();

        button.dataset.closedLabel = originalLabel + " ▸";
        button.dataset.openLabel = originalLabel + " ▾";

        button.textContent = button.dataset.closedLabel;

    });



    // ========================================
    // 10. CONTACT FORM
    // Validate the answer and open the visitor email in the default mail application.
    // Note: this code currently uses mailto; it does not submit to Google Apps Script.
    // ========================================
    // Contact Form Submission

    const visitorForm = document.getElementById("visitorForm");

    if (visitorForm) {

        visitorForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("visitorName").value.trim();
            const email = document.getElementById("visitorEmail").value.trim();
            const subject = document.getElementById("visitorSubject").value.trim();
            const message = document.getElementById("visitorMessage").value.trim();
            const captcha = document.getElementById("captchaAnswer").value;

            if (Number(captcha) !== 28) {
                alert("Incorrect answer. Please solve 15 + 13.");
                return;
            }

            const mailSubject = encodeURIComponent(subject);

            const mailBody = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            const mailtoLink =
                "mailto:vangalasunitha@gmail.com" +
                "?subject=" + mailSubject +
                "&body=" + mailBody;

            window.location.href = mailtoLink;

        });

    }


    // ==========================================
    // CLOSE DROPDOWNS AND NESTED SUBMENUS
    // ==========================================

    // 5. DROPDOWN MENU - Close all dropdowns except the one currently in use.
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
                button.textContent = button.dataset.closedLabel;

            });

        });
    }


    // ==========================================
    // CLOSE MOBILE NAVIGATION
    // ==========================================

    // 7. MOBILE MENU - Close the mobile navigation and reset its button state.
        function closeMobileMenu() {

        if (navMenu) {
            navMenu.classList.remove("open");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }
    }


    // ==========================================
    // TEACHING MATERIALS ACCORDION
    // ==========================================

    const teachingButtons = document.querySelectorAll(
        ".teaching-category-btn"
    );


    // Open or close category when clicked

    teachingButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const content = button.nextElementSibling;

            if (!content) return;

            const isOpen = content.classList.contains("show");

            content.classList.toggle("show", !isOpen);
            button.classList.toggle("active", !isOpen);

            button.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

        });

    });


    // Open the correct category from navigation buttons

    // 11. OTHER FUNCTIONALITY - Open the teaching category linked from navigation.
        function openTeachingCategory(targetId) {

        const targetElement = document.getElementById(targetId);

        if (!targetElement) return;

        const category = targetElement.classList.contains(
            "teaching-category"
        )
            ? targetElement
            : targetElement.closest(".teaching-category");

        if (!category) return;

        const accordionButton = category.querySelector(
            ".teaching-category-btn"
        );

        if (!accordionButton) return;

        const content = accordionButton.nextElementSibling;

        if (!content) return;

        // Open the selected category

        content.classList.add("show");
        accordionButton.classList.add("active");

        accordionButton.setAttribute(
            "aria-expanded",
            "true"
        );

        // Scroll to the selected category or subsection

        setTimeout(function () {

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 350);

    }


    // ==========================================
    // DISPLAY SELECTED PAGE
    // ==========================================

    // 4. PAGE NAVIGATION - Show the selected page and update the active navigation item.
        function showPage(pageId) {

        const target = document.getElementById(pageId);

        if (!target || !target.classList.contains("page")) {
            return;
        }

        pages.forEach(function (page) {

            page.classList.toggle(
                "active",
                page === target
            );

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


    // ========================================
    // 6. DESKTOP DROPDOWN POINTER HANDLING
    // ========================================
    // ==========================================
    // DESKTOP MOUSE NAVIGATION
    // ==========================================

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
                button.textContent = button.dataset.closedLabel;

            });

        });

    });


    // ========================================
    // 8. MOBILE MENU BUTTON
    // ========================================
    // ==========================================
    // MOBILE MENU BUTTON
    // ==========================================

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


    // ==========================================
    // MAIN DROPDOWN CLICK
    // ==========================================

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


    // ========================================
    // 6. NESTED SUBMENU
    // ========================================
    // ==========================================
    // NESTED SUBMENU CLICK
    // ==========================================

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
                ? toggle.dataset.openLabel
                : toggle.dataset.closedLabel;

        });

    });


    // ==========================================
    // PAGE NAVIGATION BUTTONS
    // ==========================================

    pageButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            const pageId = button.dataset.page;

            if (!pageId) return;

            event.preventDefault();

            showPage(pageId);

            // If this button has a Teaching Materials target,
            // open the matching accordion category.

            const teachingTarget = button.dataset.teachingTarget;

            if (pageId === "teaching-materials" && teachingTarget) {

                openTeachingCategory(teachingTarget);

            }

        });

    });


    // ========================================
    // 8. OUTSIDE CLICK HANDLING
    // Close open dropdowns when the user clicks outside navigation.
    // ========================================
    // ==========================================
    // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
    // ==========================================

    document.addEventListener("click", function (event) {

        if (!event.target.closest(".nav-menu")) {
            closeDropdowns();
        }

    });


    // ========================================
    // 9. ESCAPE KEY HANDLING
    // ========================================
    // ==========================================
    // ESCAPE KEY CLOSES MENUS
    // ==========================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeDropdowns();
            closeMobileMenu();

        }

    });


    // ==========================================
    // RESET MOBILE NAVIGATION ON DESKTOP
    // ==========================================

    window.addEventListener("resize", function () {

        if (window.innerWidth > 780) {
            closeMobileMenu();
        }

    });

});
