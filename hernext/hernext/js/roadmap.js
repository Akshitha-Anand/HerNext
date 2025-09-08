document.addEventListener('DOMContentLoaded', () => {
    const domainCards = document.querySelectorAll('.domain-card');
    const roadmapDetails = document.getElementById('roadmap-details');
    const domainTitle = document.getElementById('domain-title');

    domainCards.forEach(card => {
        card.addEventListener('click', () => {
            const domain = card.getAttribute('data-domain');
            domainTitle.textContent = `${domain} Roadmap`;
            roadmapDetails.style.display = 'block';
        });
    });
});
