// =======================================
// Vandana Beauty Parlour
// Premium JavaScript
// =======================================

// Navbar Shadow on Scroll
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.classList.add("shadow");

    } else {

        navbar.classList.remove("shadow");

    }

});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// Back To Top Button
const backTop = document.createElement("button");

backTop.innerHTML = "↑";

backTop.id = "backTop";

document.body.appendChild(backTop);

backTop.style.cssText = `
position:fixed;
bottom:30px;
right:25px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#e91e63;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 10px 20px rgba(0,0,0,.2);
transition:.3s;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backTop.style.display = "block";

    } else {

        backTop.style.display = "none";

    }

});

backTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// Hero Image Animation
const heroImage = document.querySelector(".hero-img");

if (heroImage) {

    heroImage.addEventListener("mouseenter", () => {

        heroImage.style.transform = "scale(1.05)";

    });

    heroImage.addEventListener("mouseleave", () => {

        heroImage.style.transform = "scale(1)";

    });

}

// Loading Screen
window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }

});

// Fade-in Animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(".fade-up").forEach((el) => {

    observer.observe(el);

});

// Counter Animation
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {

            counter.innerText = Math.ceil(current + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});

// Gallery Image Popup
document.querySelectorAll(".gallery img").forEach(img => {

    img.addEventListener("click", () => {

        const popup = document.createElement("div");

        popup.style.cssText = `
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,.8);
display:flex;
align-items:center;
justify-content:center;
z-index:9999;
cursor:pointer;
`;

        popup.innerHTML = `<img src="${img.src}" style="max-width:90%;max-height:90%;border-radius:10px;">`;

        document.body.appendChild(popup);

        popup.addEventListener("click", () => {

            popup.remove();

        });

    });

});

// Current Year in Footer
const year = document.getElementById("year");

if (year) {

    year.innerHTML = new Date().getFullYear();

}

// Console Message
console.log("%cWelcome to Vandana Beauty Parlour",
"color:#fff;background:#9c27b0;padding:10px;border-radius:5px;font-size:16px;");