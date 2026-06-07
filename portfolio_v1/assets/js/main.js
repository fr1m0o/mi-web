/* SHOW MENU */
const navMenu = document.getElementById('nav__menu'),
      navToggle = document.getElementById('nav__toggle'),
      navClose = document.getElementById('nav-close')

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu')
  })
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu')
  })
}

/* REMOVE MENU MOBILE */
const navLinks = document.querySelectorAll('.nav__link')

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu')
  })
})

/* TYPED */
const typed = new Typed('#home-typed', {
  strings: ['Backend Developer', 'Freelancer', 'System Designer'],
  typeSpeed: 80,
  backSpeed: 40,
  loop: true
})

/* SCROLL HEADER */
const scrollHeader = () => {
  const header = document.getElementById('header')

  if (window.scrollY >= 50) {
    header.classList.add('shadow-header')
  } else {
    header.classList.remove('shadow-header')
  }
}

window.addEventListener('scroll', scrollHeader)

/* EMAIL */
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

contactForm.addEventListener('submit', function(e) {
  e.preventDefault()

  emailjs.sendForm(
    'service_jxdm334',
    'template_qkl889g',
    '#contact-form',
    'PtbEMgIc3sTru6iKc'
  )
  .then(() => {
    contactMessage.textContent = 'Mensaje enviado ✅'
    contactForm.reset()
  })
  .catch(() => {
    contactMessage.textContent = 'Error ❌'
  })
})

/* SCROLL REVEAL */
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2000,
  delay: 200
})

sr.reveal('.home__content')
sr.reveal('.home__data', { delay: 300, origin: 'bottom' })
sr.reveal('.projects__card', { interval: 200 })
sr.reveal('.contact__form', { delay: 300 })



