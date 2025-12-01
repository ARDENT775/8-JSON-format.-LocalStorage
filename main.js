const bgcolor = document.getElementById('bgcolor');
const textcolor = document.getElementById('textcolor');

const savedBg = localStorage.getItem('bgcolor');
const savedText = localStorage.getItem('textcolor');

if (savedBg) {
  document.body.style.backgroundColor = savedBg;
  bgcolor.value = savedBg;
}

if (savedText) {
  document.body.style.color = savedText;
  textcolor.value = savedText;
}

bgcolor.addEventListener('input', () => {
  document.body.style.backgroundColor = bgcolor.value;
  localStorage.setItem('bgcolor', bgcolor.value);
});

textcolor.addEventListener('input', () => {
  document.body.style.color = textcolor.value;
  localStorage.setItem('textcolor', textcolor.value);
});
