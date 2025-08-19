document.addEventListener('DOMContentLoaded', () => {
    // Elementy DOM
    const colorDisplay = document.getElementById('color-display');
    const colorCodeElement = document.getElementById('color-code');
    const optionsContainer = document.getElementById('options-container');
    const resultMessage = document.getElementById('result-message');
    const nextButton = document.getElementById('next-button');

    let correctColor;

    // Funkcja generująca losowy kolor w formacie RGB
    function generateRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return { r, g, b };
    }

    // Funkcja konwertująca kolor RGB na HEX
    function rgbToHex({ r, g, b }) {
        const toHex = c => ('0' + c.toString(16)).slice(-2).toUpperCase();
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }

    // Funkcja rozpoczynająca nową rundę gry
    function newRound() {
        // Resetowanie stanu
        resultMessage.textContent = '';
        resultMessage.className = 'result-message';
        nextButton.style.visibility = 'hidden';
        optionsContainer.innerHTML = '';

        // Generowanie kolorów
        const colors = [];
        for (let i = 0; i < 4; i++) {
            colors.push(generateRandomColor());
        }

        // Wybór poprawnego koloru
        correctColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Wyświetlanie kodu HEX poprawnego koloru
        const correctHex = rgbToHex(correctColor);
        colorDisplay.style.backgroundColor = 'transparent'; // Reset koloru
        colorCodeElement.textContent = correctHex;

        // Mieszanie opcji kolorów
        colors.sort(() => 0.5 - Math.random());

        // Tworzenie przycisków opcji
        colors.forEach(color => {
            const option = document.createElement('div');
            option.classList.add('color-option');
            const hex = rgbToHex(color);
            option.style.backgroundColor = hex;
            option.dataset.hex = hex;
            option.addEventListener('click', handleOptionClick);
            optionsContainer.appendChild(option);
        });
    }

    // Funkcja obsługująca kliknięcie opcji
    function handleOptionClick(event) {
        const selectedHex = event.target.dataset.hex;
        const correctHex = rgbToHex(correctColor);

        // Zablokuj dalsze klikanie
        disableOptions();

        if (selectedHex === correctHex) {
            resultMessage.textContent = 'Poprawnie!';
            resultMessage.classList.add('correct');
        } else {
            resultMessage.textContent = 'Błędna odpowiedź';
            resultMessage.classList.add('wrong');
        }

        // Pokaż prawidłowy kolor i przycisk "Dalej"
        colorDisplay.style.backgroundColor = correctHex;
        nextButton.style.visibility = 'visible';
    }

    // Funkcja blokująca przyciski po wybraniu odpowiedzi
    function disableOptions() {
        const options = document.querySelectorAll('.color-option');
        options.forEach(option => {
            option.removeEventListener('click', handleOptionClick);
            option.style.cursor = 'not-allowed';
        });
    }

    // Listener dla przycisku "Dalej"
    nextButton.addEventListener('click', newRound);

    // Rozpocznij pierwszą rundę
    newRound();
});