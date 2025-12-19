const track = document.getElementById('track');
const prev = document.getElementById('prev');
const next = document.getElementById('next');

let index = 0; 
const cardWidth = 300 + 25;

prev.addEventListener('click', () => {
    if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    }
});

next.addEventListener('click', () => {
    const maxIndex = track.children.length - Math.floor(document.querySelector('.right').offsetWidth / cardWidth);
    if (index < maxIndex) {
        index++;
        track.style.transform = `translateX(-${index * cardWidth}px)`;
    }
});




 const marquee = document.getElementById('marquee');

 
  marquee.innerHTML += marquee.innerHTML;

  const width = marquee.offsetWidth / 2;

  gsap.to(marquee, {
    x: -width,
    duration: 15,
    ease: "none",
    repeat: -1,
      });