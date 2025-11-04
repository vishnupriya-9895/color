const imagecontainerel=document.getElementById("image-container")
const prevel=document.getElementById("prev")
const nextel=document.getElementById("next")
let angle = 0;

  next.addEventListener('click', () => {
    angle -= 90;
    container.style.transform = `perspective(1000px) rotateY(${angle}deg)`;
  });

  prev.addEventListener('click', () => {
    angle += 90;
    container.style.transform = `perspective(1000px) rotateY(${angle}deg)`;