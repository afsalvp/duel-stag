document.addEventListener("DOMContentLoaded", () => {

  const hamburger = document.querySelector(".hamburger");
  if (!hamburger) return;

  const navbar = hamburger.closest(".navbar") || document;

  const menu =
    navbar.querySelector("nav") ||
    navbar.querySelector(".nav-links") ||
    document.querySelector("nav") ||
    document.querySelector(".nav-links");

  if (!menu) return;

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("show");
  });

  // close menu when clicking a link
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      menu.classList.remove("show");
    });
  });

});
document.addEventListener("DOMContentLoaded", function () {

  const creativeText = document.querySelector(".creative-text");

  if (creativeText) {
    setTimeout(() => {
      creativeText.classList.add("show");
    }, 300);
  }

});
document.addEventListener("DOMContentLoaded", () => {
  const creative = document.querySelector(".creative-text");
  const hero = document.querySelector(".hero-box");
  if (!creative || !hero) return;

  // Base X (-50%) + your current design position
  // We'll only animate Y, keeping X centered properly.
  let latestScrollY = window.scrollY;
  let ticking = false;

  function update() {
    ticking = false;

    const heroTop = hero.offsetTop;
    const heroHeight = hero.offsetHeight;

    // how far user has scrolled inside hero (0 at top of hero)
    const inHero = latestScrollY - heroTop;

    // Only animate while hero is near viewport (saves CPU)
    if (inHero < -300 || inHero > heroHeight + 300) return;

    // PARALLAX SPEED:
    // 0.25 means it moves 25% as fast as scroll (parallel/slow)

    // Your original CSS uses translateX(-50%) already.
    // We keep that and add translateY based on scroll.
const speed = 0.15;   // control movement speed
const x = -50 - (inHero * speed);   // move LEFT while scrolling down

creative.style.transform = `translateX(${x}%)`;
  }

  function onScroll() {
    latestScrollY = window.scrollY;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  update(); // run once at start
});

const stats = document.querySelectorAll(".stat h2");

const statsObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      const counter = entry.target;
      const target = counter.getAttribute("data-target");

      let count = 0;
      const speed = target / 80;

      const update = () => {
        count += speed;

        if(count < target){
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(update);
        } else {
          counter.innerText = target;
        }
      };

      update();
      statsObserver.unobserve(counter);

    }

  });

},{threshold:0.5});

stats.forEach(stat => {
  statsObserver.observe(stat);
});

const skills = document.querySelectorAll(".skill");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      const skill = entry.target;
      const bar = skill.querySelector(".bar span");
      const percent = skill.querySelector(".count");
      const target = percent.getAttribute("data-target");

      // Animate bar
      bar.style.width = target + "%";

      // Count animation
      let count = 0;

      const interval = setInterval(() => {

        if(count >= target){
          clearInterval(interval);
        } else {
          count++;
          percent.innerText = count + "%";
        }

      }, 20);

      observer.unobserve(skill);

    }

  });

},{threshold:0.5});

skills.forEach(skill => {
  observer.observe(skill);
});