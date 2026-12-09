/* ============================================================
   ELA — script.js
   Fluxo: Intro 1 (vídeos) → Intro 2 (fotos) → Trava (personagens) →
          Feed (vídeos com som → fotos com música) → Carta final
   
   COMO EDITAR:
   1. charsData: substitua src pelas imagens da pasta assets/img.
      Giulia (data-char="giulia") é a personagem correta.
   2. reelsData: coloque PRIMEIRO os vídeos, DEPOIS as fotos.
      type: 'video' ou 'image'. Preencha src, caption e date com seus arquivos.
   ============================================================ */

/* ------------------------------------------------------------------
   1. PERSONAGENS DA TRAVA DE ACESSO
   Giulia é a única opção correta.
   ------------------------------------------------------------------ */
const charsData = [
  { name: 'Raíssa',  char: 'raissa',  src: 'assets/img/raissa.jpeg', neon: '#8B5CF6', correct: false },
  { name: 'Matheus', char: 'matheus', src: 'assets/img/matheus.png', neon: '#EF4444', correct: false },
  { name: 'Giulia',  char: 'giulia',  src: 'assets/img/giulia.jpeg', neon: '#2563EB', correct: true },
  { name: 'Noni',    char: 'noni',    src: 'assets/img/noni.jpg',        neon: '#EC4899', correct: false },
];

/* ------------------------------------------------------------------
   2. ESTRUTURA DE DADOS DOS REELS (fácil de editar)
      Vídeos primeiro (com som, pausa por clique).
      Fotos depois (a música "amizade" toca aqui).
   ------------------------------------------------------------------ */
const reelsData = [
  // ====== VÍDEOS ======
  {
    type: 'video',
    src: 'assets/video/giulia_na_viotto.mp4',
    caption: 'O primeiro dia que ela me chamou pra ir no ensaio',
    date: '19/10/2026'
  },
  {
    type: 'video',
    src: 'assets/video/matheus_e_giulia_vitoria.mp4',
    caption: 'Um video no tik tok que ela gostou muito e quis fazer kkkkk',
    date: '09/10/2026'
  },
  {
    type: 'video',
    src: 'assets/video/role_escada.mp4',
    caption: 'Ultimos dias de aula',
    date: '27/11/2026'
  },
  {
    type: 'video',
    src: 'assets/video/terraco.mp4',
    caption: 'O dia que nós sumibos no TERRAÇO do SESI 😱',
    date: '04/12/2026'
  },
  // ====== FOTOS ======
  {
    type: 'image',
    src: 'assets/img/giulia_brinquedo.jpg',
    caption: 'Aniversário da dona Fran',
    date: '01/11/2026'
  },
  {
    type: 'image',
    src: 'assets/img/giulia_cachorros.jpg',
    caption: 'Giulia e o pipoca',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/giulia_descansando.jpg',
    caption: 'Muito trabalho no SENAI',
    date: '15/10/2026'
  },
  {
    type: 'image',
    src: 'assets/img/giulia_desenho_catarucci.jpg',
    caption: 'Giulia e seus desenhos mirabolantes',
    date: '24/11/2026'
  },
  {
    type: 'image',
    src: 'assets/img/giulia_e_matheus_penultiumo_dia_senai_deitada.jpg',
    caption: 'Ela fez PROGRESSIVA 🥰',
    date: '08/12/2026',
    landscape: true
  },
  {
    type: 'image',
    src: 'assets/img/giulia_e_matheus_sesi.jpg',
    caption: 'Último dia de aula juntos',
    date: '02/12/2026'
  },
  {
    type: 'image',
    src: 'assets/img/giulia_e_raissa_cores_deitada.jpg',
    caption: 'Festa das cores',
    date: '02/12/2026'
  },
  {
    type: 'image',
    src: 'assets/img/giulia_estudando_com_matheus_deitada.jpeg',
    caption: 'Estudando pra última prova do alba',
    date: '25/11/2026'
  },
  {
    type: 'image',
    src: 'assets/img/giulia_estudando.jpg',
    caption: 'Estudando focada pra ser doutora',
    date: ''
  },
  {
    type: 'image',
    src: 'assets/img/matheus_e_fran.jpg',
    caption: 'Um dia muito divertido no vitória',
    date: '18/11/2026'
  },
  {
    type: 'image',
    src: 'assets/img/matheus_mudanca.jpeg',
    caption: 'Meu último dia no vitória',
    date: '10/11/2026'
  },
  {
    type: 'image',
    src: 'assets/img/matheus_terminal.jpg',
    caption: 'Ela achou eu muito parecido com essa foto...',
    date: '20/10/2026'
  },
  {
    type: 'image',
    src: 'assets/img/niver_fran.jpg',
    caption: 'Aniversário da doa FRAN 🥳🎉',
    date: '01/11/2026'
  },
  {
    type: 'image',
    src: 'assets/img/giulia_e_matheus_viotto.jpg',
    caption: 'O primeiro ensaio que eu fui',
    date: '19/10/2026'
  },
  {
    type: 'image',
    src: 'assets/img/terraco_deitada.jpg',
    caption: 'Quando sumibos no terraço',
    date: '02/12/2026',
    landscape: true
  },
  {
    type: 'image',
    src: 'assets/img/vila_viotto_deitada.jpg',
    caption: 'Apresentação do Jessé',
    date: '16/11/2026',
    landscape: true
  }
];

/* ------------------------------------------------------------------
   4. ELEMENTOS DO DOM
   ------------------------------------------------------------------ */
const intro1 = document.getElementById('intro1');
const intro2 = document.getElementById('intro2');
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
let musicShouldPlay = false;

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
        updateSoundIcons();
        document.removeEventListener('click', startOnce);
        document.removeEventListener('touchstart', startOnce);
      };
      document.addEventListener('click', startOnce, { once: true });
      document.addEventListener('touchstart', startOnce, { once: true });
    });
  }
  musicStarted = true;
  updateSoundIcons();
}

/* Atualiza os ícones de todos os botões de som conforme o estado da música */
function updateSoundIcons() {
  const muted = bgMusic ? bgMusic.muted : false;
  document.querySelectorAll('.reel-sound').forEach((btn) => {
    const muteIcon = btn.querySelector('.bi-volume-mute');
    const upIcon = btn.querySelector('.bi-volume-up');
    if (muteIcon && upIcon) {
      muteIcon.style.display = muted ? 'inline-block' : 'none';
      upIcon.style.display = muted ? 'none' : 'inline-block';
    }
  });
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
   8. MONTAGEM DA TRAVA — CARDS DE PERSONAGENS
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
      console.error('[ELA] Erro ao carregar imagem do personagem:', char.src);
      img.style.display = 'none';
      card.style.background = char.neon;
    });
    img.addEventListener('load', () => {
      console.log('[ELA] Imagem do personagem carregada:', char.src);
    });

    card.addEventListener('click', () => {
      if (char.correct) {
        unlock();
      } else {
        card.classList.add('shake');
        setTimeout(() => card.classList.remove('shake'), 450);

        lockError.classList.remove('hidden');
        lockError.classList.add('visible');
        clearTimeout(errorTimer);
        errorTimer = setTimeout(() => {
          lockError.classList.remove('visible');
          setTimeout(() => lockError.classList.add('hidden'), 400);
        }, 3000);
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

  setTimeout(() => {
    correctMessage.classList.remove('visible');
    correctMessage.classList.add('hidden');
  }, 3000);
}

/* ------------------------------------------------------------------
   9. MONTAGEM DO FEED (REELS + CARTA FINAL)
   ------------------------------------------------------------------ */

/* Detecta se a imagem é de paisagem pelo sufixo _deitada no nome do arquivo */
function isPaisagem(src) {
  return src.includes('_deitada');
}

/* Converte data brasileira "dd/mm/yyyy" em objeto Date para ordenação.
   Itens sem data retornam null e vão para o final da lista. */
function parseDateBR(dateStr) {
  if (!dateStr) return null;
  const partes = dateStr.split('/');
  if (partes.length !== 3) return null;
  const d = parseInt(partes[0], 10);
  const m = parseInt(partes[1], 10) - 1; // mês é 0-indexado em Date
  const y = parseInt(partes[2], 10);
  const date = new Date(y, m, d);
  if (isNaN(date.getTime())) return null;
  return date;
}

/* Constrói um slide individual (vídeo ou imagem simples) */
function buildReelSlide(reel, index) {
  const slide = document.createElement('div');
  slide.className = 'reel-slide';
  slide.dataset.index = index;
  slide.dataset.type = reel.type;

  let mediaHtml = '';
  if (reel.type === 'video') {
    mediaHtml = `
      <video class="reel-media" loop playsinline preload="metadata" src="${reel.src}" poster="https://placehold.co/430x932/1E3A8A/F8FAFC?text=V%C3%ADdeo"></video>
      <div class="pause-overlay" id="pause-${index}">
        <div class="pause-icon">⏸</div>
      </div>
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
    <button type="button" class="reel-sound" data-index="${index}" aria-label="Alternar som"><i class="bi bi-volume-mute" style="display:none;"></i><i class="bi bi-volume-up"></i></button>
    <div class="double-tap-heart" aria-hidden="true"><i class="bi bi-heart-fill"></i></div>
    <div class="reel-controls-like">
      <button type="button" class="like-btn" aria-label="Curtir" aria-pressed="false"><i class="bi bi-heart"></i><i class="bi bi-heart-fill"></i></button>
    </div>
  `;

  const img = slide.querySelector('img');
  if (img) {
    img.addEventListener('error', () => {
      console.error('[ELA] Erro ao carregar imagem:', reel.src);
      img.style.display = 'none';
      slide.querySelector('.reel-placeholder').style.display = 'flex';
    });
    img.addEventListener('load', () => {
      console.log('[ELA] Imagem carregada:', reel.src);
    });
  }

  if (reel.type === 'video') {
    setupVideoInteractions(slide);
  }

  return slide;
}

function initApp() {
  reelsContainer.innerHTML = '';

  /* ------------------------------------------------------------------
     Separar: vídeos, imagens verticais, imagens de paisagem (_deitada)
     ------------------------------------------------------------------ */
  const videos = [];
  const imagensVerticais = [];
  const imagensPaisagem = [];

  reelsData.forEach((reel) => {
    if (reel.type === 'video') {
      videos.push(reel);
    } else if (isPaisagem(reel.src)) {
      imagensPaisagem.push(reel);
    } else {
      imagensVerticais.push(reel);
    }
  });

  /* Ordem: primeiro todos os vídeos, depois todas as fotos.
     Dentro de cada grupo, ordenado por data da mais antiga para a mais nova.
     Itens sem data ficam no final do seu grupo. */
  const ordenarPorData = (lista) => lista.sort((a, b) => {
    const dateA = parseDateBR(a.date);
    const dateB = parseDateBR(b.date);
    if (!dateA && !dateB) return 0;
    if (!dateA) return 1;
    if (!dateB) return -1;
    return dateA - dateB;
  });

  const ordenados = [
    ...ordenarPorData([...videos]),
    ...ordenarPorData([...imagensVerticais, ...imagensPaisagem]),
  ];

  let i = 0;
  let slideIndex = 0;

  while (i < ordenados.length) {
    const reel = ordenados[i];

    // Vídeo: slide individual
    if (reel.type === 'video') {
      reelsContainer.appendChild(buildReelSlide(reel, slideIndex));
      i++;
      slideIndex++;
      continue;
    }

    // Imagem de paisagem: cada uma em seu próprio reel (slide individual),
    // para que fiquem em reels diferentes (ex: progressiva separado do terraço)
    if (reel.type === 'image' && isPaisagem(reel.src)) {
      const slide = buildReelSlide(reel, slideIndex);
      slide.classList.add('reel-slide-paisagem-single');
      reelsContainer.appendChild(slide);
      i++;
      slideIndex++;
      continue;
    }

    // Imagem vertical: slide individual
    reelsContainer.appendChild(buildReelSlide(reel, slideIndex));
    i++;
    slideIndex++;
  }

  setupVideoObserver();
  setupLikes();
  setupSound();
  setupDoubleTap();
  setupScroll();
}

/* ------------------------------------------------------------------
   10. VÍDEOS: pause/clique e ícone central
   ------------------------------------------------------------------ */
function setupVideoInteractions(slide) {
  const video = slide.querySelector('video');
  const pauseOverlay = slide.querySelector('.pause-overlay');
  const pauseIcon = slide.querySelector('.pause-icon');

  slide.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;

    if (video.paused) {
      video.play();
      pauseOverlay.classList.remove('visible');
    } else {
      video.pause();
      pauseOverlay.classList.add('visible');
    }
  });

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

        // Música toca imediatamente ao entrar na sessão de imagens
        if (
          entry.isIntersecting &&
          (slide.dataset.type === 'image' ||
           slide.dataset.type === 'image-paisagem' ||
           slide.dataset.type === 'image-duo')
        ) {
          musicShouldPlay = true;
          initMusic();
        }

        // Controle de vídeo apenas se houver vídeo
        if (video) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      });
    },
    { root: reelsContainer, threshold: 0.6 }
  );

  reelsContainer.querySelectorAll('.reel-slide').forEach((slide) => observer.observe(slide));
}

/* ------------------------------------------------------------------
   11. CURTIDAS (LIKE)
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
   12. BOTÃO DE SOM — controla som do vídeo e música de fundo
   ------------------------------------------------------------------ */
function setupSound() {
  reelsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.reel-sound');
    if (!btn) return;

    const slide = btn.closest('.reel-slide');
    const video = slide.querySelector('video');
    const muteIcon = btn.querySelector('.bi-volume-mute');
    const upIcon = btn.querySelector('.bi-volume-up');

    if (video) {
      // Controla som do vídeo
      video.muted = !video.muted;
      if (muteIcon && upIcon) {
        muteIcon.style.display = video.muted ? 'inline-block' : 'none';
        upIcon.style.display = video.muted ? 'none' : 'inline-block';
      }
    } else {
      // Controla música de fundo (amizade)
      if (bgMusic) {
        bgMusic.muted = !bgMusic.muted;
        if (muteIcon && upIcon) {
          muteIcon.style.display = bgMusic.muted ? 'inline-block' : 'none';
          upIcon.style.display = bgMusic.muted ? 'none' : 'inline-block';
        }
      }
    }
  });
}

/* ------------------------------------------------------------------
   13. DUPLO TOQUE → coração grande + curtida automática
   ------------------------------------------------------------------ */
let lastTap = 0;

function setupDoubleTap() {
  reelsContainer.addEventListener('touchend', (e) => {
    if (e.target.closest('button')) return;
    if (e.target.closest('.reel-media')) return;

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
  buildLockScreen();
});