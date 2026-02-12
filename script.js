// 1. Wait for the DOM (the HTML) to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // 2. Select an element (the <h1> inside our header)
    const mainTitle = document.querySelector('header h1');
    const mainContent = document.querySelector('main p');

    // 3. Add an "Event Listener"
    mainTitle.addEventListener('click', () => {
        // 4. Change the content dynamically
        mainTitle.textContent = "You clicked the title! 🚀";
        mainTitle.style.color = "#e74c3c"; // A nice red
        
        mainContent.innerHTML = "JavaScript just modified this text without a page reload.";
        
        console.log("The user interacted with the header.");
    });

});
