document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM loaded. Initializing video slideshow script.');
  const videos = document.querySelectorAll('.video-background video');
  let currentVideoIndex = 0;

  if (videos.length > 0) {
    console.log(`Found ${videos.length} videos.`);

    // Function to play a specific video
    async function playVideo(index) {
      // Hide all other videos
      videos.forEach((video, i) => {
        if (i !== index) {
          video.classList.remove('active');
        }
      });

      const videoToPlay = videos[index];
      videoToPlay.classList.add('active');
      videoToPlay.currentTime = 0; // Rewind the video

      try {
        // The play() method returns a promise. We wait for it to resolve.
        await videoToPlay.play();
        console.log(`Successfully playing video index: ${index}`);
      } catch (error) {
        // If the promise is rejected, it's usually due to autoplay policies.
        console.error(`Error playing video index ${index}:`, error);
        console.error(
          'Autoplay was likely prevented by the browser. Check if the video is muted.'
        );
      }
    }

    // Function to handle the transition to the next video
    function playNextVideo() {
      console.log(`Video ${currentVideoIndex} ended. Playing next.`);
      // Move to the next video, looping back to the start
      currentVideoIndex = (currentVideoIndex + 1) % videos.length;
      playVideo(currentVideoIndex);
    }

    // Add an event listener to each video
    videos.forEach((video) => {
      video.addEventListener('ended', playNextVideo);
    });

    // Start the slideshow by playing the first video
    console.log('Attempting to start slideshow with the first video.');
    playVideo(currentVideoIndex);
  } else {
    console.error(
      "No video elements found. Check your HTML selector '.video-background video'."
    );
  }

  // Initialize Animate on Scroll (AOS)
  AOS.init({
    duration: 800, // Animation duration in milliseconds
    once: false, // Whether animation should happen only once
    offset: 50, // Offset (in px) from the original trigger point
  });

  // Initialize Rellax.js for parallax effects
  if (document.querySelector('.rellax')) {
    var rellax = new Rellax('.rellax');
  }

  // Project Statistics Counter
  $.fn.jQuerySimpleCounter = function (options) {
    var settings = $.extend(
      {
        start: 0,
        end: 100,
        easing: 'swing',
        duration: 400,
        complete: '',
      },
      options
    );

    var thisElement = $(this);

    $({ count: settings.start }).animate(
      { count: settings.end },
      {
        duration: settings.duration,
        easing: settings.easing,
        step: function () {
          var mathCount = Math.ceil(this.count);
          thisElement.text(mathCount);
        },
        complete: settings.complete,
      }
    );
  };

  function startCounters() {
    $('#number1').jQuerySimpleCounter({ end: 12, duration: 3000 });
    $('#number2').jQuerySimpleCounter({ end: 252, duration: 3500 });
    $('#number3').jQuerySimpleCounter({ end: 55, duration: 4000 });
    $('#number4').jQuerySimpleCounter({ end: 350, duration: 4500 });
  }

  // --- Hero Content Animation Observer ---

  // Select the elements we want to animate
  const heroH1 = document.querySelector('.hero-content h1');
  const heroP = document.querySelector('.hero-content p');
  const heroBtn = document.querySelector('.cta-button');

  // Select the element to watch (the whole hero section)
  const heroSection = document.getElementById('hero');

  if (heroSection && heroH1 && heroP && heroBtn) {
    let heroObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // User scrolled TO the hero section
            heroH1.classList.add('animate-h1');
            heroP.classList.add('animate-p');
            heroBtn.classList.add('animate-btn');
          } else {
            // User scrolled AWAY from the hero section
            heroH1.classList.remove('animate-h1');
            heroP.classList.remove('animate-p');
            heroBtn.classList.remove('animate-btn');
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 50% of the hero is visible
      }
    );

    // Start watching the hero section
    heroObserver.observe(heroSection);
  }

  // --- Navbar Active Link Scrollspy ---

  // Select all sections that have an ID
  const sections = document.querySelectorAll('section[id]');

  // Select all navigation links
  const navLinks = document.querySelectorAll('.navbar nav a');

  if (sections.length > 0 && navLinks.length > 0) {
    // This creates a "trigger line" in the middle of the screen
    let observerOptions = {
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    let activeLinkObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        // When a section crosses the center line:
        if (entry.isIntersecting) {
          // Get the ID of the section in view
          let id = entry.target.getAttribute('id');

          // Remove 'active' from all links
          navLinks.forEach((link) => {
            link.classList.remove('active');
          });

          // Add 'active' to the link that matches the section ID
          const activeLink = document.querySelector(
            `.navbar nav a[href="#${id}"]`
          );
          if (activeLink) {
            activeLink.classList.add('active');
          }
        }
      });
    }, observerOptions);

    // Tell the observer to watch all your sections
    sections.forEach((section) => {
      activeLinkObserver.observe(section);
    });
  }

  // --- Sticky Navbar on Scroll ---

  const navbar = document.querySelector('.navbar');

  // We will add the .navbar-fixed class after scrolling 100px
  // You can change this "100" to any value
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.classList.add('navbar-fixed');
    } else {
      navbar.classList.remove('navbar-fixed');
    }
  });

  // IntersectionObserver
  let targetElement = document.getElementById('projectFacts');

  if (targetElement) {
    let observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Element is visible, start the counters
            startCounters();
          }
        });
      },
      {
        // Trigger when 10% of the element is visible
        threshold: 0.4,
      }
    );

    observer.observe(targetElement);
  }

  // Animated Text Slider
  var sliderCounter = 0;
  var sliderContent = [
    'Konut İnşası',
    'Yapı Denetim',
    'Proje Tasarım'
  ];
  var slider = document.querySelector('#slider');
  var sliderValue = document.querySelector('#sliderValue');

  function slide() {
    if (sliderCounter >= sliderContent.length) {
      sliderCounter = 0;
    }

    sliderValue.innerHTML = '';

    sliderValue.classList.remove('holder-animation');
    void sliderValue.offsetWidth;
    sliderValue.classList.add('holder-animation');

    for (i = 0; i < sliderContent[sliderCounter].length; i++) {
      let letterDiv = document.createElement('div');
      letterDiv.innerHTML = sliderContent[sliderCounter][i];

      if (letterDiv.innerHTML == ' ') {
        letterDiv.innerHTML = '&nbsp;';
      }
      letterDiv.classList.add('start');
      letterDiv.classList.add('animation');
      letterDiv.style.animationDelay = i / 10 + 's';
      sliderValue.appendChild(letterDiv);
    }

    sliderCounter++;
  }

  // Logo Slider
  var copy = document.querySelector('.logos-slide').cloneNode(true);
  document.querySelector('.logo-slider').appendChild(copy);

  slide();
  setInterval(slide, 4000);
});
