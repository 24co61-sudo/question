/* quiz.js - Shared Logic for Which Dev Are You? */

/**
 * Fisher-Yates shuffle algorithm
 * @param {Array} array 
 */
function shuffleAnswers(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

/**
 * Save answer to localStorage
 * @param {string} qKey - e.g. 'q1'
 * @param {string} type - e.g. 'backend'
 */
function saveAnswer(qKey, type) {
    localStorage.setItem(qKey, type);
}

/**
 * Tally scores from localStorage
 */
function tallyResults() {
    const counts = {
        backend: 0,
        frontend: 0,
        fullstack: 0,
        aiml: 0,
        devops: 0
    };

    for (let i = 1; i <= 5; i++) {
        const answer = localStorage.getItem(`q${i}`);
        if (answer && counts.hasOwnProperty(answer)) {
            counts[answer]++;
        }
    }

    // Find the max score
    let winner = 'fullstack'; // Default fallback
    let max = -1;

    for (const [type, score] of Object.entries(counts)) {
        if (score > max) {
            max = score;
            winner = type;
        }
    }

    return winner;
}

/**
 * Reset quiz
 */
function restartQuiz() {
    for (let i = 1; i <= 5; i++) {
        localStorage.removeItem(`q${i}`);
    }
    window.location.href = 'index.html';
}

/**
 * Initialize current page logic
 */
document.addEventListener('DOMContentLoaded', () => {
    // Shuffling logic for question pages
    const optionsContainer = document.querySelector('.options-list');
    if (optionsContainer) {
        const options = Array.from(optionsContainer.children);
        const shuffled = shuffleAnswers(options);
        optionsContainer.innerHTML = '';
        shuffled.forEach(opt => optionsContainer.appendChild(opt));

        // Click listeners
        optionsContainer.addEventListener('click', (e) => {
            const btn = e.target.closest('.option-btn');
            if (btn) {
                const qKey = document.body.dataset.q;
                const type = btn.dataset.type;
                const next = btn.dataset.next;
                
                saveAnswer(qKey, type);
                window.location.href = next;
            }
        });
    }

    // Restart button logic
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            restartQuiz();
        });
    }

    // Results logic
    const resultContainer = document.getElementById('result-target');
    if (resultContainer) {
        renderResult();
    }
});

/**
 * Render appropriate result
 */
function renderResult() {
    const winner = tallyResults();
    const resultData = {
        backend: {
            emoji: '⚙️',
            subtitle: 'builder of invisible things',
            title: 'The Backend Architect',
            desc: 'You think in queries, schemas, and latency budgets. The frontend is a rumor you have heard about. Your code never crashes — it just returns unexpected results under edge conditions. You have strong opinions about ORMs and even stronger ones about raw SQL.',
            traits: ['SQL whisperer', 'API purist', 'Hates CORS', 'Has 14 open PRs']
        },
        frontend: {
            emoji: '🎨',
            subtitle: 'pixel pusher, UX evangelist',
            title: 'The Frontend Craftsperson',
            desc: 'You notice when something is 1px off and it ruins your whole day. You have rebuilt the same landing page four times just to try a new CSS trick. Dark mode support is non-negotiable and you judge every app by its scroll behavior.',
            traits: ['CSS magician', 'Animation lover', 'Accessibility advocate', '12 font tabs open']
        },
        fullstack: {
            emoji: '🔄',
            subtitle: 'jack of all trades, master of shipping',
            title: 'The Fullstack Generalist',
            desc: 'You touch everything and apologize for nothing. Backend, frontend, DB migrations, DevOps — you will figure it out. Your PRs are large, your commit messages are sparse, and your products actually launch on time.',
            traits: ['Ship-it mentality', 'Comfortable everywhere', 'Googles everything', 'Hates meetings']
        },
        aiml: {
            emoji: '🤖',
            subtitle: 'prompt whisperer, model tinkerer',
            title: 'The AI/ML Engineer',
            desc: 'You see every problem as a training data problem. You have fine-tuned a model for something absolutely unnecessary and you are proud of it. You believe adding more parameters is a valid debugging strategy and the vibe is always research lab at 2am.',
            traits: ['Paper reader', 'Embeddings fan', 'GPU-poor', 'Token counter']
        },
        devops: {
            emoji: '🚀',
            subtitle: 'guardian of uptime, writer of YAMLs',
            title: 'The DevOps Engineer',
            desc: 'You dream in YAML. Your personal laptop has six Kubernetes clusters running for no real reason. You have automated things that genuinely did not need automating and you have zero regrets. On-call is not a rotation — it is a lifestyle.',
            traits: ['YAML enthusiast', 'Alert fatigue', 'Uptime obsessed', 'Docker in Docker']
        }
    };

    const res = resultData[winner];
    const target = document.getElementById('result-target');
    
    target.innerHTML = `
        <div class="result-emoji">${res.emoji}</div>
        <div class="result-subtitle">${res.subtitle}</div>
        <h1 class="result-title">${res.title}</h1>
        <hr>
        <p class="result-desc">${res.desc}</p>
        <div class="traits">
            ${res.traits.map(t => `<span class="trait-pill">${t}</span>`).join('')}
        </div>
    `;
}
