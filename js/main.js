document.addEventListener('DOMContentLoaded', () => {
    const isMainPage = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');
    
    if (!isMainPage) {
        const fab = document.createElement('a');
        fab.href = 'index.html';
        fab.className = 'fab-home';
        fab.innerHTML = '🏠';
        fab.title = 'Вернуться на главную';
        document.body.appendChild(fab);
    }

    const navButtons = document.querySelectorAll('.nav button');
    const sections = document.querySelectorAll('.section');
    if (navButtons.length && sections.length) {
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.section;
                navButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                sections.forEach(s => s.classList.remove('active'));
                const targetSection = document.getElementById('section-' + target);
                if (targetSection) targetSection.classList.add('active');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }
});

function toggleSolution(btn) {
    const body = btn.nextElementSibling;
    body.classList.toggle('open');
    btn.textContent = body.classList.contains('open') ? 'Скрыть решение' : 'Показать решение';
}

function toggleHint(btn) {
    const body = btn.nextElementSibling;
    body.classList.toggle('open');
    btn.textContent = body.classList.contains('open') ? 'Скрыть подсказку' : '💡 Подсказка';
}

function fireConfetti() {
    const emojis = ['💖', '✨', '🌸', '🎉', '🌟', '💕'];
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 3000);
    }
}

function initFlashcards() {
    document.querySelectorAll('.flashcard').forEach(card => {
        card.addEventListener('click', () => card.classList.toggle('flipped'));
    });
}