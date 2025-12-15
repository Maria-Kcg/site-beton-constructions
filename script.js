let aboutImage = document.querySelector("#about-img");

window.addEventListener("scroll", () => {
    const value = window.scrollY;
    const translate = value * 0.15;
    aboutImage.style.transform = `translateY(-${translate}px)`;
});


const menuHamburger = document.querySelector(".menu-hamburger");
const navLinks = document.querySelector(".nav-links")
const closeMenu = document.querySelector(".close-menu")
const links = document.querySelectorAll(".nav-link a")

menuHamburger.addEventListener("click", () => {
    navLinks.classList.add("mobile-menu")
})

closeMenu.addEventListener("click", () => {
    navLinks.classList.remove("mobile-menu")
})

links.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        navLinks.classList.remove("mobile-menu")

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId)

        targetSection.scrollIntoView({behavior: "smooth"})
    })
})