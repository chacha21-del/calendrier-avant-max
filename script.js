
const surprises = [
  {
    image: "images/jour1.jpg",
    quote: "Il y a dans chaque journée un petit miracle qu'on ne voit pas toujours."
  },
    {
  type: "video",
  image: "videos/jour2.mov",
  quote: "N'oublie jamais tout ce que tu es capable d'accomplir."
},
  {
    image: "images/jour3.jpg",
    quote: "Parce que finalement, l'objectif, c'est de finir sa vie avec des souvenirs, pas des rêves."
  },
  {
    image: "videos/jour4.mov",
    quote: "Prends le temps de profiter des choses simples."
  },
  {
    image: "images/jour5.jpgs",
    quote: "Le soleil dans le coeur <3"
  },
  {
    image: "images/jour6.heic",
    quote: "Fais le pour le futur toi !"
  },
  {
    image: "videos/jour7.mov",
    quote: "Fais confiance au timing de ta vie"
  },
  {
    image: "images/jour8.jpg",
    quote: "Il y a toujours une bonne raison de croire aux beaux jours."
  },
  {
    image: "images/jour9.jpg",
    quote: "Mets un peu de joie dans les petites choses."
  },
  {
    image: "images/jour10.jpg",
    quote: "Les meilleurs moments méritent d'être savourés."
  },
  {
    image: "videos/jour11.mp4",
    quote: "Rien est facile mais tout est possible "
  },
  {
    image: "images/jour12.jpg",
    quote: "Garde toujours une place pour l'émerveillement."
  },
  {
    image: "images/jour13.jpg",
    quote: "Un peu de soleil peut changer toute une journée."
  },
  {
    image: "videos/jour14.mp4",
    quote: "Profite au skie ma belle !!"
  },
  {
    image: "images/jour15.jpg",
    quote: "Reste curieux, spontané et fidèle à toi-même."
  },
  {
    image: "images/jour16.jpg",
    quote: "Les souvenirs les plus précieux n'ont pas besoin d'être parfaits."
  },
  {
    image: "videos/jour17.mp4",
    quote: "N'arrête jamais de croire aux projets qui te font vibrer."
  },
  {
    image: "images/jour18.jpg",
    quote: "Un sourire partagé peut illuminer bien plus qu'on ne le pense."
  },
  {
    image: "videos/jour19.mov",
    quote: "Fais-toi confiance."
  },
  {
    image: "images/jour20.jpg",
    quote: "Oublie pas que t'es une personne INCROYABLE "
  },
  {
    image: "videos/jour21.mp4",
    quote: "Continue de collectionner les fous rires et les beaux souvenirs."
  },
  {
    image: "images/jour22.heic",
    quote: "Tu mérites de vivre plein de choses qui te rendent heureux."
  },
  {
    image: "videos/jour23.mov",
    quote: "Que la suite soit remplie de découvertes et de belles surprises."
  },
  {
    image: "images/jour24.jpg",
    quote: "Le plus beau cadeau, c'est encore tous les bons moments à venir. Joyeux Noël ma beauté des îles ! Ps : tu n'as pas de photo de nous aujourd'hui mais t'auras une surpise, à ton retour !"
  }
];

const welcome = document.getElementById("welcome");
const calendar = document.getElementById("calendar");
const openGift = document.getElementById("openGift");
const grid = document.getElementById("calendarGrid");
const modal = document.getElementById("surpriseModal");
const modalMedia = document.getElementById("modalMedia");
const modalQuote = document.getElementById("modalQuote");
const modalDay = document.getElementById("modalDay");

function getUnlockedDay() {
  const today = new Date();
  const month = today.getMonth(); // 0 = janvier, 11 = décembre

  if (month < 11) return 0;
  if (month > 11) return 24;

  return Math.min(today.getDate(), 24);
}

function showSurprise(day) {
  const surprise = surprises[day - 1];

  modalDay.textContent = `JOUR ${String(day).padStart(2, "0")}`;
  modalQuote.textContent = surprise.quote;

  // Nettoyer le média précédent
  modalMedia.innerHTML = "";

  if (surprise.type === "video") {
    const video = document.createElement("video");

    video.src = surprise.image;
    video.controls = true;
    video.autoplay = false;
    video.muted = false;
    video.volume = 1;
    video.playsInline = true;
    video.preload = "metadata";

    video.style.width = "100%";
    video.style.height = "100%";
    video.style.objectFit = "contain";
    video.style.display = "block";

    modalMedia.appendChild(video);

  } else {
    const image = document.createElement("img");

    image.src = surprise.image;
    image.alt = "Souvenir du jour";

    modalMedia.appendChild(image);
  }

  modal.classList.remove("hidden");
}

function createCalendar() {
  const unlockedDay = getUnlockedDay();
  grid.innerHTML = "";

  for (let day = 1; day <= 24; day++) {
    const isUnlocked = day <= unlockedDay;
    const button = document.createElement("button");

    button.className = isUnlocked ? "door unlocked" : "door";
    button.disabled = !isUnlocked;
    button.innerHTML = `
      <span class="door-number">${String(day).padStart(2, "0")}</span>
      <span class="door-label">${isUnlocked ? "DÉCOUVRIR" : "BIENTÔT"}</span>
    `;

    if (isUnlocked) {
      button.addEventListener("click", () => showSurprise(day));
    } else {
      button.title = "Encore un peu de patience... 🎁";
      button.addEventListener("click", () => {
        alert("Encore un peu de patience... 🎁");
      });
    }

    grid.appendChild(button);
  }

  document.getElementById("progressText").textContent =
    `${unlockedDay} / 24 jours découverts`;

  document.getElementById("progressBar").style.width =
    `${(unlockedDay / 24) * 100}%`;
}


function startSnow() {
  const snowLayer = document.getElementById("snowLayer");
  snowLayer.classList.add("active");

  // Crée les flocons pendant toute la transition
  for (let i = 0; i < 100; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "•";

    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (8 + Math.random() * 15) + "px";
    flake.style.animationDuration = (4 + Math.random() * 6) + "s";
    flake.style.animationDelay = (Math.random() * 3) + "s";

    snowLayer.appendChild(flake);

    flake.addEventListener("animationend", () => {
      flake.remove();
    });
  }

  // Continue de faire tomber la neige
  setInterval(() => {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "•";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = (8 + Math.random() * 15) + "px";
    flake.style.animationDuration = (4 + Math.random() * 6) + "s";

    snowLayer.appendChild(flake);

    flake.addEventListener("animationend", () => {
      flake.remove();
    });
  }, 180);
}
function startSnow() {
  const snowLayer = document.getElementById("snowLayer");
  snowLayer.classList.add("active");

  for (let i = 0; i < 120; i++) {
    createSnowflake(snowLayer, true);
  }

  // La neige continue doucement après l'ouverture
  if (!window.snowInterval) {
    window.snowInterval = setInterval(() => {
      createSnowflake(snowLayer, false);
    }, 180);
  }
}

function createSnowflake(layer, randomDelay) {
  const flake = document.createElement("span");

  flake.className = "snowflake";
  flake.textContent = Math.random() > 0.5 ? "❄" : "•";
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.fontSize = (8 + Math.random() * 16) + "px";
  flake.style.animationDuration = (4 + Math.random() * 5) + "s";

  if (randomDelay) {
    flake.style.animationDelay = Math.random() * 3 + "s";
  }

  layer.appendChild(flake);
  flake.addEventListener("animationend", () => flake.remove());
}

openGift.addEventListener("click", () => {
  const welcome = document.getElementById("welcome");
  const calendar = document.getElementById("calendar");

  // La boule grossit et la neige envahit l'écran
  welcome.classList.add("exploding");
  startSnow();

  setTimeout(() => {
    welcome.classList.add("leaving");

    setTimeout(() => {
      welcome.classList.add("hidden");
      welcome.classList.remove("leaving", "exploding");

      calendar.classList.remove("hidden");
      createCalendar();

      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 500);

  }, 1100);
});


document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.add("hidden");
  }
});
// Création de la fenêtre d'agrandissement
const zoomOverlay = document.createElement("div");
zoomOverlay.className = "zoom-overlay hidden";

zoomOverlay.innerHTML = `
  <button class="zoom-close" aria-label="Fermer">×</button>
`;

document.body.appendChild(zoomOverlay);

// Fermer l'agrandissement
function closeZoom() {
  zoomOverlay.classList.add("hidden");
  zoomOverlay.querySelectorAll("img, video").forEach(media => {
    if (media.tagName === "VIDEO") {
      media.pause();
    }
    media.remove();
  });
}

zoomOverlay.addEventListener("click", (event) => {
  if (
    event.target === zoomOverlay ||
    event.target.classList.contains("zoom-close")
  ) {
    closeZoom();
  }
});

// Agrandir une image ou une vidéo au clic
document.addEventListener("click", (event) => {
  const media = event.target.closest(
    ".modal-image-wrap img, .modal-image-wrap video"
  );

  if (!media) return;

  const enlargedMedia = document.createElement(media.tagName.toLowerCase());

  enlargedMedia.src = media.src;

  if (media.tagName === "VIDEO") {
    enlargedMedia.controls = true;
    enlargedMedia.playsInline = true;
    enlargedMedia.muted = media.muted;
  }

  zoomOverlay.appendChild(enlargedMedia);
  zoomOverlay.classList.remove("hidden");
});