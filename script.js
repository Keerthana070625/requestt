const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

let attempts = 0;

yesBtn.addEventListener("click", () => {
  question.textContent = "Yay! 🎉 Let’s play together!";
  response.textContent = "You made me so happy 😍";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
});

noBtn.addEventListener("click", () => {
  attempts++;
  const messages = [
    "Really? Please say Yes 🙏",
    "Come on... it’ll be fun! 😢",
    "Don’t break my heart 💔 Say Yes!",
    "One more chance… Yes? 🥺",
    "You can’t say no forever 😈"
  ];
  
  question.textContent = messages[attempts % messages.length];
});
