// DOM Elements
const articleGrid = document.querySelector('.article-grid');
const articleForm = document.querySelector('#article-form');
const articleContent = document.querySelector('#article-content');
const loadingIndicator = document.querySelector('.loading');
const searchInput = document.querySelector('#search-input');
const tagFilter = document.querySelector('#tag-filter');
const categoryFilter = document.querySelector('#category-filter');
const languageFilter = document.querySelector('#language-filter');
const archiveFilter = document.querySelector('#archive-filter');
const passwordForm = document.querySelector('#password-form');
const passwordInput = document.querySelector('#password-input');
const passwordSubmit = document.querySelector('#password-submit');
const passwordError = document.querySelector('#password-error');
const themeToggle = document.querySelector('#theme-toggle');
const terminalToggle = document.querySelector('#terminal-toggle');
const languageToggle = document.querySelector('#language-toggle');
const bookmarkToggle = document.querySelector('#bookmark-toggle');
const exportPDF = document.querySelector('#export-pdf');
const relatedArticles = document.querySelector('#related-articles');

// Initialize AdSense
function initAdSense() {
    try {
        (adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
        console.error('AdSense error:', error);
    }
}

// Display Articles
function displayArticles(articles = null) {
    if (!articleGrid) return;
    
    // If no articles provided, get published articles
    if (!articles) {
        articles = getPublishedArticles();
    }
    
    // Apply filters if they exist
    if (searchInput && searchInput.value) {
        articles = searchArticles(searchInput.value);
    }
    
    if (tagFilter && tagFilter.value) {
        articles = getArticlesByTag(tagFilter.value);
    }
    
    if (categoryFilter && categoryFilter.value) {
        articles = getArticlesByCategory(categoryFilter.value);
    }
    
    if (languageFilter && languageFilter.value) {
        articles = getArticlesByLanguage(languageFilter.value);
    }
    
    if (archiveFilter && archiveFilter.value) {
        const [month, year] = archiveFilter.value.split('-');
        articles = getArticlesByDate(parseInt(month), parseInt(year));
    }
    
    articleGrid.innerHTML = articles.length ? articles.map(article => `
        <article class="article-card">
            <div class="article-image">
                <img src="${article.featuredImage}" alt="${article.title}">
            </div>
            <div class="article-content">
                <h2>${article.title}</h2>
                <div class="article-meta">
                    <span class="date">${new Date(article.publishDate).toLocaleDateString()}</span>
                    <span class="views">👁️ ${getArticleViews(article.id)} views</span>
                    ${article.isPasswordProtected ? '<span class="locked">🔒 Password Protected</span>' : ''}
                </div>
                <p>${article.summary}</p>
                <div class="article-tags">
                    ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="article-actions">
                    <a href="article.html?id=${article.id}" class="btn">Read More</a>
                    <button onclick="toggleBookmark('${article.id}')" class="btn bookmark-btn ${isBookmarked(article.id) ? 'bookmarked' : ''}">
                        ${isBookmarked(article.id) ? '🔖 Saved' : '🔖 Save'}
                    </button>
                </div>
            </div>
        </article>
    `).join('') : '<p>No articles found. Try adjusting your filters.</p>';
}

// Handle Article Form Submission
function handleArticleSubmit(event) {
    event.preventDefault();
    
    if (!isAdmin()) {
        alert('Unauthorized: Admin access required');
        return;
    }
    
    const formData = new FormData(event.target);
    const article = {
        title: formData.get('title'),
        content: formData.get('content'),
        tags: formData.get('tags') ? formData.get('tags').split(',').map(tag => tag.trim()) : [],
        category: formData.get('category'),
        password: formData.get('password') || null,
        featuredImage: formData.get('featuredImage') || 'https://source.unsplash.com/random/800x400/?hacking,security',
        isDraft: formData.get('isDraft') === 'on',
        publishDate: formData.get('publishDate') || new Date().toISOString(),
        language: formData.get('language') || 'en'
    };
    
    if (event.target.dataset.mode === 'edit') {
        const id = new URLSearchParams(window.location.search).get('id');
        updateArticle(id, article);
    } else {
        createArticle(article);
    }
    
    window.location.href = 'index.html';
}

// Display Single Article
function displayArticle() {
    if (!articleContent) return;
    
    const params = new URLSearchParams(window.location.search);
    const articleId = params.get('id');
    const article = getArticle(articleId);
    
    if (article) {
        // Increment view count
        incrementArticleViews(articleId);
        
        // Check if password protected
        if (article.isPasswordProtected) {
            const storedPassword = sessionStorage.getItem(`article_password_${articleId}`);
            
            if (storedPassword === article.password) {
                // Password is correct, show article
                showArticleContent(article);
            } else {
                // Show password form
                showPasswordForm(article);
            }
        } else {
            // Not password protected, show article
            showArticleContent(article);
        }
    } else {
        articleContent.innerHTML = '<p>Article not found</p>';
    }
}

// Show password form
function showPasswordForm(article) {
    articleContent.innerHTML = `
        <div class="password-protected">
            <h1>${article.title}</h1>
            <p>This article is password protected.</p>
            <form id="password-form">
                <div class="form-group">
                    <label for="password-input">Enter Password</label>
                    <input type="password" id="password-input" required>
                </div>
                <div id="password-error" class="error" style="display: none;">Incorrect password</div>
                <button type="submit" class="btn">Unlock Article</button>
            </form>
        </div>
    `;
    
    // Add event listener to password form
    const passwordForm = document.getElementById('password-form');
    const passwordInput = document.getElementById('password-input');
    const passwordError = document.getElementById('password-error');
    
    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const password = passwordInput.value;
        
        if (password === article.password) {
            // Store password in session storage
            sessionStorage.setItem(`article_password_${article.id}`, password);
            // Show article content
            showArticleContent(article);
        } else {
            // Show error
            passwordError.style.display = 'block';
        }
    });
}

// Show article content
function showArticleContent(article) {
    const adminControls = isAdmin() ? `
        <div class="article-actions">
            <a href="edit.html?id=${article.id}" class="btn">Edit</a>
            <button onclick="deleteArticle('${article.id}')" class="btn">Delete</button>
        </div>
    ` : '';
    
    articleContent.innerHTML = `
        <div class="article-header">
            <h1>${article.title}</h1>
            <div class="article-meta">
                <span class="date">${new Date(article.publishDate).toLocaleDateString()}</span>
                <span class="views">👁️ ${getArticleViews(article.id)} views</span>
                <span class="category">${article.category}</span>
            </div>
            <div class="article-tags">
                ${article.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
        
        <div class="article-image">
            <img src="${article.featuredImage}" alt="${article.title}">
        </div>
        
        <div class="article-body">
            ${article.content.split('\n').map(para => `<p>${para}</p>`).join('')}
        </div>
        
        <div class="article-footer">
            <div class="article-actions">
                <button onclick="toggleBookmark('${article.id}')" class="btn bookmark-btn ${isBookmarked(article.id) ? 'bookmarked' : ''}">
                    ${isBookmarked(article.id) ? '🔖 Saved' : '🔖 Save for Later'}
                </button>
                <button onclick="exportToPDF('${article.id}')" class="btn">📄 Save as PDF</button>
            </div>
            ${adminControls}
        </div>
    `;
    
    // Display related articles
    if (relatedArticles) {
        const related = getRelatedArticles(article.id);
        if (related.length > 0) {
            relatedArticles.innerHTML = `
                <h2>Related Articles</h2>
                <div class="related-articles">
                    ${related.map(relatedArticle => `
                        <div class="related-article">
                            <h3>${relatedArticle.title}</h3>
                            <p>${relatedArticle.summary}</p>
                            <a href="article.html?id=${relatedArticle.id}" class="btn">Read More</a>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            relatedArticles.innerHTML = '';
        }
    }
    
    updateSEOTags(article);
}

// Initialize Form for Editing
function initEditForm() {
    if (!articleForm) return;
    
    if (!isAdmin()) {
        window.location.href = 'index.html';
        return;
    }
    
    const params = new URLSearchParams(window.location.search);
    const articleId = params.get('id');
    const article = getArticle(articleId);
    
    if (article) {
        articleForm.dataset.mode = 'edit';
        articleForm.querySelector('[name="title"]').value = article.title;
        articleForm.querySelector('[name="content"]').value = article.content;
        articleForm.querySelector('[name="tags"]').value = article.tags.join(', ');
        articleForm.querySelector('[name="category"]').value = article.category;
        articleForm.querySelector('[name="password"]').value = article.password || '';
        articleForm.querySelector('[name="featuredImage"]').value = article.featuredImage;
        articleForm.querySelector('[name="isDraft"]').checked = article.isDraft;
        articleForm.querySelector('[name="publishDate"]').value = article.publishDate.split('T')[0];
        articleForm.querySelector('[name="language"]').value = article.language;
    }
}

// Initialize Filters
function initializeFilters() {
    // Initialize tag filter
    if (tagFilter) {
        const articles = getPublishedArticles();
        const tags = [...new Set(articles.flatMap(article => article.tags))];
        
        tagFilter.innerHTML = `
            <option value="">All Tags</option>
            ${tags.map(tag => `<option value="${tag}">${tag}</option>`).join('')}
        `;
        
        tagFilter.addEventListener('change', () => {
            displayArticles();
        });
    }
    
    // Initialize category filter
    if (categoryFilter) {
        const articles = getPublishedArticles();
        const categories = [...new Set(articles.map(article => article.category))];
        
        categoryFilter.innerHTML = `
            <option value="">All Categories</option>
            ${categories.map(category => `<option value="${category}">${category}</option>`).join('')}
        `;
        
        categoryFilter.addEventListener('change', () => {
            displayArticles();
        });
    }
    
    // Initialize language filter
    if (languageFilter) {
        languageFilter.innerHTML = `
            <option value="">All Languages</option>
            <option value="en">English</option>
            <option value="id">Indonesian</option>
        `;
        
        languageFilter.addEventListener('change', () => {
            displayArticles();
        });
    }
    
    // Initialize archive filter
    if (archiveFilter) {
        const articles = getPublishedArticles();
        const dates = [...new Set(articles.map(article => {
            const date = new Date(article.publishDate);
            return `${date.getMonth()}-${date.getFullYear()}`;
        }))];
        
        archiveFilter.innerHTML = `
            <option value="">All Dates</option>
            ${dates.map(date => {
                const [month, year] = date.split('-');
                const monthName = new Date(year, month).toLocaleString('default', { month: 'long' });
                return `<option value="${date}">${monthName} ${year}</option>`;
            }).join('')}
        `;
        
        archiveFilter.addEventListener('change', () => {
            displayArticles();
        });
    }
    
    // Initialize search
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            displayArticles();
        });
    }
}

// Initialize UI Controls
function initializeUIControls() {
    // Theme Toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            toggleTheme();
            // Update button text
            const settings = JSON.parse(localStorage.getItem(SETTINGS_KEY) || JSON.stringify(DEFAULT_SETTINGS));
            themeToggle.textContent = settings.theme === 'dark' ? '🌙' : '☀️';
        });
    }

    // Terminal Mode Toggle
    if (terminalToggle) {
        terminalToggle.addEventListener('click', () => {
            toggleTerminalMode();
            // Update button text
            const settings = JSON.parse(localStorage.getItem(SETTINGS_KEY) || JSON.stringify(DEFAULT_SETTINGS));
            terminalToggle.textContent = settings.terminalMode ? '🖥️' : '💻';
        });
    }

    // Language Toggle
    if (languageToggle) {
        languageToggle.addEventListener('click', () => {
            const settings = JSON.parse(localStorage.getItem(SETTINGS_KEY) || JSON.stringify(DEFAULT_SETTINGS));
            const newLang = settings.language === 'en' ? 'id' : 'en';
            changeLanguage(newLang);
            // Update button text
            languageToggle.textContent = newLang === 'en' ? '🇺🇸' : '🇮🇩';
        });
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize based on current page
    if (articleGrid) {
        displayArticles();
        initializeFilters();
    }
    
    if (articleContent) {
        displayArticle();
    }
    
    if (articleForm) {
        initEditForm();
        articleForm.addEventListener('submit', handleArticleSubmit);
    }
    
    // Initialize UI controls
    initializeUIControls();
    
    // Initialize AdSense if on article page
    if (articleContent) {
        initAdSense();
    }
    
    // Add keyboard shortcut for admin toggle (Ctrl+Shift+A)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'A') {
            const isNowAdmin = toggleAdmin();
            console.log(`Admin mode: ${isNowAdmin ? 'enabled' : 'disabled'}`);
        }
    });
}); 