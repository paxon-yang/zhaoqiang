// 津巴布韦铬铁出口流程网站 - JavaScript功能

document.addEventListener('DOMContentLoaded', function() {
    // ========== 导航功能 ==========
    
    // 移动端导航切换
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }
    
    // 导航链接点击关闭移动菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    });
    
    // 平滑滚动导航
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // 考虑导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 导航栏滚动效果
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 导航栏背景透明度变化
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        // 活动导航链接高亮
        updateActiveNavLink();
        
        lastScrollTop = scrollTop;
    });
    
    // 更新活动导航链接
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
            
            if (scrollPos >= top && scrollPos <= bottom) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }
    
    // ========== 英雄区域动画 ==========
    
    const processSteps = document.querySelectorAll('.process-step');
    let currentStep = 0;
    
    // 流程步骤动画
    function animateProcessSteps() {
        processSteps.forEach((step, index) => {
            step.classList.remove('active', 'pulse');
            if (index === currentStep) {
                step.classList.add('active', 'pulse');
            }
        });
        
        currentStep = (currentStep + 1) % processSteps.length;
    }
    
    // 启动流程步骤动画
    if (processSteps.length > 0) {
        animateProcessSteps();
        setInterval(animateProcessSteps, 3000);
    }
    
    // ========== 卡片交互效果 ==========
    
    // 总览卡片点击跳转
    const overviewCards = document.querySelectorAll('.overview-card');
    
    overviewCards.forEach(card => {
        card.addEventListener('click', function() {
            const module = this.getAttribute('data-module');
            let targetSection = '';
            
            switch(module) {
                case 'permits':
                    targetSection = '#permits';
                    break;
                case 'contracts':
                    targetSection = '#contracts';
                    break;
                case 'operations':
                    targetSection = '#operations';
                    break;
                case 'systems':
                    targetSection = '#systems';
                    break;
            }
            
            if (targetSection) {
                const targetElement = document.querySelector(targetSection);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
        
        // 悬停效果增强
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ========== 标签页功能 ==========
    
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // 移除所有活动状态
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
            
            // 添加切换动画
            setTimeout(() => {
                if (targetPanel) {
                    targetPanel.style.animation = 'fadeInUp 0.5s ease-out';
                }
            }, 50);
        });
    });
    
    // ========== 流程图动画 ==========
    
    const flowStages = document.querySelectorAll('.flow-stage');
    
    function animateFlowStages() {
        flowStages.forEach((stage, index) => {
            setTimeout(() => {
                stage.style.animation = 'fadeInUp 0.6s ease-out';
                stage.style.animationDelay = `${index * 0.2}s`;
            }, index * 200);
        });
    }
    
    // 流程图可见性检测
    const flowContainer = document.querySelector('.flow-container');
    if (flowContainer) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    animateFlowStages();
                    entry.target.dataset.animated = 'true';
                }
            });
        }, {
            threshold: 0.2
        });
        
        observer.observe(flowContainer);
    }
    
    // ========== 滚动动画 ==========
    
    // 通用滚动动画
    const animatedElements = document.querySelectorAll('.overview-card, .timeline-item, .flow-step-card, .metric-card, .division-card, .system-card');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        scrollObserver.observe(element);
    });
    
    // ========== 数字计数动画 ==========
    
    function animateNumbers() {
        const numberElements = document.querySelectorAll('.stat-number, .metric-number');
        
        numberElements.forEach(element => {
            const finalValue = element.textContent;
            const numericValue = parseFloat(finalValue.replace(/[^0-9.-]/g, ''));
            
            if (!isNaN(numericValue)) {
                let startValue = 0;
                const increment = numericValue / 30;
                const timer = setInterval(() => {
                    startValue += increment;
                    if (startValue >= numericValue) {
                        element.textContent = finalValue;
                        clearInterval(timer);
                    } else {
                        element.textContent = Math.floor(startValue).toString();
                    }
                }, 50);
            }
        });
    }
    
    // 效率面板可见性检测
    const dashboard = document.querySelector('.efficiency-dashboard');
    if (dashboard) {
        const dashboardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    setTimeout(animateNumbers, 500);
                    entry.target.dataset.animated = 'true';
                }
            });
        }, {
            threshold: 0.5
        });
        
        dashboardObserver.observe(dashboard);
    }
    
    // ========== 工具提示功能 ==========
    
    // 创建工具提示元素
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(31, 41, 55, 0.95);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 14px;
        z-index: 1000;
        opacity: 0;
        transform: translateY(-8px);
        transition: all 0.3s ease;
        pointer-events: none;
        max-width: 200px;
        text-align: center;
        backdrop-filter: blur(10px);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    `;
    document.body.appendChild(tooltip);
    
    // 为需要工具提示的元素添加功能
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const text = this.getAttribute('data-tooltip');
            tooltip.textContent = text;
            tooltip.style.opacity = '1';
            tooltip.style.transform = 'translateY(0)';
        });
        
        element.addEventListener('mousemove', function(e) {
            tooltip.style.left = e.pageX + 10 + 'px';
            tooltip.style.top = e.pageY - 40 + 'px';
        });
        
        element.addEventListener('mouseleave', function() {
            tooltip.style.opacity = '0';
            tooltip.style.transform = 'translateY(-8px)';
        });
    });
    
    // ========== 搜索功能 ==========
    
    // 简单的页面内搜索功能
    let searchBox = null;
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + F 触发搜索
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            if (!searchBox) {
                createSearchBox();
            }
            searchBox.style.display = 'flex';
            searchBox.querySelector('input').focus();
        }
        
        // ESC 关闭搜索
        if (e.key === 'Escape' && searchBox) {
            searchBox.style.display = 'none';
            clearHighlights();
        }
    });
    
    function createSearchBox() {
        searchBox = document.createElement('div');
        searchBox.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            border: 2px solid #3b82f6;
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            z-index: 1001;
            display: none;
            align-items: center;
            gap: 10px;
            backdrop-filter: blur(20px);
        `;
        
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = '搜索页面内容...';
        input.style.cssText = `
            border: 1px solid #e2e8f0;
            border-radius: 6px;
            padding: 8px 12px;
            width: 200px;
            outline: none;
        `;
        
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = `
            border: none;
            background: #ef4444;
            color: white;
            border-radius: 4px;
            padding: 6px 10px;
            cursor: pointer;
        `;
        
        searchBox.appendChild(input);
        searchBox.appendChild(closeBtn);
        document.body.appendChild(searchBox);
        
        // 搜索功能
        input.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 1) {
                searchInPage(query);
            } else {
                clearHighlights();
            }
        });
        
        closeBtn.addEventListener('click', function() {
            searchBox.style.display = 'none';
            clearHighlights();
        });
    }
    
    function searchInPage(query) {
        clearHighlights();
        if (!query) return;
        
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function(node) {
                    return node.parentElement.tagName !== 'SCRIPT' && 
                           node.parentElement.tagName !== 'STYLE' ? 
                           NodeFilter.FILTER_ACCEPT : 
                           NodeFilter.FILTER_REJECT;
                }
            }
        );
        
        const textNodes = [];
        let node;
        while (node = walker.nextNode()) {
            textNodes.push(node);
        }
        
        textNodes.forEach(textNode => {
            const text = textNode.textContent;
            const regex = new RegExp(`(${query})`, 'gi');
            
            if (regex.test(text)) {
                const highlightedText = text.replace(regex, '<mark style="background: yellow; padding: 2px 4px; border-radius: 3px;">$1</mark>');
                const wrapper = document.createElement('span');
                wrapper.innerHTML = highlightedText;
                textNode.parentNode.replaceChild(wrapper, textNode);
            }
        });
    }
    
    function clearHighlights() {
        const highlights = document.querySelectorAll('mark');
        highlights.forEach(mark => {
            const parent = mark.parentNode;
            parent.replaceChild(document.createTextNode(mark.textContent), mark);
            parent.normalize();
        });
    }
    
    // ========== 性能优化 ==========
    
    // 图片懒加载
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('loading');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // 防抖函数
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func.apply(this, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // 节流函数
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // 优化滚动事件
    const optimizedScrollHandler = throttle(function() {
        updateActiveNavLink();
    }, 100);
    
    window.addEventListener('scroll', optimizedScrollHandler);
    
    // ========== 打印功能 ==========
    
    // 添加打印按钮（可选）
    const printBtn = document.createElement('button');
    printBtn.textContent = '🖨️ 打印';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #3b82f6;
        color: white;
        border: none;
        border-radius: 50px;
        padding: 12px 20px;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(59, 130, 246, 0.3);
        z-index: 1000;
        font-size: 14px;
        font-weight: 500;
        transition: all 0.3s ease;
    `;
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
    
    printBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 8px 30px rgba(59, 130, 246, 0.4)';
    });
    
    printBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 20px rgba(59, 130, 246, 0.3)';
    });
    
    document.body.appendChild(printBtn);
    
    // ========== 错误处理 ==========
    
    window.addEventListener('error', function(e) {
        console.error('JavaScript错误:', e.error);
        // 可以在这里添加错误上报逻辑
    });
    
    // ========== 页面加载完成 ==========
    
    // 页面加载动画
    const loadingScreen = document.createElement('div');
    loadingScreen.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    const loader = document.createElement('div');
    loader.style.cssText = `
        width: 50px;
        height: 50px;
        border: 3px solid #e2e8f0;
        border-top: 3px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    `;
    
    loadingScreen.appendChild(loader);
    
    // 隐藏加载屏幕
    setTimeout(() => {
        if (loadingScreen.parentNode) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.remove();
            }, 500);
        }
    }, 1000);
    
    console.log('津巴布韦铬铁出口流程网站已加载完成！');
});