// Переключение вкладок на страницах заданий
document.addEventListener('DOMContentLoaded', () => {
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

// Показ решения в примерах
function toggleSolution(btn) {
    const body = btn.nextElementSibling;
    body.classList.toggle('open');
    btn.textContent = body.classList.contains('open') ? 'Скрыть решение' : 'Показать решение';
}