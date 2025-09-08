document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('new-post-form');
    const postsContainer = document.getElementById('posts-container');

    // Load posts from localStorage
    let posts = JSON.parse(localStorage.getItem('hernextPosts')) || [];
    renderPosts();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const text = document.getElementById('post-text').value;
        const imageFile = document.getElementById('post-image').files[0];

        const reader = new FileReader();
        reader.onload = function() {
            const newPost = {
                text,
                image: reader.result,
                likes: 0,
                shares: 0
            };

            posts.unshift(newPost);
            localStorage.setItem('hernextPosts', JSON.stringify(posts));
            renderPosts();
            form.reset();
        };

        if (imageFile) {
            reader.readAsDataURL(imageFile);
        } else {
            reader.onload();
        }
    });

    function renderPosts() {
        if (posts.length === 0) {
            postsContainer.innerHTML = '<p>No posts yet. Be the first to share an achievement!</p>';
            return;
        }

        postsContainer.innerHTML = posts.map(post => `
            <div class="post">
                <p>${post.text}</p>
                ${post.image ? `<img src="${post.image}" alt="Achievement Media"/>` : ''}
                <div class="actions">
                    <span>👍 Like (${post.likes})</span>
                    <span>🔗 Share</span>
                    <span>💬 Comment</span>
                </div>
            </div>
        `).join('');
    }
});
