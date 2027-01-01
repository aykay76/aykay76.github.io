// Article data structure
const articles = [
    {
        id: 'week-52-2026',
        title: 'Tech Week #52: 2026 - AI, Development, DevOps & Security News',
        date: '2026-12-27',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-52-2026.html'
    },

    {
        id: 'week-51-2026',
        title: 'Tech Week #51: 2026 - AI, Development, DevOps & Security News',
        date: '2026-12-20',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-51-2026.html'
    },

    {
        id: 'week-50-2026',
        title: 'Tech Week #50: 2026 - AI, Development, DevOps & Security News',
        date: '2026-12-13',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-50-2026.html'
    },

    {
        id: 'week-49-2026',
        title: 'Tech Week #49: 2026 - AI, Development, DevOps & Security News',
        date: '2026-12-04',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-49-2026.html'
    },

    {
        id: 'week-48-2026',
        title: 'Tech Week #48: 2026 - AI, Development, DevOps & Security News',
        date: '2026-11-29',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-48-2026.html'
    },

    {
        id: 'week-47-2026',
        title: 'Tech Week #47: 2026 - AI, Development, DevOps & Security News',
        date: '2026-11-22',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-47-2026.html'
    },

    {
        id: 'week-46-2026',
        title: 'Tech Week #46: 2026 - AI, Development, DevOps & Security News',
        date: '2026-11-15',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-46-2026.html'
    },

    {
        id: 'week-45-2026',
        title: 'Tech Week #45: 2026 - AI, Development, DevOps & Security News',
        date: '2026-11-08',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-45-2026.html'
    },

    {
        id: 'week-44-2026',
        title: 'Tech Week #44: 2026 - AI, Development, DevOps & Security News',
        date: '2026-11-01',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-44-2026.html'
    },

    {
        id: 'week-43-2026',
        title: 'Tech Week #43: 2026 - AI, Development, DevOps & Security News',
        date: '2026-10-25',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-43-2026.html'
    },

    {
        id: 'week-42-2026',
        title: 'Tech Week #42: 2026 - AI, Development, DevOps & Security News',
        date: '2026-10-18',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-42-2026.html'
    },

    {
        id: 'week-41-2026',
        title: 'Tech Week #41: 2026 - AI, Development, DevOps & Security News',
        date: '2026-10-11',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-41-2026.html'
    },

    {
        id: 'week-40-2026',
        title: 'Tech Week #40: 2026 - AI, Development, DevOps & Security News',
        date: '2026-10-04',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-40-2026.html'
    },

    {
        id: 'week-39-2026',
        title: 'Tech Week #39: 2026 - AI, Development, DevOps & Security News',
        date: '2026-09-27',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-39-2026.html'
    },

    {
        id: 'week-38-2026',
        title: 'Tech Week #38: 2026 - AI, Development, DevOps & Security News',
        date: '2026-09-20',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-38-2026.html'
    },

    {
        id: 'week-37-2026',
        title: 'Tech Week #37: 2026 - AI, Development, DevOps & Security News',
        date: '2026-09-13',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-37-2026.html'
    },

    {
        id: 'week-36-2026',
        title: 'Tech Week #36: 2026 - AI, Development, DevOps & Security News',
        date: '2026-09-06',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-36-2026.html'
    },

    {
        id: 'week-35-2026',
        title: 'Tech Week #35: 2026 - AI, Development, DevOps & Security News',
        date: '2026-08-30',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-35-2026.html'
    },

    {
        id: 'week-34-2026',
        title: 'Tech Week #34: 2026 - AI, Development, DevOps & Security News',
        date: '2026-08-23',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-34-2026.html'
    },

    {
        id: 'week-33-2026',
        title: 'Tech Week #33: 2026 - AI, Development, DevOps & Security News',
        date: '2026-08-16',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-33-2026.html'
    },

    {
        id: 'week-32-2026',
        title: 'Tech Week #32: 2026 - AI, Development, DevOps & Security News',
        date: '2026-08-09',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-32-2026.html'
    },

    {
        id: 'week-31-2026',
        title: 'Tech Week #31: 2026 - AI, Development, DevOps & Security News',
        date: '2026-08-02',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-31-2026.html'
    },

    {
        id: 'week-30-2026',
        title: 'Tech Week #30: 2026 - AI, Development, DevOps & Security News',
        date: '2026-07-26',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-30-2026.html'
    },

    {
        id: 'week-29-2026',
        title: 'Tech Week #29: 2026 - AI, Development, DevOps & Security News',
        date: '2026-07-19',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-29-2026.html'
    },

    {
        id: 'week-28-2026',
        title: 'Tech Week #28: 2026 - AI, Development, DevOps & Security News',
        date: '2026-07-12',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-28-2026.html'
    },

    {
        id: 'week-27-2026',
        title: 'Tech Week #27: 2026 - AI, Development, DevOps & Security News',
        date: '2026-07-05',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-27-2026.html'
    },

    {
        id: 'week-26-2026',
        title: 'Tech Week #26: 2026 - AI, Development, DevOps & Security News',
        date: '2026-06-28',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-26-2026.html'
    },

    {
        id: 'week-25-2026',
        title: 'Tech Week #25: 2026 - AI, Development, DevOps & Security News',
        date: '2026-06-21',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-25-2026.html'
    },

    {
        id: 'week-24-2026',
        title: 'Tech Week #24: 2026 - AI, Development, DevOps & Security News',
        date: '2026-06-14',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-24-2026.html'
    },

    {
        id: 'week-23-2026',
        title: 'Tech Week #23: 2026 - AI, Development, DevOps & Security News',
        date: '2026-06-07',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-23-2026.html'
    },

    {
        id: 'week-22-2026',
        title: 'Tech Week #22: 2026 - AI, Development, DevOps & Security News',
        date: '2026-05-31',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-22-2026.html'
    },

    {
        id: 'week-21-2026',
        title: 'Tech Week #21: 2026 - AI, Development, DevOps & Security News',
        date: '2026-05-24',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-21-2026.html'
    },

    {
        id: 'week-20-2026',
        title: 'Tech Week #20: 2026 - AI, Development, DevOps & Security News',
        date: '2026-05-17',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-20-2026.html'
    },

    {
        id: 'week-19-2026',
        title: 'Tech Week #19: 2026 - AI, Development, DevOps & Security News',
        date: '2026-05-10',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-19-2026.html'
    },

    {
        id: 'week-18-2026',
        title: 'Tech Week #18: 2026 - AI, Development, DevOps & Security News',
        date: '2026-05-03',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-18-2026.html'
    },

    {
        id: 'week-17-2026',
        title: 'Tech Week #17: 2026 - AI, Development, DevOps & Security News',
        date: '2026-04-26',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-17-2026.html'
    },

    {
        id: 'week-16-2026',
        title: 'Tech Week #16: 2026 - AI, Development, DevOps & Security News',
        date: '2026-04-19',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-16-2026.html'
    },

    {
        id: 'week-15-2026',
        title: 'Tech Week #15: 2026 - AI, Development, DevOps & Security News',
        date: '2026-04-12',
        description: 'This week in tech: Major advances in AI, software development trends, DevOps innovations, and security updates.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-15-2026.html'
    },

    {
        id: 'week-14-2026',
        title: 'Tech Week #14: 2026 - AI Breakthroughs, DevOps Evolution & Security Insights',
        date: '2026-04-03',
        description: 'This week in tech: Major advances in AI model training, container orchestration innovations, evolving security landscape, and key software development trends.',
        categories: ['AI', 'DevOps', 'Security', 'Development'],
        url: 'articles/week-14-2026.html'
    },
    {
        id: 'week-13-2026',
        title: 'Tech Week #13: 2026 - AI Innovation, Development Trends & Infrastructure Updates',
        date: '2026-03-27',
        description: 'Last week in tech: Multimodal AI advances, low-code platform growth, edge computing adoption, GitOps standardization, and emerging security patterns.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-13-2026.html'
    },
    {
        id: 'week-12-2026',
        title: 'Tech Week #12: 2026 - Open Source Growth, Building Better APIs & Cloud Innovation',
        date: '2026-03-20',
        description: 'This week in tech: Open source LLM breakthroughs, modern API design patterns, multi-cloud strategies, container security, and privacy regulation impacts.',
        categories: ['AI', 'Development', 'DevOps', 'Security'],
        url: 'articles/week-12-2026.html'
    }






































];

/**
 * Format date for display
 */
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00Z');
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC'
    });
}

/**
 * Get category CSS class
 */
function getCategoryClass(category) {
    const classMap = {
        'AI': 'ai',
        'Development': 'dev',
        'DevOps': 'devops',
        'Security': 'security'
    };
    return classMap[category] || 'category';
}

/**
 * Render featured article
 */
function renderFeaturedArticle() {
    const featured = articles[0];
    if (!featured) return;

    const categoriesBadges = featured.categories
        .map(cat => `<span class="category-badge category-${getCategoryClass(cat)}">${cat}</span>`)
        .join('');

    const html = `
        <a href="${featured.url}" class="article-link">
            <h3>${featured.title}</h3>
            <div class="article-meta">
                <span class="article-date">${formatDate(featured.date)}</span>
            </div>
            <div class="article-categories">
                ${categoriesBadges}
            </div>
            <p class="article-description">${featured.description}</p>
            <span class="read-more">Read Article →</span>
        </a>
    `;

    const latestArticle = document.getElementById('latestArticle');
    if (latestArticle) {
        latestArticle.innerHTML = html;
        latestArticle.style.cursor = 'pointer';
    }
}

/**
 * Render archive list
 */
function renderArchive() {
    const archiveList = document.getElementById('archiveList');
    if (!archiveList) return;

    if (articles.length <= 1) {
        archiveList.innerHTML = '<p style="color: var(--text-secondary); padding: 20px; text-align: center;">No archived articles yet.</p>';
        return;
    }

    const archiveItems = articles.slice(1).map(article => {
        const categories = article.categories
            .map(cat => `<span class="archive-item-category ${getCategoryClass(cat)}">${cat}</span>`)
            .join('');

        return `
            <a href="${article.url}" class="archive-item">
                <div class="archive-item-info">
                    <div class="archive-item-title">${article.title}</div>
                    <div class="archive-item-date">${formatDate(article.date)}</div>
                    <div class="archive-item-categories">
                        ${categories}
                    </div>
                </div>
                <span style="color: var(--primary-color); font-weight: 600;">→</span>
            </a>
        `;
    }).join('');

    archiveList.innerHTML = archiveItems;
}

/**
 * Initialize the page
 */
function init() {
    renderFeaturedArticle();
    renderArchive();
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
