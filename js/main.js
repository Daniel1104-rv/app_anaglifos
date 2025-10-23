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
const sideLeft = anaglifos.map((_, i) => `images/side${i + 1}L.jpeg`);
const sideRight = anaglifos.map((_, i) => `images/side${i + 1}R.jpeg`);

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

// Botones de navegación
nextBtn.addEventListener("click", () => {
  index = (index + 1) % anaglifos.length;
  updateImages();
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + anaglifos.length) % anaglifos.length;
  updateImages();
});

// 🔹 Fullscreen Modal para anaglifo
const fullscreenModal = document.getElementById("fullscreenModal");
const fullscreenImg = document.getElementById("fullscreenImg");
const closeFullscreen = document.getElementById("closeFullscreen");

anaglifoImg.addEventListener("click", () => {
  fullscreenImg.src = anaglifoImg.src;
  fullscreenModal.style.display = "flex";
  document.body.style.overflow = "hidden"; // evita scroll
});

closeFullscreen.addEventListener("click", () => {
  fullscreenModal.style.display = "none";
  document.body.style.overflow = "auto";
});
