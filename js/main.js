/**
 * Main JavaScript for Modern Landing Page
 * Handles mobile menu toggle and smooth scrolling
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // MOBILE MENU TOGGLE
  // ============================================
  
  /**
   * Toggle mobile menu visibility
   */
  function toggleMobileMenu() {
    try {
      const menu = document.querySelector('.navbar-menu');
      const toggle = document.querySelector('.navbar-toggle');
      
      if (!menu || !toggle) {
        throw new Error('Menu elements not found');
      }
      
      // Get current state
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      
      // Toggle state
      toggle.setAttribute('aria-expanded', !isExpanded);
      menu.classList.toggle('is-open');
      
    } catch (error) {
      console.error('Error toggling menu:', error);
    }
  }
  
  /**
   * Close mobile menu
   */
  function closeMobileMenu() {
    try {
      const menu = document.querySelector('.navbar-menu');
      const toggle = document.querySelector('.navbar-toggle');
      
      if (!menu || !toggle) {
        return;
      }
      
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
      
    } catch (error) {
      console.error('Error closing menu:', error);
    }
  }
  
  // Add event listener to hamburger button
  const toggleButton = document.querySelector('.navbar-toggle');
  if (toggleButton) {
    toggleButton.addEventListener('click', toggleMobileMenu);
  } else {
    console.warn('Mobile menu toggle button not found');
  }
  
  // Add event listeners to menu links to close menu when clicked
  const menuLinks = document.querySelectorAll('.navbar-menu a');
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    const navbar = document.querySelector('.navbar');
    const menu = document.querySelector('.navbar-menu');
    
    if (navbar && menu && !navbar.contains(event.target)) {
      closeMobileMenu();
    }
  });
  
  // Close menu on escape key
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });
  
  console.log('✓ Mobile menu toggle initialized');
  
  // ============================================
  // SMOOTH SCROLL FOR NAVIGATION LINKS
  // ============================================
  
  /**
   * Smooth scroll to target element
   * @param {string} target - CSS selector for target element
   */
  function smoothScrollTo(target) {
    try {
      const element = document.querySelector(target);
      
      if (!element) {
        console.warn(`Target element "${target}" not found`);
        return;
      }
      
      // Check if smooth scroll is supported
      if ('scrollBehavior' in document.documentElement.style) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        // Fallback for browsers that don't support smooth scroll
        element.scrollIntoView({ block: 'start' });
      }
      
    } catch (error) {
      console.error('Error during smooth scroll:', error);
      // Fallback: try to navigate to the anchor
      try {
        window.location.href = target;
      } catch (fallbackError) {
        console.error('Fallback navigation also failed:', fallbackError);
      }
    }
  }
  
  // Add smooth scroll to all anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      const href = this.getAttribute('href');
      
      // Skip if href is just "#" (empty anchor)
      if (href === '#') {
        return;
      }
      
      // Prevent default jump behavior
      event.preventDefault();
      
      // Smooth scroll to target
      smoothScrollTo(href);
      
      // Update URL without jumping
      if (history.pushState) {
        history.pushState(null, null, href);
      }
    });
  });
  
  console.log('✓ Smooth scroll initialized');
  
  // ============================================
  // "GET STARTED" BUTTON ACTION
  // ============================================
  
  /**
   * Handle "Get Started" button click
   */
  function handleGetStartedClick() {
    try {
      // Option 1: Scroll to features section (default behavior)
      const featuresSection = document.querySelector('#features');
      
      if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      
      // Option 2: Navigate to a signup page (uncomment if needed)
      // window.location.href = '/signup';
      
      // Option 3: Open a modal (uncomment if needed)
      // openSignupModal();
      
      console.log('Get Started button clicked');
      
    } catch (error) {
      console.error('Error handling Get Started button:', error);
    }
  }
  
  // Add event listener to "Get Started" button
  const getStartedButton = document.querySelector('.hero-cta');
  
  if (getStartedButton) {
    getStartedButton.addEventListener('click', handleGetStartedClick);
    console.log('✓ Get Started button initialized');
  } else {
    console.warn('Get Started button not found');
  }

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================

  /**
   * Add/remove scrolled class on navbar based on scroll position
   */
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 20) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    }, { passive: true });
    console.log('✓ Navbar scroll effect initialized');
  }

});
