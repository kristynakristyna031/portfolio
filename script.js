// =======================================
// PORTFOLIO
// =======================================

const categories = document.querySelectorAll(".portfolio-category");

// při načtení schovej všechny sekce
categories.forEach(category => {

    const content = category.querySelector(".category-content");
    const arrow = category.querySelector(".arrow");

    content.style.display = "none";
    arrow.textContent = "+";

});


// =======================================
// Kliknutí na tlačítko sekce
// =======================================

categories.forEach(category => {

    const button = category.querySelector(".category-button");
    const content = category.querySelector(".category-content");
    const arrow = category.querySelector(".arrow");

    button.addEventListener("click", () => {

        if (content.style.display === "none") {

            content.style.display = "block";
            arrow.textContent = "−";

        } else {

            content.style.display = "none";
            arrow.textContent = "+";

        }

    });

});


// =======================================
// Podsekce (např. Counterpoint, Painting)
// =======================================

document.querySelectorAll(".subcategory").forEach(subcategory => {

    const button = subcategory.querySelector(".subcategory-button");
    const content = subcategory.querySelector(".subcategory-content");
    const arrow = subcategory.querySelector(".arrow");

    content.style.display = "none";

    button.addEventListener("click", () => {

        const isClosed = content.style.display === "none";

        content.style.display = isClosed ? "block" : "none";
        arrow.textContent = isClosed ? "−" : "+";

    });

});


// =======================================
// Horní navigace
// =======================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        const href = link.getAttribute("href");

        if (!href.startsWith("#")) return;

        const target = document.querySelector(href);

        if (!target) return;

        categories.forEach(category => {

            const content = category.querySelector(".category-content");
            const arrow = category.querySelector(".arrow");

            if (category === target) {

                content.style.display = "block";
                arrow.textContent = "−";

            } else {

                content.style.display = "none";
                arrow.textContent = "+";

            }

        });

    });

});