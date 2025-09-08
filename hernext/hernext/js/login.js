document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        const storedUser = JSON.parse(localStorage.getItem('hernextUser'));

        if (storedUser && storedUser.email === email && storedUser.password === password) {
            alert('Login successful!');
            // Mark user as logged in
            localStorage.setItem('hernextLoggedIn', JSON.stringify(storedUser));
            window.location.href = 'achievements.html';
        } else {
            alert('Invalid email or password.');
        }
    });
});
