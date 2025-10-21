//Doms //counter animation
const counters = document.querySelectorAll(".stat h3");
const speed = 200;
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("nav-menu")


counters.forEach(counter => {

    const animate = () => {
        const value = +counter.getAttribute("data-target");
        const current = +counter.innerText;
        const increment = Math.ceil(value / speed);

        if (current < value) {
            counter.innerText = current + increment;
            setTimeout(animate,20);
        }   else {
            counter.innerText = value;
        }
    };
    animate()
});

//mobile nav toggle
hamburger.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

//close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });
});
