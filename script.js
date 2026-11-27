document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE MENU

    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    menuBtn.addEventListener("click", function () {
        navMenu.classList.toggle("show");
    });

    document.querySelectorAll("#navMenu a").forEach(function(link) {
        link.addEventListener("click", function() {
            navMenu.classList.remove("show");
        });
    });


    // 2. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".section, .food-card, .service-card, .why-grid div"
    );

    revealElements.forEach(function(element) {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function(element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function(element) {
            element.classList.add("visible");
        });

    }


    // 3. GALLERY IMAGE POPUP

    const galleryImages = document.querySelectorAll(".gallery-grid img");
    const popup = document.getElementById("imagePopup");
    const popupImage = document.getElementById("popupImage");
    const closePopup = document.getElementById("closePopup");

    galleryImages.forEach(function(image) {

        image.addEventListener("click", function() {

            popupImage.src = image.src;
            popupImage.alt = image.alt;

            popup.classList.add("show");
        });

    });

    closePopup.addEventListener("click", function() {
        popup.classList.remove("show");
        popupImage.src = "";
    });

    popup.addEventListener("click", function(event) {

        if (event.target === popup) {
            popup.classList.remove("show");
            popupImage.src = "";
        }

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            popup.classList.remove("show");
            popupImage.src = "";
        }

    });


    // 4. BOOKING FORM VALIDATION

    const bookingForm = document.getElementById("bookingForm");
    const formMessage = document.getElementById("formMessage");

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        formMessage.textContent =
            "Thank you! Your demo enquiry is ready. Please contact Lakshmi Catering directly to confirm a booking.";

        formMessage.style.color = "green";

        bookingForm.reset();

    });


    // 5. PREVENT PAST EVENT DATES

    const eventDate = document.getElementById("eventDate");

    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    eventDate.min = localToday;


    // 6. AUTOMATIC COPYRIGHT YEAR

    document.getElementById("year").textContent =
        new Date().getFullYear();


    console.log("LAKSHMI CATERING WEBSITE LOADED SUCCESSFULLY!");
