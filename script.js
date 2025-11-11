document.addEventListener('DOMContentLoaded', () => {
  const cardSymbols = [
    "🍎", "🍎",
    "🐶", "🐶",
    "⚽", "⚽",
    "🎵", "🎵",
    "🚗", "🚗",
    "🌟", "🌟",
    "🍕", "🍕",
    "📚", "📚"
  ];

  function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while(currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
  }

  const gameBoard = document.getElementById('gameBoard');
  let shuffledSymbols = shuffle(cardSymbols.slice());
  let flippedCards = [];
  let matchedCount = 0;

  function createBoard() {
    gameBoard.innerHTML = '';
    shuffledSymbols.forEach((symbol) => {
      const card = document.createElement('div');
      card.classList.add('card');
      card.dataset.symbol = symbol;
      card.innerHTML = `
        <div class="front">?</div>
        <div class="back">${symbol}</div>
      `;
      gameBoard.appendChild(card);

      card.addEventListener('click', () => {
        if (
          flippedCards.length < 2 &&
          !card.classList.contains('flipped') &&
          !card.classList.contains('matched')
        ) {
          card.classList.add('flipped');
          flippedCards.push(card);

          if (flippedCards.length === 2) {
            if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
              flippedCards[0].classList.add('matched');
              flippedCards[1].classList.add('matched');
              matchedCount += 2;
              flippedCards = [];

              if (matchedCount === shuffledSymbols.length) {
                setTimeout(() => {
                  alert('Parabéns! Você encontrou todos os pares!');
                  resetGame();
                }, 500);
              }
            } else {
              setTimeout(() => {
                flippedCards.forEach(cardEl => cardEl.classList.remove('flipped'));
                flippedCards = [];
              }, 1000);
            }
          }
        }
      });
    });
  }

  function resetGame() {
    matchedCount = 0;
    flippedCards = [];
    shuffledSymbols = shuffle(cardSymbols.slice());
    createBoard();
  }

  createBoard();
});
