// Local Storage Helpers
const storageKey = 'hernext_data';
function getData() {
    return JSON.parse(localStorage.getItem(storageKey)) || { users: [], achievements: [], forum: [] };
}

function saveData(data) {
    localStorage.setItem(storageKey, JSON.stringify(data));
}

// Registration Logic
document.getElementById('register-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = getData();
    const newUser = {
        name: document.getElementById('name').value,
        dob: document.getElementById('dob').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        college: document.getElementById('college').value,
        batch: document.getElementById('batch').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        notInWork: document.getElementById('notInWork').checked,
        role: document.getElementById('role').value,
        company: document.getElementById('company').value
    };

    data.users.push(newUser);
    saveData(data);
    alert('Registered successfully!');
    window.location.href = 'dashboard.html';
});

// Disable role/company if "Not in work" is checked
document.getElementById('notInWork')?.addEventListener('change', function() {
    document.getElementById('role').disabled = this.checked;
    document.getElementById('company').disabled = this.checked;
});

// Login Logic
document.getElementById('login-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const data = getData();
    const user = data.users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid credentials');
    }
});

// Post Achievement Logic
document.getElementById('achievement-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = getData();
    const text = document.getElementById('achievementText').value;
    const imgFile = document.getElementById('imageUpload').files[0];
    const imgURL = imgFile ? URL.createObjectURL(imgFile) : null;

    data.achievements.push({ text, imgURL });
    saveData(data);
    displayAchievements();
    this.reset();
});

// Display Achievements
function displayAchievements() {
    const data = getData();
    const achievementsDiv = document.getElementById('achievements');
    achievementsDiv.innerHTML = '';

    if (data.achievements.length === 0) {
        achievementsDiv.innerHTML = '<p>No achievements posted yet.</p>';
    } else {
        data.achievements.forEach(post => {
            const div = document.createElement('div');
            div.classList.add('post');
            div.innerHTML = `<p>${post.text}</p>${post.imgURL ? `<img src="${post.imgURL}" alt="Achievement Image">` : ''}`;
            achievementsDiv.appendChild(div);
        });
    }
}

// Post Forum Question Logic
document.getElementById('forum-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = getData();
    const text = document.getElementById('forumQuestion').value;
    data.forum.push({ text });
    saveData(data);
    displayForum();
    this.reset();
});

// Display Forum Questions
function displayForum() {
    const data = getData();
    const forumList = document.getElementById('forum-list');
    forumList.innerHTML = '';

    if (data.forum.length === 0) {
        forumList.innerHTML = '<li>No questions posted yet.</li>';
    } else {
        data.forum.forEach(post => {
            const li = document.createElement('li');
            li.textContent = post.text;
            forumList.appendChild(li);
        });
    }
}

// Filter Batch Members
function filterBatch() {
    const query = document.getElementById('searchBatch').value.toLowerCase();
    document.querySelectorAll('.batch-member').forEach(el => {
        el.style.display = el.textContent.toLowerCase().includes(query) ? 'block' : 'none';
    });
}

// Display Domain Roadmap
function showRoadmap(domain) {
    const roadmapDiv = document.getElementById('roadmap');
    roadmapDiv.innerHTML = `
        <h3>${domain} Roadmap</h3>
        <ul class="flowchart">
            <li>Learn Basics of ${domain}</li>
            <li>Take Intermediate Courses</li>
            <li>Build Real Projects</li>
            <li>Apply for Jobs in ${domain}</li>
        </ul>
    `;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('achievements')) displayAchievements();
    if (document.getElementById('forum-list')) displayForum();
});
