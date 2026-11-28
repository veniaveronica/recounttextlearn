/* =========================================================
   RecountLearn — quiz.js
   Pure JavaScript quiz engine (no backend, no database)
   ========================================================= */

const quizStories = [
  {
    title: "A Disastrous Camping Trip",
    content: `
      <p>Last weekend, my friends and I went camping in the national park. We had planned this trip for a month, hoping for a relaxing time. However, things didn't go as expected.</p>
      <p>On the first day, we arrived at the campsite and started pitching our tents. Suddenly, it started to rain heavily. We hadn't checked the weather forecast, so we weren't prepared for the storm. We had to wait inside our car for three hours until the rain stopped. When we finally got out, our tents were soaked, and the ground was muddy.</p>
      <p>The next morning, we tried to make a fire to cook breakfast, but the wood was completely wet. We ended up eating cold sandwiches. Later that afternoon, while we were hiking, my friend Leo slipped on a muddy trail and sprained his ankle. We had to cut our hike short and slowly help him back to the camp.</p>
      <p>Despite the terrible weather and the accident, we still managed to share some laughs in the car on the way home. It was truly a disastrous trip, but it taught us a valuable lesson about being prepared.</p>
    `
  },
  {
    title: "A Police Report: The Bank Robbery",
    content: `
      <p>On Wednesday, October 12th, a bank robbery occurred at the First National Bank on Maple Street. The incident happened at approximately 10:15 AM, just fifteen minutes after the bank opened.</p>
      <p>Two men wearing dark hoodies and sunglasses entered the building. One of them stood by the door, while the other approached the teller counter. He demanded that the teller put all the cash into a black duffel bag. No weapons were visibly drawn, but the man threatened that he had a gun in his pocket.</p>
      <p>The teller complied and handed over approximately $15,000 in cash. The two suspects then quickly exited the bank and fled the scene in a silver sedan without license plates.</p>
      <p>Police arrived at the scene five minutes later, but the suspects had already escaped. Investigators are currently reviewing the security camera footage and asking any witnesses to come forward with information.</p>
    `
  },
  {
    title: "A Day as an Astronaut on Mars",
    content: `
      <p>It was year 2045, and I woke up to the red glow of the Martian sunrise creeping through the window of my habitat module. Being one of the first humans to live on Mars was a dream come true, but the daily routine was tough.</p>
      <p>After a breakfast of rehydrated oatmeal, I suited up in my heavy EVA (Extravehicular Activity) suit. My mission for the day was to collect soil samples near the Olympus Mons crater. Stepping outside, the gravity felt light, making my steps slightly bouncy. The landscape was desolate but beautiful, covered in fine red dust.</p>
      <p>By noon, a sudden dust storm hit our sector. The visibility dropped to zero, and the wind howled against my helmet. I had to rely entirely on my suit's GPS to navigate back to the rover. It was a terrifying twenty minutes, but I managed to reach safety.</p>
      <p>Once back inside the habitat, I took off my helmet and let out a huge sigh of relief. Mars was breathtaking, but it constantly reminded me of how dangerous space exploration could be.</p>
    `
  },
  {
    title: "The Bandung Sea of Fire",
    content: `
      <p>The Bandung Sea of Fire (Bandung Lautan Api) was a significant historical event that took place on March 24, 1946, during the Indonesian National Revolution. It was a deliberate act by Indonesian republicans to burn the southern part of Bandung.</p>
      <p>The event began when the British commander, MacDonald, gave an ultimatum to the Indonesian regional authorities to vacate South Bandung. The British and Dutch forces wanted to use the city as a strategic military headquarters. However, the Indonesian fighters and the local people refused to surrender the city.</p>
      <p>Rather than giving up their beloved city, approximately 200,000 residents of Bandung intentionally set fire to their own homes and buildings within a few hours before leaving for the mountains in the south. The massive fire created a huge black smoke that covered the sky, making it impossible for the Allied forces to use Bandung as a military base.</p>
      <p>This heroic act became a symbol of Indonesia's unyielding resistance against colonialism, and inspired the famous patriotic song "Halo, Halo Bandung".</p>
    `
  }
];

const quizQuestions = [
  // STORY 1 (Personal Recount) - Questions 0 to 4
  {
    storyIndex: 0, difficulty: "medium",
    question: "What is the main idea of the second paragraph?",
    options: ["The trip was delayed by rain.", "They pitched tents successfully.", "They slept in the car.", "The weather forecast was wrong."],
    correct: 0
  },
  {
    storyIndex: 0, difficulty: "easy",
    question: "Why did they have to eat cold sandwiches for breakfast?",
    options: ["They forgot cooking utensils.", "They were too tired.", "They wanted to save time.", "The firewood was too wet."],
    correct: 3
  },
  {
    storyIndex: 0, difficulty: "medium",
    question: '"We had to cut our hike short..." The underlined phrase means:',
    options: ["stop early", "extend", "continue", "cancel completely"],
    correct: 0
  },
  {
    storyIndex: 0, difficulty: "hard",
    question: "Based on the text, what was the valuable lesson they learned?",
    options: ["Always bring enough food.", "Never go camping.", "Hiking is dangerous.", "Always check weather and be prepared."],
    correct: 3
  },
  {
    storyIndex: 0, difficulty: "easy",
    question: "When did Leo slip and sprain his ankle?",
    options: ["On the first day.", "The next morning.", "Later that afternoon.", "On the way home."],
    correct: 2
  },

  // STORY 2 (Factual Recount) - Questions 5 to 9
  {
    storyIndex: 1, difficulty: "easy",
    question: "What type of recount text is this story?",
    options: ["Personal Recount", "Factual Recount", "Imaginative Recount", "Historical Recount"],
    correct: 1
  },
  {
    storyIndex: 1, difficulty: "medium",
    question: "What did the suspects do after receiving the cash?",
    options: ["They fled in a silver sedan.", "They hid inside the bank.", "They waited for the police.", "They threatened the teller with a gun."],
    correct: 0
  },
  {
    storyIndex: 1, difficulty: "hard",
    question: "How long after the bank opened did the robbery occur?",
    options: ["5 minutes", "15 minutes", "10 minutes", "20 minutes"],
    correct: 1
  },
  {
    storyIndex: 1, difficulty: "medium",
    question: 'The word "complied" in the third paragraph is closest in meaning to...',
    options: ["refused", "argued", "ignored", "obeyed"],
    correct: 3
  },
  {
    storyIndex: 1, difficulty: "hard",
    question: "According to the text, which of the following is TRUE?",
    options: [
      "The robbers showed a gun.",
      "The robbery happened in the afternoon.",
      "The robbers wore dark hoodies and sunglasses.",
      "The police arrested the robbers 5 minutes later."
    ],
    correct: 2
  },

  // STORY 3 (Imaginative Recount) - Questions 10 to 14
  {
    storyIndex: 2, difficulty: "easy",
    question: "What type of recount text is this story?",
    options: ["Personal Recount", "Imaginative Recount", "Factual Recount", "Historical Recount"],
    correct: 1
  },
  {
    storyIndex: 2, difficulty: "medium",
    question: "Why did the writer's steps feel bouncy?",
    options: ["The spacesuit was very light.", "The writer was happy.", "The ground was made of rubber.", "The gravity on Mars felt light."],
    correct: 3
  },
  {
    storyIndex: 2, difficulty: "medium",
    question: "What sudden danger did the writer face by noon?",
    options: ["A severe dust storm", "A failure of the EVA suit", "An oxygen leak", "A Martian alien attack"],
    correct: 0
  },
  {
    storyIndex: 2, difficulty: "hard",
    question: "How did the writer navigate back to the rover during the storm?",
    options: ["By following footprints", "By using a flashlight", "By relying on the suit's GPS", "By calling for help on the radio"],
    correct: 2
  },
  {
    storyIndex: 2, difficulty: "hard",
    question: "What is the function of the last paragraph?",
    options: ["Orientation", "Re-orientation", "Series of Events", "Complication"],
    correct: 1
  },

  // STORY 4 (Historical Recount) - Questions 15 to 19
  {
    storyIndex: 3, difficulty: "easy",
    question: "When did the Bandung Sea of Fire take place?",
    options: ["March 24, 1945", "March 24, 1946", "August 17, 1945", "October 12, 1946"],
    correct: 1
  },
  {
    storyIndex: 3, difficulty: "medium",
    question: "Who gave the ultimatum to vacate South Bandung?",
    options: ["The British commander, MacDonald", "The local residents", "The Indonesian fighters", "The Dutch forces"],
    correct: 0
  },
  {
    storyIndex: 3, difficulty: "medium",
    question: "Why did the residents intentionally burn their own homes?",
    options: [
      "To keep themselves warm in the mountains.",
      "Because they were ordered by the British.",
      "To create a new city in the south.",
      "To prevent the Allied forces from using Bandung as a military base."
    ],
    correct: 3
  },
  {
    storyIndex: 3, difficulty: "hard",
    question: 'What is the synonym of the word "deliberate" in the first paragraph?',
    options: ["accidental", "sudden", "intentional", "unknown"],
    correct: 2
  },
  {
    storyIndex: 3, difficulty: "hard",
    question: "Based on the text, what was the result of this historical event?",
    options: [
      "It became a symbol of resistance and inspired a song.",
      "The residents surrendered to the Dutch.",
      "Bandung became a British military base.",
      "The Indonesian authorities agreed to the ultimatum."
    ],
    correct: 0
  }
];

let currentQuestion = 0;
let userAnswers = new Array(quizQuestions.length).fill(null);

// Web Audio API for sound effects
let audioCtx;
function playSound(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    if (type === 'correct') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      oscillator.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.1); // C6
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'wrong') {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(150, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
      oscillator.start(audioCtx.currentTime);
      oscillator.stop(audioCtx.currentTime + 0.2);
    }
  } catch(e) {
    // Ignore if audio is not supported
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // If already taken, redirect to result
  if (localStorage.getItem('rl_score') !== null) {
    window.location.replace('result.html');
    return;
  }

  // Check if student identity was already entered in Speaking practice
  const savedName = localStorage.getItem('rl_student_name');
  const savedClass = localStorage.getItem('rl_student_class');

  const linkedBox = document.getElementById('quizLinkedStudentBox');
  const manualBox = document.getElementById('quizManualFormBox');

  if (savedName && savedClass && savedName !== 'Guest Student' && savedClass !== '-') {
    if (linkedBox && manualBox) {
      linkedBox.classList.remove('d-none');
      manualBox.classList.add('d-none');
      document.getElementById('linkedStudentName').textContent = savedName;
      document.getElementById('linkedStudentClass').textContent = savedClass;

      const btnLinked = document.getElementById('btnStartQuizLinked');
      if (btnLinked) {
        btnLinked.addEventListener('click', () => {
          startQuizDirect(savedName, savedClass);
        });
      }
    }
  }

  const btnStartQuiz = document.getElementById('btnStartQuiz');
  if (btnStartQuiz) {
    btnStartQuiz.addEventListener('click', startQuiz);
  }
});

function startQuizDirect(name, studentClass) {
  localStorage.setItem('rl_student_name', name);
  localStorage.setItem('rl_student_class', studentClass);

  // Switch UI states
  document.getElementById('quizIntroState').classList.add('d-none');
  document.getElementById('quizActiveState').classList.remove('d-none');

  // Begin quiz
  renderQuestion();
}

function startQuiz() {
  const nameInput = document.getElementById('studentName').value.trim();
  const classInput = document.getElementById('studentClass').value.trim();

  if (!nameInput || !classInput) {
    alert("Please enter both your name and class to start the quiz.");
    return;
  }

  // Save to localStorage
  startQuizDirect(nameInput, classInput);
}

function renderQuestion() {
  const q = quizQuestions[currentQuestion];
  const total = quizQuestions.length;
  
  // Inject the story text dynamically
  const story = quizStories[q.storyIndex];
  document.getElementById('quizStoryTitle').textContent = story.title;
  document.getElementById('quizStoryContent').innerHTML = story.content;

  document.getElementById('quizCounter').textContent = `Question ${currentQuestion + 1} of ${total}`;
  document.getElementById('quizProgressFill').style.width = `${((currentQuestion) / total) * 100}%`;
  document.getElementById('quizQuestionText').textContent = q.question;

  const diffLabels = { easy: 'Easy', medium: 'Medium', hard: 'Challenging' };
  const diffWrap = document.getElementById('quizDifficulty');
  diffWrap.innerHTML = `<span class="quiz-difficulty diff-${q.difficulty}"><i class="bi bi-lightning-charge-fill me-1"></i>${diffLabels[q.difficulty] || 'Medium'}</span>`;

  const contextWrap = document.getElementById('quizContext');
  contextWrap.innerHTML = q.context
    ? `<div class="quiz-context-box"><i class="bi bi-book me-1"></i>${q.context}</div>`
    : '';

  const optionsWrap = document.getElementById('quizOptions');
  optionsWrap.innerHTML = '';

  const letters = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'quiz-option';
    if (userAnswers[currentQuestion] === i) div.classList.add('selected');
    div.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    div.addEventListener('click', () => selectAnswer(i));
    optionsWrap.appendChild(div);
  });

}

function selectAnswer(index) {
  // Prevent multiple clicks during the delay
  if (userAnswers[currentQuestion] !== null) return;

  userAnswers[currentQuestion] = index;
  const q = quizQuestions[currentQuestion];
  const optionsWrap = document.getElementById('quizOptions');
  const optionDivs = optionsWrap.children;

  // Show correct/wrong feedback and disable further clicks
  for (let i = 0; i < optionDivs.length; i++) {
    optionDivs[i].classList.add('disabled');
  }
  
  // Highlight only the clicked option and play sound
  if (index === q.correct) {
    optionDivs[index].classList.add('correct');
    playSound('correct');
  } else {
    optionDivs[index].classList.add('wrong');
    playSound('wrong');
  }
  
  // Auto-advance to the next question after a short delay so they can see the feedback
  setTimeout(() => {
    goNext();
  }, 800);
}

function goPrev() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

function goNext() {
  if (userAnswers[currentQuestion] === null) return;

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  let score = 0;
  const reviewData = quizQuestions.map((q, i) => {
    const isCorrect = userAnswers[i] === q.correct;
    if (isCorrect) score++;
    return {
      question: q.question,
      userAnswer: userAnswers[i] !== null ? q.options[userAnswers[i]] : 'No answer',
      correctAnswer: q.options[q.correct],
      isCorrect
    };
  });

  localStorage.setItem('rl_score', score);
  localStorage.setItem('rl_total', quizQuestions.length);
  localStorage.setItem('rl_review', JSON.stringify(reviewData));

  window.location.href = 'result.html';
}
