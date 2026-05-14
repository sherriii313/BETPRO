// Functionality to track clicks or add animations
document.addEventListener('DOMContentLoaded', () => {
    console.log("Hero Section Loaded Successfully");
    
    // You can add more JS logic here for mobile menus or scroll effects later
});
document.addEventListener('DOMContentLoaded', () => {
    const waIcons = document.querySelector('.floating-wa-container');
    
    // Icons initially hidden
    waIcons.style.opacity = '0';
    waIcons.style.transition = 'opacity 1s ease-in-out';

    // Show icons after 2 seconds
    setTimeout(() => {
        waIcons.style.opacity = '1';
    }, 2000);
});
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    const categoryBtns = document.querySelectorAll('.faq-category');
    const searchInput = document.getElementById('faqSearch');
    const resultsCount = document.getElementById('faqResultsCount');
    const noResults = document.getElementById('faqNoResults');

    // --- 1. Accordion Toggle Logic ---
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Doosre saare items close karne ke liye (Optional)
            faqItems.forEach(otherItem => {
                if (otherItem !== item) otherItem.classList.remove('active');
            });
            // Current item toggle
            item.classList.toggle('active');
        });
    });

    // --- 2. Category Filter Logic ---
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterFAQs();
        });
    });

    // --- 3. Search Logic ---
    searchInput.addEventListener('input', filterFAQs);

    function filterFAQs() {
        const searchTerm = searchInput.value.toLowerCase();
        const activeCategory = document.querySelector('.faq-category.active').dataset.category;
        let visibleCount = 0;

        faqItems.forEach(item => {
            const text = item.innerText.toLowerCase();
            const category = item.dataset.category;
            
            const matchesSearch = text.includes(searchTerm);
            const matchesCategory = activeCategory === 'all' || category === activeCategory;

            if (matchesSearch && matchesCategory) {
                item.style.display = 'block';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });

        // Update Count & No Results Message
        resultsCount.innerText = `Showing ${visibleCount} questions`;
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const ctaSection = document.querySelector('.huzfp--cta-wrapper');
    
    // Intersection Observer for reveal animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    // Initial styles for animation
    ctaSection.style.opacity = '0';
    ctaSection.style.transform = 'translateY(30px)';
    ctaSection.style.transition = 'all 0.8s ease-out';
    
    observer.observe(ctaSection);

    // Button Hover Sound or Sparkle (Optional enhancement)
    const primaryBtn = document.querySelector('.huzfp--btn-primary');
    primaryBtn.addEventListener('mouseover', () => {
        // Aap yahan koi subtle hover effect trigger kar sakte hain
    });
});