// Global state
let currentSchool = null;

// DOM Elements
const loginForm = document.getElementById('loginForm');
const resultsPage = document.getElementById('resultsPage');
const schoolLoginForm = document.getElementById('schoolLoginForm');
const studentSearchForm = document.getElementById('studentSearchForm');
const loginError = document.getElementById('loginError');
const searchError = document.getElementById('searchError');
const schoolInfo = document.getElementById('schoolInfo');
const resultCard = document.getElementById('resultCard');
const resultBody = document.getElementById('resultBody');
const logoutBtn = document.getElementById('logoutBtn');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    const savedSchool = sessionStorage.getItem('currentSchool');
    if (savedSchool) {
        currentSchool = savedSchool;
        showResultsPage();
    }
});

// Handle School Login
schoolLoginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const selectedSchool = document.getElementById('schoolSelect').value;
    const enteredPin = document.getElementById('schoolPin').value;
    
    // Validate school selection
    if (!selectedSchool) {
        showError(loginError, 'Please select a school');
        return;
    }
    
    // Validate PIN
    if (schoolPins[selectedSchool] === enteredPin) {
        currentSchool = selectedSchool;
        sessionStorage.setItem('currentSchool', currentSchool);
        hideError(loginError);
        showResultsPage();
    } else {
        showError(loginError, 'Incorrect PIN. Please try again.');
        document.getElementById('schoolPin').value = '';
    }
});

// Handle Student Search
studentSearchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let indexNumber = document.getElementById('indexNumber').value.trim().toUpperCase();
    
    // If user enters only 3 digits, convert to full format
    if (/^\d{3}$/.test(indexNumber)) {
        indexNumber = `GSR/26/${indexNumber}`;
    }
    
    // Find student
    const student = students.find(s => s["Index Number"].toUpperCase() === indexNumber);
    
    if (!student) {
        showError(searchError, 'Student not found. Please check the index number and try again.');
        resultCard.classList.add('hidden');
        return;
    }
    
    // Check if student belongs to current school
    if (student.School !== currentSchool) {
        showError(searchError, 'FORBIDDEN: You do not have permission to view this student\'s result.');
        resultCard.classList.add('hidden');
        return;
    }
    
    // Display result
    hideError(searchError);
    displayResult(student);
});

// Logout Handler
logoutBtn.addEventListener('click', function() {
    currentSchool = null;
    sessionStorage.removeItem('currentSchool');
    resultCard.classList.add('hidden');
    document.getElementById('indexNumber').value = '';
    hideError(searchError);
    showLoginPage();
});

// Show Results Page
function showResultsPage() {
    loginForm.classList.add('hidden');
    resultsPage.classList.remove('hidden');
    schoolInfo.textContent = `${currentSchool}`;
    document.getElementById('schoolSelect').value = '';
    document.getElementById('schoolPin').value = '';
}

// Show Login Page
function showLoginPage() {
    resultsPage.classList.add('hidden');
    loginForm.classList.remove('hidden');
}

// Display Student Result
function displayResult(student) {
    const isPassed = student.Result === 'PASS';
    const statusClass = isPassed ? 'status-pass' : 'status-fail';
    const messageClass = isPassed ? 'message-success' : 'message-fail';
    
    let message = '';
    if (isPassed) {
        message = `🎉 Congratulations! ${student["Candidate Name"]} has qualified to the final stage of the quiz (QUIZ TWO). Please take note and prepare for the next stage. Well done!`;
    } else {
        message = `We're sorry, ${student["Candidate Name"]} couldn't make it to the final stage. Better luck next time! Keep studying and stay motivated.`;
    }
    
    resultBody.innerHTML = `
        <div class="result-item">
            <span class="result-label">Index Number:</span>
            <span class="result-value">${student["Index Number"]}</span>
        </div>
        <div class="result-item">
            <span class="result-label">Candidate Name:</span>
            <span class="result-value">${student["Candidate Name"]}</span>
        </div>
        <div class="result-item">
            <span class="result-label">School:</span>
            <span class="result-value">${student.School}</span>
        </div>
        <div class="result-item">
            <span class="result-label">Form:</span>
            <span class="result-value">${student.Form}</span>
        </div>
        <div class="result-item">
            <span class="result-label">Score:</span>
            <span class="result-value">${student.Score} / 50</span>
        </div>
        <div class="result-item">
            <span class="result-label">Average Score:</span>
            <span class="result-value">${averageScore} / 50</span>
        </div>
        <div class="result-item">
            <span class="result-label">Status:</span>
            <span class="result-value"><span class="status-badge ${statusClass}">${student.Result}</span></span>
        </div>
        <div class="result-message ${messageClass}">
            ${message}
        </div>
    `;
    
    resultCard.classList.remove('hidden');
    
    // Scroll to result
    setTimeout(() => {
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Error Handling Functions
function showError(element, message) {
    element.textContent = message;
    element.classList.add('show');
}

function hideError(element) {
    element.textContent = '';
    element.classList.remove('show');
}

// Clear index number input when it changes
document.getElementById('indexNumber').addEventListener('input', function() {
    hideError(searchError);
    resultCard.classList.add('hidden');
});