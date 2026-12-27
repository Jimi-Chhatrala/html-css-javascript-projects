const highScoresList = document.getElementById('highScoresList');
const highScores = JSON.parse(localStorage.getItem('highScores')) || [];

highScoresList.textContent = '';

highScores.forEach(({ name, score }) => {
  const highScoreItem = document.createElement('li');
  highScoreItem.className = 'high-score';
  highScoreItem.textContent = `${name} - ${score}`;
  highScoresList.appendChild(highScoreItem);
});
