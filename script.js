// Smooth scrolling para navegação
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

// Adicionar event listeners para links de navegação
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link")

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href").substring(1)
      scrollToSection(targetId)
    })
  })

  // Animação de digitação para o terminal
  const typingElement = document.querySelector(".typing-animation")
  if (typingElement) {
    const text = typingElement.textContent
    typingElement.textContent = ""

    let i = 0
    const typeWriter = () => {
      if (i < text.length) {
        typingElement.textContent += text.charAt(i)
        i++
        setTimeout(typeWriter, 100)
      }
    }

    setTimeout(typeWriter, 1000)
  }

  // Animação das barras de estatística
  const statBars = document.querySelectorAll(".stat-fill")
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target
        const width = bar.style.width
        bar.style.setProperty("--final-width", width)
        bar.style.animation = "stat-fill 2s ease-out forwards"
      }
    })
  }, observerOptions)

  statBars.forEach((bar) => observer.observe(bar))

  // Efeito de glitch aleatório no título
  const glitchElement = document.querySelector(".glitch")
  if (glitchElement) {
    setInterval(() => {
      if (Math.random() < 0.1) {
        // 10% chance
        glitchElement.style.animation = "none"
        setTimeout(() => {
          glitchElement.style.animation = ""
        }, 100)
      }
    }, 2000)
  }

  // Formulário de contato
  const contactForm = document.querySelector(".form")
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      // Simular envio
      const submitButton = this.querySelector(".submit-button")
      const originalText = submitButton.querySelector("span").textContent

      submitButton.querySelector("span").textContent = "Transmitting..."
      submitButton.disabled = true

      setTimeout(() => {
        submitButton.querySelector("span").textContent = "Message Sent!"
        setTimeout(() => {
          submitButton.querySelector("span").textContent = originalText
          submitButton.disabled = false
          contactForm.reset()
        }, 2000)
      }, 2000)
    })
  }

  // Efeito de partículas no background (opcional)
  createParticles()
})

// Função para criar partículas flutuantes
function createParticles() {
  const particleContainer = document.createElement("div")
  particleContainer.className = "particles"
  particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `
  document.body.appendChild(particleContainer)

  for (let i = 0; i < 50; i++) {
    createParticle(particleContainer)
  }
}

function createParticle(container) {
  const particle = document.createElement("div")
  particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: var(--accent-cyan);
        border-radius: 50%;
        opacity: 0.3;
        animation: float ${Math.random() * 10 + 10}s linear infinite;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        box-shadow: 0 0 6px var(--accent-cyan);
    `

  container.appendChild(particle)

  // Remover partícula após animação
  setTimeout(() => {
    if (particle.parentNode) {
      particle.parentNode.removeChild(particle)
    }
  }, 20000)
}

// CSS para animação das partículas
const style = document.createElement("style")
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.3;
        }
        90% {
            opacity: 0.3;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Navegação ativa baseada no scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll(".nav-link")

  let current = ""
  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// Easter egg: Konami Code
let konamiCode = []
const konamiSequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
]

document.addEventListener("keydown", (e) => {
  konamiCode.push(e.code)
  if (konamiCode.length > konamiSequence.length) {
    konamiCode.shift()
  }

  if (konamiCode.join(",") === konamiSequence.join(",")) {
    // Ativar modo "Matrix"
    document.body.style.filter = "hue-rotate(120deg)"
    setTimeout(() => {
      document.body.style.filter = ""
    }, 5000)

    // Mostrar mensagem especial
    const message = document.createElement("div")
    message.textContent = "MATRIX MODE ACTIVATED"
    message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--accent-green);
            color: black;
            padding: 1rem 2rem;
            border-radius: 8px;
            font-weight: bold;
            z-index: 9999;
            animation: fadeInOut 3s ease-in-out;
        `
    document.body.appendChild(message)

    setTimeout(() => {
      document.body.removeChild(message)
    }, 3000)

    konamiCode = []
  }
})

// Adicionar animação fadeInOut
const fadeStyle = document.createElement("style")
fadeStyle.textContent = `
    @keyframes fadeInOut {
        0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        50% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    }
`
document.head.appendChild(fadeStyle)
