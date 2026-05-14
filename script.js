// 1. Select the button
const btn = document.getElementById('theme-btn');

// 2. Listen for a click
btn.addEventListener('click', function() {
    // 3. Tell the body to "toggle" the dark-mode class
    document.body.classList.toggle('dark-mode');
    
    console.log("Theme was switched!"); 
});