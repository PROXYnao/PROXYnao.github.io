for (let i = 0; i < 60; i++) {
  const kropka = document.createElement('span');
  kropka.className = 'kropka';
  const rozmiar = Math.random() * 4 + 2;
  kropka.style.width = rozmiar + 'px';
  kropka.style.height = rozmiar + 'px';
  kropka.style.left = Math.random() * 100 + 'vw';
  kropka.style.animationDuration = (Math.random() * 6 + 4) + 's';
  kropka.style.animationDelay = (Math.random() * 6) + 's';
  document.body.appendChild(kropka);
}
