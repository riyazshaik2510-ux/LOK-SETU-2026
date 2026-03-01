// --- LOK-SETU REAL AUTHENTICATION LOGIC ---

// 1. Initialize the Security Verifier (reCAPTCHA)
window.onload = function () {
    if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
            'size': 'invisible', // Stays hidden unless suspicious activity is detected
            'callback': (response) => {
                console.log("Security verification complete.");
            }
        });
        window.recaptchaVerifier.render();
    }
};

// 2. Function to trigger the OTP SMS
function loginUser(e) {
    e.preventDefault();
    const phoneInput = document.getElementById('phone').value;

    if (phoneInput.length !== 10) {
        alert(getTranslation('alert_phone_invalid'));
        return;
    }

    const phoneNumber = "+91" + phoneInput;
    const appVerifier = window.recaptchaVerifier;

    console.log("Requesting OTP for:", phoneNumber);

    // Call Firebase Auth
    firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
        .then((confirmationResult) => {
            // Success: OTP Sent
            window.confirmationResult = confirmationResult;

            // Ask user for the code
            let code = prompt(getTranslation('alert_enter_otp'));

            if (code) {
                verifyOTP(code);
            }
        }).catch((error) => {
            console.error("SMS Error:", error);
            alert("Error: " + error.message);
            // Reset captcha if it fails
            if (window.grecaptcha) grecaptcha.reset();
        });
}

// 3. Function to verify the OTP code
function verifyOTP(code) {
    window.confirmationResult.confirm(code).then((result) => {
        const user = result.user;

        // Save the phone number as the session key
        localStorage.setItem('userPhone', user.phoneNumber);

        alert(getTranslation('alert_auth_success'));

        // Redirect to the Dashboard
        window.location.href = 'dashboard.html';

    }).catch((error) => {
        alert(getTranslation('alert_auth_fail'));
    });
}

// 4. Session Protection (Run this on dashboard.html)
function checkAuth() {
    const user = localStorage.getItem('userPhone');
    if (!user) {
        // If not logged in, send back to login page
        window.location.href = 'index.html';
    }
}

// 5. Logout Function
function logout() {
    firebase.auth().signOut().then(() => {
        localStorage.removeItem('userPhone');
        window.location.href = 'index.html';
    });
}