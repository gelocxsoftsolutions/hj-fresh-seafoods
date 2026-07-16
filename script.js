/* ============================================ */
/* LOADING SCREEN                               */
/* ============================================ */
window.addEventListener('load', function () {
  var loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    setTimeout(function () {
      loadingScreen.classList.add('hidden');
    }, 2200);
  }
});

/* ============================================ */
/* DOM READY                                    */
/* ============================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ========================================== */
  /* ELEMENTS                                   */
  /* ========================================== */
  var header = document.getElementById('header');
  var navToggle = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  var backToTop = document.getElementById('back-to-top');
  var scrollProgress = document.getElementById('scroll-progress');
  var heroBg = document.querySelector('.hero-bg img');
  var testimonialTrack = document.getElementById('testimonial-track');
  var testimonialDots = document.querySelectorAll('.testimonial-dot');
  var faqItems = document.querySelectorAll('.faq-item');
  var processTimeline = document.querySelector('.process-timeline');

  /* ========================================== */
  /* STICKY NAVBAR                              */
  /* ========================================== */
  function handleScroll() {
    var scrollY = window.scrollY;
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ========================================== */
  /* SCROLL PROGRESS BAR                        */
  /* ========================================== */
  function updateScrollProgress() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var progress = (scrollTop / docHeight) * 100;
    if (scrollProgress) {
      scrollProgress.style.width = progress + '%';
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  /* ========================================== */
  /* BACK TO TOP                                */
  /* ========================================== */
  function toggleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================== */
  /* MOBILE NAVIGATION                              */
  /* ========================================== */
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ========================================== */
  /* SMOOTH SCROLLING NAV LINKS                 */
  /* ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ========================================== */
  /* PARALLAX HERO BACKGROUND                   */
  /* ========================================== */
  function updateParallax() {
    if (!heroBg) return;
    var scrollY = window.scrollY;
    var heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    var heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
    if (scrollY <= heroBottom) {
      var translateY = scrollY * 0.35;
      heroBg.style.transform = 'translateY(' + translateY + 'px) scale(1.05)';
    }
  }

  window.addEventListener('scroll', updateParallax, { passive: true });

  /* ========================================== */
  /* INTERSECTION OBSERVER ANIMATIONS           */
  /* ========================================== */
  var animElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .fade-scale');

  var observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var delay = entry.target.getAttribute('data-delay');
        var delayMs = delay ? parseInt(delay, 10) : 0;
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, delayMs);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animElements.forEach(function (el) {
    observer.observe(el);
  });

  /* ========================================== */
  /* TIMELINE ANIMATION                         */
  /* ========================================== */
  if (processTimeline) {
    var timelineObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    timelineObserver.observe(processTimeline);
  }

  /* ========================================== */
  /* FAQ ACCORDION                              */
  /* ========================================== */
  faqItems.forEach(function (item) {
    var summary = item.querySelector('.faq-question');
    if (summary) {
      summary.addEventListener('click', function (e) {
        e.preventDefault();
        var isOpen = item.hasAttribute('open');

        faqItems.forEach(function (other) {
          other.removeAttribute('open');
          var otherSummary = other.querySelector('.faq-question');
          if (otherSummary) {
            otherSummary.setAttribute('aria-expanded', 'false');
          }
        });

        if (!isOpen) {
          item.setAttribute('open', '');
          summary.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  /* ========================================== */
  /* TESTIMONIAL CAROUSEL                       */
  /* ========================================== */
  var currentSlide = 0;
  var totalSlides = testimonialDots.length;
  var autoSlideInterval;

  function goToSlide(index) {
    if (!testimonialTrack) return;
    currentSlide = index;
    var offset = -currentSlide * 100;
    testimonialTrack.style.transform = 'translateX(' + offset + '%)';

    testimonialDots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentSlide);
      dot.setAttribute('aria-selected', i === currentSlide ? 'true' : 'false');
    });
  }

  testimonialDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var index = parseInt(this.getAttribute('data-index'), 10);
      goToSlide(index);
      resetAutoSlide();
    });
  });

  function nextSlide() {
    var next = (currentSlide + 1) % totalSlides;
    goToSlide(next);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  if (totalSlides > 0) {
    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  /* ========================================== */
  /* RIPPLE EFFECT ON BUTTONS                   */
  /* ========================================== */
  document.querySelectorAll('.btn-ripple').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var x = e.clientX - rect.left - size / 2;
      var y = e.clientY - rect.top - size / 2;

      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';

      btn.appendChild(ripple);

      ripple.addEventListener('animationend', function () {
        ripple.remove();
      });
    });
  });

  /* ========================================== */
  /* PRODUCT PRICE INQUIRY BUTTONS              */
  /* ========================================== */
  document.querySelectorAll('[data-product]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var product = this.getAttribute('data-product');
      var message = encodeURIComponent('Hi H & J Fresh Seafoods! I am interested in ordering: ' + product + '. Please send me today\'s price and availability.');
      window.open('https://m.me/HJFreshSeafoodsOnline?text=' + message, '_blank');
    });
  });

  /* ========================================== */
  /* MESSENGER CTA BUTTON                       */
  /* ========================================== */
  var messengerCta = document.querySelector('.contact-cta');
  if (messengerCta) {
    messengerCta.addEventListener('click', function (e) {
      e.preventDefault();
      var message = encodeURIComponent('Hello H & J Seafoods! I would like to place an order.');
      window.open('https://m.me/HJFreshSeafoodsOnline?text=' + message, '_blank');
    });
  }

  /* ========================================== */
  /* IMAGE MODAL                                */
  /* ========================================== */
  var modal = document.getElementById('image-modal');
  var modalImg = modal.querySelector('.modal-content img');
  var modalClose = modal.querySelector('.modal-close');
  var modalOverlay = modal.querySelector('.modal-overlay');

  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var img = this.querySelector('img');
      if (img) {
        var src = img.getAttribute('src');
        if (src) {
          modalImg.setAttribute('src', src);
          modalImg.setAttribute('alt', img.getAttribute('alt') || 'Gallery image');
          modal.classList.add('open');
          modal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
      }
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  /* ========================================== */
  /* KEYBOARD NAVIGATION - FAQ                  */
  /* ========================================== */
  document.querySelectorAll('.faq-question').forEach(function (q) {
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });

  /* ========================================== */
  /* KEYBOARD NAVIGATION - NAV TOGGLE           */
  /* ========================================== */
  if (navToggle) {
    navToggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  }

});
