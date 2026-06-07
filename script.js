/**
 * QuickTip - Offline Tip Calculator
 * Core Logic & DOM Manipulation (Vanilla JavaScript ES6+)
 */

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // PHASE 1: DOM Elements Selection
    // ==========================================
    const billAmountInput = document.getElementById('bill-amount');
    const tipPercentageSelect = document.getElementById('tip-percentage');
    const peopleCountInput = document.getElementById('people-count');
    const calculateButton = document.getElementById('calculate-btn');
    const resultContainer = document.getElementById('result');

    // ==========================================
    // PHASE 2: Event Listener Setup
    // ==========================================
    calculateButton.addEventListener('click', (event) => {
        // Prevent default form submission behavior (which reloads the page)
        event.preventDefault();
        
        // Execute calculation flow
        calculateTip();
    });

    // ==========================================
    // Core Calculation & Validation Function
    // ==========================================
    function calculateTip() {
        // 1. Get raw string values from inputs
        const billAmountRaw = billAmountInput.value.trim();
        const tipPercentageRaw = tipPercentageSelect.value;
        const peopleCountRaw = peopleCountInput.value.trim();

        // 2. Perform validation checks before parsing to handle blank/empty checks properly
        // Check if Bill Amount is blank
        if (billAmountRaw === '') {
            displayError('Invalid Bill Amount', 'Bill amount cannot be left blank. Please enter a valid number.');
            return;
        }

        // Parse numerical values
        const billAmount = parseFloat(billAmountRaw);
        const tipPercentage = parseFloat(tipPercentageRaw);
        const numberOfPeople = parseInt(peopleCountRaw, 10);

        // Check if Bill Amount is less than or equal to zero
        if (isNaN(billAmount) || billAmount <= 0) {
            displayError('Invalid Bill Amount', 'Bill amount must be a positive number greater than zero.');
            return;
        }

        // Check if Number of People is blank
        if (peopleCountRaw === '') {
            displayError('Invalid Number of People', 'Number of people cannot be left blank. Please enter at least 1 person.');
            return;
        }

        // Check if Number of People is zero
        if (numberOfPeople === 0) {
            displayError('Division by Zero', 'Number of people cannot be zero. Bill must be split between at least 1 person.');
            return;
        }

        // Check if Number of People is less than zero (or not a valid number)
        if (isNaN(numberOfPeople) || numberOfPeople < 1) {
            displayError('Invalid Number of People', 'Number of people must be a positive integer starting from 1.');
            return;
        }

        // ==========================================
        // PHASE 3: Extraction, Calculation & Rendering
        // ==========================================
        
        // Calculate outputs
        const tipAmount = billAmount * (tipPercentage / 100);
        const grandTotal = billAmount + tipAmount;
        const amountPerPerson = grandTotal / numberOfPeople;

        // Display results in DOM
        displayResults(tipAmount, grandTotal, amountPerPerson);
    }

    /**
     * Renders a clear validation error inside the results container
     * @param {string} title - The short error code/header
     * @param {string} message - User-friendly message explaining the error
     */
    function displayError(title, message) {
        resultContainer.innerHTML = `
            <div class="error-alert">
                <svg class="error-icon" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <div class="error-content">
                    <h3>${title}</h3>
                    <p>${message}</p>
                </div>
            </div>
        `;
    }

    /**
     * Renders formatted calculations in the results container
     * @param {number} tipAmount 
     * @param {number} grandTotal 
     * @param {number} amountPerPerson 
     */
    function displayResults(tipAmount, grandTotal, amountPerPerson) {
        // Format values with toFixed(2)
        const formattedTip = tipAmount.toFixed(2);
        const formattedTotal = grandTotal.toFixed(2);
        const formattedPerPerson = amountPerPerson.toFixed(2);

        // Replace previous results dynamically using template literals
        resultContainer.innerHTML = `
            <div class="results-card">
                <!-- Highlight Hero Split per Person -->
                <div class="per-person-hero">
                    <span class="hero-label">Amount Per Person</span>
                    <span class="hero-value">$${formattedPerPerson}</span>
                </div>
                
                <!-- Breakdown Details -->
                <div class="results-details">
                    <div class="detail-row">
                        <span class="detail-label">Total Tip (${tipPercentageSelect.value}%)</span>
                        <span class="detail-value" id="res-tip-amount">$${formattedTip}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Grand Total</span>
                        <span class="detail-value" id="res-grand-total">$${formattedTotal}</span>
                    </div>
                </div>
            </div>
        `;
    }
});
