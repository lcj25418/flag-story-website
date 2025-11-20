// main.js - 五星红旗故事网站交互功能

// 导航菜单功能
document.addEventListener('DOMContentLoaded', function() {
    // 汉堡菜单切换
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // 关闭移动端菜单当点击链接时
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        if (hamburger) {
            hamburger.classList.remove('active');
        }
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }));

    // 滚动效果 - 导航栏背景变化
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar && window.scrollY > 100) {
            navbar.style.background = 'rgba(199, 0, 10, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else if (navbar) {
            navbar.style.background = '#c7000a';
            navbar.style.backdropFilter = 'none';
        }
    });

    // 首页国旗星星动画
    initFlagAnimation();

    // 导航卡片点击效果
    initNavCards();

    // 如果是设计者页面，初始化特效
    if (window.location.pathname.includes('designer.html') ||
        document.querySelector('.designer-profile')) {
        initDesignerPage();
    }

    // 如果是历史页面，初始化时间线动画
    if (window.location.pathname.includes('history.html') ||
        document.querySelector('.timeline')) {
        initTimelineAnimation();
    }

    // 页面加载完成后的通用动画
    initPageAnimations();
});

// 国旗星星动画
function initFlagAnimation() {
    const stars = document.querySelectorAll('.star');
    if (stars.length > 0) {
        stars.forEach((star, index) => {
            star.style.animation = `starFadeIn 0.8s ease-out ${index * 0.2}s both`;
        });

        // 添加国旗飘动效果
        const flagContainer = document.querySelector('.flag-container');
        if (flagContainer) {
            setTimeout(() => {
                flagContainer.style.animation = 'flagWave 3s ease-in-out infinite';
            }, 1500);
        }
    }
}

// 导航卡片点击效果
function initNavCards() {
    document.querySelectorAll('.nav-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// 设计者页面特效
function initDesignerPage() {
    // 故事项动画
    const storyItems = document.querySelectorAll('.story-item');
    if (storyItems.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        storyItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'all 0.6s ease-out';
            observer.observe(item);
        });
    }

    // 理念卡片悬停效果
    const conceptCards = document.querySelectorAll('.concept-card');
    conceptCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(135deg, #fff 0%, #ffe6e6 100%)';
            this.style.boxShadow = '0 10px 30px rgba(199, 0, 10, 0.2)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.background = '#fff';
            this.style.boxShadow = '0 5px 20px rgba(199, 0, 10, 0.1)';
        });
    });

    // 语录卡片动画
    const quoteCards = document.querySelectorAll('.quote-card');
    if (quoteCards.length > 0) {
        const quoteObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, { threshold: 0.2 });

        quoteCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
            card.style.transition = 'all 0.8s ease-out';
            quoteObserver.observe(card);
        });
    }
}

// 时间线动画
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length > 0) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'all 0.6s ease-out';
            timelineObserver.observe(item);
        });
    }
}

// 通用页面动画
function initPageAnimations() {
    // 页面标题动画
    const pageTitles = document.querySelectorAll('.page-header h1, .hero-title, .section-title');
    pageTitles.forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(-20px)';
        title.style.transition = 'all 0.8s ease-out';

        setTimeout(() => {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 300);
    });

    // 页面副标题动画
    const pageSubtitles = document.querySelectorAll('.page-header p, .hero-subtitle');
    pageSubtitles.forEach(subtitle => {
        subtitle.style.opacity = '0';
        subtitle.style.transform = 'translateY(20px)';
        subtitle.style.transition = 'all 0.8s ease-out 0.3s';

        setTimeout(() => {
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
        }, 600);
    });

    // 卡片动画
    const cards = document.querySelectorAll('.meaning-card, .nav-card');
    if (cards.length > 0) {
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease-out';
            cardObserver.observe(card);
        });
    }

    // 按钮动画
    const buttons = document.querySelectorAll('.cta-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 动态添加CSS关键帧动画
const style = document.createElement('style');
style.textContent = `
    @keyframes starFadeIn {
        from {
            opacity: 0;
            transform: scale(0.5) rotate(-180deg);
        }
        to {
            opacity: 1;
            transform: scale(1) rotate(0);
        }
    }

    @keyframes flagWave {
        0%, 100% {
            transform: rotate(0deg) translateY(0);
        }
        25% {
            transform: rotate(1deg) translateY(-3px);
        }
        75% {
            transform: rotate(-1deg) translateY(2px);
        }
    }

    .star {
        opacity: 0;
    }

    .flag-container {
        transform-origin: top center;
    }

    /* 平滑滚动 */
    html {
        scroll-behavior: smooth;
    }

    /* 选择文本颜色 */
    ::selection {
        background: #ffde00;
        color: #c7000a;
    }

    /* 加载动画 */
    .loading {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #c7000a;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s, visibility 0.5s;
    }

    .loading.hidden {
        opacity: 0;
        visibility: hidden;
    }

    .loading-spinner {
        width: 50px;
        height: 50px;
        border: 5px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: #ffde00;
        animation: spin 1s ease-in-out infinite;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// 页面加载动画
window.addEventListener('load', function() {
    const loading = document.createElement('div');
    loading.className = 'loading';
    loading.innerHTML = '<div class="loading-spinner"></div>';
    document.body.appendChild(loading);

    setTimeout(() => {
        loading.classList.add('hidden');
        setTimeout(() => {
            document.body.removeChild(loading);
        }, 500);
    }, 1000);
});

// 错误处理
window.addEventListener('error', function(e) {
    console.error('JavaScript错误:', e.error);
});

// 键盘导航支持
document.addEventListener('keydown', function(e) {
    // ESC键关闭导航菜单
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        if (hamburger && navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }

    // 回车键激活有焦点的链接
    if (e.key === 'Enter' && e.target.classList.contains('nav-link')) {
        e.target.click();
    }
});

// 性能优化 - 图片懒加载
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// 打印样式优化
window.addEventListener('beforeprint', function() {
    // 隐藏导航和不需要打印的元素
    document.querySelectorAll('.navbar, .footer, .cta-button').forEach(el => {
        el.style.display = 'none';
    });
});

window.addEventListener('afterprint', function() {
    // 恢复显示
    document.querySelectorAll('.navbar, .footer, .cta-button').forEach(el => {
        el.style.display = '';
    });
});

// 视差滚动效果（可选）
function initParallax() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

// 如果需要视差效果，取消下面的注释
// initParallax();