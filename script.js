/* ============================================================
   ELA — script.js
   Aplicativo mobile-first: trava de cores → feed reels → carta final.

   COMO EDITAR:
   1. reelsData: substitua src, caption e date pelos seus arquivos.
      type: 'video' ou 'image'.
   2. Carta final: edite o conteúdo dentro de LETRA_CARTA.
   ============================================================ */

/* ------------------------------------------------------------------
   1. ESTRUTURA DE DADOS DOS REELS (fácil de editar)
   ------------------------------------------------------------------ */
const reelsData = [
  {
    type: 'image',
    src: 'https://placehold.co/430x932/2563EB/F8FAFC?text=Momento+1',
    caption: 'Cada sorriso seu ilumina meu dia.',
    date: 'Janeiro de 2024'
  },
  {
    type: 'image',
    src: 'https://placehold.co/430x932/1E3A8A/F8FAFC?text=Momento+2',
    caption: 'Do jeitinho que só a gente tem.',
    date: 'Fevereiro de 2024'
  },
  {
    type: 'video',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    caption: 'Risos que guardo para sempre.',
    date: 'Março de 2024'
  },
  {
    type: 'image',
    src: 'https://placehold.co/430x932/60A5FA/0A192F?text=Momento+4',
    caption: 'Você é a minha cor favorita.',
    date: 'Abril de 2024'
  },
  {
    type: 'image',
    src: 'https://placehold.co/430x932/2563EB/ffffff?text=Último+Reel',
    caption: 'E agora, a carta…',
    date: 'Maio de 2024'
  }
];

/* ------------------------------------------------------------------
   2. TEXTO DA CARTA FINAL (edite aqui)
   ------------------------------------------------------------------ */
const LETRA_CARTA = `
  <!-- INSERIR TEXTO DA CARTA AQUI -->
  <p>Minha querida Giulia,</p>
  <p>Escrever esta carta é a melhor forma que encontrei de dizer tudo o que sinto por você.</p>
  <p>Cada momento ao seu lado é um presente. Obrigado por existir e por escolher dividir a vida comigo.</p>
  <p>Você é a minha cor favorita: azul, como o céu, como o mar, como a calmaria que encontro no seu olhar.</p>
  <p>Com todo o meu amor,</p>
  <p class="letter-signature">Seu,</p>
`;

/* ------------------------------------------------------------------
   3. ELEMENTOS DO DOM
   ------------------------------------------------------------------ */
const lockScreen = document.getElementById('lock-screen');
const app = document.getElementById('app');
const reelsContainer = document.getElementById('reels-container');
const progress = document.getElementById('progress');
const gridColors = document.getElementById('grid-colors');
const lockError = document.getElementById('lock-error');

let errorTimer;

/* ------------------------------------------------------------------
   4. TRAVA DE ACESSO (QUIZ DAS CORES)
   ------------------------------------------------------------------ */
// Aplica a cor de cada botão a partir do data-color
gridColors.querySelectorAll('.color-btn').forEach((btn) => {
  btn.style.setProperty('--c', btn.dataset.color);
});

gridColors.addEventListener('click', (e) => {
  const btn = e.target.closest('.color-btn');
  if (!btn) return;

  if (btn.dataset.correct === 'true') {
    unlock();
    return;
  }

  btn.classList.add('shake');
  setTimeout(() => btn.classList.remove('shake'), 450);

  lockError.classList.remove('hidden');
  clearTimeout(errorTimer);
  errorTimer = setTimeout(() => lockError.classList.add('hidden'), 1800);
});

function unlock() {
  lockScreen.classList.add('hidden');
  app.classList.remove('hidden');
  app.classList.add('enter');
  initApp();
}

/* ------------------------------------------------------------------
   5. MONTAGEM DO FEED (REELS + CARTA FINAL)
   ------------------------------------------------------------------ */
function initApp() {
  reelsContainer.innerHTML = '';

  reelsData.forEach((reel, index) => {
    const slide = document.createElement('div');
    slide.className = 'reel-slide';
    slide.dataset.index = index;

    const media = reel.type === 'video'
      ? `<video class="reel-media" muted loop playsinline preload="metadata" src="${reel.src}"></video>
         <button type="button" class="reel-sound glass-btn" data-index="${index}" aria-label="Alternar som"><i class="bi bi-volume-mute"></i><i class="bi bi-volume-up"></i></button>`
      : `<img class="reel-media" src="${reel.src}" alt="Momento ${index + 1}" loading="${index === 0 ? 'eager' : 'lazy'}">
         <div class="reel-placeholder">Imagem indisponível</div>`;

    const hint = index === 0
      ? `<div class="scroll-hint"><div class="arrow-up"></div><span>Arraste para cima</span></div>`
      : '';

    slide.innerHTML = `
      ${media}
      <div class="reel-info">
        ${reel.date ? `<span class="reel-date">${reel.date}</span>` : ''}
        <p class="reel-caption">${reel.caption || ''}</p>
      </div>
      ${hint}
      <div class="double-tap-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></div>
      <div class="reel-controls-like">
        <button type="button" class="like-btn glass-btn" aria-label="Curtir" aria-pressed="false"><i class="bi bi-heart"></i><i class="bi bi-heart-fill"></i></button>
      </div>
    `;

    // Se a imagem falhar, mostra o degradê de reserva
    const img = slide.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        slide.querySelector('.reel-placeholder').style.display = 'flex';
      });
    }

    reelsContainer.appendChild(slide);
  });

  // Último slide: carta final
  const letterSlide = document.createElement('div');
  letterSlide.className = 'reel-slide letter-slide';
  letterSlide.innerHTML = `
    <div class="letter-card" id="letter-card">
      <div class="paper-noise" aria-hidden="true"></div>
      ${LETRA_CARTA}
    </div>
    <button type="button" class="btn-back" id="btn-back" aria-label="Voltar ao início">Voltar ao início</button>
  `;
  reelsContainer.appendChild(letterSlide);

  buildProgress();
  setupVideoObserver();
  setupLikes();
  setupSound();
  setupDoubleTap();
  setupBackButton();
  setupScroll();
}

/* ------------------------------------------------------------------
   6. BARRA DE PROGRESSO (segmentos por slide)
   ------------------------------------------------------------------ */
function buildProgress() {
  progress.innerHTML = '';
  for (let i = 0; i < reelsData.length + 1; i++) {
    progress.appendChild(document.createElement('span'));
  }
  updateProgress();
}

function getActiveIndex() {
  return Math.round(reelsContainer.scrollTop / reelsContainer.clientHeight);
}

function updateProgress() {
  const active = getActiveIndex();
  [...progress.children].forEach((seg, i) => {
    seg.classList.toggle('done', i <= active);
  });
}

/* ------------------------------------------------------------------
   7. VÍDEOS: autoplay quando visível, pausa quando sai da tela
   ------------------------------------------------------------------ */
function setupVideoObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target.querySelector('video');
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { root: reelsContainer, threshold: 0.6 }
  );

  reelsContainer.querySelectorAll('.reel-slide').forEach((slide) => observer.observe(slide));
}

/* ------------------------------------------------------------------
   8. CURTIDAS
   ------------------------------------------------------------------ */
function setupLikes() {
  reelsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.like-btn');
    if (btn) toggleLike(btn);
  });
}

function toggleLike(btn) {
  const isLiked = btn.classList.toggle('liked');
  btn.setAttribute('aria-pressed', String(isLiked));

  btn.classList.remove('pop');
  void btn.offsetWidth;
  btn.classList.add('pop');
}

/* ------------------------------------------------------------------
   9. BOTÃO DE SOM
   ------------------------------------------------------------------ */
function setupSound() {
  reelsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.reel-sound');
    if (!btn) return;

    const video = btn.closest('.reel-slide').querySelector('video');
    if (!video) return;

    video.muted = !video.muted;
    const muteIcon = btn.querySelector('.bi-volume-mute');
    const upIcon = btn.querySelector('.bi-volume-up');
    if (muteIcon && upIcon) {
      muteIcon.style.display = video.muted ? 'inline-block' : 'none';
      upIcon.style.display = video.muted ? 'none' : 'inline-block';
    }
  });
}

/* ------------------------------------------------------------------
   10. DUPLO TOQUE → coração grande + curtida automática
   ------------------------------------------------------------------ */
let lastTap = 0;

function setupDoubleTap() {
  reelsContainer.addEventListener('touchend', (e) => {
    if (e.target.closest('button')) return;

    const now = Date.now();
    const delta = now - lastTap;
    lastTap = now;

    if (delta > 0 && delta < 350) {
      e.preventDefault();
      handleDoubleTap();
    }
  }, { passive: false });

  // Atalho no desktop
  reelsContainer.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    handleDoubleTap();
  });
}

function handleDoubleTap() {
  const slide = reelsContainer.querySelectorAll('.reel-slide')[getActiveIndex()];
  if (!slide || slide.classList.contains('letter-slide')) return;

  const likeBtn = slide.querySelector('.like-btn');
  if (likeBtn && !likeBtn.classList.contains('liked')) toggleLike(likeBtn);

  const heart = slide.querySelector('.double-tap-heart');
  heart.classList.add('show');
  setTimeout(() => heart.classList.remove('show'), 700);
}

/* ------------------------------------------------------------------
   11. "VOLTAR AO INÍCIO"
   ------------------------------------------------------------------ */
function setupBackButton() {
  document.getElementById('btn-back').addEventListener('click', () => {
    reelsContainer.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------------
   12. SCROLL: atualiza progresso e esconde a dica "Arraste para cima"
   ------------------------------------------------------------------ */
function setupScroll() {
  const hint = document.querySelector('.scroll-hint');
  let ticking = false;

  reelsContainer.addEventListener('scroll', () => {
    if (hint) hint.classList.add('hidden');
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateProgress();
      ticking = false;
    });
  }, { passive: true });
}