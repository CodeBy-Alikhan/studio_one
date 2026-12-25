const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const form = document.querySelector('#brief-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = form.querySelector('.form-status');
  const data = new FormData(form);
  const subject = encodeURIComponent(`Новый запрос от ${data.get('name')}`);
  const body = encodeURIComponent(`Имя: ${data.get('name')}\nКонтакт: ${data.get('contact')}\n\nПроект:\n${data.get('message')}`);
  status.textContent = 'Открываем письмо — останется только отправить его.';
  window.location.href = `mailto:hello@studioone.kz?subject=${subject}&body=${body}`;
});
