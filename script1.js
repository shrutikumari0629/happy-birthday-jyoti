const photos = [
  "photo1.jpg",
  "photo7.jpg",
  "photo3.jpg",
  "photo12.jpg",
  "photo5.jpg",
  "photo6.jpg",
  "photo2.jpg",
  "photo8.jpg",
  "photo9.jpg",
  "photo10.jpg",
  "photo11.jpg",
  "photo4.jpg",
  "photo13.jpg",
  "photo18.jpg",
  "photo15.jpg",
  "photo16.jpg",
  "photo17.jpg",
  "photo14.jpg"
];

const captions = [
  "Cutee tu lag rahi ho ,iss filter mai....❤️",
  "Hamari sabse pyari photo...📸",
  "Hayeee kya lag rahi hai aap.....✨",
  "Ohoooo,aap hottt to hai..🔥",
  "Ismai tu mai bhi pyari lag rahi ho,aapke sath🌸",
  "Aapko dekh kar hamari niyat kharab ho rahii hai...😁",
  "Masttt lag rahi hai, pookie ekdam..💫",
  "Aapki Kajal ne... meri najar lagne se bacha liya..🧿",
  "Hamari sakhii..... 💟",
  "Meri favourite photo,kyaaa lag rahi haiii aap...💕",
  "Meri billi mausi ji...😸",
  "Aapki iss adaa..per ham marr gyee....👀✨",
  "Sabad nahi mil rahee,aapne jo pose diya haii...omgggg 😍",
  "Do choti mai pyari to lag rahi hai aap....💛",
  "Hamari pehli photo ek sath...jo story ya status lagane layak thi.. 💌",
  "Iss mai to mai bhi cuteee lag rahi ho... 🫠😁",
  "Hamari pagalpanti...🤭😂",
  "Love you, Madam Ji! 🎂❤️"
];

const SLIDE_TIME = 3000;
let index = 0;
let timer;

function openSurprise() {
  burstConfetti();
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("finale").classList.add("hidden");
  document.getElementById("slideshow").classList.remove("hidden");
  buildDots();
  photos.forEach(p => { new Image().src = p; });
  index = 0;
  showSlide();
}

function buildDots() {
  const dots = document.getElementById("dots");
  dots.innerHTML = "";
  photos.forEach(() => dots.appendChild(document.createElement("span")));
}
let timer = null;   // agar upar pehle se "let timer" likha hai, to yeh line mat likhna

function nextSlide() {
  index++;
  if (index < photos.length) showSlide();
  else showFinale();
}

function showSlide() {
  const img = document.getElementById("slide");
  const cap = document.getElementById("caption");

  clearTimeout(timer);                 // purana timer band, double timer nahi
  img.classList.remove("show");
  cap.classList.remove("show");

  setTimeout(() => {
    const pre = new Image();

    pre.onload = () => {               // photo pehle load hogi, phir hi dikhegi
      img.src = photos[index];
      cap.textContent = captions[index] || "";
      document.querySelectorAll("#dots span").forEach((d, i) => {
        d.classList.toggle("active", i <= index);
      });
      img.classList.add("show");
      cap.classList.add("show");

      timer = setTimeout(nextSlide, SLIDE_TIME);   // timer ab photo dikhne ke baad shuru
    };

    pre.onerror = () => {              // photo na mile to atke bina agli pe jao
      console.error("Photo nahi mili:", photos[index]);
      nextSlide();
    };

    pre.src = photos[index];
  }, 600);
}


function showFinale() {
  document.getElementById("slideshow").classList.add("hidden");
  document.getElementById("finale").classList.remove("hidden");

  document.getElementById("message").innerHTML =
    "You are my favourite person and my forever bestie! ❤️✨";

  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";
  photos.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.style.animationDelay = (i * 0.15) + "s";
    gallery.appendChild(img);
  });

  burstConfetti();
}

function replay() {
  clearTimeout(timer);
  openSurprise();
}

function burstConfetti() {
  const colors = ["#d4af37", "#f5e6a8", "#ff4d6d", "#ffffff"];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.animationDuration = 2 + Math.random() * 2 + "s";
    c.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

setInterval(() => {
  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = ["❤️", "💛", "✨", "🌸"][Math.floor(Math.random() * 4)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 18 + "px";
  h.style.animationDuration = 5 + Math.random() * 5 + "s";
  document.getElementById("hearts").appendChild(h);
  setTimeout(() => h.remove(), 10000);
}, 700);
