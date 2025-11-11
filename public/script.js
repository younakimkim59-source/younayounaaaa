// 포트폴리오 데이터
const portfolioData = [
    {
        title: '프로젝트 1',
        description: '웹 애플리케이션 개발 프로젝트입니다. 사용자 친화적인 인터페이스와 효율적인 기능을 제공합니다.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        icon: '🌐'
    },
    {
        title: '프로젝트 2',
        description: '반응형 웹사이트 제작 프로젝트입니다. 모든 디바이스에서 최적화된 경험을 제공합니다.',
        tags: ['React', 'Firebase', 'CSS'],
        icon: '📱'
    },
    {
        title: '프로젝트 3',
        description: 'E-commerce 플랫폼 개발 프로젝트입니다. 쇼핑 경험을 향상시키는 다양한 기능을 구현했습니다.',
        tags: ['Vue.js', 'Node.js', 'MongoDB'],
        icon: '🛒'
    },
    {
        title: '프로젝트 4',
        description: '블로그 시스템 구축 프로젝트입니다. CMS 기능과 SEO 최적화를 포함합니다.',
        tags: ['JavaScript', 'Express', 'MySQL'],
        icon: '📝'
    },
    {
        title: '프로젝트 5',
        description: '포트폴리오 웹사이트 제작 프로젝트입니다. 깔끔한 디자인과 애니메이션 효과를 적용했습니다.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        icon: '💼'
    },
    {
        title: '프로젝트 6',
        description: 'To-Do 리스트 앱 개발 프로젝트입니다. 드래그 앤 드롭 기능과 실시간 동기화를 구현했습니다.',
        tags: ['React', 'Firebase', 'Material-UI'],
        icon: '✅'
    }
];

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 포트폴리오 렌더링
    renderPortfolio();
    
    // 네비게이션 이벤트
    setupNavigation();
    
    // 스크롤 애니메이션
    setupScrollAnimation();
    
    // Contact 폼 처리
    setupContactForm();
});

// 포트폴리오 렌더링
function renderPortfolio() {
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    portfolioData.forEach(project => {
        const card = document.createElement('div');
        card.className = 'portfolio-card fade-in';
        
        card.innerHTML = `
            <div class="portfolio-image">
                ${project.icon}
            </div>
            <div class="portfolio-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="portfolio-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        
        portfolioGrid.appendChild(card);
    });
}

// 네비게이션 설정
function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 햄버거 메뉴 토글
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // 네비게이션 링크 클릭 시 부드러운 스크롤
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // 모바일 메뉴 닫기
            navMenu.classList.remove('active');
            
            // 부드러운 스크롤
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// 스크롤 애니메이션 설정
function setupScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // fade-in 클래스를 가진 모든 요소 관찰
    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
    
    // 섹션들에 fade-in 클래스 추가
    document.querySelectorAll('.skill-card, .experience-item').forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// Contact 폼 설정
function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 폼 데이터 수집
        const formData = new FormData(form);
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;
        
        // 여기에 Firebase나 다른 백엔드로 데이터를 전송하는 로직을 추가할 수 있습니다
        console.log('Form submitted:', { name, email, message });
        
        // 성공 메시지
        alert('메시지가 성공적으로 전송되었습니다!');
        
        // 폼 초기화
        form.reset();
    });
}

// 스크롤 시 네비게이션 배경 변경
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--bg-white)';
    }
});

