// === LANGUAGE SWITCHER ===
document.addEventListener('DOMContentLoaded', () => {
    const langBtns = document.querySelectorAll('.lang-btn');
    const translatableElements = document.querySelectorAll('[data-vi], [data-en]');
    const htmlEl = document.documentElement;

    const setLanguage = (lang) => {
        translatableElements.forEach(el => {
            // Kiểm tra xem có dữ liệu ngôn ngữ cho phần tử không
            if (el.dataset[lang]) {
                el.textContent = el.dataset[lang];
            }
        });
        htmlEl.setAttribute('lang', lang);
        localStorage.setItem('language', lang);

        // Cập nhật trạng thái active cho nút
        langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    };

    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            setLanguage(e.target.dataset.lang);
        });
    });

    // Tải ngôn ngữ đã lưu hoặc mặc định là 'vi'
    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
});



// === THEME SWITCHER (LIGHT/DARK MODE) ===
const themeSwitcher = document.getElementById("theme-switcher");
const body = document.body;
const sunIcon = document.querySelector(".icon-sun");
const moonIcon = document.querySelector(".icon-moon");

// Hàm để áp dụng theme mà không có hoạt ảnh (khi tải trang)
const applyInitialTheme = (theme) => {
    body.classList.remove("light-mode", "dark-mode");
    body.classList.add(theme);
    localStorage.setItem("theme", theme);

    if (theme === 'light-mode') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }
};

// Kiểm tra theme đã lưu trong localStorage khi tải trang
const savedTheme = localStorage.getItem("theme") || "dark-mode";
applyInitialTheme(savedTheme);


// Xử lý sự kiện click với hoạt ảnh
themeSwitcher.addEventListener("click", () => {
    // Ngăn chặn click liên tục khi hoạt ảnh đang chạy
    if (sunIcon.classList.contains('animating') || moonIcon.classList.contains('animating')) {
        return;
    }
    
    const isLightMode = body.classList.contains("light-mode");

    // Đánh dấu là đang chạy hoạt ảnh
    sunIcon.classList.add('animating');
    moonIcon.classList.add('animating');

    if (isLightMode) {
        // Chuyển từ Sáng -> Tối
        moonIcon.classList.add("exit-up");
        sunIcon.style.display = 'block';
        sunIcon.classList.add("enter-up");
        body.classList.remove("light-mode");
        localStorage.setItem("theme", "dark-mode");
    } else {
        // Chuyển từ Tối -> Sáng
        sunIcon.classList.add("exit-down");
        moonIcon.style.display = 'block';
        moonIcon.classList.add("enter-down");
        body.classList.add("light-mode");
        localStorage.setItem("theme", "light-mode");
    }
    
    // Xóa các lớp hoạt ảnh sau khi hoàn tất để chuẩn bị cho lần click tiếp theo
    setTimeout(() => {
        // Xóa tất cả các lớp hoạt ảnh
        sunIcon.classList.remove('animating', 'exit-down', 'enter-up');
        moonIcon.classList.remove('animating', 'exit-up', 'enter-down');
        
        // Ẩn icon không cần thiết
        if (body.classList.contains("light-mode")) {
            sunIcon.style.display = 'none';
        } else {
            moonIcon.style.display = 'none';
        }
    }, 400); // Phải khớp với thời gian hoạt ảnh trong CSS
});


// === ABOUT SECTION TABS ===
const tabs = document.querySelectorAll(".about__tab");
const contentPanels = document.querySelectorAll(".about__content-panel");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const targetContent = document.querySelector(`[data-content="${tab.dataset.tab}"]`);

        // Xóa class 'active' khỏi tất cả các tab và panel
        tabs.forEach(t => t.classList.remove("active"));
        contentPanels.forEach(p => p.classList.remove("active"));

        // Thêm class 'active' cho tab và panel được click
        tab.classList.add("active");
        targetContent.classList.add("active");
    });
});

// === KÍCH HOẠT FEATHER ICONS ===
feather.replace();

// === MOBILE MENU ===

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Bật/tắt menu khi click vào hamburger
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Tự động đóng menu khi click vào một link
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));


// === SCROLL REVEAL ANIMATION ===
const sr = ScrollReveal({
    origin: 'top',      // Hướng animation (top, bottom, left, right)
    distance: '60px',   // Khoảng cách animation
    duration: 2000,     // Thời gian animation (ms)
    delay: 200,         // Độ trễ (ms)
    // reset: true       // Chạy lại animation mỗi khi cuộn qua
});

// Áp dụng animation cho các phần tử cụ thể
sr.reveal('.hero__content', { origin: 'bottom' });
sr.reveal('.section-title', {});
sr.reveal('.project-card', { interval: 200 }); // Xuất hiện lần lượt
sr.reveal('.about__image', { origin: 'left' });
sr.reveal('.about__text', { origin: 'right' });
sr.reveal('.skills-list li', { origin: 'bottom', interval: 100 });
sr.reveal('.contact', { origin: 'bottom' });