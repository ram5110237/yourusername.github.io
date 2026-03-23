// Smooth scrolling for anchor links (if you add a nav bar later)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Optional: Add a simple current year to footer if you add one
console.log("CV Website Loaded Successfully");