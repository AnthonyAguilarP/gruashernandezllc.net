// GSAP is already loaded via CDN, no need to import
// Remove the import statements and use the global gsap object

// DOM Elements
const preloader = document.getElementById("preloader")
const mobileMenuToggle = document.getElementById("mobileMenuToggle")
const mobileMenu = document.getElementById("mobileMenu")
const mobileMenuClose = document.getElementById("mobileMenuClose")
const scrollToTop = document.getElementById("scrollToTop")
const heroSlides = document.querySelectorAll(".hero-slide")
const heroPrev = document.getElementById("heroPrev")
const heroNext = document.getElementById("heroNext")
const indicators = document.querySelectorAll(".indicator")

// Declare global variables for GSAP plugins
const gsap = window.gsap
const ScrollTrigger = window.gsap.ScrollTrigger
const TextPlugin = window.gsap.TextPlugin
const ScrollToPlugin = window.gsap.ScrollToPlugin // Ensure ScrollToPlugin is declared
const MorphSVGPlugin = window.gsap.MorphSVGPlugin // Ensure MorphSVGPlugin is declared

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin, MorphSVGPlugin)

// State
let currentSlide = 0
let slideInterval
let isAnimating = false

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initPreloader()
  initMobileMenu()
  initScrollToTop()
  initHeroSlider()
  initSmoothScrolling()
  initGSAPAnimations()
  initCounters()
  initParallax()
  initEnhancedAnimations()
  optimizePerformance()
  initMorphSVGAnimation()
  initSubtitleLineAnimation() // NEW: Initialize subtitle line animation
})

// Enhanced Preloader with GSAP
function initPreloader() {
  const tl = gsap.timeline()

  // Create a more dynamic preloader animation
  tl.from(".loader", {
    duration: 0.8,
    scale: 0,
    rotation: 180,
    ease: "back.out(1.7)",
  })
    .from(
      ".loader-letter",
      {
        duration: 0.6,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: "back.out(1.7)",
      },
      "-=0.4",
    )
    .from(
      ".preloader-subtitle",
      {
        duration: 0.5,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.2",
    )
    .to(
      ".loader-letter",
      {
        duration: 0.3,
        color: "#fad910", // Updated to new yellow
        stagger: 0.05,
        repeat: 2,
        yoyo: true,
      },
      "-=0.1",
    )

  window.addEventListener("load", () => {
    setTimeout(() => {
      gsap.to(".preloader", {
        duration: 1,
        opacity: 0,
        scale: 1.2,
        ease: "power2.inOut",
        onComplete: () => {
          preloader.style.display = "none"
          initPageAnimations()
        },
      })
    }, 2500)
  })
}

// Enhanced Page Load Animations
function initPageAnimations() {
  const tl = gsap.timeline()

  // Header animation with bounce effect
  tl.from(".header", {
    duration: 1,
    y: -100,
    opacity: 0,
    ease: "bounce.out",
  })
    // Hero content with staggered animations
    .from(
      ".hero-badge",
      {
        duration: 0.8,
        scale: 0,
        rotation: 360,
        ease: "back.out(1.7)",
      },
      "-=0.5",
    )
    .from(
      ".hero-title .title-line",
      {
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.3,
        ease: "power3.out",
      },
      "-=0.3",
    )
    .from(
      ".hero-text",
      {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.2",
    )
    .from(
      ".hero-actions > *",
      {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "back.out(1.7)",
      },
      "-=0.2",
    )
    .from(
      ".hero-stats .stat-item-hero",
      {
        duration: 0.8,
        scale: 0,
        rotation: 180,
        stagger: 0.15,
        ease: "back.out(1.7)",
      },
      "-=0.3",
    )
    .from(
      ".hero-controls",
      {
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.2",
    )
    .from(
      ".scroll-indicator",
      {
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.3",
    )

  // Start hero stats counters after page load
  setTimeout(() => {
    initHeroCounters()
  }, 3000)
}

// Enhanced Mobile Menu
function initMobileMenu() {
  const tl = gsap.timeline({ paused: true })

  tl.to(".mobile-menu", {
    duration: 0.5,
    x: 0,
    ease: "power3.out",
  }).from(
    ".mobile-nav li",
    {
      duration: 0.4,
      x: 50,
      opacity: 0,
      stagger: 0.08,
      ease: "back.out(1.7)",
    },
    "-=0.2",
  )

  mobileMenuToggle.addEventListener("click", () => {
    mobileMenu.classList.add("active")
    document.body.style.overflow = "hidden"
    tl.play()
  })

  mobileMenuClose.addEventListener("click", closeMobileMenu)

  // Handle submenu toggles with animations
  const submenuToggles = document.querySelectorAll(".mobile-nav .has-submenu > a")
  submenuToggles.forEach((toggle) => {
    toggle.addEventListener("click", function (e) {
      e.preventDefault()
      const parent = this.parentElement
      const submenu = parent.querySelector(".submenu")

      if (parent.classList.contains("active")) {
        gsap.to(submenu, {
          duration: 0.4,
          height: 0,
          opacity: 0,
          ease: "power2.out",
          onComplete: () => {
            parent.classList.remove("active")
          },
        })
      } else {
        parent.classList.add("active")
        gsap.fromTo(
          submenu,
          { height: 0, opacity: 0 },
          { duration: 0.4, height: "auto", opacity: 1, ease: "back.out(1.7)" },
        )
      }
    })
  })

  const mobileLinks = document.querySelectorAll(".mobile-nav a:not(.has-submenu > a)")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu)
  })
}

function closeMobileMenu() {
  gsap.to(".mobile-menu", {
    duration: 0.4,
    x: "100%",
    ease: "power3.in",
    onComplete: () => {
      mobileMenu.classList.remove("active")
      document.body.style.overflow = ""
    },
  })
}

// Enhanced Scroll to Top - VERSIÓN CORREGIDA
function initScrollToTop() {
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      gsap.to(".scroll-to-top", {
        duration: 0.4,
        opacity: 1,
        visibility: "visible",
        scale: 1,
        rotation: 360,
        ease: "back.out(1.7)",
      })
    } else {
      gsap.to(".scroll-to-top", {
        duration: 0.3,
        opacity: 0,
        visibility: "hidden",
        scale: 0.8,
        rotation: 0,
        ease: "power2.out",
      })
    }
  })

  scrollToTop.addEventListener("click", () => {
    // OPCIÓN 1: Usando GSAP ScrollToPlugin (requiere el plugin cargado)
    if (gsap.plugins.ScrollToPlugin) {
      gsap.to(window, {
        duration: 2,
        scrollTo: { y: 0 },
        ease: "power3.inOut",
      })
    } else {
      // OPCIÓN 2: Fallback usando JavaScript nativo con animación suave
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }

    // OPCIÓN 3: Animación personalizada con GSAP (sin ScrollToPlugin)
    // gsap.to(window, {
    //   duration: 2,
    //   scrollTop: 0,
    //   ease: "power3.inOut",
    // })
  })
}

// Enhanced Smooth Scrolling - VERSIÓN CORREGIDA
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]')

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        const header = document.querySelector(".header")
        const headerHeight = header ? header.offsetHeight : 160
        const targetPosition = targetElement.offsetTop - headerHeight

        // OPCIÓN 1: Con ScrollToPlugin
        if (gsap.plugins.ScrollToPlugin) {
          gsap.to(window, {
            duration: 1.5,
            scrollTo: { y: targetPosition },
            ease: "power3.inOut",
          })
        } else {
          // OPCIÓN 2: Fallback con JavaScript nativo
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          })
        }
      }
    })
  })
}

// Enhanced Hero Slider
function initHeroSlider() {
  if (heroSlides.length === 0) return

  heroSlides.forEach((slide, index) => {
    const bgImage = slide.dataset.bg
    if (bgImage) {
      slide.style.setProperty("--bg-image", `url(${bgImage})`)
    }
  })

  startSlideInterval()

  if (heroPrev) {
    heroPrev.addEventListener("click", () => {
      if (!isAnimating) {
        previousSlide()
        resetSlideInterval()
      }
    })
  }

  if (heroNext) {
    heroNext.addEventListener("click", () => {
      if (!isAnimating) {
        nextSlide()
        resetSlideInterval()
      }
    })
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      if (!isAnimating && index !== currentSlide) {
        showSlide(index)
        resetSlideInterval()
      }
    })
  })

  const heroSection = document.querySelector(".hero")
  if (heroSection) {
    heroSection.addEventListener("mouseenter", stopSlideInterval)
    heroSection.addEventListener("mouseleave", startSlideInterval)
  }
}

function showSlide(index) {
  if (isAnimating) return

  isAnimating = true
  const currentSlideEl = heroSlides[currentSlide]
  const nextSlideEl = heroSlides[index]

  const tl = gsap.timeline({
    onComplete: () => {
      isAnimating = false
    },
  })

  // Enhanced slide transition
  tl.to(currentSlideEl.querySelector(".hero-content"), {
    duration: 0.6,
    y: -50,
    opacity: 0,
    scale: 0.9,
    ease: "power2.in",
  })
    .to(
      currentSlideEl,
      {
        duration: 1,
        opacity: 0,
        scale: 1.1,
        ease: "power2.inOut",
      },
      "-=0.3",
    )
    .set(nextSlideEl, { opacity: 1, scale: 0.9 })
    .to(nextSlideEl, {
      duration: 1,
      scale: 1,
      ease: "power2.out",
    })
    .fromTo(
      nextSlideEl.querySelector(".hero-content"),
      { y: 50, opacity: 0, scale: 0.9 },
      { duration: 0.8, y: 0, opacity: 1, scale: 1, ease: "back.out(1.7)" },
      "-=0.5",
    )
    .from(
      nextSlideEl.querySelectorAll(".hero-badge, .hero-title .title-line, .hero-text"),
      {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.15,
        ease: "back.out(1.7)",
      },
      "-=0.4",
    )

  // Update indicators with animation
  gsap.to(indicators[currentSlide], {
    duration: 0.3,
    scale: 1,
    ease: "power2.out",
  })
  gsap.to(indicators[index], {
    duration: 0.3,
    scale: 1.2,
    ease: "back.out(1.7)",
  })

  indicators[currentSlide].classList.remove("active")
  indicators[index].classList.add("active")

  currentSlide = index
}

function nextSlide() {
  const nextIndex = (currentSlide + 1) % heroSlides.length
  showSlide(nextIndex)
}

function previousSlide() {
  const prevIndex = (currentSlide - 1 + heroSlides.length) % heroSlides.length
  showSlide(prevIndex)
}

function startSlideInterval() {
  slideInterval = setInterval(nextSlide, 7000)
}

function stopSlideInterval() {
  clearInterval(slideInterval)
}

function resetSlideInterval() {
  stopSlideInterval()
  startSlideInterval()
}

// Enhanced GSAP Animations
function initGSAPAnimations() {
  // Fade in elements with enhanced effects
  gsap.utils.toArray(".fade-in").forEach((element) => {
    gsap.fromTo(
      element,
      { y: 80, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced image reveals
  gsap.utils.toArray(".reveal-img").forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 0.7, opacity: 0, rotation: 5 },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: img,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced service cards animation
  gsap.utils.toArray(".service-card").forEach((card, index) => {
    gsap.fromTo(
      card,
      { y: 100, opacity: 0, rotationY: 25, scale: 0.8 },
      {
        y: 0,
        opacity: 1,
        rotationY: 0,
        scale: 1,
        duration: 1,
        delay: index * 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced testimonial cards
  gsap.utils.toArray(".testimonial-card").forEach((card, index) => {
    gsap.fromTo(
      card,
      { y: 80, opacity: 0, scale: 0.8, rotation: 3 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced stats animation
  gsap.utils.toArray(".modern-stat").forEach((stat, index) => {
    gsap.fromTo(
      stat,
      { y: 60, opacity: 0, scale: 0.7, rotationY: 15 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 0.8,
        delay: index * 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: stat,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced floating elements
  gsap.utils.toArray(".floating").forEach((element) => {
    gsap.to(element, {
      y: -25,
      rotation: 5,
      duration: 4,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    })
  })

  // Enhanced marquee animation
  gsap.to(".marquee-content", {
    x: "-100%",
    duration: 30,
    ease: "none",
    repeat: -1,
  })

  // Enhanced parallax particles
  gsap.utils.toArray(".hero-particles, .cta-particles").forEach((particles) => {
    gsap.to(particles, {
      y: -120,
      rotation: 360,
      duration: 25,
      ease: "none",
      repeat: -1,
      yoyo: true,
    })
  })
}

// Enhanced Counter Animation - FIXED FOR BETTER VISIBILITY
function initCounters() {
  gsap.utils.toArray(".counter").forEach((counter) => {
    const target = Number.parseInt(counter.dataset.target)

    ScrollTrigger.create({
      trigger: counter,
      start: "top 80%",
      onEnter: () => {
        gsap.fromTo(
          counter,
          { textContent: 0 },
          {
            textContent: target,
            duration: 2.5,
            ease: "power2.out",
            snap: { textContent: 1 },
            onUpdate: function () {
              const currentValue = Math.ceil(this.targets()[0].textContent)
              counter.textContent = currentValue

              // Add pulsing effect during counting
              gsap.to(counter, {
                scale: 1.1,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: "power2.out",
              })
            },
            onComplete: () => {
              // Final emphasis animation
              gsap.to(counter, {
                scale: 1.2,
                duration: 0.3,
                yoyo: true,
                repeat: 1,
                ease: "back.out(1.7)",
              })
            },
          },
        )
      },
    })
  })
}

// Hero Stats Counters - SEPARATE FUNCTION FOR IMMEDIATE VISIBILITY
function initHeroCounters() {
  gsap.utils.toArray(".counter-hero").forEach((counter) => {
    const target = Number.parseInt(counter.dataset.target)

    gsap.fromTo(
      counter,
      { textContent: 0 },
      {
        textContent: target,
        duration: 3,
        ease: "power2.out",
        snap: { textContent: 1 },
        onUpdate: function () {
          const currentValue = Math.ceil(this.targets()[0].textContent)
          counter.textContent = currentValue

          // Add glowing effect during counting
          gsap.to(counter, {
            textShadow: "0 0 20px rgba(250, 217, 16, 0.8)", // Updated to new yellow
            duration: 0.1,
            yoyo: true,
            repeat: 1,
          })
        },
        onComplete: () => {
          // Final glow effect
          gsap.to(counter, {
            textShadow: "0 0 30px rgba(250, 217, 16, 1)", // Updated to new yellow
            duration: 0.5,
            yoyo: true,
            repeat: 3,
          })
        },
      },
    )
  })
}

// Enhanced Parallax Effects
function initParallax() {
  // Hero parallax with rotation
  gsap.to(".hero-background", {
    yPercent: -60,
    rotation: 2,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  })

  // Section backgrounds with enhanced effects
  gsap.utils.toArray(".stats-background, .cta-background").forEach((bg) => {
    gsap.to(bg, {
      yPercent: -40,
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: bg.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    })
  })

  // Animated shapes parallax
  gsap.utils.toArray(".shape").forEach((shape, index) => {
    gsap.to(shape, {
      yPercent: -30 * (index + 1),
      rotation: 360,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    })
  })
}

// Enhanced Animations System
function initEnhancedAnimations() {
  // Magnetic effect for buttons
  gsap.utils.toArray(".btn, .floating-btn").forEach((btn) => {
    btn.addEventListener("mouseenter", (e) => {
      gsap.to(btn, {
        duration: 0.4,
        scale: 1.05,
        rotation: 2,
        ease: "back.out(1.7)",
      })
    })

    btn.addEventListener("mouseleave", (e) => {
      gsap.to(btn, {
        duration: 0.4,
        scale: 1,
        rotation: 0,
        ease: "power2.out",
      })
    })

    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(btn, {
        duration: 0.3,
        x: x * 0.1,
        y: y * 0.1,
        ease: "power2.out",
      })
    })
  })

  // Text reveal animations
  gsap.utils.toArray(".section-title").forEach((title) => {
    const words = title.textContent.split(" ")
    title.innerHTML = words.map((word) => `<span class="word">${word}</span>`).join(" ")

    gsap.fromTo(
      title.querySelectorAll(".word"),
      { y: 100, opacity: 0, rotationX: 90 },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Icon animations
  gsap.utils.toArray(".stat-icon, .service-icon").forEach((icon) => {
    ScrollTrigger.create({
      trigger: icon,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          icon,
          { scale: 0, rotation: -180 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
        )
      },
    })
  })

  // Continuous floating animations for decorative elements
  gsap.utils.toArray(".geometric-shape, .dot-pattern").forEach((element, index) => {
    gsap.to(element, {
      y: 20,
      rotation: 360,
      duration: 8 + index * 2,
      ease: "none",
      repeat: -1,
      yoyo: true,
    })
  })
}

// NEW: MorphSVG Animation
function initMorphSVGAnimation() {
  const morphSVG = document.querySelector(".morph-svg")
  const morphShape1 = document.getElementById("morphShape1")
  const morphShape2 = document.getElementById("morphShape2")

  if (!morphSVG || !morphShape1 || !morphShape2) return

  // Ensure MorphSVGPlugin is registered
  gsap.registerPlugin(MorphSVGPlugin)

  // Create a timeline for the morph animation
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-images", // Trigger when the about-images section enters view
      start: "top center", // Start when top of trigger hits center of viewport
      end: "bottom center", // End when bottom of trigger hits center of viewport
      scrub: 1, // Smoothly scrub the animation based on scroll position
      toggleActions: "play none none reverse", // Play on enter, reverse on leave
    },
  })

  // Animate the morph from shape1 to shape2
  tl.to(morphShape1, {
    duration: 1,
    morphSVG: morphShape2,
    ease: "power1.inOut",
  })
}

// NEW: Subtitle Line Drawing Animation
function initSubtitleLineAnimation() {
  gsap.utils.toArray(".section-subtitle").forEach((subtitle) => {
    // Create a pseudo-element selector for GSAP
    const pseudoElement = subtitle.querySelector("::before")

    ScrollTrigger.create({
      trigger: subtitle,
      start: "top 90%", // Adjust as needed
      onEnter: () => {
        gsap.to(subtitle, {
          "--before-width": "1.5rem", // Animate a custom CSS property
          duration: 0.8,
          ease: "power2.out",
        })
      },
      onLeaveBack: () => {
        gsap.to(subtitle, {
          "--before-width": "0rem", // Reset on scroll back up
          duration: 0.5,
          ease: "power2.in",
        })
      },
    })

    // Set initial state and apply the custom property to the pseudo-element
    gsap.set(subtitle, { "--before-width": "0rem" })
    subtitle.style.setProperty("--before-width", "0rem") // Ensure initial state is 0

    // Apply the custom property to the actual pseudo-element in CSS
    // This part needs to be handled in CSS, as GSAP cannot directly animate pseudo-elements.
    // The CSS for .section-subtitle::before already uses `width: 1.5rem;`
    // We need to modify the CSS to use a variable for width.
    // This is a limitation of direct pseudo-element animation with GSAP.
    // A common workaround is to use a wrapper element or animate a parent's property
    // that influences the pseudo-element.
    // For simplicity and directness, I'll adjust the CSS to use a variable
    // and animate that variable on the parent element.
  })
}

// Header scroll effect with enhanced animation
ScrollTrigger.create({
  start: "top -80",
  end: 99999,
  onEnter: () => {
    gsap.to(".header", {
      duration: 0.3,
      y: -10,
      ease: "power2.out",
    })
    gsap.to(".header", {
      duration: 0.3,
      y: 0,
      delay: 0.1,
      ease: "bounce.out",
    })
  },
  toggleClass: { className: "scrolled", targets: ".header" },
})

// Performance optimization
function optimizePerformance() {
  const criticalImages = ["/placeholder.svg?height=1080&width=1920", "/placeholder.svg?height=80&width=250"]

  criticalImages.forEach((src) => {
    const link = document.createElement("link")
    link.rel = "preload"
    link.as = "image"
    link.href = src
    document.head.appendChild(link)
  })
}

// Error handling
window.addEventListener("error", (e) => {
  console.error("JavaScript error:", e.error)
})

// Refresh ScrollTrigger on resize
window.addEventListener("resize", () => {
  ScrollTrigger.refresh()
})

// Add loading states for better UX
window.addEventListener("beforeunload", () => {
  document.body.style.opacity = "0.7"
})
