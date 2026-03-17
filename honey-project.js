const hamburger = document.getElementById("hamburgerCheck");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("change", () => {
  if (hamburger.checked) {
    navMenu.classList.add("show");
  } else {
    navMenu.classList.remove("show");
  }
});



// swpe js code 
const cards = document.querySelectorAll(".product-card");
let current = 1; // center product index

function updateSlider() {
  cards.forEach((card, index) => {
    card.classList.remove("active");
    if (index === current) {
      card.classList.add("active");
    }
  });
}

document.getElementById("nextBtn").onclick = () => {
  current = (current + 1) % cards.length;
  updateSlider();
};

document.getElementById("prevBtn").onclick = () => {
  current = (current - 1 + cards.length) % cards.length;
  updateSlider();
};


// ===== the last testomonial pannel =====

const testimonials = document.querySelectorAll(".testimonial");

let index = 0;

document.getElementById("next").onclick = function(){

testimonials[index].classList.remove("active");

index++;

if(index >= testimonials.length){
index = 0;
}

testimonials[index].classList.add("active");

}

document.getElementById("prev").onclick = function(){

testimonials[index].classList.remove("active");

index--;

if(index < 0){
index = testimonials.length - 1;
}

testimonials[index].classList.add("active");

}






















