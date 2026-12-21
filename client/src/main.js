


import './style.css';

import {
  getArticles,
  getArticle,
  createArticle,
  updateArticle,
  searchArticles,
  signup,
  login,
 logout, 
  deleteArticle
} from './api.js';
let currentPage = 1;
let totalPages = 1;
const articlesPerPage = 6;

// ==========================================
// 1. RENDER THE INKWELL HOMEPAGE
// ==========================================

document.querySelector('#app').innerHTML = `
  <header class="navbar">
    <a href="#" class="logo">Ink<span>Well.</span></a>

    <nav>
  <a href="#home">Home</a>
  <a href="#articles">Explore Articles</a>
  <a href="#myArticles">My Articles</a>
  <a href="#about">About</a>
</nav>

    <div class="nav-actions">
  <button class="btn-login" id="loginButton">Log In</button>
  <button class="btn-primary" id="signupButton">Get Started</button>
  <button class="btn-primary" id="writeArticleButton">Write an Article</button>
  <button class="delete-button" id="logoutButton" style="display: none;">Log Out</button>
</div>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-content">
        <p class="eyebrow">YOUR IDEAS. YOUR STORIES. YOUR SPACE.</p>
        <h1>Where great stories<br>find their <span>voice.</span></h1>

        <p class="hero-description">
          Discover fresh perspectives, share your knowledge,
          and join a community of curious minds.
        </p>

        <div class="hero-actions">
          <a href="#articles" class="btn-primary">Explore Articles →</a>
          <a href="#about" class="learn-link">Learn more</a>
        </div>
      </div>

      <div class="hero-decoration">
        <div class="decoration-card">
          <span class="decoration-icon">✍️</span>
          <p>Ideas worth sharing.</p>
          <small>Stories that inspire.</small>
        </div>
      </div>
    </section>

    <section class="articles-section" id="articles">
      <div class="section-heading">
        <div>
          <p class="eyebrow">THE LATEST STORIES</p>
          <h2>Explore our articles</h2>
        </div>
        <a href="#articles" class="view-all">View all articles →</a>
      </div>

      <div class="search-container">
        <input
          type="search"
          id="searchInput"
          placeholder="Search articles by title, topic or keyword..."
        >
        <button id="searchButton" class="btn-primary">Search</button>
      </div>

            <div class="article-grid" id="articleGrid">
        <div class="loading-message">Your stories will appear here.</div>
      </div>
      <div class="pagination" id="pagination">
  <button id="previousPage" class="pagination-button" disabled>
    ← Previous
  </button>

  <span id="pageInfo">Page 1</span>

  <button id="nextPage" class="pagination-button">
    Next →
  </button>
</div>
    </section>

    <!-- MY ARTICLES DASHBOARD -->
    <section class="articles-section" id="myArticles">
      <div class="section-heading">
        <div>
          <p class="eyebrow">YOUR WRITING</p>
          <h2>My Articles</h2>
          <p>Manage and revisit the articles you have published.</p>
        </div>
      </div>

      <div class="article-grid" id="myArticlesGrid">
        <p>Log in to see the articles you have published.</p>
      </div>
    </section>

    <section class="about-section" id="about">
      <p class="eyebrow">ABOUT INKWELL</p>
      <h2>A platform for every voice.</h2>
      <p>
        InkWell brings readers and writers together through
        thoughtful articles, ideas and conversations.
      </p>
    </section>
  </main>

  <footer>
    <a href="#" class="logo">Ink<span>Well.</span></a>
    <p>© 2026 InkWell. All rights reserved.</p>
  </footer>
`;

// ==========================================
// 2. HELPER FUNCTION
// ==========================================

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character]);
}
// ==========================================
// UPDATE NAVIGATION BASED ON LOGIN STATUS
// ==========================================

function updateNavigation() {
  const isLoggedIn = Boolean(localStorage.getItem('token'));

  document.querySelector('#loginButton').style.display =
    isLoggedIn ? 'none' : 'inline-block';

  document.querySelector('#signupButton').style.display =
    isLoggedIn ? 'none' : 'inline-block';

  document.querySelector('#writeArticleButton').style.display =
    isLoggedIn ? 'inline-block' : 'none';

  document.querySelector('#logoutButton').style.display =
    isLoggedIn ? 'inline-block' : 'none';
}

// ==========================================
// 3. LOAD AND DISPLAY ARTICLES
// ==========================================

async function loadArticles() {
  const articleGrid = document.querySelector('#articleGrid');

  if (!localStorage.getItem('token')) {
    articleGrid.innerHTML = '<p>Please log in to explore articles.</p>';
    return;
  }

  articleGrid.innerHTML = '<p>Loading articles...</p>';

  try {
    const response = await getArticles(currentPage, articlesPerPage);

    currentPage = response.pagination.currentPage;
    totalPages = response.pagination.totalPages;

    displayArticleCards(response.data || []);

    updatePaginationControls();

  } catch (error) {
    articleGrid.innerHTML = `
      <p class="error-message">${escapeHTML(error.message)}</p>
      <button id="retryArticles" class="btn-primary">Try again</button>
    `;
  }
}

function displayArticleCards(articles) {
  const articleGrid = document.querySelector('#articleGrid');

  if (!articles.length) {
    articleGrid.innerHTML =
      '<p>No articles found yet. Be the first to publish!</p>';
    return;
  }

  articleGrid.innerHTML = articles.map(article => `
    <article class="article-card">
      <div class="article-category">
        ${escapeHTML(article.category || 'General')}
      </div>

      <h3>${escapeHTML(article.title)}</h3>

      <p class="article-subheading">
        ${escapeHTML(article.subheading || 'Discover this story.')}
      </p>

      <div class="article-meta">
        <span>By ${escapeHTML(article.author?.name || 'Unknown author')}</span>
        <span>${new Date(article.createdAt).toLocaleDateString()}</span>
      </div>

      <button class="read-more" data-id="${escapeHTML(article._id)}">
        Read article →
      </button>
    </article>
  `).join('');
}
function updatePaginationControls() {
  const previousButton = document.querySelector('#previousPage');
  const nextButton = document.querySelector('#nextPage');
  const pageInfo = document.querySelector('#pageInfo');
  const pagination = document.querySelector('#pagination');

  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

  previousButton.disabled = currentPage <= 1;
  nextButton.disabled = currentPage >= totalPages;

  pagination.style.display = totalPages > 1 ? 'flex' : 'none';
}
document.querySelector('#previousPage').addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    loadArticles();
  }
});

document.querySelector('#nextPage').addEventListener('click', () => {
  if (currentPage < totalPages) {
    currentPage++;
    loadArticles();
  }
});
// ==========================================
// MY ARTICLES DASHBOARD
// ==========================================

async function loadMyArticles() {
  const myArticlesGrid = document.querySelector('#myArticlesGrid');
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

  if (!localStorage.getItem('token') || !storedUser.id) {
    myArticlesGrid.innerHTML =
      '<p>Please log in to view your articles.</p>';
    return;
  }

  myArticlesGrid.innerHTML = '<p>Loading your articles...</p>';

  try {
    const response = await getArticles();

    const myArticles = (response.data || []).filter(article => {
      const authorId = article.author?._id || article.author;
      return String(authorId) === String(storedUser.id);
    });

    if (!myArticles.length) {
      myArticlesGrid.innerHTML = `
        <p>You have not published any articles yet.
        Select "Write an Article" to share your first story.</p>
      `;
      return;
    }

    myArticlesGrid.innerHTML = myArticles.map(article => `
      <article class="article-card">
        <div class="article-category">
          ${escapeHTML(article.category || 'General')}
        </div>

        <h3>${escapeHTML(article.title)}</h3>

        <p class="article-subheading">
          ${escapeHTML(article.subheading || 'Your published story.')}
        </p>

        <div class="article-meta">
          <span>By ${escapeHTML(article.author?.name || storedUser.name || 'You')}</span>
          <span>${new Date(article.createdAt).toLocaleDateString()}</span>
        </div>

        <button class="read-more" data-id="${escapeHTML(article._id)}">
          Read and manage →
        </button>
      </article>
    `).join('');

  } catch (error) {
    myArticlesGrid.innerHTML = `
      <p class="error-message">${escapeHTML(error.message)}</p>
    `;
  }
}

// Open an article from the My Articles dashboard
document.querySelector('#myArticlesGrid').addEventListener('click', async event => {
  const button = event.target.closest('.read-more');

  if (!button) return;

  try {
    button.disabled = true;
    button.textContent = 'Loading...';

    const response = await getArticle(button.dataset.id);
    displayArticle(response.data);

  } catch (error) {
    alert(error.message);

  } finally {
    button.disabled = false;
    button.textContent = 'Read and manage →';
  }
});

// ==========================================
// 4. SEARCH ARTICLES
// ==========================================

document.querySelector('#searchButton').addEventListener('click', async () => {
  const keyword = document.querySelector('#searchInput').value.trim();

  if (!keyword) {
    loadArticles();
    return;
  }

  const articleGrid = document.querySelector('#articleGrid');
  articleGrid.innerHTML = '<p>Searching articles...</p>';

  try {
    const response = await searchArticles(keyword);
    displayArticleCards(response.data || []);
  } catch (error) {
    articleGrid.innerHTML = `
      <p class="error-message">${escapeHTML(error.message)}</p>
    `;
  }
});

// ==========================================
// 5. OPEN AND DISPLAY AN ARTICLE
// ==========================================

document.querySelector('#articleGrid').addEventListener('click', async event => {
  const button = event.target.closest('.read-more');

  if (!button) return;

  const articleId = button.dataset.id;

  try {
    button.disabled = true;
    button.textContent = 'Loading...';

    const response = await getArticle(articleId);
    displayArticle(response.data);

  } catch (error) {
    alert(error.message);
  } finally {
    button.disabled = false;
    button.textContent = 'Read article →';
  }
});

function displayArticle(article) {
  document.querySelector('#articleReader')?.remove();

  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

  const authorId = article.author?._id;
  const currentUserId = storedUser.id;

  const isOwner = Boolean(
    authorId && currentUserId &&
    String(authorId) === String(currentUserId)
  );

  const reader = document.createElement('section');

  reader.id = 'articleReader';
  reader.className = 'article-reader';

  reader.innerHTML = `
    <button class="back-button" id="backToArticles">
      ← Back to articles
    </button>

    <div class="reader-content">
      <p class="eyebrow">${escapeHTML(article.category || 'General')}</p>

      <h1>${escapeHTML(article.title)}</h1>

      <p class="reader-subheading">
        ${escapeHTML(article.subheading || '')}
      </p>

      <div class="reader-meta">
        <span>By ${escapeHTML(article.author?.name || 'Unknown author')}</span>
        <span>${new Date(article.createdAt).toLocaleDateString()}</span>
      </div>

      ${isOwner ? `
        <div class="reader-actions">
          <button class="btn-primary" id="editArticleButton">
            Edit Article
          </button>

          <button class="delete-button" id="deleteArticleButton">
            Delete Article
          </button>
        </div>
      ` : ''}

      <div class="reader-divider"></div>

      <div class="reader-body">
        ${escapeHTML(article.content).replace(/\n/g, '<br><br>')}
      </div>

      <div class="reader-tags">
        ${(article.tags || []).map(tag => `
          <span class="tag">${escapeHTML(tag)}</span>
        `).join('')}
      </div>
    </div>
  `;

  document.querySelector('main').appendChild(reader);

  reader.scrollIntoView({ behavior: 'smooth' });

  document.querySelector('#backToArticles').addEventListener('click', () => {
    reader.remove();

    document.querySelector('#articles').scrollIntoView({
      behavior: 'smooth'
    });
  });

  if (isOwner) {
    document.querySelector('#editArticleButton')
      .addEventListener('click', () => openEditForm(article));

    document.querySelector('#deleteArticleButton')
      .addEventListener('click', async () => {
        const confirmed = confirm(
          'Are you sure you want to permanently delete this article?'
        );

        if (!confirmed) return;

        const deleteButton = document.querySelector('#deleteArticleButton');

        try {
          deleteButton.disabled = true;
          deleteButton.textContent = 'Deleting...';

          await deleteArticle(article._id);

          alert('Article deleted successfully!');

          reader.remove();
          await loadArticles();
          await loadMyArticles();

          document.querySelector('#articles').scrollIntoView({
            behavior: 'smooth'
          });

        } catch (error) {
          alert(error.message);
          deleteButton.disabled = false;
          deleteButton.textContent = 'Delete Article';
        }
      });
  }
}

// ==========================================
// 6. OPEN THE ARTICLE EDITING FORM
// ==========================================

function openEditForm(article) {
  document.querySelector('#publishModal')?.remove();

  document.querySelector('#app').insertAdjacentHTML('beforeend', `
    <div class="modal-overlay" id="publishModal">
      <div class="auth-modal publish-modal">
        <button class="modal-close" id="closePublishModal">&times;</button>

        <p class="eyebrow">UPDATE YOUR STORY</p>
        <h2>Edit article</h2>
        <p>Make changes to your published article.</p>

        <form id="editForm">
          <label for="editTitle">Article title</label>
          <input
            type="text"
            id="editTitle"
            minlength="5"
            value="${escapeHTML(article.title)}"
            required
          >

          <label for="editSubheading">Subheading</label>
          <input
            type="text"
            id="editSubheading"
            value="${escapeHTML(article.subheading || '')}"
          >

          <label for="editCategory">Category</label>
          <input
            type="text"
            id="editCategory"
            value="${escapeHTML(article.category || 'General')}"
          >

          <label for="editContent">Article content</label>
          <textarea
            id="editContent"
            rows="8"
            minlength="20"
            required
          >${escapeHTML(article.content)}</textarea>

          <label for="editTags">Tags (separate with commas)</label>
          <input
            type="text"
            id="editTags"
            value="${escapeHTML((article.tags || []).join(', '))}"
          >

          <button type="submit" class="btn-primary">
            Save Changes
          </button>
        </form>

        <p id="editMessage"></p>
      </div>
    </div>
  `);

  document.querySelector('#closePublishModal').addEventListener('click', () => {
    document.querySelector('#publishModal').remove();
  });

  document.querySelector('#editForm').addEventListener('submit', async event => {
    event.preventDefault();

    const message = document.querySelector('#editMessage');
    const button = event.target.querySelector('button[type="submit"]');

    const articleData = {
      title: document.querySelector('#editTitle').value.trim(),
      subheading: document.querySelector('#editSubheading').value.trim(),
      category: document.querySelector('#editCategory').value.trim() || 'General',
      content: document.querySelector('#editContent').value.trim(),
      tags: document.querySelector('#editTags').value
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)
    };

    try {
      button.disabled = true;
      button.textContent = 'Saving...';

      await updateArticle(article._id, articleData);

      const response = await getArticle(article._id);

      document.querySelector('#publishModal').remove();

      displayArticle(response.data);
      await loadArticles();
      await loadMyArticles();

    } catch (error) {
      message.textContent = error.message;
      message.style.color = 'red';
      button.disabled = false;
      button.textContent = 'Save Changes';
    }
  });
}

// ==========================================
// 7. SIGNUP FORM
// ==========================================

document.querySelector('#signupButton').addEventListener('click', () => {
  document.querySelector('#authModal')?.remove();

  document.querySelector('#app').insertAdjacentHTML('beforeend', `
    <div class="modal-overlay" id="authModal">
      <div class="auth-modal">
        <button class="modal-close" id="closeModal">&times;</button>

        <p class="eyebrow">JOIN INKWELL</p>
        <h2>Create your account</h2>
        <p>Join our community of readers and writers.</p>

        <form id="signupForm">
          <label for="signupName">Full name</label>
          <input type="text" id="signupName" required>

          <label for="signupEmail">Email address</label>
          <input type="email" id="signupEmail" required>

          <label for="signupPassword">Password</label>
          <input type="password" id="signupPassword" minlength="6" required>

          <button type="submit" class="btn-primary">Create Account</button>
        </form>

        <p id="authMessage"></p>
      </div>
    </div>
  `);

  document.querySelector('#closeModal').addEventListener('click', () => {
    document.querySelector('#authModal').remove();
  });

  document.querySelector('#signupForm').addEventListener('submit', async event => {
    event.preventDefault();

    const message = document.querySelector('#authMessage');
    const button = event.target.querySelector('button[type="submit"]');

    const userData = {
      name: document.querySelector('#signupName').value.trim(),
      email: document.querySelector('#signupEmail').value.trim(),
      password: document.querySelector('#signupPassword').value
    };

    try {
      button.disabled = true;
      button.textContent = 'Creating account...';

      await signup(userData);

      message.textContent = 'Account created successfully! You can now log in.';
      message.style.color = 'green';

      event.target.reset();

    } catch (error) {
      message.textContent = error.message;
      message.style.color = 'red';
    } finally {
      button.disabled = false;
      button.textContent = 'Create Account';
    }
  });
});

// ==========================================
// 8. LOGIN FORM
// ==========================================

document.querySelector('#loginButton').addEventListener('click', () => {
  document.querySelector('#authModal')?.remove();

  document.querySelector('#app').insertAdjacentHTML('beforeend', `
    <div class="modal-overlay" id="authModal">
      <div class="auth-modal">
        <button class="modal-close" id="closeModal">&times;</button>

        <p class="eyebrow">WELCOME BACK</p>
        <h2>Log in to InkWell</h2>
        <p>Continue exploring and sharing stories.</p>

        <form id="loginForm">
          <label for="loginEmail">Email address</label>
          <input type="email" id="loginEmail" required>

          <label for="loginPassword">Password</label>
          <input type="password" id="loginPassword" required>

          <button type="submit" class="btn-primary">Log In</button>
        </form>

        <p id="authMessage"></p>
      </div>
    </div>
  `);

  document.querySelector('#closeModal').addEventListener('click', () => {
    document.querySelector('#authModal').remove();
  });

  document.querySelector('#loginForm').addEventListener('submit', async event => {
    event.preventDefault();

    const message = document.querySelector('#authMessage');
    const button = event.target.querySelector('button[type="submit"]');

    const credentials = {
      email: document.querySelector('#loginEmail').value.trim(),
      password: document.querySelector('#loginPassword').value
    };

    try {
      button.disabled = true;
      button.textContent = 'Logging in...';

      const response = await login(credentials);

      message.textContent = `Welcome back, ${response.user.name}!`;
      message.style.color = 'green';

      setTimeout(() => {
  document.querySelector('#authModal')?.remove();

  updateNavigation();

  loadArticles();
  loadMyArticles();
}, 1000);

    } catch (error) {
      message.textContent = error.message;
      message.style.color = 'red';
    } finally {
      button.disabled = false;
      button.textContent = 'Log In';
    }
  });
});
// ==========================================
// LOGOUT FUNCTIONALITY
// ==========================================

document.querySelector('#logoutButton').addEventListener('click', () => {
  const confirmed = confirm('Are you sure you want to log out?');

  if (!confirmed) return;

  logout();

  updateNavigation();

  document.querySelector('#articleReader')?.remove();

  loadArticles();
  loadMyArticles();

  alert('You have logged out successfully.');

  document.querySelector('#home').scrollIntoView({
    behavior: 'smooth'
  });
});

// ==========================================
// 9. ARTICLE PUBLISHING FORM
// ==========================================

document.querySelector('#writeArticleButton').addEventListener('click', () => {
  if (!localStorage.getItem('token')) {
    alert('Please log in before writing an article.');
    return;
  }

  document.querySelector('#authModal')?.remove();
  document.querySelector('#publishModal')?.remove();

  document.querySelector('#app').insertAdjacentHTML('beforeend', `
    <div class="modal-overlay" id="publishModal">
      <div class="auth-modal publish-modal">
        <button class="modal-close" id="closePublishModal">&times;</button>

        <p class="eyebrow">SHARE YOUR IDEAS</p>
        <h2>Write an article</h2>
        <p>Create something worth reading.</p>

        <form id="publishForm">
          <label for="articleTitle">Article title</label>
          <input type="text" id="articleTitle" minlength="5" required>

          <label for="articleSubheading">Subheading</label>
          <input type="text" id="articleSubheading">

          <label for="articleCategory">Category</label>
          <input type="text" id="articleCategory" placeholder="e.g. Technology">

          <label for="articleContent">Article content</label>
          <textarea id="articleContent" rows="8" minlength="20" required></textarea>

          <label for="articleTags">Tags (separate with commas)</label>
          <input type="text" id="articleTags" placeholder="e.g. coding, technology">

          <button type="submit" class="btn-primary">Publish Article</button>
        </form>

        <p id="publishMessage"></p>
      </div>
    </div>
  `);

  document.querySelector('#closePublishModal').addEventListener('click', () => {
    document.querySelector('#publishModal').remove();
  });

  document.querySelector('#publishForm').addEventListener('submit', async event => {
    event.preventDefault();

    const message = document.querySelector('#publishMessage');
    const button = event.target.querySelector('button[type="submit"]');

    const articleData = {
      title: document.querySelector('#articleTitle').value.trim(),
      subheading: document.querySelector('#articleSubheading').value.trim(),
      category: document.querySelector('#articleCategory').value.trim() || 'General',
      content: document.querySelector('#articleContent').value.trim(),
      tags: document.querySelector('#articleTags').value
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)
    };

    try {
      button.disabled = true;
      button.textContent = 'Publishing...';

      await createArticle(articleData);

      message.textContent = 'Your article has been published successfully!';
      message.style.color = 'green';

      event.target.reset();

      setTimeout(() => {
        document.querySelector('#publishModal')?.remove();
        loadArticles();
        loadMyArticles();

        document.querySelector('#articles').scrollIntoView({
          behavior: 'smooth'
        });
      }, 1200);

    } catch (error) {
      message.textContent = error.message;
      message.style.color = 'red';
    } finally {
      button.disabled = false;
      button.textContent = 'Publish Article';
    }
  });
});

// ==========================================
// 10. INITIAL PAGE LOAD
// ==========================================

updateNavigation();
loadArticles();
loadMyArticles();