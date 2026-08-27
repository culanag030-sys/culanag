document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const navMenu = document.getElementById('navMenu');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {

    navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
    const msgBtn = document.getElementById('msgBtn');
    const displayMessage = document.getElementById('displayMessage');

    if (msgBtn && displayMessage) {
        msgBtn.addEventListener('click', () => {
            if (displayMessage.textContent === "") {
                displayMessage.textContent = "Welcome to my personal profile page!";
            } else {
        displayMessage.textContent = "";
            }
        });
    }
})
