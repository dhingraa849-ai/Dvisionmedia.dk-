

document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("header.sticky-top");

  if (!header) {
    return;
  }

  const placeholder = document.createElement("div");
  placeholder.setAttribute("aria-hidden", "true");
  header.parentNode.insertBefore(placeholder, header.nextSibling);

  const setPlaceholderHeight = () => {
    placeholder.style.height = header.classList.contains("is-stuck")
      ? header.offsetHeight + "px"
      : "0px";
  };

  const handleStickyHeader = () => {
    if (window.scrollY > header.offsetTop) {
      header.classList.add("is-stuck");
    } else {
      header.classList.remove("is-stuck");
    }

    setPlaceholderHeight();
  };

  window.addEventListener("scroll", handleStickyHeader, { passive: true });
  window.addEventListener("resize", setPlaceholderHeight);
  handleStickyHeader();
});


document.addEventListener("DOMContentLoaded", function () {
  var youtubeElements = document.querySelectorAll('.youtube');

  youtubeElements.forEach(function (youtubeEl) {
    youtubeEl.addEventListener('click', function () {

      var videoId = this.getAttribute('data-embed');

      var iframe = document.createElement('iframe');

      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allowfullscreen', '1');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');

      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');

      iframe.setAttribute('src', 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&rel=0');

      this.innerHTML = '';
      this.appendChild(iframe);
    });
  });
});


document.addEventListener("DOMContentLoaded", function () {
  var casesSwipers = new Swiper(".casesSwiper", {
    slidesPerView: 1,
    slidesPerGroup: 1,
    spaceBetween: 20,
    loop: false,
    observer: true,
    observeParents: true,
    navigation: {
      nextEl: ".custom-next",
      prevEl: ".custom-prev",
    },
    breakpoints: {
      // Tablets and Medium Screens
      768: {
        slidesPerView: 2.2,
        slidesPerGroup: 1,
        spaceBetween: 25,
      },
      // Desktops and Large Screens
      1024: {
        slidesPerView: 3,
        slidesPerGroup: 1,
        spaceBetween: 30,
      },
    },
  });
});



const videoModal = document.getElementById('vModal');
const videoFrame = document.getElementById('vFrame');

// On Modal Open
videoModal.addEventListener('show.bs.modal', function (event) {
  const button = event.relatedTarget; // Clicked card
  const videoUrl = button.getAttribute('data-video');
  videoFrame.src = videoUrl + "?autoplay=1";
});

videoModal.addEventListener('hide.bs.modal', function () {
  videoFrame.src = "";
});




// === sliedr conetnt mangement == //

document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById('dvmSliderTrack');
  const slides = Array.from(track.children);
  const nextBtn = document.getElementById('dvmNextBtn');
  const prevBtn = document.getElementById('dvmPrevBtn');
  const dotsContainer = document.getElementById('dvmDotsContainer');

  let currentIndex = 0;
  let slidesVisible = getSlidesVisible();

  function getSlidesVisible() {
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 991) return 2;
    return 3;
  }

  window.addEventListener('resize', () => {
    slidesVisible = getSlidesVisible();
    updateSlider();
    createDots();
  });

  function createDots() {
    dotsContainer.innerHTML = '';
    const totalDots = slides.length - slidesVisible + 1;

    if (totalDots <= 1) return;

    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement('div');
      dot.classList.add('unique-dvm-dot');
      if (i === currentIndex) dot.classList.add('active');

      dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateSlider() {

    const slideWidth = slides[0].getBoundingClientRect().width;
    // Gap is 20px as defined in CSS
    const gap = 20;
    const moveAmount = (slideWidth + gap) * currentIndex;

    track.style.transform = `translateX(-${moveAmount}px)`;

    // Update dots UI
    const dots = Array.from(dotsContainer.children);
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });

    // Disable buttons at ends
    const maxIndex = slides.length - slidesVisible;
    prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
    prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';

    nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    nextBtn.style.pointerEvents = currentIndex >= maxIndex ? 'none' : 'auto';
  }

  // Button Event Listeners
  nextBtn.addEventListener('click', () => {
    const maxIndex = slides.length - slidesVisible;
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateSlider();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  // Initialize
  createDots();
  updateSlider();
});

// === End ===//


// === Card Sectoin ===//
document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('eliteShowcaseTrack');
  const prevBtn = document.getElementById('eliteShowcasePrev');
  const nextBtn = document.getElementById('eliteShowcaseNext');

  const getScrollAmount = () => {
    const card = track.querySelector('.elite-showcase-card');
    const gap = parseInt(window.getComputedStyle(track).getPropertyValue('gap')) || 24;
    return card.offsetWidth + gap;
  };

  nextBtn.addEventListener('click', () => {
    track.scrollBy({
      left: getScrollAmount(),
      behavior: 'smooth'
    });
  });

  prevBtn.addEventListener('click', () => {
    track.scrollBy({
      left: -getScrollAmount(),
      behavior: 'smooth'
    });
  });
});
// === End Card == //



// === Video slider ===//
document.addEventListener("DOMContentLoaded", () => {

  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    speed: 600,

    // Perfect Dots Pagination
    pagination: {
      el: " .slider-header .swiper-pagination",
      clickable: true,
    },

    // Custom Next/Prev Buttons
    navigation: {
      nextEl: "#custom-next",
      prevEl: "#custom-prev",
    },

    // Breakpoints for Desktop vs Mobile
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
    },
  });

  // --- 2. Popup Modal Logic (Fixed for Looped Clones) ---
  const modal = document.getElementById("videoModal");
  const popupVideo = document.getElementById("popupVideo");
  const closeModal = document.getElementById("closeModal");

  // IMPORTANT: In an infinite loop, Swiper duplicates slides.
  // Using vanilla addEventListener fails on clones. We use Swiper's click event.
  swiper.on("click", function (swiperEvent) {
    const clickedSlide = swiperEvent.clickedSlide;
    if (clickedSlide) {
      const videoSrc = clickedSlide.getAttribute("data-video-src");
      if (videoSrc) {
        popupVideo.src = videoSrc;
        modal.classList.add("active");
        popupVideo.play();
      }
    }
  });

  // Close Modal function
  const closeVideoModal = () => {
    modal.classList.remove("active");
    popupVideo.pause();
    popupVideo.src = ""; // Clear src to stop playing in background
  };

  closeModal.addEventListener("click", closeVideoModal);

  // Close if clicked outside the video
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeVideoModal();
    }
  });
});



document.addEventListener("DOMContentLoaded", () => {
  // Changed initializatio  n to target .myImageSwiper specifically
  const swiper = new Swiper(".myImageSwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    speed: 600,

    pagination: {
      el: ".slider-header1 .image-pagination",
      clickable: true,
    },

    navigation: {
      nextEl: "#image-next",
      prevEl: "#image-prev",
    },

    breakpoints: {
      576: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      992: {
        slidesPerView: 4,
      },
      1200: {
        slidesPerView: 5,
      },
    },
  });
});

// == End Slider ==//


document.addEventListener("DOMContentLoaded", () => {
  // Initialize Swiper for Comparison Slider
  const compSwiper = new Swiper(".myCompSwiper", {
    slidesPerView: 1,
    spaceBetween: 50,
    loop: true,
    speed: 800,

    pagination: {
      el: ".comp-dots",
      clickable: true,
    },

    navigation: {
      nextEl: "#comp-arrow-next",
      prevEl: "#comp-arrow-prev",
    },
  });
});




 const dropdownlinks = document.querySelectorAll(".nav-item.dropdown > .nav-link");

 dropdownlinks.forEach(link =>{
  link.addEventListener("click", function(e){
    
    if(window.innerWidth<992){
      e.preventDefault();

      const megamenu = this.nextElementSibling;

      if(megamenu.style.display   === "block"){
        megamenu.style.display = "none";
      }
      else{
        megamenu.style.display = "block";
      }

    }
  });
 });



//  animation fade //

AOS.init({
  duration: 1000,
  once: false,
  offset: 100, 
});





