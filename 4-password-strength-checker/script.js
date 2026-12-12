const password = document.getElementById('password');
const message = document.getElementById('message');
const strength = document.getElementById('strength');
const submitButton = document.querySelector('button');

password.addEventListener('input', function () {
  const passwordValue = password.value;
  const passwordLength = passwordValue.length;

  let strengthValue = '';

  switch (true) {
    case passwordLength === 0:
      strengthValue = '';
      break;
    case passwordLength < 6:
      strengthValue = 'Weak';
      break;
    case passwordLength < 10:
      strengthValue = 'Medium';
      break;

    default:
      strengthValue = 'Strong';
      break;
  }

  strength.textContent = strengthValue;
  message.style.display = 'block';
});

submitButton.addEventListener('click', function () {
  const passwordType = password.getAttribute('type');

  if (passwordType === 'password') {
    password.setAttribute('type', 'text');
  } else {
    password.setAttribute('type', 'password');
  }
});
