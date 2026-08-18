document.addEventListener('DOMContentLoaded', () => {
    const messageButton = document.getElementById('msgBtn');
    const displayMessage = document.getElementById('displayMessage');

    messageButton.addEventListener('click', () => {
        displayMessage.textContent = 'Maraming Salamat sa pag bisita.';
    });
});