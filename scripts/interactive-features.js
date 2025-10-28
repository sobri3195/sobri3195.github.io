// Interactive Features for Pegasus Hacker Blog

// 1. Reading Progress Bar
function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.id = 'reading-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #00ff00, #00ffff);
        z-index: 9999;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        progressBar.style.width = progress + '%';
    });
}

// 2. Code Copy Button
function initCodeCopyButtons() {
    const codeBlocks = document.querySelectorAll('pre code, .article-body pre');
    
    codeBlocks.forEach((block) => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        
        const copyButton = document.createElement('button');
        copyButton.textContent = '📋 Copy';
        copyButton.className = 'code-copy-btn';
        copyButton.style.cssText = `
            position: absolute;
            top: 8px;
            right: 8px;
            padding: 4px 12px;
            background: #00ff00;
            color: #000;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            font-weight: bold;
            z-index: 10;
            transition: all 0.3s;
        `;
        
        copyButton.addEventListener('click', async () => {
            const code = block.textContent;
            try {
                await navigator.clipboard.writeText(code);
                copyButton.textContent = '✓ Copied!';
                copyButton.style.background = '#00ffff';
                setTimeout(() => {
                    copyButton.textContent = '📋 Copy';
                    copyButton.style.background = '#00ff00';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        });
        
        if (block.parentNode.tagName === 'PRE') {
            block.parentNode.parentNode.insertBefore(wrapper, block.parentNode);
            wrapper.appendChild(block.parentNode);
        } else {
            block.parentNode.insertBefore(wrapper, block);
            wrapper.appendChild(block);
        }
        
        wrapper.appendChild(copyButton);
    });
}

// 3. Table of Contents Generator
function initTableOfContents() {
    const articleBody = document.querySelector('.article-body');
    if (!articleBody) return;
    
    const headings = articleBody.querySelectorAll('h2, h3');
    if (headings.length === 0) return;
    
    const tocContainer = document.createElement('div');
    tocContainer.className = 'table-of-contents';
    tocContainer.style.cssText = `
        position: fixed;
        right: 20px;
        top: 120px;
        max-width: 300px;
        background: rgba(0, 255, 0, 0.1);
        border: 2px solid #00ff00;
        border-radius: 8px;
        padding: 20px;
        max-height: 60vh;
        overflow-y: auto;
        z-index: 100;
        display: none;
    `;
    
    const tocTitle = document.createElement('h3');
    tocTitle.textContent = '📑 Table of Contents';
    tocTitle.style.cssText = `
        color: #00ff00;
        margin: 0 0 15px 0;
        font-size: 16px;
    `;
    tocContainer.appendChild(tocTitle);
    
    const tocList = document.createElement('ul');
    tocList.style.cssText = `
        list-style: none;
        padding: 0;
        margin: 0;
    `;
    
    headings.forEach((heading, index) => {
        const id = `heading-${index}`;
        heading.id = id;
        
        const listItem = document.createElement('li');
        listItem.style.cssText = `
            margin: 8px 0;
            padding-left: ${heading.tagName === 'H3' ? '20px' : '0'};
        `;
        
        const link = document.createElement('a');
        link.href = `#${id}`;
        link.textContent = heading.textContent;
        link.style.cssText = `
            color: #00ffff;
            text-decoration: none;
            font-size: 14px;
            transition: all 0.3s;
        `;
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        
        link.addEventListener('mouseenter', () => {
            link.style.color = '#00ff00';
            link.style.textDecoration = 'underline';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.color = '#00ffff';
            link.style.textDecoration = 'none';
        });
        
        listItem.appendChild(link);
        tocList.appendChild(listItem);
    });
    
    tocContainer.appendChild(tocList);
    document.body.appendChild(tocContainer);
    
    // Toggle button
    const tocToggle = document.createElement('button');
    tocToggle.textContent = '📑';
    tocToggle.title = 'Table of Contents';
    tocToggle.style.cssText = `
        position: fixed;
        right: 20px;
        bottom: 20px;
        width: 50px;
        height: 50px;
        background: #00ff00;
        color: #000;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        z-index: 101;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
        transition: all 0.3s;
    `;
    
    tocToggle.addEventListener('click', () => {
        if (tocContainer.style.display === 'none') {
            tocContainer.style.display = 'block';
            tocToggle.style.background = '#00ffff';
        } else {
            tocContainer.style.display = 'none';
            tocToggle.style.background = '#00ff00';
        }
    });
    
    document.body.appendChild(tocToggle);
}

// 4. Article Rating System
function initArticleRating() {
    const articleContent = document.querySelector('#article-content');
    if (!articleContent) return;
    
    const params = new URLSearchParams(window.location.search);
    const articleId = params.get('id');
    if (!articleId) return;
    
    const ratingContainer = document.createElement('div');
    ratingContainer.className = 'article-rating';
    ratingContainer.style.cssText = `
        margin: 30px 0;
        padding: 20px;
        background: rgba(0, 255, 0, 0.1);
        border: 2px solid #00ff00;
        border-radius: 8px;
        text-align: center;
    `;
    
    const ratingTitle = document.createElement('h3');
    ratingTitle.textContent = '⭐ Rate this Article';
    ratingTitle.style.cssText = `
        color: #00ff00;
        margin: 0 0 15px 0;
    `;
    ratingContainer.appendChild(ratingTitle);
    
    const starsContainer = document.createElement('div');
    starsContainer.style.cssText = `
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-bottom: 15px;
    `;
    
    const ratings = JSON.parse(localStorage.getItem('article_ratings') || '{}');
    const currentRating = ratings[articleId] || 0;
    
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.textContent = i <= currentRating ? '⭐' : '☆';
        star.style.cssText = `
            font-size: 32px;
            cursor: pointer;
            transition: all 0.3s;
        `;
        
        star.addEventListener('click', () => {
            ratings[articleId] = i;
            localStorage.setItem('article_ratings', JSON.stringify(ratings));
            updateStars(i);
            showRatingThankYou();
        });
        
        star.addEventListener('mouseenter', () => {
            star.style.transform = 'scale(1.2)';
        });
        
        star.addEventListener('mouseleave', () => {
            star.style.transform = 'scale(1)';
        });
        
        starsContainer.appendChild(star);
    }
    
    function updateStars(rating) {
        const stars = starsContainer.querySelectorAll('span');
        stars.forEach((star, index) => {
            star.textContent = index < rating ? '⭐' : '☆';
        });
    }
    
    function showRatingThankYou() {
        const thankYou = document.createElement('p');
        thankYou.textContent = 'Thank you for your rating!';
        thankYou.style.cssText = `
            color: #00ffff;
            margin: 10px 0 0 0;
            animation: fadeIn 0.5s;
        `;
        ratingContainer.appendChild(thankYou);
        setTimeout(() => thankYou.remove(), 3000);
    }
    
    ratingContainer.appendChild(starsContainer);
    
    const ratingStats = document.createElement('p');
    const totalRatings = Object.keys(ratings).length;
    const avgRating = totalRatings > 0 
        ? (Object.values(ratings).reduce((a, b) => a + b, 0) / totalRatings).toFixed(1)
        : 0;
    ratingStats.textContent = `Average Rating: ${avgRating} ⭐ (${totalRatings} ratings)`;
    ratingStats.style.cssText = `
        color: #00ff00;
        margin: 10px 0 0 0;
        font-size: 14px;
    `;
    ratingContainer.appendChild(ratingStats);
    
    articleContent.appendChild(ratingContainer);
}

// 5. Social Share Buttons
function initSocialShare() {
    const articleContent = document.querySelector('#article-content');
    if (!articleContent) return;
    
    const shareContainer = document.createElement('div');
    shareContainer.className = 'social-share';
    shareContainer.style.cssText = `
        margin: 30px 0;
        padding: 20px;
        background: rgba(0, 255, 255, 0.1);
        border: 2px solid #00ffff;
        border-radius: 8px;
        text-align: center;
    `;
    
    const shareTitle = document.createElement('h3');
    shareTitle.textContent = '📤 Share this Article';
    shareTitle.style.cssText = `
        color: #00ffff;
        margin: 0 0 15px 0;
    `;
    shareContainer.appendChild(shareTitle);
    
    const buttonsContainer = document.createElement('div');
    buttonsContainer.style.cssText = `
        display: flex;
        justify-content: center;
        gap: 15px;
        flex-wrap: wrap;
    `;
    
    const currentUrl = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    
    const shareButtons = [
        {
            name: 'Twitter',
            icon: '🐦',
            url: `https://twitter.com/intent/tweet?url=${currentUrl}&text=${title}`,
            color: '#1DA1F2'
        },
        {
            name: 'LinkedIn',
            icon: '💼',
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`,
            color: '#0077B5'
        },
        {
            name: 'Facebook',
            icon: '👤',
            url: `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`,
            color: '#4267B2'
        },
        {
            name: 'Reddit',
            icon: '🤖',
            url: `https://reddit.com/submit?url=${currentUrl}&title=${title}`,
            color: '#FF4500'
        },
        {
            name: 'Telegram',
            icon: '✈️',
            url: `https://t.me/share/url?url=${currentUrl}&text=${title}`,
            color: '#0088cc'
        }
    ];
    
    shareButtons.forEach(btn => {
        const button = document.createElement('a');
        button.href = btn.url;
        button.target = '_blank';
        button.rel = 'noopener noreferrer';
        button.innerHTML = `${btn.icon} ${btn.name}`;
        button.style.cssText = `
            display: inline-block;
            padding: 10px 20px;
            background: ${btn.color};
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
            transition: all 0.3s;
            cursor: pointer;
        `;
        
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-3px)';
            button.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.3)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
            button.style.boxShadow = 'none';
        });
        
        buttonsContainer.appendChild(button);
    });
    
    // Copy link button
    const copyLinkBtn = document.createElement('button');
    copyLinkBtn.innerHTML = '🔗 Copy Link';
    copyLinkBtn.style.cssText = `
        padding: 10px 20px;
        background: #00ff00;
        color: #000;
        border: none;
        border-radius: 6px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s;
    `;
    
    copyLinkBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            copyLinkBtn.innerHTML = '✓ Copied!';
            copyLinkBtn.style.background = '#00ffff';
            setTimeout(() => {
                copyLinkBtn.innerHTML = '🔗 Copy Link';
                copyLinkBtn.style.background = '#00ff00';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    });
    
    copyLinkBtn.addEventListener('mouseenter', () => {
        copyLinkBtn.style.transform = 'translateY(-3px)';
        copyLinkBtn.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.3)';
    });
    
    copyLinkBtn.addEventListener('mouseleave', () => {
        copyLinkBtn.style.transform = 'translateY(0)';
        copyLinkBtn.style.boxShadow = 'none';
    });
    
    buttonsContainer.appendChild(copyLinkBtn);
    shareContainer.appendChild(buttonsContainer);
    articleContent.appendChild(shareContainer);
}

// Initialize all interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize on article pages
    if (document.querySelector('#article-content')) {
        setTimeout(() => {
            initReadingProgress();
            initCodeCopyButtons();
            initTableOfContents();
            initArticleRating();
            initSocialShare();
        }, 500);
    }
    
    // Initialize code copy on all pages
    if (document.querySelector('pre code, .article-body pre')) {
        setTimeout(() => initCodeCopyButtons(), 500);
    }
});
