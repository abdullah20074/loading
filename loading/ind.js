const counter = document.querySelector(".counter");
const bar = document.querySelector(".loading-bar-front");
const startBtn = document.querySelector(".start-btn");
const incrementBtn = document.querySelector(".increment-btn");
const restartBtn = document.querySelector(".restart-btn");

let idx = 0;
let timer;

function updatenum() {
  counter.innerText = idx + "%";
  bar.style.width = idx + "%";
  idx++;

}  
// Auto increment function
function autoRun() {
  updatenum();
  idx++;
  if (idx <= 100) {
    timer = setTimeout(autoRun, 20);
  }
}


startBtn.addEventListener("click", () => {
  clearTimeout(timer);
  idx = 0;
  bar.style.width = "0%";
  counter.innerText = "0%";
  autoRun();
});


incrementBtn.addEventListener("click", () => {
  if (idx < 100) {
    idx += 5;
    if (idx > 100) idx = 100;
    updatenum();
  }
});


restartBtn.addEventListener("click", () => {
  clearTimeout(timer);
  idx = 0;
  bar.style.width = "0%";
  counter.innerText = "0%";
});

