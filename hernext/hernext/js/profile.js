document.addEventListener('DOMContentLoaded', () => {
    const profileInfo = document.getElementById('profile-info');
    const editProfileBtn = document.getElementById('edit-profile-btn');
    const editProfileForm = document.getElementById('edit-profile-form');

    const profileNameEl = document.getElementById('profile-name');
    const profileEmailEl = document.getElementById('profile-email');
    const profileDomainEl = document.getElementById('profile-domain');
    const profileLinkedinEl = document.getElementById('profile-linkedin');
    const profileBioEl = document.getElementById('profile-bio');
    const profileSkillsEl = document.getElementById('profile-skills');

    const editDomain = document.getElementById('edit-domain');
    const editLinkedin = document.getElementById('edit-linkedin');
    const editBio = document.getElementById('edit-bio');
    const editSkills = document.getElementById('edit-skills');

    let profile = JSON.parse(localStorage.getItem('hernextProfile')) || {
        name: 'Jane Doe',
        email: 'janedoe@example.com',
        domain: 'Web Development',
        linkedin: 'https://linkedin.com/in/janedoe',
        bio: 'Passionate about coding and helping others.',
        skills: 'HTML,CSS,JavaScript'
    };

    function displayProfile() {
        profileNameEl.textContent = profile.name;
        profileEmailEl.textContent = profile.email;
        profileDomainEl.textContent = profile.domain;
        profileLinkedinEl.textContent = profile.linkedin;
        profileBioEl.textContent = profile.bio;
        profileSkillsEl.textContent = profile.skills;
    }

    displayProfile();

    editProfileBtn.addEventListener('click', () => {
        editProfileForm.style.display = 'block';
        editDomain.value = profile.domain;
        editLinkedin.value = profile.linkedin;
        editBio.value = profile.bio;
        editSkills.value = profile.skills;
    });

    editProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();

        profile.domain = editDomain.value;
        profile.linkedin = editLinkedin.value;
        profile.bio = editBio.value;
        profile.skills = editSkills.value;

        localStorage.setItem('hernextProfile', JSON.stringify(profile));
        displayProfile();
        editProfileForm.style.display = 'none';
    });

    // Suggested profiles placeholder logic
    const suggestedProfilesContainer = document.getElementById('suggested-profiles');
    const suggestions = [
        { name: 'Alice Smith', domain: 'AI/ML', skills: 'Python, TensorFlow' },
        { name: 'Priya Kumar', domain: 'Cloud Computing', skills: 'AWS, Azure' },
    ];

    suggestedProfilesContainer.innerHTML = suggestions.map(s => `
        <div class="suggested-profile-card">
            <p><strong>${s.name}</strong></p>
            <p><strong>Domain:</strong> ${s.domain}</p>
            <p><strong>Skills:</strong> ${s.skills}</p>
        </div>
    `).join('');
});
