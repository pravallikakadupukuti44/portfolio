// Welcome Message
window.onload = function () {
    alert("Welcome to my Portfolio Website 👋");
};

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});

// Scroll to Top Button
const topButton = document.createElement("button");
topButton.innerHTML = "↑ Top";
topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "10px";
topButton.style.display = "none";
document.body.appendChild(topButton);

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
};

topButton.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

// Auto Update Footer Year
const footer = document.querySelector("footer p");
const year = new Date().getFullYear();
footer.innerHTML = "© " + year + " Pravallika. All Rights Reserved.";