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

  initializeQuiz()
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
        background: #0891b2;
        border-radius: 50%;
        opacity: 0.3;
        animation: float ${Math.random() * 10 + 10}s linear infinite;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        box-shadow: 0 0 6px #0891b2;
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

// Quiz Game State
let quizState = {
  currentQuestion: 0,
  score: 0,
  correct: 0,
  streak: 0,
  timeLeft: 15,
  timer: null,
  startTime: null,
  bestScore: localStorage.getItem("humanExeQuizBest") || 0,
  achievements: JSON.parse(localStorage.getItem("humanExeQuizAchievements") || "[]"),
  totalQuizzes: localStorage.getItem("humanExeQuizTotal") || 0,
  totalCorrect: localStorage.getItem("humanExeQuizTotalCorrect") || 0,
  bestStreak: localStorage.getItem("humanExeQuizBestStreak") || 0,
  isPlaying: false,
}

// Quiz Questions about Human-AI Coexistence
const quizQuestions = [
  {
    question: "Qual é o principal benefício da colaboração entre humanos e IA?",
    options: [
      "Substituição completa dos humanos",
      "Combinação de criatividade humana com eficiência da IA",
      "Eliminação de erros humanos",
      "Redução de custos operacionais",
    ],
    correct: 1,
    explanation:
      "A colaboração permite combinar o melhor dos dois mundos: criatividade e intuição humana com processamento e eficiência da IA.",
  },
  {
    question: "Por que a diversidade humana é importante na era da IA?",
    options: [
      "Para criar mais dados de treinamento",
      "Para manter tradições antigas",
      "Para fornecer perspectivas únicas que enriquecem soluções",
      "Para competir com máquinas",
    ],
    correct: 2,
    explanation:
      "A diversidade humana oferece perspectivas variadas que levam a soluções mais criativas e inclusivas, algo que a IA sozinha não consegue replicar.",
  },
  {
    question: "Qual característica humana é mais difícil de replicar em IA?",
    options: [
      "Velocidade de processamento",
      "Memória de longo prazo",
      "Empatia e inteligência emocional",
      "Cálculos matemáticos",
    ],
    correct: 2,
    explanation:
      "A empatia e inteligência emocional envolvem compreensão profunda de contextos sociais e emocionais que vão além do processamento lógico.",
  },
  {
    question: "Como a IA pode complementar a tomada de decisão humana?",
    options: [
      "Substituindo completamente o julgamento humano",
      "Fornecendo análises de dados para informar decisões",
      "Tomando todas as decisões automaticamente",
      "Ignorando fatores emocionais",
    ],
    correct: 1,
    explanation:
      "A IA pode processar grandes volumes de dados e identificar padrões, fornecendo informações valiosas para que humanos tomem decisões mais informadas.",
  },
  {
    question: "Qual é o maior risco de uma sociedade sem colaboração humano-IA?",
    options: [
      "Perda de eficiência tecnológica",
      "Perda da criatividade e inovação humana",
      "Aumento dos custos de produção",
      "Redução da velocidade de processamento",
    ],
    correct: 1,
    explanation:
      "Sem colaboração, perdemos a capacidade humana única de inovação criativa, pensamento lateral e resolução de problemas complexos.",
  },
  {
    question: "Por que humanos são essenciais em decisões éticas?",
    options: [
      "Porque são mais rápidos que IA",
      "Porque possuem valores morais e contexto cultural",
      "Porque são mais precisos",
      "Porque custam menos",
    ],
    correct: 1,
    explanation:
      "Humanos trazem valores morais, contexto cultural e compreensão de nuances éticas que são fundamentais para decisões que afetam a sociedade.",
  },
  {
    question: "Como a IA pode ajudar a amplificar capacidades humanas?",
    options: [
      "Substituindo habilidades humanas",
      "Automatizando tarefas repetitivas para liberar tempo criativo",
      "Eliminando a necessidade de aprendizado",
      "Reduzindo a interação social",
    ],
    correct: 1,
    explanation:
      "A IA pode assumir tarefas repetitivas e de processamento, liberando humanos para focar em atividades criativas, estratégicas e relacionais.",
  },
  {
    question: "Qual é a importância da transparência na IA para coexistência?",
    options: [
      "Não é importante",
      "Permite que humanos compreendam e confiem nas decisões da IA",
      "Reduz a velocidade de processamento",
      "Aumenta os custos de desenvolvimento",
    ],
    correct: 1,
    explanation:
      "A transparência permite que humanos compreendam como a IA toma decisões, construindo confiança e permitindo supervisão adequada.",
  },
  {
    question: "Como humanos podem se preparar para trabalhar com IA?",
    options: [
      "Competindo diretamente com máquinas",
      "Desenvolvendo habilidades complementares como criatividade e empatia",
      "Evitando tecnologia completamente",
      "Focando apenas em tarefas manuais",
    ],
    correct: 1,
    explanation:
      "Desenvolver habilidades uniquamente humanas como criatividade, empatia, pensamento crítico e colaboração é essencial para uma parceria efetiva.",
  },
  {
    question: "Qual é o futuro ideal da relação humano-IA?",
    options: [
      "Dominação completa da IA",
      "Eliminação da tecnologia",
      "Parceria simbiótica e colaborativa",
      "Separação total entre humanos e IA",
    ],
    correct: 2,
    explanation:
      "O futuro ideal é uma parceria onde humanos e IA trabalham juntos, cada um contribuindo com suas forças únicas para resolver problemas complexos.",
  },
]

// Initialize Quiz
function initializeQuiz() {
  updateQuizUI()
  loadQuizAchievements()
  updateQuizStats()
}

// Start Quiz
function startQuiz() {
  quizState.currentQuestion = 0
  quizState.score = 0
  quizState.correct = 0
  quizState.streak = 0
  quizState.isPlaying = true
  quizState.startTime = Date.now()

  document.getElementById("quiz-welcome").classList.add("hidden")
  document.getElementById("quiz-question").classList.remove("hidden")

  showQuizNotification("🚀 QUIZ INICIADO! Boa sorte!", "success")
  showQuestion()
}

// Show Question
function showQuestion() {
  if (quizState.currentQuestion >= quizQuestions.length) {
    endQuiz()
    return
  }

  const question = quizQuestions[quizState.currentQuestion]

  document.getElementById("question-number").textContent =
    `PERGUNTA ${quizState.currentQuestion + 1}/${quizQuestions.length}`
  document.getElementById("question-text").textContent = question.question

  // Create option buttons
  const optionsContainer = document.getElementById("quiz-options")
  optionsContainer.innerHTML = ""

  question.options.forEach((option, index) => {
    const button = document.createElement("button")
    button.className =
      "quiz-option w-full bg-cyber-gray/60 border border-cyber-green/30 hover:border-cyber-green text-left p-4 rounded-lg transition-all duration-300 font-mono text-sm"
    button.innerHTML = `<span class="text-cyber-green">${String.fromCharCode(65 + index)})</span> ${option}`
    button.onclick = () => selectAnswer(index)
    optionsContainer.appendChild(button)
  })

  // Start timer
  startQuestionTimer()
}

// Question Timer
function startQuestionTimer() {
  quizState.timeLeft = 15
  updateQuestionTimer()

  quizState.timer = setInterval(() => {
    quizState.timeLeft--
    updateQuestionTimer()

    if (quizState.timeLeft <= 0) {
      clearInterval(quizState.timer)
      selectAnswer(-1) // Time out
    }
  }, 1000)
}

function updateQuestionTimer() {
  const timerElement = document.getElementById("question-timer")
  timerElement.textContent = `TEMPO: ${quizState.timeLeft}s`

  if (quizState.timeLeft <= 5) {
    timerElement.classList.add("timer-warning")
  } else {
    timerElement.classList.remove("timer-warning")
  }
}

// Select Answer
function selectAnswer(answerIndex) {
  clearInterval(quizState.timer)

  const question = quizQuestions[quizState.currentQuestion]
  const options = document.querySelectorAll(".quiz-option")

  let isCorrect = false
  let points = 0

  if (answerIndex === -1) {
    // Time out
    showQuizNotification("⏰ TEMPO ESGOTADO!", "error")
    quizState.streak = 0
  } else {
    isCorrect = answerIndex === question.correct

    // Visual feedback
    options[answerIndex].classList.add(isCorrect ? "correct" : "incorrect")
    if (!isCorrect) {
      options[question.correct].classList.add("correct")
    }

    if (isCorrect) {
      quizState.correct++
      quizState.streak++

      // Calculate points (base + time bonus + streak bonus)
      points = 10 + Math.max(0, quizState.timeLeft) + (quizState.streak > 1 ? quizState.streak * 2 : 0)
      quizState.score += points

      // Speed bonus
      if (quizState.timeLeft >= 12) {
        points += 5
        quizState.score += 5
        showQuizNotification("⚡ BÔNUS DE VELOCIDADE! +5 pontos", "success")
      }

      // Streak notification
      if (quizState.streak >= 3) {
        showQuizNotification(`🔥 STREAK ${quizState.streak}! +${quizState.streak * 2} pontos`, "success")
      }
    } else {
      quizState.streak = 0
    }
  }

  // Check achievements
  checkQuizAchievements()

  // Show result
  setTimeout(() => {
    showQuestionResult(isCorrect, points, question.explanation)
  }, 1500)

  updateQuizUI()
}

// Show Question Result
function showQuestionResult(isCorrect, points, explanation) {
  document.getElementById("quiz-question").classList.add("hidden")
  document.getElementById("quiz-result").classList.remove("hidden")

  const resultIcon = document.getElementById("result-icon")
  const resultStatus = document.getElementById("result-status")
  const resultExplanation = document.getElementById("result-explanation")
  const resultPoints = document.getElementById("result-points")

  if (isCorrect) {
    resultIcon.textContent = "✅"
    resultStatus.textContent = "CORRETO!"
    resultStatus.className = "text-2xl font-bold mb-4 font-mono text-cyber-green"
    resultPoints.textContent = `+${points} pontos`
    resultPoints.className = "text-cyber-green font-mono text-lg font-bold"
  } else {
    resultIcon.textContent = "❌"
    resultStatus.textContent = "INCORRETO"
    resultStatus.className = "text-2xl font-bold mb-4 font-mono text-cyber-pink"
    resultPoints.textContent = "+0 pontos"
    resultPoints.className = "text-cyber-pink font-mono text-lg font-bold"
  }

  resultExplanation.textContent = explanation
}

// Next Question
function nextQuestion() {
  quizState.currentQuestion++

  document.getElementById("quiz-result").classList.add("hidden")
  document.getElementById("quiz-question").classList.remove("hidden")

  showQuestion()
}

// End Quiz
function endQuiz() {
  quizState.isPlaying = false

  // Update statistics
  const totalQuizzes = Number.parseInt(quizState.totalQuizzes) + 1
  const totalCorrect = Number.parseInt(quizState.totalCorrect) + quizState.correct
  const bestStreak = Math.max(Number.parseInt(quizState.bestStreak), quizState.streak)

  localStorage.setItem("humanExeQuizTotal", totalQuizzes)
  localStorage.setItem("humanExeQuizTotalCorrect", totalCorrect)
  localStorage.setItem("humanExeQuizBestStreak", bestStreak)

  quizState.totalQuizzes = totalQuizzes
  quizState.totalCorrect = totalCorrect
  quizState.bestStreak = bestStreak

  // Update best score
  if (quizState.score > quizState.bestScore) {
    quizState.bestScore = quizState.score
    localStorage.setItem("humanExeQuizBest", quizState.bestScore)
    showQuizNotification("🎉 NOVO RECORDE PESSOAL!", "success")
  }

  // Calculate final stats
  const accuracy = Math.round((quizState.correct / quizQuestions.length) * 100)
  let grade = "F"

  if (accuracy >= 90) grade = "A+"
  else if (accuracy >= 80) grade = "A"
  else if (accuracy >= 70) grade = "B"
  else if (accuracy >= 60) grade = "C"
  else if (accuracy >= 50) grade = "D"

  // Show final screen
  document.getElementById("quiz-question").classList.add("hidden")
  document.getElementById("quiz-result").classList.add("hidden")
  document.getElementById("quiz-final").classList.remove("hidden")

  document.getElementById("final-quiz-score").textContent = quizState.score
  document.getElementById("final-quiz-correct").textContent = `${quizState.correct}/${quizQuestions.length}`
  document.getElementById("final-accuracy").textContent = `${accuracy}%`
  document.getElementById("final-grade").textContent = grade

  updateQuizStats()
}

// Restart Quiz
function restartQuiz() {
  document.getElementById("quiz-final").classList.add("hidden")
  document.getElementById("quiz-welcome").classList.remove("hidden")

  // Reset quiz state but keep achievements and stats
  const savedAchievements = [...quizState.achievements]
  const savedBestScore = quizState.bestScore
  const savedStats = {
    totalQuizzes: quizState.totalQuizzes,
    totalCorrect: quizState.totalCorrect,
    bestStreak: quizState.bestStreak,
  }

  quizState = {
    currentQuestion: 0,
    score: 0,
    correct: 0,
    streak: 0,
    timeLeft: 15,
    timer: null,
    startTime: null,
    bestScore: savedBestScore,
    achievements: savedAchievements,
    ...savedStats,
    isPlaying: false,
  }

  updateQuizUI()
}

// Share Quiz Score
function shareQuizScore() {
  const accuracy = Math.round((quizState.correct / quizQuestions.length) * 100)
  const text = `Acabei de fazer o quiz sobre coexistência IA-Humano no Human.exe! Pontuação: ${quizState.score} pontos (${accuracy}% de acertos). Teste seu conhecimento também! 🤖🧠👥`

  if (navigator.share) {
    navigator.share({
      title: "Human.exe - Quiz Coexistência IA-Humano",
      text: text,
      url: window.location.href,
    })
  } else {
    navigator.clipboard.writeText(text + " " + window.location.href)
    showQuizNotification("📋 Resultado copiado para área de transferência!", "success")
  }
}

// Quiz Achievements
function checkQuizAchievements() {
  const newAchievements = []

  // First Correct
  if (quizState.correct >= 1 && !quizState.achievements.includes("first-correct")) {
    newAchievements.push("first-correct")
  }

  // Streak of 3
  if (quizState.streak >= 3 && !quizState.achievements.includes("streak-3")) {
    newAchievements.push("streak-3")
  }

  // Perfect Score
  if (
    quizState.correct === quizQuestions.length &&
    quizState.currentQuestion >= quizQuestions.length - 1 &&
    !quizState.achievements.includes("perfect-score")
  ) {
    newAchievements.push("perfect-score")
  }

  // Speed Demon (answered quickly)
  if (quizState.timeLeft >= 12 && !quizState.achievements.includes("speed-demon")) {
    newAchievements.push("speed-demon")
  }

  // Unlock new achievements
  newAchievements.forEach((achievement) => {
    quizState.achievements.push(achievement)
    unlockQuizAchievement(achievement)
  })

  // Save achievements
  localStorage.setItem("humanExeQuizAchievements", JSON.stringify(quizState.achievements))
}

function unlockQuizAchievement(achievementId) {
  const badge = document.querySelector(`[data-badge="${achievementId}"]`)
  if (badge) {
    badge.classList.remove("locked")
    badge.classList.add("unlocked")
  }

  const achievementNames = {
    "first-correct": "Primeira Resposta Correta",
    "streak-3": "3 Acertos Seguidos",
    "perfect-score": "Pontuação Perfeita",
    "speed-demon": "Resposta Rápida",
  }

  showQuizNotification(`🏆 CONQUISTA: ${achievementNames[achievementId]}!`, "achievement")
}

function loadQuizAchievements() {
  quizState.achievements.forEach((achievementId) => {
    const badge = document.querySelector(`[data-badge="${achievementId}"]`)
    if (badge) {
      badge.classList.remove("locked")
      badge.classList.add("unlocked")
    }
  })
}

// Update Quiz UI
function updateQuizUI() {
  document.getElementById("quiz-progress").textContent = `${quizState.currentQuestion}/${quizQuestions.length}`
  document.getElementById("quiz-score").textContent = quizState.score
  document.getElementById("quiz-correct").textContent = quizState.correct
  document.getElementById("quiz-streak").textContent = quizState.streak
  document.getElementById("quiz-timer").textContent = quizState.isPlaying ? `${quizState.timeLeft}s` : "--"
  document.getElementById("player-quiz-best").textContent = quizState.bestScore

  // Update progress bar
  const progressPercent = (quizState.currentQuestion / quizQuestions.length) * 100
  document.getElementById("quiz-progress-bar").style.width = `${progressPercent}%`

  // Update player rank
  if (quizState.bestScore > 0) {
    const rank = calculateQuizRank(quizState.bestScore)
    document.getElementById("player-quiz-rank").textContent = `#${rank}`
  }
}

function updateQuizStats() {
  document.getElementById("total-quizzes").textContent = quizState.totalQuizzes

  const averageScore =
    quizState.totalQuizzes > 0
      ? Math.round((quizState.totalCorrect / (quizState.totalQuizzes * quizQuestions.length)) * 100)
      : 0
  document.getElementById("average-score").textContent = `${averageScore}%`

  document.getElementById("best-streak").textContent = quizState.bestStreak
}

function calculateQuizRank(score) {
  const scores = [100, 95, 90, 85, 80, 75, 70, 65, 60, 55]

  for (let i = 0; i < scores.length; i++) {
    if (score >= scores[i]) {
      return i + 1
    }
  }

  return scores.length + 1
}

// Quiz Notification System
function showQuizNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = "quiz-notification"

  let borderColor = "#00ff41"
  if (type === "error") borderColor = "#ff0080"
  if (type === "achievement") borderColor = "#8b5cf6"
  if (type === "success") borderColor = "#00ff41"

  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: rgba(30, 30, 47, 0.95);
    border: 2px solid ${borderColor};
    color: white;
    padding: 1rem;
    border-radius: 8px;
    font-family: monospace;
    font-size: 0.875rem;
    z-index: 9999;
    backdrop-filter: blur(10px);
    box-shadow: 0 0 20px ${borderColor}50;
    animation: slideInRight 0.3s ease-out;
  `
  notification.textContent = message

  document.body.appendChild(notification)

  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = "slideOutRight 0.3s ease-in"
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification)
        }
      }, 300)
    }
  }, 3000)
}

// Add slide animations
const quizAnimationStyle = document.createElement("style")
quizAnimationStyle.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`
document.head.appendChild(quizAnimationStyle)
