// Çeviri objeleri - Tüm site içeriği
const translations = {
    tr: {
        // Navigation
        'home': 'Anasayfa',
        'about': 'Hakkımızda',
        'company': 'Şirket',
        'references': 'Referanslarımız',
        'contact': 'İletişim',
        
        // Header & Offcanvas
        'contact-us': 'Bize Ulaşın',
        'phone': 'Telefon',
        'email': 'E Posta',
        'address': 'Adres',
        'social-media': 'Sosyal Medya',
        'address-full': 'Çerkeşli OSB Mahallesi İmes 8. Cadde No:23 Dilovaşı/Kocaeli',
        'offcanvas-text': 'GalvaNorm ekibiyle iletişime geçerek gelişmiş kaplama çözümlerine doğru bir yolculuğa çıkın. İster özel gereksinimleriniz olsun, ister uzman rehberliğine ihtiyacınız, biz buradayız ve kaplama süreçlerinizi yükseltmek için iş birliği yapmaya hazırız.',
        
        // Hero Section
        'hero-title': 'Otomatik Kaplama Tesisleri',
        'hero-subtitle': 'Endüstriyel Çözümler',
        
        // About Section
        'steel-trust': 'Çeliğe Güven, Endüstriye Değer Katıyoruz.',
        'galvanorm-innovation': 'Galvanorm, yenilikçi teknolojilerle uzun ömürlü çözümler üretir.',
        'about-review': 'Galvanorm ile çalışmaya başladığımızdan beri ürünlerimizin dayanıklılığı arttı. Profesyonel ve güvenilir ekipleri sayesinde projelerimiz sorunsuz ilerliyor.',
        
        // Services Section
        'our-services': 'Hizmetlerimiz',
        'service-desc': 'Yüksek kaliteli kaplama çözümleri sunuyoruz',
        'read-more': 'Daha Fazla',
        
        // Projects Section
        'our-projects': 'Projelerimiz',
        'view-all': 'Tümünü Gör',
        
        // Footer
        'our-office': 'Ofisimiz',
        'working-hours': 'Pzt-Cmt 10:00-21:00',
        'all-rights': 'Tüm hakları saklıdır',
        'career': 'Kariyer',
        'job-listings': 'İş ilanları',
        'resources': 'Kaynaklar',
        'faq': 'SSS',
        'certificates': 'Sertifikalar',
        'privacy': 'KVKK',
        
        // Forms & Buttons
        'send': 'Gönder',
        'submit': 'Başvur',
        'learn-more': 'Detaylı Bilgi',
        'get-quote': 'Teklif Al',
        'download-catalog': 'Katalog İndir'
    },
    en: {
        // Navigation
        'home': 'Home',
        'about': 'About Us',
        'company': 'Company',
        'references': 'References',
        'contact': 'Contact',
        
        // Header & Offcanvas
        'contact-us': 'Contact Us',
        'phone': 'Phone',
        'email': 'Email',
        'address': 'Address',
        'social-media': 'Social Media',
        'address-full': 'Çerkeşli OSB District İmes 8th Street No:23 Dilovaşı/Kocaeli',
        'offcanvas-text': 'Connect with the GalvaNorm team and embark on a journey towards advanced coating solutions. Whether you have specific requirements or need expert guidance, we are here and ready to collaborate to elevate your coating processes.',
        
        // Hero Section
        'hero-title': 'Automatic Coating Plants',
        'hero-subtitle': 'Industrial Solutions',
        
        // About Section
        'steel-trust': 'Trust in Steel, Adding Value to Industry.',
        'galvanorm-innovation': 'Galvanorm produces long-lasting solutions with innovative technologies.',
        'about-review': 'Since we started working with Galvanorm, the durability of our products has increased. Thanks to their professional and reliable teams, our projects progress smoothly.',
        
        // Services Section
        'our-services': 'Our Services',
        'service-desc': 'We provide high-quality coating solutions',
        'read-more': 'Read More',
        
        // Projects Section
        'our-projects': 'Our Projects',
        'view-all': 'View All',
        
        // Footer
        'our-office': 'Our Office',
        'working-hours': 'Mon-Sat 10:00-21:00',
        'all-rights': 'All rights reserved',
        'career': 'Career',
        'job-listings': 'Job Listings',
        'resources': 'Resources',
        'faq': 'FAQ',
        'certificates': 'Certificates',
        'privacy': 'Privacy Policy',
        
        // Forms & Buttons
        'send': 'Send',
        'submit': 'Submit',
        'learn-more': 'Learn More',
        'get-quote': 'Get Quote',
        'download-catalog': 'Download Catalog'
    }
};

// Language Switcher Functionality
function changeLanguage(lang) {
    // HTML lang özelliğini güncelle
    document.documentElement.lang = lang;
    
    // Aktif dili güncelle
    updateLanguageDisplay(lang);
    
    // Dropdown'daki aktif sınıfı güncelle
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        if (option.dataset.lang === lang) {
            option.classList.add('active');
        }
    });
    
    // Çevirileri uygula
    applyTranslations(lang);
    
    // Seçimi localStorage'a kaydet
    localStorage.setItem('selectedLanguage', lang);
    
    console.log(`Language changed to: ${lang === 'en' ? 'English' : 'Turkish'}`);
}

// Çevirileri uygula - Genişletilmiş
function applyTranslations(lang) {
    const t = translations[lang];
    
    // Menü öğelerini çevir
    const menuItems = document.querySelectorAll('.mainmenu li a');
    if (menuItems.length > 0) {
        menuItems[0].textContent = t['home'];
        if (menuItems[1]) menuItems[1].textContent = t['about'];
        if (menuItems[2]) menuItems[2].textContent = t['company'];
        if (menuItems[3]) menuItems[3].textContent = t['references'];
    }
    
    // Mobile menü öğelerini de çevir
    const mobileMenuItems = document.querySelectorAll('.mobile_menu ul li a');
    if (mobileMenuItems.length > 0) {
        mobileMenuItems[0].textContent = t['home'];
        if (mobileMenuItems[1]) mobileMenuItems[1].textContent = t['about'];
        if (mobileMenuItems[2]) mobileMenuItems[2].textContent = t['company'];
        if (mobileMenuItems[3]) mobileMenuItems[3].textContent = t['references'];
    }
    
    // İletişim butonunu çevir
    const contactBtn = document.querySelector('.header-button .btn-text span');
    if (contactBtn) {
        contactBtn.textContent = t['contact'];
    }
    
    // Offcanvas text çevir
    const offcanvasText = document.querySelector('.offcanvas-text p');
    if (offcanvasText) {
        offcanvasText.textContent = t['offcanvas-text'];
    }
    
    // Hamburger menüdeki başlıkları çevir
    const hamburgerTitles = document.querySelectorAll('.hamburger-title');
    hamburgerTitles.forEach((title) => {
        const text = title.textContent.trim();
        if (text === 'Bize Ulaşın' || text === 'Contact Us') {
            title.textContent = t['contact-us'];
        } else if (text === 'Sosyal Medya' || text === 'Social Media') {
            title.textContent = t['social-media'];
        } else if (text === 'İletişim' || text === 'Contact') {
            title.textContent = t['contact'];
        }
    });
    
    // Alt başlıkları çevir
    const subtitles = document.querySelectorAll('.contact-item .subtitle');
    subtitles.forEach(subtitle => {
        const text = subtitle.textContent.trim();
        if (text === 'Telefon' || text === 'Phone') {
            subtitle.textContent = t['phone'];
        } else if (text === 'E Posta' || text === 'Email') {
            subtitle.textContent = t['email'];
        } else if (text === 'Adres' || text === 'Address') {
            subtitle.textContent = t['address'];
        }
    });
    
    // Ana içerik başlıklarını çevir
    const subTitleSpan = document.querySelector('.sub-title');
    if (subTitleSpan && (subTitleSpan.textContent.includes('Çeliğe Güven') || subTitleSpan.textContent.includes('Trust in Steel'))) {
        subTitleSpan.innerHTML = `<i class="tji-box"></i>${t['steel-trust']}`;
    }
    
    const mainTitle = document.querySelector('.sec-title.title-anim');
    if (mainTitle && mainTitle.textContent.includes('Galvanorm')) {
        mainTitle.innerHTML = `<span>Galvanorm</span>, ${t['galvanorm-innovation'].replace('Galvanorm, ', '')}`;
    }
    
    // Review metni çevir
    const reviewText = document.querySelector('.client-review-cont .desc');
    if (reviewText) {
        reviewText.textContent = t['about-review'];
    }
    
    // "Bize Ulaşın" linklerini çevir
    const reachUsLinks = document.querySelectorAll('.text-btn .btn-text span');
    reachUsLinks.forEach(link => {
        if (link.textContent === 'Bize Ulaşın' || link.textContent === 'Contact Us') {
            link.textContent = t['contact-us'];
        } else if (link.textContent === 'Lorem Ipsu' || link.textContent === 'Lore Mipsumdo') {
            link.textContent = t['read-more'];
        }
    });
    
    // Adresleri çevir
    const addressSpans = document.querySelectorAll('.contact-link');
    addressSpans.forEach(span => {
        if (span.textContent.includes('Çerkeşli OSB')) {
            if (span.tagName !== 'A') { // Sadece adres olan span'lar, email/telefon linklerini es geç
                span.textContent = t['address-full'];
            }
        }
    });
    
    // Footer çevirileri
    const footerTitles = document.querySelectorAll('.footer-widget .title');
    footerTitles.forEach(title => {
        const text = title.textContent.trim();
        if (text === 'Kariyer' || text === 'Career') {
            title.textContent = t['career'];
        } else if (text === 'Our Office') {
            title.textContent = t['our-office'];
        }
    });
    
    // Footer linklerini çevir
    const footerLinks = document.querySelectorAll('.footer-widget ul li a');
    footerLinks.forEach(link => {
        const text = link.textContent.trim();
        if (text === 'İş ilanları' || text === 'Job Listings') {
            link.textContent = t['job-listings'];
        } else if (text === 'Kaynaklar' || text === 'Resources') {
            link.textContent = t['resources'];
        } else if (text === 'SSS' || text === 'FAQ') {
            link.textContent = t['faq'];
        } else if (text === 'Sertifikalar' || text === 'Certificates') {
            link.textContent = t['certificates'];
        }
    });
    
    // Copyright metni
    const copyrightText = document.querySelector('.copyright-text p');
    if (copyrightText) {
        copyrightText.innerHTML = `© 2025 <a href="" target="_blank">Galvanorm</a> ${t['all-rights']}`;
    }
    
    // Copyright menu linklerini çevir
    const copyrightMenuLinks = document.querySelectorAll('.copyright-menu ul li a');
    copyrightMenuLinks.forEach(link => {
        const text = link.textContent.trim();
        if (text === 'KVKK' || text === 'Privacy Policy') {
            link.textContent = t['privacy'];
        } else if (text === 'İletşim' || text === 'Contact') {
            link.textContent = t['contact'];
        }
    });
    
    // Başlık (title) değiştir
    if (lang === 'en') {
        document.title = 'Galvanorm - Automatic Coating Plants';
    } else {
        document.title = 'Galvanorm - Otomatik Kaplama Tesisleri';
    }
}

// Dil gösterimini güncelle - Her iki header'daki butonlar için
function updateLanguageDisplay(lang) {
    const currentLangBtn = document.getElementById('current-lang');
    const stickyLangBtn = document.getElementById('sticky-lang');
    
    // Her iki butonu da güncelle
    [currentLangBtn, stickyLangBtn].forEach(btn => {
        if (btn) {
            const flagSpan = btn.querySelector('.lang-flag');
            const textSpan = btn.querySelector('.lang-text');
            
            if (lang === 'en') {
                flagSpan.textContent = '🇬🇧'; // UK bayrağı
                textSpan.textContent = 'EN';
            } else {
                flagSpan.textContent = '🇹🇷'; // Türk bayrağı
                textSpan.textContent = 'TR';
            }
        }
    });
}

// Basit toggle fonksiyonu
function toggleLanguage() {
    const savedLang = localStorage.getItem('selectedLanguage') || 'tr';
    const newLang = savedLang === 'tr' ? 'en' : 'tr';
    changeLanguage(newLang);
}

// JavaScript devre dışı - Şimdilik sadece CSS olarak TR gösterilecek
// Gelecekte aktif edilecek

/*
window.addEventListener('DOMContentLoaded', function() {
    // JavaScript fonksiyonları şimdilik kapalı
    console.log('Dil değiştiricisi devre dışı - sadece görsel');
});
*/
