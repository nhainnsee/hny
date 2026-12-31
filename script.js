const card = document.querySelector(".card");
const openBtn = document.querySelector(".open-btn");
const closeBtn = document.querySelector(".close-btn");

openBtn.addEventListener("click", function() {
    card.classList.add("open");
});

closeBtn.addEventListener("click", function() {
    card.classList.remove("open");
});


const music = document.getElementById('bgMusic');

  function startMusic() {
    music.play()
      .then(() => {
        document.removeEventListener('click', startMusic);
        document.removeEventListener('keydown', startMusic);
      })
      .catch(err => console.log('Audio failed:', err));
  }

  document.addEventListener('click', startMusic);
  document.addEventListener('keydown', startMusic);
