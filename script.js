/* ============================================================
   ELA — script.js
   Aplicativo mobile-first: seleção de personagem → feed reels → carta final.
   
   COMO EDITAR:
   1. charsData: substitua src pelas imagens da pasta assets/img.
      Giulia (data-char="giulia") é a personagem correta.
   2. reelsData: substitua src, caption e date pelos seus arquivos.
      type: 'video' ou 'image'.
   3. Carta final: edite o conteúdo dentro de LETRA_CARTA.
   ============================================================ */

/* ------------------------------------------------------------------
   1. PERSONAGENS DA TRAVA DE ACESSO
   Giulia é a única opção correta.
   ------------------------------------------------------------------ */
const charsData = [
  { name: 'Raíssa',  char: 'raissa',  src: 'assets/img/raissa.jpeg', neon: '#8B5CF6', correct: false },
  { name: 'Matheus', char: 'matheus', src: 'assets/img/matheus.png', neon: '#EF4444', correct: false },
  { name: 'Giulia',  char: 'giulia',  src: 'assets/img/giulia.jpg',  neon: '#2563EB', correct: true },
  { name: 'Noni',    char: 'noni',    src: 'assets/img/noni',        neon: '#EC4899', correct: false },
];

/* ------------------------------------------------------------------
   2. ESTRUTURA DE DADOS DOS REELS (fácil de editar)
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
   3. TEXTO DA CARTA FINAL (edite aqui)
   ------------------------------------------------------------------ */
const LETRA_CARTA = `
  <!-- INSERIR TEXTO DA CARTA AQUI -->
  <p>Oiiii meu amor ❤️🩵💙🤍</p>
  <p>Escrevi essa carta em ligação com você em um domingo aleatório.</p>
  <p></p>
  <p>Quero te dizer primeiramente:</p>
  <p>Com todo o meu amor, eu sou extremamente feliz ao seu lado</p>
  <p class="letter-signature">Matheus Catarucci</p>
`;

/* ------------------------------------------------------------------
   4. ELEMENTOS DO DOM
   ------------------------------------------------------------------ */
const lockScreen = document.getElementById('lock-screen');
const app = document.getElementById('app');
const reelsContainer = document.getElementById('reels-container');
const gridChars = document.getElementById('grid-chars');
const lockError = document.getElementById('lock-error');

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

/* ------------------------------------------------------------------
   5. MÚSICA DE FUNDO EM LOOP
   Tenta tocar ao carregar; se o navegador bloquear (mobile),
   toca no primeiro toque do usuário.
   ------------------------------------------------------------------ */
function initMusic() {
  if (musicStarted) return;
  // Pula o primeiro segundo (espaço vazio no início da música)
  bgMusic.currentTime = 1;
  const promise = bgMusic.play();
  if (promise !== undefined) {
    promise.catch(() => {
      // Autoplay bloqueado: toca no primeiro clique do usuário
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
   6. MONTAGEM DA TRAVA — CARDS DE PERSONAGENS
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

    // Se a imagem falhar, mostra um placeholder colorido com a cor neon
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
  initMusic(); // inicia a música ao desbloquear

  // Transição de saída do lock-screen
  lockScreen.classList.add('fade-out');

  // Prepara o app para entrar (remove o hidden para poder animar)
  app.classList.remove('hidden');

  // Pequeno delay para o navegador aplicar o display antes de animar a opacidade
  requestAnimationFrame(() => {
    app.classList.add('visible');
  });

  // Após a transição de saída (500ms), esconde o lock-screen totalmente
  setTimeout(() => {
    lockScreen.classList.add('hidden');
  }, 500);

  initApp();
}

/* ------------------------------------------------------------------
   7. MONTAGEM DO FEED (REELS + CARTA FINAL)
   ------------------------------------------------------------------ */
function initApp() {
  reelsContainer.innerHTML = '';

  reelsData.forEach((reel, index) => {
    const slide = document.createElement('div');
    slide.className = 'reel-slide';
    slide.dataset.index = index;

    const media = reel.type === 'video'
      ? `<video class="reel-media" muted loop playsinline preload="metadata" src="${reel.src}"></video>
         <button type="button" class="reel-sound" data-index="${index}" aria-label="Alternar som"><i class="bi bi-volume-mute"></i><i class="bi bi-volume-up"></i></button>`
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
        <button type="button" class="like-btn" aria-label="Curtir" aria-pressed="false"><i class="bi bi-heart"></i><i class="bi bi-heart-fill"></i></button>
      </div>
    `;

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
   8. VÍDEOS: autoplay quando visível, pausa quando sai da tela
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
   9. CURTIDAS (LIKE)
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
   10. BOTÃO DE SOM (ativo por slide de vídeo)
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
   11. DUPLO TOQUE → coração grande + curtida automática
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

  reelsContainer.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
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
   12. "VOLTAR AO INÍCIO" (carta final)
   ------------------------------------------------------------------ */
function setupBackButton() {
  document.getElementById('btn-back').addEventListener('click', () => {
    reelsContainer.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------------
   13. SCROLL: atualiza barra de progresso e esconde dica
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
  // Garante que o elemento de áudio exista
  if (!document.getElementById('bg-music')) {
    const audio = document.createElement('audio');
    audio.id = 'bg-music';
    audio.loop = true;
    audio.src = 'audio/amizade.mp3';
    document.body.appendChild(audio);
  }

  buildLockScreen();
});
