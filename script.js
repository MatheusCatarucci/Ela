/* ============================================================
   ELA — script.js
   Aplicativo mobile-first: seleção de personagem → vídeos → fotos → carta final.
   
   COMO EDITAR:
   1. charsData: substitua src pelas imagens da pasta assets/img.
      Giulia (data-char="giulia") é a personagem correta.
   2. reelsData: coloque PRIMEIRO os vídeos, DEPOIS as fotos.
      type: 'video' ou 'image'. Preencha src, caption e date com seus arquivos.
   3. Carta final: edite o conteúdo dentro de LETRA_CARTA.
   ============================================================ */

/* ------------------------------------------------------------------
   1. PERSONAGENS DA TRAVA DE ACESSO
   Giulia é a única opção correta.
   ------------------------------------------------------------------ */
const charsData = [
  { name: 'Raíssa',  char: 'raissa',  src: 'assets/img/raissa.jpeg', neon: '#8B5CF6', correct: false },
  { name: 'Matheus', char: 'matheus', src: 'assets/img/matheus.png', neon: '#EF4444', correct: false },
  { name: 'Giulia',  char: 'giulia',  src: 'assets/img/giulia.jpeg', neon: '#2563EB', correct: true },
  { name: 'Noni',    char: 'noni',    src: 'assets/img/noni',        neon: '#EC4899', correct: false },
];

/* ------------------------------------------------------------------
   2. ESTRUTURA DE DADOS DOS REELS (fácil de editar)
      Vídeos primeiro (looping, com pausa por clique).
      Fotos depois (a música "amizade" toca aqui).
      Preencha caption e date com suas descrições/datas.
   ------------------------------------------------------------------ */
const reelsData = [
  // ====== VÍDEOS ======
  {
    type: 'video',
    src: 'assets/video/giulia_na_viotto.mp4',
    caption: '',
    date: ''
  },
  {
    type: 'video',
    src: 'assets/video/matheus_e_giulia_vitoria.mp4',
    caption: '',
    date: ''
  },
  {
    type: 'video',
    src: 'assets/video/role_escada.mp4',
    caption: '',
    date: ''
  },
  {
    type: 'video',
    src: 'assets/video/terraco.mp4',
    caption: '',
    date: ''
  },
  // ====== FOTOS ======
  {
    type: 'image',
    src: 'assets/img/giulia_brinquedo.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_cachorros.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_descansando.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_desenho_catarucci.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_e_matheus_penultiumo_dia_senai.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_e_matheus_sesi.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_e_raissa_cores.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_estudando_com_matheus.jpeg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_estudando.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/matheus_e_fran.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/matheus_mudanca.jpeg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/matheus_terminal.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/niver_fran.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/terraco.jpg',
    caption: '',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/vila_viotto.jpg',
    caption: '',
    date: ''
  }
];

/* ------------------------------------------------------------------
   3. TEXTO DA CARTA FINAL (edite aqui)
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
   4. ELEMENTOS DO DOM
   ------------------------------------------------------------------ */
const lockScreen = document.getElementById('lock-screen');
const app = document.getElementById('app');
const reelsContainer = document.getElementById('reels-container');
const gridChars = document.getElementById('grid-chars');
const lockError = document.getElementById('lock-error');
const correctMessage = document.getElementById('correct-message');

let bgMusic = document.getElementById('bg-music');
if (!bgMusic) {
  bgMusic = document.createElement('audio');
  bgMusic.id = 'bg-music';
  bgMusic.loop = true;
  bgMusic.src = 'audio/amizade.mp3';
  document.body.appendChild(bgMusic);
}

let errorTimer;
let musicStarted = false;
let musicShouldPlay = false; // só toca quando chegar nas fotos

/* ------------------------------------------------------------------
   5. MÚSICA DE FUNDO EM LOOP
      Toca apenas quando o feed chega nas fotos.
      Pula 1 segundo (espaço vazio no início).
   ------------------------------------------------------------------ */
function initMusic() {
  if (musicStarted) return;
  if (!musicShouldPlay) return;

  bgMusic.currentTime = 1;
  const promise = bgMusic.play();
  if (promise !== undefined) {
    promise.catch(() => {
      const startOnce = () => {
        bgMusic.currentTime = 1;
        bgMusic.play().catch(() => {});
        musicStarted = true;
        document.removeEventListener('click', startOnce);
        document.removeEventListener('touchstart', startOnce);
      };
      document.addEventListener('click', startOnce, { once: true });
      document.addEventListener('touchstart', startOnce, { once: true });
    });
  }
  musicStarted = true;
}

/* ------------------------------------------------------------------
   6. TELA CHEIA AUTOMÁTICA
   ------------------------------------------------------------------ */
function requestFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) {
    el.requestFullscreen();
  } else if (el.webkitRequestFullscreen) {
    el.webkitRequestFullscreen();
  } else if (el.msRequestFullscreen) {
    el.msRequestFullscreen();
  }
}

/* ------------------------------------------------------------------
   7. MONTAGEM DA TRAVA — CARDS DE PERSONAGENS
   ------------------------------------------------------------------ */
function buildLockScreen() {
  gridChars.innerHTML = '';

  charsData.forEach((char) => {
    const card = document.createElement('div');
    card.className = 'char-card';
    card.dataset.char = char.char;

    card.innerHTML = `
      <img class="char-img" src="${char.src}" alt="${char.name}" loading="lazy">
      <div class="char-name">${char.name}</div>
      <div class="char-neon"></div>
    `;

    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      img.style.display = 'none';
      card.style.background = char.neon;
    });

    card.addEventListener('click', () => {
      if (char.correct) {
        unlock();
      } else {
        card.classList.add('shake');
        setTimeout(() => card.classList.remove('shake'), 450);

        lockError.classList.remove('hidden');
        clearTimeout(errorTimer);
        errorTimer = setTimeout(() => lockError.classList.add('hidden'), 1800);
      }
    });

    gridChars.appendChild(card);
  });
}

function unlock() {
  // Mostra a mensagem de acerto
  showCorrectMessage();

  // Tela cheia ao desbloquear
  requestFullscreen();

  // Transição de saída do lock-screen
  lockScreen.classList.add('fade-out');
  app.classList.remove('hidden');

  requestAnimationFrame(() => {
    app.classList.add('visible');
  });

  setTimeout(() => {
    lockScreen.classList.add('hidden');
  }, 500);

  // Aguarda a mensagem de acerto desaparecer (3s) antes de iniciar o feed,
  // assim o primeiro vídeo só começa quando a mensagem some
  setTimeout(() => {
    initApp();
  }, 3000);
}

/* Exibe a mensagem "PERSONAGEM CORRETO!!" suavemente */
function showCorrectMessage() {
  correctMessage.classList.remove('hidden');
  correctMessage.classList.add('visible');

  // Some após 3 segundos com suavidade
  setTimeout(() => {
    correctMessage.classList.remove('visible');
    correctMessage.classList.add('hidden');
  }, 3000);
}

/* ------------------------------------------------------------------
   8. MONTAGEM DO FEED (REELS + CARTA FINAL)
   ------------------------------------------------------------------ */
function initApp() {
  reelsContainer.innerHTML = '';

  reelsData.forEach((reel, index) => {
    const slide = document.createElement('div');
    slide.className = 'reel-slide';
    slide.dataset.index = index;
    slide.dataset.type = reel.type;

    // Mídia
    let mediaHtml = '';
    if (reel.type === 'video') {
      mediaHtml = `
        <video class="reel-media" loop playsinline preload="metadata" src="${reel.src}" poster="https://placehold.co/430x932/1E3A8A/F8FAFC?text=V%C3%ADdeo"></video>
        <div class="pause-overlay" id="pause-${index}">
          <div class="pause-icon">⏸</div>
        </div>
        <button type="button" class="reel-sound" data-index="${index}" aria-label="Alternar som"><i class="bi bi-volume-mute" style="display:none;"></i><i class="bi bi-volume-up"></i></button>
      `;
    } else {
      mediaHtml = `
        <img class="reel-media" src="${reel.src}" alt="Momento ${index + 1}" loading="${index === 0 ? 'eager' : 'lazy'}">
        <div class="reel-placeholder">Imagem indisponível</div>
      `;
    }

    const hint = index === 0
      ? `<div class="scroll-hint"><i class="bi bi-arrow-up"></i><span>Arraste para cima</span></div>`
      : '';

    slide.innerHTML = `
      ${mediaHtml}
      <div class="reel-info">
        ${reel.date ? `<span class="reel-date">${reel.date}</span>` : ''}
        <p class="reel-caption">${reel.caption || ''}</p>
      </div>
      ${hint}
      <div class="double-tap-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></div>
      <div class="reel-controls-like">
        <button type="button" class="like-btn" aria-label="Curtir" aria-pressed="false"><i class="bi bi-heart"></i><i class="bi bi-heart-fill"></i></button>
      </div>
    `;

    // Se a imagem falhar, mostra o placeholder
    const img = slide.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        slide.querySelector('.reel-placeholder').style.display = 'flex';
      });
    }

    // Vídeos: clique para pausar/despausar + ícone central
    if (reel.type === 'video') {
      setupVideoInteractions(slide);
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
    <button type="button" class="btn-back" id="btn-back">Voltar ao início</button>
  `;
  reelsContainer.appendChild(letterSlide);

  setupVideoObserver();
  setupLikes();
  setupSound();
  setupDoubleTap();
  setupBackButton();
  setupScroll();
}

/* ------------------------------------------------------------------
   9. VÍDEOS: pause/clique e ícone central
   ------------------------------------------------------------------ */
function setupVideoInteractions(slide) {
  const video = slide.querySelector('video');
  const pauseOverlay = slide.querySelector('.pause-overlay');
  const pauseIcon = slide.querySelector('.pause-icon');

  // Clique na tela do vídeo alterna pausa
  slide.addEventListener('click', (e) => {
    // Não faz nada se clicar em botões
    if (e.target.closest('button')) return;

    if (video.paused) {
      video.play();
      pauseOverlay.classList.remove('visible');
    } else {
      video.pause();
      pauseOverlay.classList.add('visible');
    }
  });

  // Sincroniza ícone quando o vídeo acaba (loop) ou muda de estado
  video.addEventListener('play', () => {
    pauseOverlay.classList.remove('visible');
  });
  video.addEventListener('pause', () => {
    pauseOverlay.classList.add('visible');
  });
}

/* Vídeos: autoplay quando visível, pausa quando sai da tela */
function setupVideoObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const slide = entry.target;
        const video = slide.querySelector('video');
        if (!video) return;

        // Detecta se entrou na seção de fotos para tocar música
        if (slide.dataset.type === 'image' && entry.isIntersecting) {
          musicShouldPlay = true;
          initMusic();
        }

        if (entry.isIntersecting) {
          if (video) video.play().catch(() => {});
        } else {
          if (video) video.pause();
        }
      });
    },
    { root: reelsContainer, threshold: 0.6 }
  );

  reelsContainer.querySelectorAll('.reel-slide').forEach((slide) => observer.observe(slide));
}

/* ------------------------------------------------------------------
   10. CURTIDAS (LIKE)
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
   11. BOTÃO DE SOM (ativo por slide de vídeo)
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
   12. DUPLO TOQUE → coração grande + curtida automática
   ------------------------------------------------------------------ */
let lastTap = 0;

function setupDoubleTap() {
  reelsContainer.addEventListener('touchend', (e) => {
    if (e.target.closest('button')) return;
    if (e.target.closest('.reel-media')) return; // não conflita com pause de vídeo

    const now = Date.now();
    const delta = now - lastTap;
    lastTap = now;

    if (delta > 0 && delta < 350) {
      e.preventDefault();
      handleDoubleTap();
    }
  }, { passive: false });

  reelsContainer.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    if (e.target.closest('.reel-media')) return;
    handleDoubleTap();
  });
}

function handleDoubleTap() {
  const slideHeight = window.innerHeight;
  const activeIndex = Math.round(reelsContainer.scrollTop / slideHeight);
  const slide = reelsContainer.querySelector(`.reel-slide[data-index="${activeIndex}"]`);
  if (!slide || slide.classList.contains('letter-slide')) return;

  const likeBtn = slide.querySelector('.like-btn');
  if (likeBtn && !likeBtn.classList.contains('liked')) toggleLike(likeBtn);

  const heart = slide.querySelector('.double-tap-heart');
  heart.classList.add('show');
  setTimeout(() => heart.classList.remove('show'), 700);
}

/* ------------------------------------------------------------------
   13. "VOLTAR AO INÍCIO" (carta final)
   ------------------------------------------------------------------ */
function setupBackButton() {
  document.getElementById('btn-back').addEventListener('click', () => {
    reelsContainer.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------------
   14. SCROLL: esconde dica após interação
   ------------------------------------------------------------------ */
function setupScroll() {
  const hint = document.querySelector('.scroll-hint');
  let ticking = false;

  reelsContainer.addEventListener('scroll', () => {
    if (hint) hint.classList.add('hidden');
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
    });
  }, { passive: true });
}

/* ------------------------------------------------------------------
   INICIALIZAÇÃO
   ------------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  // Tenta entrar em tela cheia assim que a página carrega
  requestFullscreen();

  buildLockScreen();
});
