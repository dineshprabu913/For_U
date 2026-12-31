const confettiLayer = document.getElementById("confettiLayer");
function celebrate() {
  const symbols = ["❤️", "✨", "🎉", "💖", "🌟", "🎊"];
  for (let i = 0; i < 45; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + "%";
    piece.style.animationDelay = Math.random() * 0.7 + "s";
    piece.style.fontSize = 14 + Math.random() * 18 + "px";
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 3800);
  }
}
document.getElementById("replay").addEventListener("click", celebrate);
