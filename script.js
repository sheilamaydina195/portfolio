/* =======================
   DARK MODE TOGGLE
======================= */

function toggleMode(){
  document.body.classList.toggle("dark");
}


/* =======================
   STICKY HEADER EFFECT
======================= */

window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  if(!hero) return;

  hero.classList.toggle("small", window.scrollY > 60);
});


/* =======================
   CERTIFICATE POPUP PDF
======================= */

function openCert(file){
  const popup = document.getElementById("certPopup");
  const frame = document.getElementById("certFrame");

  if(!popup || !frame) return;

  popup.style.display = "flex";
  frame.src = file;
}

function closeCert(){
  const popup = document.getElementById("certPopup");
  const frame = document.getElementById("certFrame");

  if(!popup || !frame) return;

  popup.style.display = "none";
  frame.src = "";
}

/* Close when clicking outside */
document.addEventListener("click", e => {
  const popup = document.getElementById("certPopup");
  if(!popup) return;

  if(e.target === popup){
    closeCert();
  }
});


/* =======================
   KPI COUNT ANIMATION
======================= */

const animateKPIs = () => {
  document.querySelectorAll(".kpi").forEach(kpi => {
    const text = kpi.innerText;
    const number = parseInt(text.replace(/\D/g,""));

    if(!number) return;

    let count = 0;
    const speed = Math.ceil(number / 60);

    const interval = setInterval(() => {
      count += speed;
      if(count >= number){
        kpi.innerText = text;
        clearInterval(interval);
      } else {
        kpi.innerText = count + text.replace(/[0-9]/g,"");
      }
    }, 20);
  });
};

/* Run when visible */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      animateKPIs();
      observer.disconnect();
    }
  });
});

const kpiGrid = document.querySelector(".kpi-grid");
if(kpiGrid){
  observer.observe(kpiGrid);
}


/* =======================
   SMOOTH SCROLL
======================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      ?.scrollIntoView({behavior:"smooth"});
  });
});
