const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div').querySelector('p');

checkBtn.addEventListener('click', () => {
    const phoneNumber = userInput.value.trim();

    // Empty input check
    if (phoneNumber === '') {
        alert('Please enter a phone number.');
        return;
    }

    // Regex for all valid US formats
    const regex = /^1?\s*(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;

    // Remove previous animation class
    resultsDiv.parentElement.classList.remove('show');
    void resultsDiv.offsetWidth; // trigger reflow

    if (regex.test(phoneNumber)) {
        resultsDiv.textContent = `Valid US number: ${phoneNumber}`;
        resultsDiv.style.color = 'green';
        userInput.style.borderColor = 'green';
    } else {
        resultsDiv.textContent = `Invalid US number: ${phoneNumber}`;
        resultsDiv.style.color = 'red';
        userInput.style.borderColor = 'red';
    }

    // Add animation class
    resultsDiv.parentElement.classList.add('show');

    // Auto-focus input for next number
    userInput.focus();
});

// Clear button
clearBtn.addEventListener('click', () => {
    resultsDiv.style.opacity = 0; // fade out

    setTimeout(() => {
        userInput.value = '';
        resultsDiv.textContent = '';
        resultsDiv.style.opacity = 1;
        userInput.style.borderColor = ''; // reset border
        userInput.focus();
    }, 200);
});
