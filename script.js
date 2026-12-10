// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Welcome message in browser console
console.log("Welcome to Tamilselvan's Portfolio!");

// Current year in footer
const footer = document.querySelector('footer p');

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Tamilselvan A. All Rights Reserved.`;
}