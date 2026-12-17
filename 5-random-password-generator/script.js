const inputSlider = document.getElementById('inputSlider');
const sliderValue = document.getElementById('sliderValue');
const passBox = document.getElementById('passBox');
const lowercaseEl = document.getElementById('lowercase');
const uppercaseEl = document.getElementById('uppercase');
const numberEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('getBtn');
const copyIcon = document.getElementById('copyIcon');

const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+-=[]{}\\|;\':",./<>?';

sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener('input', () => {
  sliderValue.textContent = inputSlider.value;
});

generateBtn.addEventListener('click', () => {
  passBox.value = generatePassword();
});

function generatePassword() {
  const length = Number(inputSlider.value);
  const characterGroups = [];

  if (lowercaseEl.checked) characterGroups.push(lowercaseLetters);
  if (uppercaseEl.checked) characterGroups.push(uppercaseLetters);
  if (numberEl.checked) characterGroups.push(numbers);
  if (symbolsEl.checked) characterGroups.push(symbols);

  if (characterGroups.length === 0) {
    window.alert('Select at least one character type.');
    return '';
  }

  const characters = characterGroups.join('');
  const passwordCharacters = characterGroups.map((group) =>
    group.charAt(Math.floor(Math.random() * group.length))
  );

  while (passwordCharacters.length < length) {
    passwordCharacters.push(characters.charAt(Math.floor(Math.random() * characters.length)));
  }

  for (let index = passwordCharacters.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const character = passwordCharacters[index];
    passwordCharacters[index] = passwordCharacters[randomIndex];
    passwordCharacters[randomIndex] = character;
  }

  return passwordCharacters.join('');
}

let copyIconTimeout;

copyIcon.addEventListener('click', async () => {
  if (passBox.value != '' && passBox.value.length >= 10) {
    try {
      await navigator.clipboard.writeText(passBox.value);
      copyIcon.innerText = 'check';

      clearTimeout(copyIconTimeout);
      copyIconTimeout = setTimeout(() => {
        copyIcon.innerText = 'content_copy';
      }, 3000);
    } catch (error) {
      console.error('Failed to copy password:', error);
    }
  }
});
