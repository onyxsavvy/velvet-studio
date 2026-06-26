import './style.css'

// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle')
const mobileMenu = document.getElementById('mobile-menu')

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden')
  })

  // Close menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden')
    })
  })
}

// Navbar Scroll Behavior
let lastScrollY = window.scrollY
const navbar = document.getElementById('navbar')

window.addEventListener('scroll', () => {
  if (window.scrollY > lastScrollY && window.scrollY > 100) {
    // Scrolling down - hide navbar
    navbar.classList.add('-translate-y-full')
  } else {
    // Scrolling up - show navbar
    navbar.classList.remove('-translate-y-full')
  }
  
  // Add shadow on scroll
  if (window.scrollY > 10) {
    navbar.classList.add('shadow-md')
    navbar.classList.add('py-2')
    navbar.classList.remove('py-4')
  } else {
    navbar.classList.remove('shadow-md')
    navbar.classList.add('py-4')
    navbar.classList.remove('py-2')
  }
  
  lastScrollY = window.scrollY
  
  updateActiveNavLink()
})

// Active Nav Link Highlighting
const sections = document.querySelectorAll('section')
const navLinks = document.querySelectorAll('.nav-link')

function updateActiveNavLink() {
  let current = ''
  sections.forEach(section => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (window.scrollY >= sectionTop - 150) {
      current = section.getAttribute('id')
    }
  })

  navLinks.forEach(link => {
    link.classList.remove('active', 'text-gold')
    if (link.getAttribute('href').substring(1) === current) {
      link.classList.add('active', 'text-gold')
    }
  })
}

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.reveal')

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active')
      // Optional: stop observing after reveal
      // revealObserver.unobserve(entry.target)
    }
  })
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
})

revealElements.forEach(el => {
  revealObserver.observe(el)
})

// Initialize state
updateActiveNavLink()

// --- BOOKING MODAL LOGIC ---
const bookingModal = document.getElementById('booking-modal')
const closeModalBtn = document.getElementById('close-modal')
const bookingForm = document.getElementById('booking-form')
const bookingSuccess = document.getElementById('booking-success')
const bookingError = document.getElementById('booking-error')
const successCloseBtn = document.getElementById('btn-success-close')
const addCalendarBtn = document.getElementById('btn-add-calendar')

const nameInput = document.getElementById('booking-name')
const phoneInput = document.getElementById('booking-phone')
const selectedServiceInput = document.getElementById('selected-service')
const selectedTimeInput = document.getElementById('selected-time')
const dateInput = document.getElementById('booking-date')

const serviceChips = document.querySelectorAll('.service-chip')
const timeChips = document.querySelectorAll('.time-chip')
const bookTriggers = document.querySelectorAll('.btn-book-trigger')

// Set minimum date to today
if (dateInput) {
  const today = new Date().toISOString().split('T')[0]
  dateInput.min = today
}

// Open modal
function openBookingModal() {
  if (bookingModal) {
    // Reset Form
    if (bookingForm) bookingForm.reset()
    if (bookingForm) bookingForm.classList.remove('hidden')
    if (bookingSuccess) {
      bookingSuccess.classList.add('hidden')
      bookingSuccess.classList.remove('flex')
    }
    if (bookingError) bookingError.classList.add('hidden')
    
    // Clear Chip selections
    serviceChips.forEach(chip => chip.classList.remove('active'))
    timeChips.forEach(chip => chip.classList.remove('active'))
    if (selectedServiceInput) selectedServiceInput.value = ''
    if (selectedTimeInput) selectedTimeInput.value = ''

    bookingModal.classList.add('active')
    document.body.classList.add('overflow-hidden')
  }
}

// Close modal
function closeBookingModal() {
  if (bookingModal) {
    bookingModal.classList.remove('active')
    document.body.classList.remove('overflow-hidden')
  }
}

// Hook up triggers to open modal
bookTriggers.forEach(trigger => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault()
    openBookingModal()
  })
})

// Close events
if (closeModalBtn) closeModalBtn.addEventListener('click', closeBookingModal)
if (successCloseBtn) successCloseBtn.addEventListener('click', closeBookingModal)

// Close on background click
if (bookingModal) {
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
      closeBookingModal()
    }
  })
}

// Service chip selection
serviceChips.forEach(chip => {
  chip.addEventListener('click', () => {
    serviceChips.forEach(c => c.classList.remove('active'))
    chip.classList.add('active')
    if (selectedServiceInput) {
      selectedServiceInput.value = chip.getAttribute('data-service')
    }
  })
})

// Time chip selection
timeChips.forEach(chip => {
  chip.addEventListener('click', () => {
    timeChips.forEach(c => c.classList.remove('active'))
    chip.classList.add('active')
    if (selectedTimeInput) {
      selectedTimeInput.value = chip.getAttribute('data-time')
    }
  })
})

// Add to Calendar click
if (addCalendarBtn) {
  addCalendarBtn.addEventListener('click', () => {
    const originalText = addCalendarBtn.innerHTML
    addCalendarBtn.innerHTML = '✨ Added to Calendar!'
    addCalendarBtn.classList.add('bg-green-100', 'text-green-600', 'border-green-300')
    setTimeout(() => {
      addCalendarBtn.innerHTML = originalText
      addCalendarBtn.classList.remove('bg-green-100', 'text-green-600', 'border-green-300')
    }, 2000)
  })
}

// Form Submission
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const name = nameInput.value.trim()
    const phone = phoneInput.value.trim()
    const service = selectedServiceInput.value
    const dateVal = dateInput.value
    const timeVal = selectedTimeInput.value

    // Validate custom selections
    if (!name || !phone || !service || !dateVal || !timeVal) {
      if (bookingError) {
        bookingError.classList.remove('hidden')
      }
      return
    }

    if (bookingError) {
      bookingError.classList.add('hidden')
    }

    // Generate Mock Booking ID
    const randomNum = Math.floor(10000 + Math.random() * 90000)
    const bookingId = `VS-${randomNum}`

    // Format Date beautifully
    const formattedDate = new Date(dateVal).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    // Update Success screen elements
    const summaryIdEl = document.getElementById('summary-id')
    const summaryNameEl = document.getElementById('summary-name')
    const summaryServiceEl = document.getElementById('summary-service')
    const summaryDateEl = document.getElementById('summary-date')
    const summaryTimeEl = document.getElementById('summary-time')

    if (summaryIdEl) summaryIdEl.textContent = bookingId
    if (summaryNameEl) summaryNameEl.textContent = name
    if (summaryServiceEl) summaryServiceEl.textContent = service
    if (summaryDateEl) summaryDateEl.textContent = formattedDate
    if (summaryTimeEl) summaryTimeEl.textContent = timeVal

    // Store in LocalStorage for fake persistence
    const newAppointment = { bookingId, name, phone, service, date: dateVal, time: timeVal, createdAt: new Date() }
    const currentAppointments = JSON.parse(localStorage.getItem('velvet_appointments') || '[]')
    currentAppointments.push(newAppointment)
    localStorage.setItem('velvet_appointments', JSON.stringify(currentAppointments))

    // Hide Form, Show Success
    bookingForm.classList.add('hidden')
    bookingSuccess.classList.remove('hidden')
    bookingSuccess.classList.add('flex')
  })
}
