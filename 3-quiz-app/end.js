const username = document.getElementById('username');
const saveScoreBtn = document.getElementById('saveScoreBtn');
const saveScoreForm = document.getElementById('saveScoreForm');
const finalScore = document.getElementById('finalScore');
const mostRecentScore = localStorage.getItem('mostRecentScore');
const highScores = JSON.parse(localStorage.getItem('highScores')) || [];

const MAX_HIGH_SCORES = 5;

finalScore.innerText = mostRecentScore;

username.addEventListener('input', () => {
  saveScoreBtn.disabled = !username.value.trim();
});

saveScoreForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = username.value.trim();
  if (!name) return;

  const score = {
    score: Number(mostRecentScore),
    name,
  };
  highScores.push(score);
  highScores.sort((a, b) => b.score - a.score);
  highScores.splice(MAX_HIGH_SCORES);

  localStorage.setItem('highScores', JSON.stringify(highScores));
  window.location.assign('./index.html');
});
