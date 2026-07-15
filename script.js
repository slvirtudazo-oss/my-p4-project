const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('nav');
const themeButton = document.querySelector('.theme-button');

menuButton?.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

const savedTheme = localStorage.getItem('studyflow-theme');
if (savedTheme === 'dark') {
  document.documentElement.dataset.theme = 'dark';
  if (themeButton) themeButton.textContent = '☾';
}

themeButton?.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  localStorage.setItem('studyflow-theme', dark ? 'dark' : 'light');
  themeButton.textContent = dark ? '☾' : '☼';
});

document.querySelectorAll('.current-year').forEach((item) => item.textContent = new Date().getFullYear());

const greeting = document.querySelector('.live-greeting');
if (greeting) {
  const hour = new Date().getHours();
  const period = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const date = new Intl.DateTimeFormat('en-PH', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
  greeting.textContent = `${period}! Today is ${date}.`;
}

const form = document.querySelector('#contact-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(form));
  const errors = {
    name: String(values.name).trim().length < 2 ? 'Please enter at least 2 characters.' : '',
    email: !/^\S+@\S+\.\S+$/.test(String(values.email)) ? 'Please enter a valid email address.' : '',
    topic: !values.topic ? 'Please choose a topic.' : '',
    message: String(values.message).trim().length < 10 ? 'Please share at least 10 characters.' : '',
  };
  Object.entries(errors).forEach(([field, message]) => {
    document.querySelector(`#${field}-error`).textContent = message;
    document.querySelector(`#${field}`).classList.toggle('invalid', Boolean(message));
  });
  const status = document.querySelector('.form-status');
  if (Object.values(errors).some(Boolean)) {
    status.textContent = 'Please check the highlighted fields.';
    return;
  }
  status.textContent = `Thanks, ${String(values.name).trim()}! The form was submitted successfully.`;
  form.reset();
});

form?.querySelectorAll('input, select, textarea').forEach((field) => {
  field.addEventListener('input', () => {
    field.classList.remove('invalid');
    const error = document.querySelector(`#${field.id}-error`);
    if (error) error.textContent = '';
  });
});
