document.addEventListener('DOMContentLoaded', () => {
    const batchCards = document.querySelectorAll('.batch-card');
    const batchDetails = document.getElementById('batch-details');
    const batchTitle = document.getElementById('batch-title');
    const alumniList = document.getElementById('alumni-list');
    const searchBar = document.getElementById('search-bar');

    const alumniData = {
        "Batch 27": [
            { name: "Anita Sharma", domain: "Web Development", role: "Frontend Developer" },
            { name: "Priya Verma", domain: "AI/ML", role: "Data Scientist" }
        ],
        "Batch 28": [
            { name: "Meena Joshi", domain: "Cloud Computing", role: "Cloud Engineer" },
            { name: "Rina Kapoor", domain: "Web Development", role: "Full Stack Developer" }
        ]
    };

    batchCards.forEach(card => {
        card.addEventListener('click', () => {
            const batch = card.getAttribute('data-batch');
            batchTitle.textContent = `${batch} Alumni`;

            const alumniListHtml = (alumniData[batch] || []).map(alum => `
                <div class="alumni-card">
                    <p><strong>Name:</strong> ${alum.name}</p>
                    <p><strong>Domain:</strong> ${alum.domain}</p>
                    <p><strong>Role:</strong> ${alum.role}</p>
                </div>
            `).join('');

            alumniList.innerHTML = alumniListHtml;
            batchDetails.style.display = 'block';
        });
    });

    searchBar.addEventListener('input', () => {
        const query = searchBar.value.toLowerCase();

        const allAlumni = Object.values(alumniData).flat();
        const filteredAlumni = allAlumni.filter(alum =>
            alum.name.toLowerCase().includes(query) ||
            alum.domain.toLowerCase().includes(query) ||
            alum.role.toLowerCase().includes(query)
        );

        alumniList.innerHTML = filteredAlumni.map(alum => `
            <div class="alumni-card">
                <p><strong>Name:</strong> ${alum.name}</p>
                <p><strong>Domain:</strong> ${alum.domain}</p>
                <p><strong>Role:</strong> ${alum.role}</p>
            </div>
        `).join('');

        if (filteredAlumni.length === 0) {
            alumniList.innerHTML = '<p>No alumni found matching your search.</p>';
        }

        batchDetails.style.display = 'block';
    });
});
