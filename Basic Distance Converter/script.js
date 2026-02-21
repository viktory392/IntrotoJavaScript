// Written by Vik Sinha
// Cleaned up by Gemini


// Wait for the DOM to fully load before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    // Select the UI elements from the HTML
    const inputField = document.getElementById('user-input');
    const submitBtn = document.getElementById('submit-btn');
    const resultDisplay = document.querySelector('.bottom p');

    /**
     * Converts miles to kilometers
     * @param {number} miles
     * @returns {number} kilometers
     */
    const convertToKm = (miles) => {
        return miles * 1.6;
    };

    // Add click event listener to the Primary Button
    submitBtn.addEventListener('click', () => {
        const milesValue = parseFloat(inputField.value);

        // Validation: Check if the input is a valid number
        if (!isNaN(milesValue)) {
            const kmValue = convertToKm(milesValue);
            
            // Update the UI with the result (rounded to 2 decimal places)
            resultDisplay.innerHTML = `<strong>${milesValue} miles</strong> is approximately <strong>${kmValue.toFixed(2)} kilometers</strong>.`;
            resultDisplay.style.color = "#333"; // Ensure text is visible
        } else {
            // Error handling for non-numeric input
            resultDisplay.textContent = "Please enter a valid number for miles.";
            resultDisplay.style.color = "red";
        }
    });
});