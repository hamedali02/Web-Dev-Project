// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved user preference in localStorage
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'high-contrast') {
        body.classList.add('high-contrast');
        themeToggle.textContent = 'Disable High Contrast';
    }

    // Add click event listener to the button
    themeToggle.addEventListener('click', () => {
        // Toggle the 'high-contrast' class on the body element
        body.classList.toggle('high-contrast');
        
        // Update button text and save preference
        if (body.classList.contains('high-contrast')) {
            themeToggle.textContent = 'Disable High Contrast';
            localStorage.setItem('theme', 'high-contrast');
        } else {
            themeToggle.textContent = 'Toggle Contrast';
            localStorage.setItem('theme', 'default');
        }
    });
});