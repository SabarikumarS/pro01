const API_URL = "http://localhost:5000/api/auth";

async function register() {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPass").value;

    const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    const msg = document.getElementById("message");

    if (res.status === 201) {
        msg.style.color = "green";
        msg.innerText = "Registration successful! Redirecting to login...";
        
        // Wait 1.5 seconds then show login form
        setTimeout(() => {
            document.getElementById("registerForm").style.display = "none";
            document.getElementById("loginForm").style.display = "block";
            msg.innerText = "";
        }, 1500);
    } else {
        msg.style.color = "red";
        msg.innerText = data.message || data.error;
    }
}

async function login() {
    const email = document.getElementById("logEmail").value;
    const password = document.getElementById("logPass").value;

    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    const msg = document.getElementById("message");

    if (res.status === 200) {
        msg.style.color = "green";
        msg.innerText = "Login successful! Token saved in console.";
        console.log("JWT Token:", data.token);
    } else {
        msg.style.color = "red";
        msg.innerText = data.message || data.error;
    }
}
