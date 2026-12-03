// Website loaded message
console.log("Welcome to Subhiksha Digital Design!");

// Smooth navigation
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log("Navigation: " + link.textContent);
    });
});

// Welcome message
window.addEventListener('load', function() {
    console.log("Website loaded successfully!");
});