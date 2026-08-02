const button = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');

button.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  button.setAttribute('aria-expanded', String(isOpen));
});

navigation.addEventListener('click', () => {
  navigation.classList.remove('open');
  button.setAttribute('aria-expanded', 'false');
});

document.querySelector('#year').textContent = new Date().getFullYear();
