// ══════════════════════════════════════════════════════
// FAQ ACCORDION
// ══════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  
  // FAQ Toggle
  const faqButtons = document.querySelectorAll('.faq-q');
  
  faqButtons.forEach(button => {
    button.addEventListener('click', function() {
      const faqItem = this.parentElement;
      const isOpen = faqItem.classList.contains('open');
      
      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
      });
      
      // Toggle current FAQ
      if (!isOpen) {
        faqItem.classList.add('open');
      }
    });
  });

  // ══════════════════════════════════════════════════════
  // SCROLL ANIMATIONS
  // ══════════════════════════════════════════════════════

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

  // Observe all fade-in elements
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

});
