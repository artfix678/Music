// ==========================================
// 1. НАСТРОЙКИ И ССЫЛКИ (ВСТАВЛЯЙ СЮДА)
// ==========================================
const ASSETS = {
  posterUrl: 'https://github.com/artfix678/Music/blob/main/taF3TN1W2DnKornVo5XVI66FhlluhUSoOhzi5TizcsvnPZuhPI7haVy4D-cWon_79-ADoSLvpMW9SS17Lj5C2UWx.jpg?raw=true',
  musicUrl: 'https://github.com/artfix678/Music/raw/refs/heads/main/Theme.mp3',
  marusyaPhotoUrl: 'https://github.com/artfix678/Music/blob/main/GSrg5Qc2iZWh81M4s18D-eUuR9YSE7sLCHkDS9u-w9vFRhmSZnVUFnYiilfJYMscE7MWjl1IKP4lG4c_6WkCxuU9.jpg?raw=true'
};

const SECRET_CODE = 'GIFT2027';
const STORAGE_KEY = 'marusya_rift_auth_v1';

// ==========================================
// 2. СОСТОЯНИЕ И ЭЛЕМЕНТЫ
// ==========================================
const state = {
  cups: 3,
  diamonds: 150,
  musicPlaying: false
};

const loadingTips = [
  'Настраиваем звёздный компас...',
  'Собираем осколки Зимнего Разлома...',
  'Готовим зимний портал...',
  'Проверяем запас чашек и алмазов...'
];

const screens = {
  auth: document.getElementById('screen-auth'),
  loading: document.getElementById('screen-loading'),
  cover: document.getElementById('screen-cover')
};

const bgMusic = document.getElementById('bg-music');
const audioToggle = document.getElementById('audio-toggle');
const passInput = document.getElementById('password-input');
const authSubmit = document.getElementById('auth-submit');
const authError = document.getElementById('auth-error');

// Автоматическая загрузка постера и музыки из ASSETS
function applyAssets() {
  const coverBg = document.getElementById('cover-bg');
  const desktopBackdrop = document.getElementById('desktop-backdrop');

  if (ASSETS.posterUrl && !ASSETS.posterUrl.startsWith('ВСТАВЬ_')) {
    if (coverBg) coverBg.style.backgroundImage = `url('${ASSETS.posterUrl}')`;
    if (desktopBackdrop) desktopBackdrop.style.backgroundImage = `url('${ASSETS.posterUrl}')`;
  }

  if (ASSETS.musicUrl && !ASSETS.musicUrl.startsWith('ВСТАВЬ_') && bgMusic) {
    bgMusic.src = ASSETS.musicUrl;
  }
}

// Создание фоновых магических искр и снежинок
function initParticles() {
  const layer = document.getElementById('particles-layer');
  if (!layer) return;

  for (let i = 0; i < 24; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 7 + 6}s`;
    p.style.animationDelay = `${Math.random() * 6}s`;
    layer.appendChild(p);
  }
}

// Переключение экранов
function showScreen(name) {
  Object.values(screens).forEach(s => {
    if (s) s.classList.remove('active');
  });
  if (screens[name]) screens[name].classList.add('active');
}

// Плавное включение музыки (fade-in)
function startMusicWithFade() {
  if (!bgMusic || !bgMusic.src) return;
  audioToggle.classList.remove('hidden');
  bgMusic.volume = 0;
  const playPromise = bgMusic.play();

  if (playPromise !== undefined) {
    playPromise.then(() => {
      state.musicPlaying = true;
      audioToggle.textContent = '🔊';
      let vol = 0;
      const fadeInterval = setInterval(() => {
        if (vol < 0.55) {
          vol = Math.min(0.55, vol + 0.05);
          bgMusic.volume = vol;
        } else {
          clearInterval(fadeInterval);
        }
      }, 200);
    }).catch(() => {
      state.musicPlaying = false;
      audioToggle.textContent = '🔇';
    });
  }
}

// Кнопка вкл/выкл звука
if (audioToggle) {
  audioToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.volume = 0.55;
      bgMusic.play();
      audioToggle.textContent = '🔊';
    } else {
      bgMusic.pause();
      audioToggle.textContent = '🔇';
    }
  });
}

// Экран загрузки (0% -> 100%)
function runLoadingSequence() {
  showScreen('loading');
  const fill = document.getElementById('progress-fill');
  const percentEl = document.getElementById('progress-percent');
  const tipEl = document.getElementById('loading-tip');

  let progress = 0;
  const timer = setInterval(() => {
    progress += 2;
    if (progress > 100) progress = 100;

    fill.style.width = `${progress}%`;
    percentEl.textContent = `${progress}%`;

    const tipIndex = Math.min(
      loadingTips.length - 1,
      Math.floor((progress / 100) * loadingTips.length)
    );
    tipEl.textContent = loadingTips[tipIndex];

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => showScreen('cover'), 450);
    }
  }, 55);
}

// Проверка пароля
function handleAuth() {
  const val = passInput.value.trim().toUpperCase();
  if (val === SECRET_CODE) {
    localStorage.setItem(STORAGE_KEY, 'unlocked');
    authError.classList.add('hidden');
    startMusicWithFade();
    runLoadingSequence();
  } else {
    authError.classList.remove('hidden');
    authError.style.animation = 'none';
    void authError.offsetWidth;
    authError.style.animation = 'shakeError 0.35s ease';
  }
}

if (authSubmit) {
  authSubmit.addEventListener('click', handleAuth);
}
if (passInput) {
  passInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleAuth();
  });
}

// ==========================================
// 3. ДОСЬЕ МАРУСИ
// ==========================================
function initMarusyaDossier() {
  const appContainer = document.getElementById('app-container');
  const startBtn = document.getElementById('start-game-btn');
  if (!appContainer || !startBtn) return;

  const dossierSection = document.createElement('section');
  dossierSection.id = 'screen-dossier';
  dossierSection.className = 'screen';

  const photoSrc = (ASSETS.marusyaPhotoUrl && !ASSETS.marusyaPhotoUrl.startsWith('ВСТАВЬ_'))
    ? ASSETS.marusyaPhotoUrl
    : '';

  dossierSection.innerHTML = `
    <div class="dossier-card">
      <div class="dossier-header">
        <span class="dossier-stamp">Архив Межмирья • Личное дело №01</span>
        <h2 class="dossier-title">Маруся Маянцева</h2>
      </div>

      <div class="dossier-photo-frame">
        <img src="${photoSrc}" alt="Маруся Маянцева" class="dossier-photo" />
      </div>

      <div class="dossier-info-list">
        <div class="dossier-row">
          <span class="dossier-label">Дата рождения:</span>
          <span class="dossier-value">17 февраля (Водолей ♒)</span>
        </div>
        <div class="dossier-row">
          <span class="dossier-label">Статус:</span>
          <span class="dossier-value">Ученица • Избранная Разлома</span>
        </div>
        <div class="dossier-row">
          <span class="dossier-label">Главная черта:</span>
          <span class="dossier-value">Непоколебимая интуиция ✨</span>
        </div>
        <div class="dossier-row">
          <span class="dossier-label">Особая способность:</span>
          <span class="dossier-value">Подчинять миры своим правилам</span>
        </div>
      </div>

      <div class="dossier-bio">
        <strong>Досье Архитектора:</strong> Днём — обычная ученица, мечтающая выспаться зимним утром. Но стоит появиться разлому между мирами, как именно ей суждено собрать <strong>5 Кристаллов Небесного Щита</strong> и занять трон Императрицы.
      </div>

      <button id="dossier-continue-btn" class="btn-primary">
        Принять судьбу ❄️
      </button>
    </div>
  `;

  appContainer.appendChild(dossierSection);
  screens.dossier = dossierSection;

  startBtn.addEventListener('click', () => {
    if (bgMusic && bgMusic.paused) startMusicWithFade();

    if (state.cups > 0) {
      state.cups -= 1;
      const cupsEl = document.getElementById('cups-count');
      if (cupsEl) {
        cupsEl.textContent = state.cups;
        cupsEl.parentElement.classList.remove('pulse-spend');
        void cupsEl.offsetWidth;
        cupsEl.parentElement.classList.add('pulse-spend');
      }
    }

    setTimeout(() => {
      showScreen('dossier');
    }, 350);
  });

  const continueBtn = document.getElementById('dossier-continue-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', (e) => {
      e.target.textContent = 'Портал настраивается... ✨';
    });
  }
}

// ==========================================
// 4. ЗАПУСК ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  applyAssets();
  initParticles();
  initMarusyaDossier();

  if (localStorage.getItem(STORAGE_KEY) === 'unlocked') {
    showScreen('cover');
    if (audioToggle) {
      audioToggle.classList.remove('hidden');
      audioToggle.textContent = '🔇';
    }
  }
});

// ==========================================
// КРЕСТИК ВЫХОДА В МЕНЮ (ВСТАВИТЬ В КОНЕЦ JS)
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const dossierScreen = document.getElementById('screen-dossier');
    if (!dossierScreen || dossierScreen.querySelector('.close-to-menu-btn')) return;

    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-to-menu-btn';
    closeBtn.setAttribute('aria-label', 'Выйти в меню');
    closeBtn.textContent = '✕';

    closeBtn.addEventListener('click', () => {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      const coverScreen = document.getElementById('screen-cover');
      if (coverScreen) coverScreen.classList.add('active');
    });

    dossierScreen.appendChild(closeBtn);
  }, 50);
});

// ==========================================
// ЭКРАН ДИСКЛЕЙМЕРА ПОСЛЕ ВХОДА (В КОНЕЦ JS)
// ==========================================
(function setupDisclaimerScreen() {
  const appContainer = document.getElementById('app-container');
  const loadingScreen = document.getElementById('screen-loading');
  const coverScreen = document.getElementById('screen-cover');
  if (!appContainer || !loadingScreen || !coverScreen) return;

  // Создаём экран дисклеймера
  const disclaimerSection = document.createElement('section');
  disclaimerSection.id = 'screen-disclaimer';
  disclaimerSection.className = 'screen';

  disclaimerSection.innerHTML = `
    <div class="disclaimer-card">
      <div class="disclaimer-icon">✨</div>
      <h2 class="disclaimer-title">Дисклеймер</h2>
      <div class="disclaimer-divider"></div>
      <p class="disclaimer-text">
        Эта история создана специально для <strong>Маруси</strong> в единственном экземпляре к Новому 2027 году. Все миры, разломы и совпадения здесь подчиняются только магии праздника и твоим выборам.
      </p>
      <p class="disclaimer-note">
        <strong>Важно:</strong> в процессе прохождения игра попросит тебя открыть физические подарки из коробки. Не открывай свёртки раньше времени! 🎁
      </p>
      <button id="disclaimer-accept-btn" class="btn-primary">
        Понятно, открыть обложку ❄️
      </button>
    </div>
  `;

  appContainer.appendChild(disclaimerSection);

  // Отслеживаем момент, когда загрузка завершилась и открывается обложка,
  // чтобы мягко перехватить первый переход и показать дисклеймер
  let disclaimerShown = false;
  const observer = new MutationObserver(() => {
    if (!disclaimerShown && coverScreen.classList.contains('active')) {
      disclaimerShown = true;
      coverScreen.classList.remove('active');
      disclaimerSection.classList.add('active');
    }
  });

  observer.observe(coverScreen, { attributes: true, attributeFilter: ['class'] });

  // Кнопка перехода с дисклеймера на обложку
  document.getElementById('disclaimer-accept-btn').addEventListener('click', () => {
    disclaimerSection.classList.remove('active');
    coverScreen.classList.add('active');
  });
})();


// ==========================================
// ПЛАВНАЯ СМЕНА МУЗЫКИ НА ОБЛОЖКЕ (В КОНЕЦ JS)
// ==========================================
(function setupCoverMusicCrossfade() {
  // ВСТАВЬ СЮДА ПРЯМУЮ RAW-ССЫЛКУ НА ВТОРУЮ МУЗЫКУ ДЛЯ ОБЛОЖКИ:
  const COVER_MUSIC_URL = 'ВСТАВЬ_СЮДА_ПРЯМУЮ_ССЫЛКУ_НА_МУЗЫКУ_ОБЛОЖКИ';

  const bgMusic = document.getElementById('bg-music');
  const coverScreen = document.getElementById('screen-cover');
  const audioToggle = document.getElementById('audio-toggle');
  if (!bgMusic || !coverScreen || !COVER_MUSIC_URL || COVER_MUSIC_URL.startsWith('ВСТАВЬ_')) return;

  let trackSwitched = false;

  function crossfadeToCoverMusic() {
    if (trackSwitched) return;
    trackSwitched = true;

    const wasMuted = bgMusic.paused;
    const targetVolume = 0.55;

    // 1. Плавное затухание первой музыки (fade-out)
    let currentVol = bgMusic.volume;
    const fadeOut = setInterval(() => {
      if (!wasMuted && currentVol > 0.05) {
        currentVol = Math.max(0, currentVol - 0.05);
        bgMusic.volume = currentVol;
      } else {
        clearInterval(fadeOut);
        bgMusic.pause();

        // 2. Подменяем трек на музыку обложки
        bgMusic.src = COVER_MUSIC_URL;
        bgMusic.loop = true;
        bgMusic.volume = 0;

        if (!wasMuted) {
          const playPromise = bgMusic.play();
          if (playPromise !== undefined) {
            playPromise.then(() => {
              if (audioToggle) audioToggle.textContent = '🔊';
              // 3. Плавное нарастание новой музыки (fade-in)
              let inVol = 0;
              const fadeIn = setInterval(() => {
                if (inVol < targetVolume) {
                  inVol = Math.min(targetVolume, inVol + 0.05);
                  bgMusic.volume = inVol;
                } else {
                  clearInterval(fadeIn);
                }
              }, 160);
            }).catch(() => {
              if (audioToggle) audioToggle.textContent = '🔇';
            });
          }
        }
      }
    }, 120);
  }

  // Срабатывает ровно в тот момент, когда экран обложки становится активным
  const coverObserver = new MutationObserver(() => {
    if (coverScreen.classList.contains('active')) {
      crossfadeToCoverMusic();
    }
  });

  coverObserver.observe(coverScreen, { attributes: true, attributeFilter: ['class'] });
})();

// ==========================================
// ПОЛНОЕ ОТКЛЮЧЕНИЕ ДОСЬЕ (ВСТАВИТЬ В КОНЕЦ JS)
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    // 1. Удаляем сам экран досье со страницы
    const dossierScreen = document.getElementById('screen-dossier');
    if (dossierScreen) {
      dossierScreen.remove();
    }

    // 2. Переопределяем кнопку "ИГРАТЬ", чтобы она оставляла на обложке (до добавления 1-й сцены)
    const startBtn = document.getElementById('start-game-btn');
    if (startBtn) {
      const cleanStartBtn = startBtn.cloneNode(true);
      startBtn.parentNode.replaceChild(cleanStartBtn, startBtn);

      cleanStartBtn.addEventListener('click', () => {
        if (typeof bgMusic !== 'undefined' && bgMusic && bgMusic.paused && typeof startMusicWithFade === 'function') {
          startMusicWithFade();
        }

        if (typeof state !== 'undefined' && state.cups > 0) {
          state.cups -= 1;
          const cupsEl = document.getElementById('cups-count');
          if (cupsEl) {
            cupsEl.textContent = state.cups;
            cupsEl.parentElement.classList.remove('pulse-spend');
            void cupsEl.offsetWidth;
            cupsEl.parentElement.classList.add('pulse-spend');
          }
        }

        // Остаёмся на обложке и показываем статус готовности к 1-й серии
        const coverScreen = document.getElementById('screen-cover');
        if (coverScreen) coverScreen.classList.add('active');
        cleanStartBtn.innerHTML = 'ЗАПУСК 1-Й СЕРИИ... ✨';
      });
    }
  }, 150);
});

// ==========================================
// ГАРАНТИРОВАННЫЙ ЗАПУСК МУЗЫКИ МЕНЮ ПОСЛЕ ДИСКЛЕЙМЕРА (В КОНЕЦ JS)
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    // ВСТАВЬ СЮДА ПРЯМУЮ RAW-ССЫЛКУ НА МУЗЫКУ МЕНЮ:
    const MENU_MUSIC_URL = 'ВСТАВЬ_СЮДА_ПРЯМУЮ_ССЫЛКУ_НА_МУЗЫКУ_МЕНЮ';

    const acceptBtn = document.getElementById('disclaimer-accept-btn');
    const bgMusic = document.getElementById('bg-music');
    const audioToggle = document.getElementById('audio-toggle');

    if (!acceptBtn || !bgMusic) return;

    // Вешаем прямой обработчик на клик по кнопке дисклеймера
    acceptBtn.addEventListener('click', () => {
      if (MENU_MUSIC_URL && !MENU_MUSIC_URL.startsWith('ВСТАВЬ_')) {
        bgMusic.pause();
        bgMusic.src = MENU_MUSIC_URL;
        bgMusic.loop = true;
      }

      bgMusic.volume = 0;
      const playPromise = bgMusic.play();

      if (playPromise !== undefined) {
        playPromise.then(() => {
          if (audioToggle) {
            audioToggle.classList.remove('hidden');
            audioToggle.textContent = '🔊';
          }
          // Плавное нарастание громкости музыки меню
          let vol = 0;
          const fadeIn = setInterval(() => {
            if (vol < 0.6) {
              vol = Math.min(0.6, vol + 0.05);
              bgMusic.volume = vol;
            } else {
              clearInterval(fadeIn);
            }
          }, 150);
        }).catch(() => {
          if (audioToggle) audioToggle.textContent = '🔇';
        });
      }
    }, true);
  }, 200);
});

// ==========================================
// ЖЕЛЕЗНЫЙ ЗАПУСК: ДИСКЛЕЙМЕР -> МУЗЫКА МЕНЮ + ОБЪЁМНЫЙ 3D-КРИОКУЛ -> ПОСТЕР
// ==========================================
(function bootVolumetricCryoLoader() {
  // 1. ВСТАВЬ СЮДА СВОИ ПРЯМЫЕ RAW-ССЫЛКИ С GITHUB:
  const MY_CRYOCULUS_URL = 'https://raw.githubusercontent.com/artfix678/Music/ef45f7ddee307ac408b36d0241d84d65c54ffd6b/%D0%9F%D1%80%D0%B5%D0%B4%D0%BC%D0%B5%D1%82_%D0%9A%D1%80%D0%B8%D0%BE%D0%BA%D1%83%D0%BB.png';
  const MY_MENU_MUSIC_URL = 'ВСТАВЬ_СЮДА_ПРЯМУЮ_ССЫЛКУ_НА_МУЗЫКУ_МЕНЮ_MP3';

  function initFlow() {
    const appContainer = document.getElementById('app-container');
    const disclaimerScreen = document.getElementById('screen-disclaimer');
    const coverScreen = document.getElementById('screen-cover');
    const acceptBtn = document.getElementById('disclaimer-accept-btn');
    const bgMusic = document.getElementById('bg-music');
    const audioToggle = document.getElementById('audio-toggle');

    if (!appContainer || !disclaimerScreen || !coverScreen || !acceptBtn) return;

    // Удаляем любые старые экраны загрузки Криокула/снежинки, чтобы не было дублей
    const oldScreen = document.getElementById('screen-cryo-loading') || document.getElementById('screen-cryo-loader');
    if (oldScreen) oldScreen.remove();

    // Определяем источник картинки (твоя ссылка или встроенный SVG на случай если ссылка не вписана)
    const hasCustomUrl = MY_CRYOCULUS_URL && !MY_CRYOCULUS_URL.startsWith('ВСТАВЬ_');
    const fallbackSvg = `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg viewBox="0 0 200 200" xmlns="http://w3.org">
        <defs>
          <radialGradient id="g" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="#8cf0ff"/>
            <stop offset="80%" stop-color="#1e9cf0"/>
            <stop offset="100%" stop-color="#0b5394"/>
          </radialGradient>
        </defs>
        <polygon points="108,76 125,24 146,64 132,92" fill="#8ae8ff"/>
        <polygon points="130,105 176,78 154,126 122,124" fill="#3bb8ff"/>
        <polygon points="66,110 24,88 44,132 78,128" fill="#8ae8ff"/>
        <circle cx="98" cy="102" r="38" fill="url(#g)" stroke="#e0fcff" stroke-width="2.5"/>
        <g stroke="#ffffff" stroke-width="3" stroke-linecap="round">
          <line x1="98" y1="74" x2="98" y2="130"/>
          <line x1="74" y1="88" x2="122" y2="116"/>
          <line x1="122" y1="88" x2="74" y2="116"/>
        </g>
      </svg>
    `)}`;
    const finalImgSrc = hasCustomUrl ? MY_CRYOCULUS_URL : fallbackSvg;

    // Генерируем 24 плотных объёмных слоя глубины (литая толщина без расслоения)
    const totalLayers = 24;
    let slicesHtml = '';
    for (let i = 0; i < totalLayers; i++) {
      const z = ((i - totalLayers / 2) * 0.45).toFixed(2);
      const brightness = (0.38 + (i / totalLayers) * 0.72).toFixed(2);
      const shadow = i === totalLayers - 1
        ? 'drop-shadow(0 0 14px rgba(124, 232, 255, 0.95))'
        : (i === 0 ? 'drop-shadow(0 8px 14px rgba(0, 8, 25, 0.95))' : '');

      slicesHtml += `
        <div class="cryo-3d-slice" style="transform: translateZ(${z}px); filter: brightness(${brightness}) ${shadow};">
          <img src="${finalImgSrc}" alt="Криокул" />
        </div>
      `;
    }
    slicesHtml += `<div class="cryo-specular-sheen"></div>`;

    // Создаём экран загрузки
    const loaderScreen = document.createElement('section');
    loaderScreen.id = 'screen-cryo-loader';
    loaderScreen.className = 'screen';
    loaderScreen.innerHTML = `
      <div class="loading-box">
        <div class="cryo-3d-stage">
          <div class="cryo-3d-glow"></div>
          <div class="cryo-3d-object">
            ${slicesHtml}
          </div>
          <div class="cryo-orbit-ring">
            <div class="orbit-gem"></div>
            <div class="orbit-gem"></div>
            <div class="orbit-gem"></div>
            <div class="orbit-gem"></div>
          </div>
        </div>

        <h2 class="cryo-loader-heading">Резонанс Криокула...</h2>
        <p id="cryo-loader-hint" class="cryo-loader-hint">Пробуждаем энергию Зимнего Разлома...</p>

        <div class="progress-bar-wrap">
          <div id="cryo-loader-fill" class="progress-fill"></div>
        </div>
        <div id="cryo-loader-percent" class="progress-percent">0%</div>
      </div>
    `;
    appContainer.appendChild(loaderScreen);

    // Перехватываем кнопку на дисклеймере
    const freshBtn = acceptBtn.cloneNode(true);
    acceptBtn.parentNode.replaceChild(freshBtn, acceptBtn);

    freshBtn.addEventListener('click', () => {
      // 1. Включаем музыку меню
      if (bgMusic) {
        if (MY_MENU_MUSIC_URL && !MY_MENU_MUSIC_URL.startsWith('ВСТАВЬ_')) {
          bgMusic.pause();
          bgMusic.src = MY_MENU_MUSIC_URL;
          bgMusic.loop = true;
        }
        bgMusic.volume = 0;
        const p = bgMusic.play();
        if (p !== undefined) {
          p.then(() => {
            if (audioToggle) {
              audioToggle.classList.remove('hidden');
              audioToggle.textContent = '🔊';
            }
            let vol = 0;
            const fade = setInterval(() => {
              if (vol < 0.6) {
                vol = Math.min(0.6, vol + 0.05);
                bgMusic.volume = vol;
              } else {
                clearInterval(fade);
              }
            }, 150);
          }).catch(() => {});
        }
      }

      // 2. Показываем экран с объёмным 3D-Криокулом
      disclaimerScreen.classList.remove('active');
      loaderScreen.classList.add('active');

      const fill = document.getElementById('cryo-loader-fill');
      const percentEl = document.getElementById('cryo-loader-percent');
      const hintEl = document.getElementById('cryo-loader-hint');
      const hints = [
        'Пробуждаем энергию Зимнего Разлома...',
        'Синхронизируем Кристалл Небесного Щита...',
        'Загружаем постер и мир истории...',
        'Готово, Маруся!'
      ];

      let progress = 0;
      const timer = setInterval(() => {
        progress += 2;
        if (progress > 100) progress = 100;

        if (fill) fill.style.width = `${progress}%`;
        if (percentEl) percentEl.textContent = `${progress}%`;
        if (hintEl) {
          const idx = Math.min(hints.length - 1, Math.floor((progress / 100) * hints.length));
          hintEl.textContent = hints[idx];
        }

        if (progress >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            loaderScreen.classList.remove('active');
            coverScreen.classList.add('active');
          }, 400);
        }
      }, 60);
    });
  }

  if (document.readyState === 'complete') {
    setTimeout(initFlow, 300);
  } else {
    window.addEventListener('load', () => setTimeout(initFlow, 300));
  }
})();

// ==========================================
// КАРТОЧКА РЕКОМЕНДАЦИИ ПРИ ЗАПУСКЕ 1-Й СЕРИИ (В КОНЕЦ JS)
// ==========================================
(function setupEpisode1Recommendation() {
  function initEp1Intro() {
    const appContainer = document.getElementById('app-container');
    const coverScreen = document.getElementById('screen-cover');
    const startBtn = document.getElementById('start-game-btn');
    const bgMusic = document.getElementById('bg-music');
    const audioToggle = document.getElementById('audio-toggle');

    if (!appContainer || !coverScreen || !startBtn) return;

    // Удаляем старый экран, если скрипт запускается повторно
    const existing = document.getElementById('screen-ep1-intro');
    if (existing) existing.remove();

    // Создаём экран рекомендации перед 1-й серией
    const ep1IntroScreen = document.createElement('section');
    ep1IntroScreen.id = 'screen-ep1-intro';
    ep1IntroScreen.className = 'screen';
    ep1IntroScreen.innerHTML = `
      <div class="ep1-intro-card">
        <span class="ep1-badge">Серия 1 • Начало пути</span>
        <div class="ep1-headphones">🎧</div>
        <h2 class="ep1-intro-title">Перед тем как войти в разлом...</h2>

        <div class="ep1-tip-box">
          <strong>Совет для полного погружения:</strong><br/>
          Обязательно включи звук или надень наушники — музыка и атмосфера помогут глубже прочувствовать эту историю.
        </div>

        <p class="ep1-author-note">
          Не суди работу строго — этот мир собирался вручную с теплом и новогодним настроением специально для тебя. Приятного прохождения! ✨
        </p>

        <button id="ep1-start-story-btn" class="btn-primary">
          Войти в Межмирье ❄️
        </button>
      </div>
    `;
    appContainer.appendChild(ep1IntroScreen);

    // Перехватываем кнопку "ИГРАТЬ 1 ☕" на обложке
    const freshStartBtn = startBtn.cloneNode(true);
    startBtn.parentNode.replaceChild(freshStartBtn, startBtn);

    freshStartBtn.addEventListener('click', () => {
      // Если музыка была на паузе — включаем её
      if (bgMusic && bgMusic.paused) {
        bgMusic.volume = 0.55;
        bgMusic.play().then(() => {
          if (audioToggle) {
            audioToggle.classList.remove('hidden');
            audioToggle.textContent = '🔊';
          }
        }).catch(() => {});
      }

      // Списываем 1 чашку с анимацией
      if (typeof state !== 'undefined' && state.cups > 0) {
        state.cups -= 1;
        const cupsEl = document.getElementById('cups-count');
        if (cupsEl) {
          cupsEl.textContent = state.cups;
          cupsEl.parentElement.classList.remove('pulse-spend');
          void cupsEl.offsetWidth;
          cupsEl.parentElement.classList.add('pulse-spend');
        }
      }

      // Плавно переходим с обложки на карточку-рекомендацию
      setTimeout(() => {
        coverScreen.classList.remove('active');
        ep1IntroScreen.classList.add('active');
      }, 300);
    });

    // Кнопка «Войти в Межмирье ❄️» обрабатывается движком Акта 1
    // (initAct1GameEngine), который переключает экран на #screen-game.
  }

  if (document.readyState === 'complete') {
    setTimeout(initEp1Intro, 400);
  } else {
    window.addEventListener('load', () => setTimeout(initEp1Intro, 400));
  }
})();

// ==========================================
// АВТОСОХРАНЕНИЕ ПРОГРЕССА (ВХОД С ТЕКУЩЕГО МОМЕНТА)
// ==========================================
(function setupAutoSaveAndResume() {
  const SAVE_KEY = 'marusya_vn_autosave_v1';

  function saveCurrentProgress() {
    // Не сохраняем экраны загрузки и ввода пароля
    const activeScreen = document.querySelector('.screen.active');
    if (!activeScreen) return;
    const screenId = activeScreen.id;
    if (screenId === 'screen-auth' || screenId === 'screen-loading' || screenId === 'screen-cryo-loader') {
      return;
    }

    const bgMusic = document.getElementById('bg-music');
    const vnBg = document.getElementById('vn-bg');
    const cupsEl = document.getElementById('cups-count');
    const diamondsEl = document.getElementById('diamonds-count');

    const snapshot = {
      screenId: screenId,
      musicSrc: bgMusic ? bgMusic.src : '',
      vnBgStyle: vnBg ? vnBg.getAttribute('style') : '',
      cups: cupsEl ? cupsEl.textContent : '3',
      diamonds: diamondsEl ? diamondsEl.textContent : '150',
      timestamp: Date.now()
    };

    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot));
    } catch (e) {}
  }

  function restoreSavedProgress() {
    let raw = null;
    try {
      raw = localStorage.getItem(SAVE_KEY);
    } catch (e) {}

    if (!raw) return;

    let data = null;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return;
    }

    if (!data || !data.screenId) return;

    const targetScreen = document.getElementById(data.screenId);
    if (!targetScreen) return;

    // 1. Переключаем на сохранённый экран
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    targetScreen.classList.add('active');

    // 2. Восстанавливаем фон игровой сцены (если она была открыта)
    const vnBg = document.getElementById('vn-bg');
    if (vnBg && data.vnBgStyle) {
      vnBg.setAttribute('style', data.vnBgStyle);
    }

    // 3. Восстанавливаем счётчики чашек и алмазов
    const cupsEl = document.getElementById('cups-count');
    const diamondsEl = document.getElementById('diamonds-count');
    const vnDiamondsEl = document.getElementById('vn-diamonds-count');
    if (cupsEl && data.cups) cupsEl.textContent = data.cups;
    if (diamondsEl && data.diamonds) diamondsEl.textContent = data.diamonds;
    if (vnDiamondsEl && data.diamonds) vnDiamondsEl.textContent = data.diamonds;

    // 4. Подготавливаем музыку того экрана, где она остановилась
    const bgMusic = document.getElementById('bg-music');
    const audioToggle = document.getElementById('audio-toggle');
    if (bgMusic && data.musicSrc) {
      bgMusic.src = data.musicSrc;
      bgMusic.loop = true;
      bgMusic.volume = 0.55;

      if (audioToggle) {
        audioToggle.classList.remove('hidden');
        audioToggle.textContent = '🔇';
      }

      // Мобильный браузер разрешит включить звук при первом касании экрана
      const resumeAudioOnTouch = () => {
        if (bgMusic.paused) {
          bgMusic.play().then(() => {
            if (audioToggle) audioToggle.textContent = '🔊';
          }).catch(() => {});
        }
        document.removeEventListener('click', resumeAudioOnTouch);
        document.removeEventListener('touchstart', resumeAudioOnTouch);
      };

      document.addEventListener('click', resumeAudioOnTouch, { once: true });
      document.addEventListener('touchstart', resumeAudioOnTouch, { once: true });
    }
  }

  // Запускаем восстановление после инициализации всех экранов
  window.addEventListener('load', () => {
    setTimeout(() => {
      restoreSavedProgress();
      // Автоматически сохраняем прогресс каждые 800 мс
      setInterval(saveCurrentProgress, 800);
    }, 650);
  });

  // Секретная функция для тебя: вызов resetMarusyaSave() в консоли сбросит всё в самое начало
  window.resetMarusyaSave = function () {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem('marusya_rift_auth_v1');
    location.reload();
  };
})();

// ==========================================
// ЖЕЛЕЗНЫЙ КРЕСТИК И МЕНЮ ПАУЗЫ ВО ВСЕХ СЦЕНАХ (В КОНЕЦ JS)
// ==========================================
(function setupGlobalPauseSystem() {
  function initPauseSystem() {
    const appContainer = document.getElementById('app-container');
    if (!appContainer) return;

    // Удаляем старую кнопку и меню, если скрипт запускался повторно
    const oldBtn = document.getElementById('global-pause-btn');
    const oldOverlay = document.getElementById('pause-menu-overlay');
    if (oldBtn) oldBtn.remove();
    if (oldOverlay) oldOverlay.remove();

    // 1. Создаём единую кнопку крестика справа сверху в #app-container
    const pauseBtn = document.createElement('button');
    pauseBtn.id = 'global-pause-btn';
    pauseBtn.className = 'hidden';
    pauseBtn.setAttribute('aria-label', 'Меню паузы');
    pauseBtn.textContent = '✕';
    appContainer.appendChild(pauseBtn);

    // 2. Создаём модальное окно паузы (Главное меню паузы + Настройки)
    const overlay = document.createElement('div');
    overlay.id = 'pause-menu-overlay';
    overlay.innerHTML = `
      <div class="pause-modal">
        <!-- Основной экран паузы -->
        <div id="pause-main-view">
          <h3 class="pause-title">Пауза</h3>
          <p class="pause-subtitle">Прогресс сохраняется автоматически ✨</p>

          <div class="pause-btn-list">
            <button id="pm-resume-btn" class="pause-action-btn primary">Продолжить</button>
            <button id="pm-settings-btn" class="pause-action-btn">Настройки ⚙️</button>
            <button id="pm-to-cover-btn" class="pause-action-btn">В главное меню 🏠</button>
            <button id="pm-reset-btn" class="pause-action-btn danger">Начать историю заново</button>
          </div>
        </div>

        <!-- Экран настроек -->
        <div id="pause-settings-view" class="hidden">
          <h3 class="pause-title">Настройки</h3>
          <p class="pause-subtitle">Звук и атмосфера игры</p>

          <div class="pause-settings-box">
            <div class="setting-row">
              <div class="setting-label">
                <span>Громкость музыки</span>
                <span id="pm-vol-value">60%</span>
              </div>
              <input type="range" id="pm-vol-slider" class="volume-slider" min="0" max="100" value="60" />
            </div>

            <div class="setting-row">
              <button id="pm-mute-toggle" class="pause-action-btn" style="padding: 10px;">
                Звук: Включён 🔊
              </button>
            </div>
          </div>

          <button id="pm-back-btn" class="pause-action-btn primary">Назад</button>
        </div>
      </div>
    `;
    appContainer.appendChild(overlay);

    const bgMusic = document.getElementById('bg-music');
    const audioToggle = document.getElementById('audio-toggle');
    const mainView = document.getElementById('pause-main-view');
    const settingsView = document.getElementById('pause-settings-view');
    const volSlider = document.getElementById('pm-vol-slider');
    const volValue = document.getElementById('pm-vol-value');
    const muteToggle = document.getElementById('pm-mute-toggle');

    // Экраны, где крестик НЕ показывается (вход, загрузки, дисклеймер, сама обложка)
    const noPauseScreens = [
      'screen-auth',
      'screen-loading',
      'screen-disclaimer',
      'screen-cryo-loading',
      'screen-cryo-loader',
      'screen-cover',
      'screen-game'
    ];

    // Следим за активным экраном: как только открыта любая сцена — крестик железно виден
    function syncPauseBtnVisibility() {
      const active = document.querySelector('.screen.active');
      if (!active || noPauseScreens.includes(active.id)) {
        pauseBtn.classList.add('hidden');
      } else {
        pauseBtn.classList.remove('hidden');
      }
    }

    setInterval(syncPauseBtnVisibility, 250);
    syncPauseBtnVisibility();

    // Открытие меню паузы
    pauseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mainView.classList.remove('hidden');
      settingsView.classList.add('hidden');

      if (bgMusic) {
        const currentPercent = Math.round(bgMusic.volume * 100);
        volSlider.value = currentPercent;
        volValue.textContent = `${currentPercent}%`;
        muteToggle.textContent = bgMusic.paused ? 'Звук: Выключен 🔇' : 'Звук: Включён 🔊';
      }

      overlay.classList.add('active');
    });

    // Кнопка "Продолжить"
    document.getElementById('pm-resume-btn').addEventListener('click', () => {
      overlay.classList.remove('active');
    });

    // Кнопка "Настройки"
    document.getElementById('pm-settings-btn').addEventListener('click', () => {
      mainView.classList.add('hidden');
      settingsView.classList.remove('hidden');
    });

    // Кнопка "Назад" из настроек
    document.getElementById('pm-back-btn').addEventListener('click', () => {
      settingsView.classList.add('hidden');
      mainView.classList.remove('hidden');
    });

    // Ползунок громкости
    volSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      volValue.textContent = `${val}%`;
      if (bgMusic) {
        bgMusic.volume = val / 100;
        if (val > 0 && bgMusic.paused) {
          bgMusic.play().catch(() => {});
          if (audioToggle) audioToggle.textContent = '🔊';
          muteToggle.textContent = 'Звук: Включён 🔊';
        }
      }
    });

    // Кнопка вкл/выкл звука в настройках
    muteToggle.addEventListener('click', () => {
      if (!bgMusic) return;
      if (bgMusic.paused) {
        if (bgMusic.volume === 0) bgMusic.volume = 0.6;
        bgMusic.play().catch(() => {});
        muteToggle.textContent = 'Звук: Включён 🔊';
        if (audioToggle) audioToggle.textContent = '🔊';
      } else {
        bgMusic.pause();
        muteToggle.textContent = 'Звук: Выключен 🔇';
        if (audioToggle) audioToggle.textContent = '🔇';
      }
    });

    // Кнопка "В главное меню" (на обложку)
    document.getElementById('pm-to-cover-btn').addEventListener('click', () => {
      overlay.classList.remove('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      const coverScreen = document.getElementById('screen-cover');
      if (coverScreen) coverScreen.classList.add('active');
    });

    // Кнопка "Начать историю заново"
    document.getElementById('pm-reset-btn').addEventListener('click', () => {
      if (confirm('Сбросить прогресс и вернуться в самое начало?')) {
        try {
          localStorage.removeItem('marusya_vn_autosave_v1');
        } catch (e) {}
        overlay.classList.remove('active');
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const coverScreen = document.getElementById('screen-cover');
        if (coverScreen) coverScreen.classList.add('active');
      }
    });
  }

  if (document.readyState === 'complete') {
    setTimeout(initPauseSystem, 800);
  } else {
    window.addEventListener('load', () => setTimeout(initPauseSystem, 800));
  }
})();

// ==========================================
// 5. ИГРОВОЙ СЦЕНАРИЙ АКТА 1 И УПРАВЛЕНИЕ МУЗЫКОЙ
// ==========================================
const ACT1_ASSETS = {
  nightRoomBg: 'https://github.com/artfix678/Music/blob/main/1796496892686.jpg?raw=true',
  tiredMarusyaSprite: 'https://github.com/artfix678/Music/blob/main/1796499931045.png?raw=true',
  morningRoomBg: 'https://github.com/artfix678/Music/blob/main/1796501078365.jpg?raw=true',
  frightenedMarusyaSprite: 'https://github.com/artfix678/Music/blob/main/1796500064655-Photoroom.png?raw=true',
  nightmareVideoUrl: '', // Пустая строка для видео кошмара (позже можно подставить mp4)
  act1MusicUrl: "https://github.com/artfix678/Music/raw/refs/heads/main/Sorush's%20Purity.mp3"
};

const act1ScriptLines = [
  {
    speaker: 'Автор',
    text: 'Вы сидите и готовитесь к экзаменам уже несколько часов подряд. Буквы в конспектах начинают расплываться, а в голове стоит тяжёлый гул от бесконечного потока информации.',
    bg: ACT1_ASSETS.nightRoomBg,
    sprite: ACT1_ASSETS.tiredMarusyaSprite,
    action: 'normal'
  },
  {
    speaker: 'Автор',
    text: 'Вы чувствуете глубокую, накатывающую усталость, которая буквально сковывает плечи. Сил сидеть дальше не остаётся, и вы решаете немного отдохнуть.',
    bg: ACT1_ASSETS.nightRoomBg,
    sprite: ACT1_ASSETS.tiredMarusyaSprite,
    action: 'normal'
  },
  {
    speaker: 'Маруся',
    text: '— Нет, всё... Голова совсем не варит. Если прочитаю ещё хоть пару строк, просто усну прямо на столе.',
    bg: ACT1_ASSETS.nightRoomBg,
    sprite: ACT1_ASSETS.tiredMarusyaSprite,
    action: 'normal'
  },
  {
    speaker: 'Автор',
    text: 'Вы выключаете настольную лампу, без сил опускаетесь на кровать и закрываете глаза, постепенно погружаясь в сон и глубины собственного разума.',
    bg: ACT1_ASSETS.nightRoomBg,
    sprite: '',
    action: 'fade_to_black'
  },
  {
    speaker: 'Кошмар',
    text: 'Вы видите разрушенную площадь ночного города под мрачным багровым небом... (Слот под видео кошмара)',
    bg: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1080&q=80',
    sprite: '',
    action: 'video_nightmare'
  },
  {
    speaker: 'Автор',
    text: 'Вы резко вздрагиваете и подрываетесь на кровати, судорожно хватая ртом воздух. Сердце колотится где-то в горле.',
    bg: ACT1_ASSETS.morningRoomBg,
    sprite: ACT1_ASSETS.frightenedMarusyaSprite,
    action: 'morning_wake'
  },
  {
    speaker: 'Маруся',
    text: '— Фух... Что это вообще было?! Слишком... слишком реалистично.',
    bg: ACT1_ASSETS.morningRoomBg,
    sprite: ACT1_ASSETS.frightenedMarusyaSprite,
    action: 'normal'
  },
  {
    speaker: 'Автор',
    text: 'Вы оглядываете комнату: за окном — обычное утро, на столе — всё та же стопка тетрадей. Никаких руин, никакого чёрного неба.',
    bg: ACT1_ASSETS.morningRoomBg,
    sprite: '',
    action: 'normal'
  },
  {
    speaker: 'Маруся',
    text: '«Это просто нервы и хронический недосып. Надо умыться, собраться и идти в школу, иначе окончательно сойду с ума»',
    bg: ACT1_ASSETS.morningRoomBg,
    sprite: '',
    action: 'thought'
  },
  {
    speaker: 'Автор',
    text: 'Накинув куртку, вы выходите из дома и направляетесь по привычному маршруту к школе...',
    bg: 'https://images.unsplash.com/photo-1483982258113-b72862e6cff6?auto=format&fit=crop&w=1080&q=80',
    sprite: '',
    action: 'end_part1'
  }
];

let currentScriptIndex = 0;

// Простая подмена фоновой музыки без сложного кроссфейда
function switchBgMusic(url, targetVolume) {
  const bgMusic = document.getElementById('bg-music');
  if (!bgMusic || !url) return;
  bgMusic.src = url;
  bgMusic.loop = true;
  bgMusic.volume = typeof targetVolume === 'number' ? targetVolume : 0.55;
  const p = bgMusic.play();
  if (p && p.catch) p.catch(() => {});
}

// Отрисовка одной реплики сценария Акта 1
function renderScriptLine(index) {
  const line = act1ScriptLines[index];
  if (!line) return;

  const bg = document.getElementById('game-bg');
  const sprite = document.getElementById('game-sprite');
  const speaker = document.getElementById('game-speaker');
  const text = document.getElementById('game-text');
  const blackout = document.getElementById('game-blackout');
  const video = document.getElementById('nightmare-video');

  if (bg && line.bg) bg.style.backgroundImage = `url('${line.bg}')`;

  if (sprite) {
    if (line.sprite) {
      sprite.src = line.sprite;
      sprite.classList.remove('hidden');
    } else {
      sprite.classList.add('hidden');
    }
  }

  if (speaker) {
    if (line.speaker) {
      speaker.textContent = line.speaker;
      speaker.classList.remove('hidden');
    } else {
      speaker.classList.add('hidden');
    }
  }

  if (text) text.innerHTML = line.text || '';

  if (blackout) {
    blackout.classList.toggle('hidden', line.action !== 'fade_to_black');
  }

  if (video) {
    if (line.action === 'video_nightmare' && video.src) {
      video.classList.remove('hidden');
      video.play().catch(() => {});
    } else {
      video.pause();
      video.classList.add('hidden');
    }
  }
}

function initAct1GameEngine() {
  const ep1StartBtn = document.getElementById('ep1-start-story-btn');
  const screenGame = document.getElementById('screen-game');
  const ep1IntroScreen = document.getElementById('screen-ep1-intro');
  const coverScreen = document.getElementById('screen-cover');
  const actBanner = document.getElementById('act-banner');
  const beginActBtn = document.getElementById('begin-act-btn');
  const dialogueBox = document.getElementById('game-dialogue');
  const storyPauseBtn = document.getElementById('story-pause-btn');
  const pauseOverlay = document.getElementById('pause-menu-overlay');
  const bgMusic = document.getElementById('bg-music');
  const audioToggle = document.getElementById('audio-toggle');

  if (!ep1StartBtn || !screenGame) return;

  // 1. Переход в Акт 1 по кнопке «Войти в Межмирье ❄️»
  ep1StartBtn.addEventListener('click', () => {
    if (bgMusic) {
      switchBgMusic(ACT1_ASSETS.act1MusicUrl, 0.6);
      if (audioToggle) {
        audioToggle.classList.remove('hidden');
        audioToggle.textContent = '🔊';
      }
    }
    if (ep1IntroScreen) ep1IntroScreen.classList.remove('active');
    if (coverScreen) coverScreen.classList.remove('active');
    screenGame.classList.add('active');
    if (actBanner) actBanner.classList.remove('hidden');
  });

  // 2. Кнопка «Начать ❄️» на заставке Акта 1 — старт диалога
  if (beginActBtn) {
    beginActBtn.addEventListener('click', () => {
      if (actBanner) actBanner.classList.add('hidden');
      currentScriptIndex = 0;
      renderScriptLine(currentScriptIndex);
    });
  }

  // 3. Клик по диалоговому окну — следующая реплика
  if (dialogueBox) {
    dialogueBox.addEventListener('click', () => {
      currentScriptIndex++;
      if (currentScriptIndex >= act1ScriptLines.length) {
        currentScriptIndex = act1ScriptLines.length - 1;
      }
      renderScriptLine(currentScriptIndex);
    });
  }

  // 4. Кнопка паузы ❚❚ в правом верхнем углу игрового экрана
  if (storyPauseBtn && pauseOverlay) {
    storyPauseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const nightmareVideo = document.getElementById('nightmare-video');
      if (nightmareVideo && !nightmareVideo.paused) nightmareVideo.pause();
      pauseOverlay.classList.add('active');
    });
  }

  // Очистка игрового экрана и возвращение в главное меню
  const cleanupAndReturnToCover = () => {
    const bg = document.getElementById('game-bg');
    const sprite = document.getElementById('game-sprite');
    const video = document.getElementById('nightmare-video');
    if (bg) bg.style.backgroundImage = '';
    if (sprite) {
      sprite.src = '';
      sprite.classList.add('hidden');
    }
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    screenGame.classList.remove('active');
    if (ep1IntroScreen) ep1IntroScreen.classList.remove('active');
    if (actBanner) actBanner.classList.add('hidden');

    switchBgMusic(ASSETS.musicUrl, 0.55);

    if (coverScreen) coverScreen.classList.add('active');
  };

  const toCoverBtn = document.getElementById('pm-to-cover-btn');
  const resetBtn = document.getElementById('pm-reset-btn');
  if (toCoverBtn) toCoverBtn.addEventListener('click', cleanupAndReturnToCover);
  if (resetBtn) resetBtn.addEventListener('click', cleanupAndReturnToCover);
}

// Запускаем движок Акта 1 после того, как созданы экран рекомендации и меню паузы
if (document.readyState === 'complete') {
  setTimeout(initAct1GameEngine, 1000);
} else {
  window.addEventListener('load', () => setTimeout(initAct1GameEngine, 1000));
}