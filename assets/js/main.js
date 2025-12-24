// Main JavaScript for Vriddhion & Udaanex

// Page transition effect
document.addEventListener("DOMContentLoaded", () => {
  // Add page transition class
  document.body.classList.add("page-transition")

  // Detect and highlight active nav link
  highlightActiveNavLink()

  // Initialize mobile menu
  initMobileMenu()

  // Add smooth navigation transitions
  initSmoothTransitions()
})

// Highlight active navigation link based on current page
function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "home.html"
  const navLinks = document.querySelectorAll(".nav-link")

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href")

    if (
      linkHref === currentPage ||
      (currentPage === "" && linkHref === "home.html") ||
      (currentPage === "index.html" && linkHref === "home.html")
    ) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}

// Initialize mobile menu toggle
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger")
  const mobileMenu = document.querySelector(".mobile-menu")

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("active")

      // Animate hamburger icon
      const spans = hamburger.querySelectorAll("span")
      if (mobileMenu.classList.contains("active")) {
        spans[0].style.transform = "rotate(45deg) translateY(7px)"
        spans[1].style.opacity = "0"
        spans[2].style.transform = "rotate(-45deg) translateY(-7px)"
      } else {
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      }
    })

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll(".nav-link")
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active")
        const spans = hamburger.querySelectorAll("span")
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      })
    })
  }
}

// Add smooth page transitions on navigation
function initSmoothTransitions() {
  const links = document.querySelectorAll('a[href$=".html"]')

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href")

      // Check if it's an internal link (not external)
      if (href && !href.startsWith("http") && !href.startsWith("#")) {
        e.preventDefault()

        // Fade out current page
        document.body.style.opacity = "0"
        document.body.style.transition = "opacity 0.3s ease"

        // Navigate to new page after fade
        setTimeout(() => {
          window.location.href = href
        }, 300)
      }
    })
  })
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add scroll-based navbar shadow
let lastScroll = 0
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)"
  } else {
    navbar.style.boxShadow = "none"
  }

  lastScroll = currentScroll
})

// Form validation helper (for contact page)
function validateForm(formId) {
  const form = document.getElementById(formId)
  if (!form) return false

  const inputs = form.querySelectorAll("input[required], textarea[required], select[required]")
  let isValid = true

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.borderColor = "#EF4444"
      isValid = false
    } else {
      input.style.borderColor = "#D8D2C6"
    }
  })

  return isValid
}

// Export for use in other scripts if needed
if (typeof module !== "undefined" && module.exports) {
  module.exports = { validateForm }
}
