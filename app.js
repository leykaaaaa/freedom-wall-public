// ===== Application State =====
let appState = {
    posts: [],
    currentPostId: null,
    isDarkMode: localStorage.getItem('darkMode') === 'true'
};

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    loadPosts();
    attachEventListeners();
});

// ===== Theme Management =====
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Apply saved theme preference
    if (appState.isDarkMode) {
        body.classList.add('dark-mode');
        updateThemeIcon();
    }
    
    // Theme toggle listener
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const body = document.body;
    appState.isDarkMode = !appState.isDarkMode;
    
    if (appState.isDarkMode) {
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
    }
    
    localStorage.setItem('darkMode', appState.isDarkMode);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = appState.isDarkMode ? '☀️' : '🌙';
}

// ===== Event Listeners =====
function attachEventListeners() {
    // Post form
    const postForm = document.getElementById('postForm');
    postForm.addEventListener('submit', handlePostSubmit);
    
    // Character counter
    const postContent = document.getElementById('postContent');
    postContent.addEventListener('input', updateCharCount);
    
    // Modal close button
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', closeCommentModal);
    
    // Modal background click
    const modal = document.getElementById('commentModal');
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeCommentModal();
        }
    });
    
    // Comment form
    const commentForm = document.getElementById('commentForm');
    commentForm.addEventListener('submit', handleCommentSubmit);
}

// ===== Post Management =====
async function handlePostSubmit(e) {
    e.preventDefault();

    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();
    const author = document.getElementById('postAuthor').value.trim() || 'Anonymous';

    if (!title || !content) {
        alert('Please fill in all required fields');
        return;
    }

    try {
        const response = await fetch('/.netlify/functions/posts', {
            method: 'POST',
            headers: {
                        // After creating a post, reload posts from the server
                        await loadPosts();
            },
            body: JSON.stringify({
                title: title,
                content: content,
                author: author
            })
        });

        if (response.ok) {
            const data = await response.json();
            appState.posts.unshift(data.post);
            renderPosts();

            // Reset form
            document.getElementById('postForm').reset();
            document.getElementById('charCount').textContent = '0';

            showNotification('Post created successfully!');
        } else {
            throw new Error('Failed to create post');
        }
    } catch (error) {
        console.error('Error creating post:', error);
        showNotification('Failed to create post. Please try again.');
    }
}

async function loadPosts() {
    try {
        const response = await fetch('/.netlify/functions/posts');
        if (response.ok) {
            const data = await response.json();
            appState.posts = data.posts || [];
        } else {
            // Fallback to sample posts if API fails
            appState.posts = getSamplePosts();
        }
    } catch (error) {
        console.error('Error loading posts:', error);
        // Fallback to sample posts
        appState.posts = getSamplePosts();
    }

    renderPosts();
}

function savePosts() {
    localStorage.setItem('freedomwallPosts', JSON.stringify(appState.posts));
}

function renderPosts() {
    const postsFeed = document.getElementById('postsFeed');
    
    if (appState.posts.length === 0) {
        postsFeed.innerHTML = `
            <div class="empty-state">
                <p>No posts yet. Be the first to share your thoughts!</p>
            </div>
        `;
        return;
    }
    
    postsFeed.innerHTML = appState.posts.map(post => createPostHTML(post)).join('');
    
    // Attach event listeners to post action buttons
    attachPostEventListeners();
}

function createPostHTML(post) {
    const date = formatDate(new Date(post.timestamp));
    const likedClass = post.liked ? 'liked' : '';
    const likeIcon = post.liked ? '❤️' : '🤍';
    
    return `
        <div class="post-card" data-post-id="${post.id}">
            <div class="post-header">
                <h3 class="post-title">${escapeHtml(post.title)}</h3>
                <div class="post-meta">
                    <span class="post-author">By ${escapeHtml(post.author)}</span>
                    <span class="post-date">${date}</span>
                </div>
            </div>
            <p class="post-content">${escapeHtml(post.content)}</p>
            <div class="post-actions">
                <div class="like-container">
                    <button class="like-btn ${likedClass}" data-post-id="${post.id}" title="Like this post">
                        ${likeIcon}
                    </button>
                    // After adding a comment, reload posts from the server
                    await loadPosts();
                </div>
                <button class="comment-btn" data-post-id="${post.id}" title="View and add comments">
                    💬 Comments
                    <span class="comment-count">${post.comments.length}</span>
                </button>
            </div>
        </div>
    `;
}

function attachPostEventListeners() {
    // Like buttons
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', handleLike);
    });
    
    // Comment buttons
    document.querySelectorAll('.comment-btn').forEach(btn => {
        btn.addEventListener('click', handleCommentBtnClick);
    });
}

async function handleLike(e) {
    const postId = parseInt(e.currentTarget.dataset.postId);
    const post = appState.posts.find(p => p.id === postId);

    if (!post) return;

    const wasLiked = post.liked;
    post.liked = !post.liked;

    try {
        const response = await fetch(`/.netlify/functions/posts/${postId}/like`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                liked: post.liked
            })
        });

        if (response.ok) {
            const data = await response.json();
            post.likes = data.likes;
            renderPosts();
        } else {
            // Revert on failure
            post.liked = wasLiked;
            throw new Error('Failed to update like');
        }
    } catch (error) {
        console.error('Error updating like:', error);
        // Revert on failure
        post.liked = wasLiked;
        showNotification('Failed to update like. Please try again.');
    }
}

// ===== Comment Management =====
function handleCommentBtnClick(e) {
    const postId = parseInt(e.currentTarget.dataset.postId);
    appState.currentPostId = postId;
    displayCommentModal(postId);
}

function displayCommentModal(postId) {
    const post = appState.posts.find(p => p.id === postId);
    if (!post) return;
    
    const modal = document.getElementById('commentModal');
    const commentsList = document.getElementById('commentsList');
    
    // Display existing comments
    if (post.comments.length === 0) {
        commentsList.innerHTML = '<div class="no-comments">No comments yet. Be the first to comment!</div>';
    } else {
        commentsList.innerHTML = post.comments.map(comment => `
            <div class="comment-item">
                <div class="comment-author">${escapeHtml(comment.author)}</div>
                <div class="comment-date">${formatDate(new Date(comment.timestamp))}</div>
                <div class="comment-text">${escapeHtml(comment.content)}</div>
            </div>
        `).join('');
    }
    
    modal.classList.add('show');
}

function closeCommentModal() {
    const modal = document.getElementById('commentModal');
    modal.classList.remove('show');
    appState.currentPostId = null;
    document.getElementById('commentForm').reset();
}

async function handleCommentSubmit(e) {
    e.preventDefault();

    const postId = appState.currentPostId;
    const post = appState.posts.find(p => p.id === postId);

    if (!post) return;

    const author = document.getElementById('commentAuthor').value.trim() || 'Anonymous';
    const content = document.getElementById('commentContent').value.trim();

    if (!content) {
        alert('Please enter a comment');
        return;
    }

    try {
        const response = await fetch(`/.netlify/functions/posts/${postId}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                author: author,
                content: content
            })
        });

        if (response.ok) {
            const data = await response.json();
            post.comments.push(data.comment);

            // Refresh modal display
            displayCommentModal(postId);

            // Reset form
            document.getElementById('commentForm').reset();
            showNotification('Comment added successfully!');
        } else {
            throw new Error('Failed to add comment');
        }
    } catch (error) {
        console.error('Error adding comment:', error);
        showNotification('Failed to add comment. Please try again.');
    }
}

// ===== Utility Functions =====
function updateCharCount() {
    const content = document.getElementById('postContent');
    const charCount = document.getElementById('charCount');
    charCount.textContent = content.value.length;
}

function formatDate(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #10b981;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Sample Data =====
function getSamplePosts() {
    return [
        {
            id: 1,
            title: 'Welcome to Freedom Wall',
            content: 'This is a space where everyone can share their thoughts freely and anonymously. You can post about anything that\'s on your mind, ask questions, or just share your perspective on life. Welcome!',
            author: 'Founder',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
            likes: 15,
            liked: false,
            comments: [
                {
                    id: 1001,
                    author: 'John Doe',
                    content: 'This is a great initiative!',
                    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
                }
            ]
        },
        {
            id: 2,
            title: 'Tips for Productive Mornings',
            content: 'I\'ve found that starting the day with a clear routine really helps. Here\'s what works for me: wake up early, have some water, do light exercise, and then plan your day. The key is consistency!',
            author: 'Anonymous',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
            likes: 8,
            liked: false,
            comments: [
                {
                    id: 2001,
                    author: 'Sarah',
                    content: 'Great tips! I\'ll try this tomorrow.',
                    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 2002,
                    author: 'Anonymous',
                    content: 'Does it work on weekends too?',
                    timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString()
                }
            ]
        }
    ];
}
