const carouselImages = document.querySelector('.carousel-images');
const images = document.querySelectorAll('.carousel-images img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dots = document.querySelectorAll('.dot');

let index = 0;


// ===============================
// MOSTRAR SLIDE
// ===============================
function showSlide(i) {

  // Carrusel infinito
  if (i < 0) {
    index = images.length - 1;
  } else if (i >= images.length) {
    index = 0;
  } else {
    index = i;
  }

  // Mover carrusel
  /*En el carrusel con dots:
    varias imágenes en fila
    desplazas todo el bloque por eso necesitas mover el bloque completo con translateX, 
    y el porcentaje se calcula en función del índice de la imagen actual. 
    Cada imagen ocupa el 100% del ancho del contenedor, 
    por lo que al multiplicar el índice por -100%, se desplaza el bloque completo 
    para mostrar la imagen correcta.  
  */
  const offset = -index * 100;
  carouselImages.style.transform = `translateX(${offset}%)`;

  // Actualizar dots
  updateDots();
}


// ===============================
// ACTUALIZAR DOTS
// ===============================
function updateDots() {
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}


// ===============================
// BOTONES
// ===============================
prevBtn.addEventListener('click', () => {
  showSlide(index - 1);
});

nextBtn.addEventListener('click', () => {
  showSlide(index + 1);
});


// ===============================
// DOTS CLICK
// ===============================
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
  });
});


// ===============================
// AUTO PLAY
// ===============================
setInterval(() => {
  showSlide(index + 1);
}, 5000);


// ===============================
// INICIALIZACIÓN
// ===============================
showSlide(0);