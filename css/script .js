document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero-section');
    
    // Add a simple click event to the hero section
    hero.addEventListener('click', () => {
        // Change the background color on click
        const newColor = `#${Math.floor(Math.random()*16777215).toString(16)}`;
        hero.style.backgroundColor = newColor;
    });
});