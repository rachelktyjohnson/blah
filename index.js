const button = document.querySelector('button');
const input = document.querySelector('#count');
const numbersSection = document.querySelector('#numbers');

button.addEventListener('click', () => {
    // Clear existing spans
    numbersSection.innerHTML = '';

    // Get how many spans to make
    const count = Math.max(1, Math.min(4, parseInt(input.value, 10) || 1));

    // Create that many spans with random numbers
    for (let i = 0; i < count; i++) {
        const span = document.createElement('span');
        span.textContent = Math.floor(Math.random() * 5) + 1;
        numbersSection.appendChild(span);
    }
});