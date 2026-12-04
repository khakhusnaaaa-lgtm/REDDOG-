// MATIKAN AUTO SLIDE CAROUSEL
const intervalAsli = window.setInterval;

window.setInterval = function (fungsi, waktu, ...args) {
    // Blokir interval otomatis carousel
    if (waktu === 4500 || waktu === 5000) {
        return 0;
    }

    return intervalAsli(fungsi, waktu, ...args);
};

// ==============================
// CAROUSEL KOREAN HOTDOG
// ==============================

const slides = document.querySelectorAll("#default-carousel .slide");
const title = document.querySelector("#title");
const rate = document.querySelector("#rate");
const price = document.querySelector("#pS");
const dots = document.querySelector("#dots");

const data = [
    { t: "Original Sausage", rt: 4.2, h: "Rp 18.200" },
    { t: "Mozzarella Sausage", rt: 4.7, h: "Rp 24.500" },
    { t: "Mozzarella", rt: 4.8, h: "Rp 26.300" },
    { t: "Potato Sausage", rt: 4.4, h: "Rp 26.300" },
    { t: "Potato Mozzarella Sausage", rt: 4.3, h: "Rp 31.800" },
    { t: "Potato Mozzarella", rt: 4.9, h: "Rp 33.600" }
];

let cur = 0;
let timer;
let x0 = 0;

// Membuat titik Hotdog
data.forEach((m, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.onclick = () => go(i);
    dots.appendChild(dot);
});

// Mengatur Hotdog
function go(i) {
    cur = (i + data.length) % data.length;

    const m = data[cur];

    slides.forEach((slide, k) => {
        let d = k - cur;

        if (d > data.length / 2) d -= data.length;
        if (d < -data.length / 2) d += data.length;

        slide.style.left = `calc(50% + ${d * 155}px)`;
        slide.style.top = "50%";

        slide.style.transform =
            `translate(-50%, -50%) scale(${1 - Math.abs(d) * 0.13})`;

        slide.style.opacity = Math.abs(d) > 2 ? 0 : 1;
        slide.style.zIndex = 10 - Math.abs(d);

        dots.children[k].classList.toggle("active", k === cur);
    });

    title.textContent = m.t;
    rate.textContent = "★ " + m.rt;
    price.textContent = m.h;

    clearInterval(timer);
    timer = setInterval(() => go(cur + 1), 4500);
}

// Tombol Hotdog
document.querySelector("#prev").onclick = () => go(cur - 1);
document.querySelector("#next").onclick = () => go(cur + 1);

// Geser Hotdog
const viewport = document.querySelector("#viewport");

viewport.onpointerdown = e => {
    x0 = e.clientX;
};

viewport.onpointerup = e => {
    const jarak = e.clientX - x0;

    if (Math.abs(jarak) > 40) {
        go(cur + (jarak < 0 ? 1 : -1));
    }
};

go(0);


// ==============================
// CAROUSEL TOPOKKI
// ==============================

const topSlides = document.querySelectorAll("#top-track .slide");
const topTrack = document.querySelector("#top-track");
const topTitle = document.querySelector("#top-title");
const topRate = document.querySelector("#top-rate");
const topSmall = document.querySelector("#top-small");
const topMedium = document.querySelector("#top-medium");
const topSmallLabel = document.querySelector("#top-small-label");
const topMediumBox = document.querySelector("#top-medium-box");
const topDots = document.querySelector("#top-dots");

const topData = [
    {
        name: "Topokki Original",
        rate: 4.8,
        small: "Rp 28.200",
        medium: "Rp 39.100"
    },
    {
        name: "Topokki Mozza",
        rate: 4.9,
        small: "Rp 33.700",
        medium: "Rp 45.500"
    },
    {
        name: "Topokki Rose",
        rate: 4.8,
        small: "Rp 33.700",
        medium: "Rp 45.500"
    },
    {
        name: "Topokki Carbonara",
        rate: 4.9,
        small: "Rp 33.700",
        medium: "Rp 45.500"
    },
    
];

// Membuat titik Topokki
topData.forEach((item, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.onclick = () => showTopokki(i);
    topDots.appendChild(dot);
});

// Mengatur Topokki
function showTopokki(index) {
    topIndex = (index + topData.length) % topData.length;

    topTrack.style.transform =
        `translateX(-${topIndex * 100}%)`;

    topTitle.textContent = topData[topIndex].name;
    topRate.textContent = "★ " + topData[topIndex].rate;

    topSmall.textContent = topData[topIndex].small;

    if (topData[topIndex].medium) {
        topSmallLabel.textContent = "Small";
        topMedium.textContent = topData[topIndex].medium;
        topMediumBox.style.display = "flex";
    } else {
        topSmallLabel.textContent = "Family Set";
        topMediumBox.style.display = "none";
    }

    topDots.querySelectorAll("button").forEach((dot, i) => {
        dot.classList.toggle("active", i === topIndex);
    });
}

let topIndex = 0;

// Tombol Topokki
document.querySelector("#top-prev").onclick = () => {
    showTopokki(topIndex - 1);
};

document.querySelector("#top-next").onclick = () => {
    showTopokki(topIndex + 1);
};

// Geser Topokki
const topViewport = document.querySelector("#top-viewport");

let topX0 = 0;

topViewport.onpointerdown = e => {
    topX0 = e.clientX;
};

topViewport.onpointerup = e => {
    const jarak = e.clientX - topX0;

    if (Math.abs(jarak) > 40) {
        showTopokki(topIndex + (jarak < 0 ? 1 : -1));
    }
};

// Tampilkan menu pertama
showTopokki(0);

/* =========================
   COMBO CAROUSEL
========================= */

const comboTrack = document.querySelector("#combo-track");
const comboSlides = document.querySelectorAll(".combo-slide");
const comboPrev = document.querySelector("#combo-prev");
const comboNext = document.querySelector("#combo-next");
const comboDots = document.querySelector("#combo-dots");

let comboIndex = 0;
let comboTimer;

function createComboDots() {

    comboDots.innerHTML = "";

    comboSlides.forEach((slide, i) => {

        const dot = document.createElement("button");

        dot.addEventListener("click", () => {
            comboIndex = i;
            showCombo();
            resetComboTimer();
        });

        comboDots.appendChild(dot);

    });

}

function showCombo() {

    comboTrack.style.transform =
        `translateX(-${comboIndex * 100}%)`;

    [...comboDots.children].forEach((dot, i) => {
        dot.classList.toggle("active", i === comboIndex);
    });

}

function nextCombo() {

    comboIndex = (comboIndex + 1) % comboSlides.length;
    showCombo();

}

function prevCombo() {

    comboIndex =
        (comboIndex - 1 + comboSlides.length) % comboSlides.length;

    showCombo();

}

function resetComboTimer() {

    clearInterval(comboTimer);

    comboTimer = setInterval(nextCombo, 5000);

}

comboNext.addEventListener("click", () => {
    nextCombo();
    resetComboTimer();
});

comboPrev.addEventListener("click", () => {
    prevCombo();
    resetComboTimer();
});

createComboDots();
showCombo();
resetComboTimer();

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2
});

cards.forEach((card, index) => {
  card.style.transitionDelay = (index * 0.15) + "s";
  observer.observe(card);
});

