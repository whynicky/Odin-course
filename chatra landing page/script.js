// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Navbar Scroll Threshold
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Navigation Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = '#ffffff';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
      }
    });
  }

  // Interactive Tab Switching
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabPanes.forEach(pane => pane.classList.remove('active'));

      button.classList.add('active');
      const activePane = document.getElementById(targetTab);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  // AI Assignment Checking Demo Simulation
  const runAiCheckBtn = document.getElementById('run-ai-check-btn');
  const scoreCounter = document.getElementById('score-counter');
  const gradingFeedback = document.getElementById('grading-text-feedback');

  if (runAiCheckBtn && scoreCounter) {
    runAiCheckBtn.addEventListener('click', () => {
      runAiCheckBtn.disabled = true;
      runAiCheckBtn.innerHTML = '<i data-lucide="loader"></i> Analyzing Code...';
      if (window.lucide) lucide.createIcons();

      let currentScore = 0;
      const targetScore = 85;

      const timer = setInterval(() => {
        currentScore += 5;
        if (currentScore >= targetScore) {
          currentScore = targetScore;
          clearInterval(timer);
          runAiCheckBtn.disabled = false;
          runAiCheckBtn.innerHTML = '<i data-lucide="check"></i> Analysis Complete';
          if (window.lucide) lucide.createIcons();
        }
        scoreCounter.textContent = currentScore;
      }, 40);
    });
  }

  // GSAP & ScrollTrigger Motion Suite
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // 1. HERO LOAD ANIMATION
    const heroTl = gsap.timeline();

    heroTl.from('.hero-badge', {
      duration: 0.8,
      y: -20,
      opacity: 0,
      ease: 'power3.out'
    })
    .from('.headline-line', {
      duration: 0.9,
      y: 40,
      opacity: 0,
      stagger: 0.15,
      ease: 'power3.out'
    }, '-=0.4')
    .from('.hero-subtitle', {
      duration: 0.8,
      y: 20,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.4')
    .from('.hero-cta-group', {
      duration: 0.8,
      y: 20,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.4')
    .from('#hero-mockup', {
      duration: 1.2,
      y: 80,
      scale: 0.96,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.5');

    // 2. SCROLL REVEAL FOR HEADINGS
    gsap.utils.toArray('h2').forEach(heading => {
      gsap.from(heading, {
        scrollTrigger: {
          trigger: heading,
          start: 'top 85%'
        },
        duration: 0.8,
        y: 24,
        opacity: 0,
        ease: 'power2.out'
      });
    });

    // 3. INTERACTIVE READER SCROLL DEMO ANIMATION
    const readerTrigger = document.getElementById('interactive-reader');
    if (readerTrigger) {
      gsap.timeline({
        scrollTrigger: {
          trigger: readerTrigger,
          start: 'top 70%'
        }
      })
      .from('#demo-selection', {
        backgroundColor: 'transparent',
        color: 'inherit',
        duration: 0.6
      })
      .from('#demo-toolbar', {
        y: 10,
        opacity: 0,
        duration: 0.4,
        ease: 'back.out(1.7)'
      })
      .from('#demo-ai-response', {
        height: 0,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      });
    }

    // 4. STAGGERED FEATURE CARDS REVEAL
    gsap.utils.toArray('.grid-3, .comparison-grid').forEach(grid => {
      gsap.from(grid.children, {
        scrollTrigger: {
          trigger: grid,
          start: 'top 80%'
        },
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.12,
        ease: 'power2.out'
      });
    });
  }
});