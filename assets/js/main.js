document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM Loaded!');

  /* ==================================================
    Author          : XYZ
    Template Name   : XYZ
    Version         : 1.0
  =================================================== */

  // Self-invoking function for jQuery
  (function ($) {
    'use strict';

    $(document).ready(function () {
      
      /* ==================================================
        # Initialize Custom Cursor
      =================================================== */

      let mouseX = 0, mouseY = 0, currentX = 0, currentY = 0;

      // Create custom cursor
      function createCustomCursor() {
        const $cursor = $('<div class="custom-cursor"></div>').css({
          position: 'fixed',
          top: '0px',
          left: '0px',
          width: '50px',
          height: '50px',
          backgroundColor: '#d2d8e4',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: '10000',
          opacity: '0.5',
          transform: 'translate(-50%, -50%)',
        });

        $('body').append($cursor);
        return $cursor;
      }

      // Track mouse movement
      function setupMouseTracking() {
        $(window).on('mousemove', function (e) {
          mouseX = e.clientX;
          mouseY = e.clientY;
        });
      }

      // Animate custom cursor
      function animateCursor($cursor) {
        function animate() {
          currentX += (mouseX - currentX) * 0.15;
          currentY += (mouseY - currentY) * 0.15;

          if ($cursor && $cursor.length) {
            $cursor.css({
              left: currentX + 'px',
              top: currentY + 'px',
            });
          }

          requestAnimationFrame(animate);
        }
        animate();
      }

      /* ==================================================
        # Smooth Scrolling with Lenis
      =================================================== */

      function initLenis() {
        if (typeof Lenis !== 'undefined') {
          const lenis = new Lenis({
            duration: 2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
          });

          function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
          }

          requestAnimationFrame(raf);
        } else {
          console.warn('Lenis is not defined.');
        }
      }

      /* ==================================================
        # Entry Point for Initialization
      =================================================== */

      function init() {
        const $cursor = createCustomCursor();
        if ($cursor && $cursor.length) {
          setupMouseTracking();
          animateCursor($cursor);
        } else {
          console.warn('Custom cursor element could not be created.');
        }
        initLenis();
      }

      // Start initialization
      init();
    });
  })(jQuery); // End jQuery

  /* ==================================================
    # FAQ Toggle (Accordion)
  =================================================== */

  const faqItems = document.querySelectorAll('.faq-item');

  // Close a specific FAQ item
  function closeItem(item) {
    const button = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    item.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    body.style.maxHeight = 0;
  }

  // Open a specific FAQ item
  function openItem(item) {
    const button = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    item.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    body.style.maxHeight = body.scrollHeight + 'px';
  }

  // Initialize open/closed state for FAQ items
  faqItems.forEach((item) => {
    const body = item.querySelector('.faq-body');
    if (item.classList.contains('is-open')) {
      body.style.maxHeight = body.scrollHeight + 'px';
    } else {
      body.style.maxHeight = 0;
    }
  });

  // Toggle FAQ items (only one open at a time)
  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-header');

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((faq) => closeItem(faq));

      if (!isOpen) {
        openItem(item);
      }
    });
  });

  /* ==================================================
    # Image Thumbnail Selection
  =================================================== */

  const thumbnails = document.querySelectorAll('.thumbnail');
  const mainImage = document.querySelector('#mainImage img');

  // Handle click on thumbnail images
  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener('click', () => {
      // Update main image
      const imgSrc = thumbnail.querySelector('img').src;
      mainImage.src = imgSrc;

      // Remove active state from all thumbnails
      thumbnails.forEach((t) =>
        t.classList.remove('border-primary-dark', 'ring-2', 'ring-primary-light')
      );

      // Add active state to clicked thumbnail
      thumbnail.classList.add('border-primary-dark', 'ring-2', 'ring-primary-light');
    });
  });

  // Set first thumbnail as active by default
  thumbnails[0].classList.add('border-primary-dark', 'ring-2', 'ring-primary-light');

  /* ==================================================
    # Product Price and Quantity Logic
  =================================================== */

  const productImages = document.querySelectorAll('.product-img');
  const priceBlock = document.getElementById('priceBlock');
  const quantityBox = document.getElementById('quantityBox');
  const addToCartBtn = document.getElementById('addToCartBtn');

  

  // Remove highlight from all product images
  function clearHighlight() {
    productImages.forEach((img) => {

      img.classList.add('border-transparent');
    });
  }

  // Update total price when quantity is changed
  priceBlock.innerHTML = '$' + productImages[0].getAttribute('data-price');
  function updateTotalPrice() {
    const qty = parseInt(quantityBox.value) || 1; // Ensure value is a valid number
    const totalPrice = (selectedPrice * qty).toFixed(2);
    priceBlock.textContent = `$${totalPrice}`;
  }

  // Handle product image selection and price update
  productImages.forEach((img) => {
    img.addEventListener('click', () => {
      selectedPrice = parseFloat(img.dataset.price); // Get price of selected image
      console.log('Selected price: ', selectedPrice);

      updateTotalPrice(); // Update total price when image is clicked
      clearHighlight(); // Clear highlight from all images
      
      img.classList.remove('border-transparent'); // Remove transparent border
      img.classList.add('border-primary-dark', 'shadow-xl'); // Highlight selected image
      
    });
  });

  // Update total price when quantity input is changed
  quantityBox.addEventListener('input', updateTotalPrice);

  // Handle "Add to Cart" button click
  addToCartBtn.addEventListener('click', () => {
    const qty = quantityBox.value || 1;
    const total = priceBlock.textContent;
    alert(`Thanks for purchasing ${qty} item(s) for ${total}!`); // Show popup with quantity and total
  });
});


$(document).ready(function() {
  function setBackgroundImages() {
      // Check if any elements with data-bg-image exist
      var $elementsWithBgImage = $('[data-bg-image]');
      
      if ($elementsWithBgImage.length === 0) {
          console.log('No elements with data-bg-image found');
          return;
      }
      
      // Loop through each element and set background image
      $elementsWithBgImage.each(function() {
          var $element = $(this);
          var bgImageUrl = $element.attr('data-bg-image');
          
          // Check if the attribute has a value
          if (bgImageUrl && bgImageUrl.trim() !== '') {
              $element.css({
                  'background-image': 'url(' + bgImageUrl + ')',
                  'background-size': 'cover',
                  'background-position': 'center',
                  'background-repeat': 'no-repeat',
                  'width': '100%',
                  'height': '100%'
              });
              
              console.log('Background image set for element:', $element);
          }
      });
  }
  
  // Call the function
  setBackgroundImages();
});
$(document).ready(function() {
  // Tab click handler
  $('.tab-link').on('click', function() {
    const tabId = $(this).data('tab-id');
    
    
    // Update tab content
    $('[class*="tab-content-"]').addClass('hidden').removeClass('block');
    $(`.tab-content-${tabId}`).removeClass('hidden').addClass('block');
  });
});


  const tabs = document.querySelectorAll('.tab-link');
tabs[0].classList.add('bg-brand-gray-900', 'text-white');
console.log(tabs);
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active styles from all tabs
      tabs.forEach(t => {
        t.classList.remove('bg-brand-gray-900', 'text-white');
        t.classList.add('bg-brand-gray-200', 'text-brand-gray-600');
      });
      

      // Add active styles to clicked tab
      tab.classList.add('bg-brand-gray-900', 'text-white');
      tab.classList.remove('bg-brand-gray-200', 'text-brand-gray-600');
    });
  });