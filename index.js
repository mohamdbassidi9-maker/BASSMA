const questions = [
  "Do you like me ? 😊",
  "Can I text you everyday? 📱",
  "Will you go on a coffee date with me? ☕",
  "Will you be my girlfriend? 💖"
];

let index = 0;

const question = document.querySelector('#question');
const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');
const result = document.querySelector('#result');

question.innerText = questions[index];

// YES BUTTON
yesBtn.addEventListener('click', () => {
  index++;

  if (index < questions.length) {
    question.innerText = questions[index];
  } else {
    question.classList.add('hidden');
    yesBtn.classList.add('hidden');
    noBtn.classList.add('hidden');
    result.classList.remove('hidden');
    result.innerText = "I knew it 😍 Thanks for coming into my life 💖";
  }
});

// FUNCTION TO MOVE BUTTON RANDOMLY
function moveButton() {
  const container = noBtn.parentElement;

  const maxX = container.clientWidth - noBtn.offsetWidth;
  const maxY = container.clientHeight - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// CLICK (PC)
noBtn.addEventListener('click', moveButton);

// TOUCH (PHONE)
noBtn.addEventListener('touchstart', moveButton); 
