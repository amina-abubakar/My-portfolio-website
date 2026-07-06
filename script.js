// ===============================
// MOBILE MENU
// ===============================

function toggleMenu() {

    const nav = document.getElementById("navbar");

    nav.classList.toggle("show");

}

// ===============================
// CLOSE MENU AFTER CLICK
// ===============================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navbar").classList.remove("show");

    });

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});