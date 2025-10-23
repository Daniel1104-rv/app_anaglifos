// Arrays con imágenes anaglifo y sus dos lados side-by-side
const anaglifos = [
  "images/anaglifo1.jpeg",
  "images/anaglifo2.jpeg",
  "images/anaglifo3.jpeg",
  "images/anaglifo4.jpeg",
  "images/anaglifo5.jpeg",
  "images/anaglifo6.jpeg",
  "images/anaglifo7.jpeg",
  "images/anaglifo8.jpeg",
  "images/anaglifo9.jpeg",
  "images/anaglifo10.jpeg",
  "images/anaglifo11.jpeg",
  "images/anaglifo12.jpeg",
  "images/anaglifo13.jpeg",
  "images/anaglifo14.jpeg",
  "images/anaglifo15.jpeg",
  "images/anaglifo16.jpeg",
  "images/anaglifo17.jpeg",
  "images/anaglifo18.jpeg",
];

const sideLeft = [
  "images/side1L.jpeg",
  "images/side2L.jpeg",
  "images/side3L.jpeg",
  "images/side4L.jpeg",
  "images/side5L.jpeg",
  "images/side6L.jpeg",
  "images/side7L.jpeg",
  "images/side8L.jpeg",
  "images/side9L.jpeg",
  "images/side10L.jpeg",
  "images/side11L.jpeg",
  "images/side12L.jpeg",
  "images/side13L.jpeg",
  "images/side14L.jpeg",
  "images/side15L.jpeg",
  "images/side16L.jpeg",
  "images/side17L.jpeg",
  "images/side18L.jpeg",
];

const sideRight = [
  "images/side1R.jpeg",
  "images/side2R.jpeg",
  "images/side3R.jpeg",
  "images/side4R.jpeg",
  "images/side5R.jpeg",
  "images/side6R.jpeg",
  "images/side7R.jpeg",
  "images/side8R.jpeg",
  "images/side9R.jpeg",
  "images/side10R.jpeg",
  "images/side11R.jpeg",
  "images/side12R.jpeg",
  "images/side13R.jpeg",
  "images/side14R.jpeg",
  "images/side15R.jpeg",
  "images/side16R.jpeg",
  "images/side17R.jpeg",
  "images/side18R.jpeg",
];

let index = 0;

const anaglifoImg = document.getElementById("anaglifoImg");
const sideLeftImg = document.getElementById("sideLeft");
const sideRightImg = document.getElementById("sideRight");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

// Función de actualización
function updateImages() {
  anaglifoImg.style.opacity = 0;
  sideLeftImg.style.opacity = 0;
  sideRightImg.style.opacity = 0;

  setTimeout(() => {
    anaglifoImg.src = anaglifos[index];
    sideLeftImg.src = sideLeft[index];
    sideRightImg.src = sideRight[index];
    anaglifoImg.style.opacity = 1;
    sideLeftImg.style.opacity = 1;
    sideRightImg.style.opacity = 1;
  }, 300);
}

// Botón siguiente
nextBtn.addEventListener("click", () => {
  index = (index + 1) % anaglifos.length;
  updateImages();
});

// Botón anterior
prevBtn.addEventListener("click", () => {
  index = (index - 1 + anaglifos.length) % anaglifos.length;
  updateImages();
});
