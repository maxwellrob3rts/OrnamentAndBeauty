const toggle = document.getElementById('ornamentToggle');
const body = document.body;
const h1 = document.querySelector('h1');


toggle.addEventListener('change', () => {
    if (toggle.checked) {
      body.classList.add('ornamented');
      h1.classList.add('ornamented');
    } else {
      body.classList.remove('ornamented');
      h1.classList.remove('ornamented');
      body.style.background = ''; 
    }
  });



// silver effect
document.addEventListener("mousemove", (e) => {

  if (!body.classList.contains('ornamented')) return;

  const x = (e.clientX / window.innerWidth) * 100;
  const y = (e.clientY / window.innerHeight) * 100;

  body.style.background = `
    radial-gradient(
      circle at ${x}% ${y}%,
      #ffffff 0%,
      #e6e6e6 20%,
      #bfbfbf 45%,
      #9e9e9e 70%,
      #7f7f7f 100%
    )
  `;
});
