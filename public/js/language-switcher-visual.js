// Visual Language Switcher - Placeholder for Next.js Migration
// This is just for visual purposes until Next.js i18n implementation

document.addEventListener('DOMContentLoaded', function() {
    // Get language options
    const langOptions = document.querySelectorAll('.lang-option');
    const currentLangBtn = document.getElementById('current-lang');
    
    // Add click event for visual feedback only
    langOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Visual feedback - show which language is "selected"
            langOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            // Update button display
            const selectedLang = this.dataset.lang;
            const flagSpan = currentLangBtn.querySelector('.lang-flag');
            const textSpan = currentLangBtn.querySelector('.lang-text');
            
            if (selectedLang === 'en') {
                flagSpan.textContent = '🇬🇧';
                textSpan.textContent = 'EN';
            } else {
                flagSpan.textContent = '🇹🇷';
                textSpan.textContent = 'TR';
            }
            
            // Show notification that this will be active with Next.js
            console.log('Language switcher is visual only. Will be functional with Next.js i18n integration.');
        });
    });
    
    // Prevent default action on main button
    if (currentLangBtn) {
        currentLangBtn.addEventListener('click', function(e) {
            e.preventDefault();
        });
    }
});

// Export for Next.js migration reference
window.languageSwitcherConfig = {
    languages: ['tr', 'en'],
    defaultLanguage: 'tr',
    nextJsReady: false,
    migrationNotes: {
        packages: ['next-i18next', 'react-i18next'],
        structure: '/locales/[lang]/common.json',
        implementation: 'SSG with getStaticProps'
    }
};