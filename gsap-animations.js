// Select all the nav buttons
const buttons = document.querySelectorAll('.nav-btn');

// Create a looping glow effect for each button
buttons.forEach(btn => {
  gsap.to(btn, {
    boxShadow: "0 0 25px #22C55E",
    duration: 2,
    repeat: -1,        // loop forever
    yoyo: true,        // reverse back
    ease: "power1.inOut",
  });
});
buttons.forEach(btn => {
  gsap.to(btn, {
    boxShadow: "0 0 25px #22C55E",
    scale: 1.05,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });
});
buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    gsap.to(btn, { boxShadow: "0 0 40px #4ADE80", scale: 1.1, duration: 0.4 });
  });

  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { boxShadow: "0 0 25px #22C55E", scale: 1.05, duration: 0.4 });
  });
});
