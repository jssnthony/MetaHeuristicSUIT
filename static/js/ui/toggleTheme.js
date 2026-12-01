document.body.classList.add('day-mode');

document.getElementById('toggleTheme').addEventListener('click', () => {
    document.body.classList.toggle('day-mode');
    document.body.classList.toggle('night-mode');
});
