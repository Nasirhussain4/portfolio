// ============================
// Smooth Button Animation
// ============================

const resumeBtn = document.querySelector("button");

resumeBtn.addEventListener("mouseenter", () => {
    resumeBtn.style.transform = "scale(1.08)";
});

resumeBtn.addEventListener("mouseleave", () => {
    resumeBtn.style.transform = "scale(1)";
});

// ============================
// Navbar Background on Scroll
// ============================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 80){
        header.style.background = "#0f172a";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.4)";
    }
    else{
        header.style.background = "#111827";
        header.style.boxShadow = "none";
    }

});

// ============================
// Typing Effect
// ============================

const text = "Frontend Developer";
const typing = document.querySelector("#home h2");

let i = 0;

typing.innerHTML = "";

function type(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);
        i++;

        setTimeout(type,100);

    }

}

type();

// ============================
// Scroll Reveal Animation
// ============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

});

sections.forEach((section)=>{

    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "all 0.8s ease";

    observer.observe(section);

});

// ============================
// Active Navbar Link
// ============================

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 150;

        if(scrollY >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.style.color="white";

        if(link.getAttribute("href")==="#"+current){
            link.style.color="#38bdf8";
        }

    });

});

// ============================
// Back To Top Button
// ============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.right = "25px";
topBtn.style.padding = "12px 16px";
topBtn.style.borderRadius = "50%";
topBtn.style.display = "none";
topBtn.style.cursor = "pointer";
topBtn.style.fontSize = "18px";
topBtn.style.zIndex = "999";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }
    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

// ============================
// Greeting According to Time
// ============================

const heading = document.querySelector("#home h1");

const hour = new Date().getHours();

let greet = "";

if(hour < 12){

    greet = "Good Morning ☀️";

}
else if(hour < 18){

    greet = "Good Afternoon 🌤️";

}
else{

    greet = "Good Evening 🌙";

}

heading.insertAdjacentHTML("beforebegin", `<h3>${greet}</h3>`);

// ============================
// Footer Year
// ============================

const footer = document.querySelector("footer p");

footer.innerHTML = `© ${new Date().getFullYear()} Nasir Hussain | All Rights Reserved`;