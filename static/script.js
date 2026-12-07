const buttons = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  projects.forEach(project => {
    project.hidden = button.dataset.filter !== 'all' && !project.dataset.category.split(' ').includes(button.dataset.filter);
  });
}));
document.getElementById('year').textContent = new Date().getFullYear();
