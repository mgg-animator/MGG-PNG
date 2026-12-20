document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tag').forEach(tag => tag.classList.add('hidden'));
  const mutants = document.querySelectorAll('.mutant');
  const mutantStateMap = new Map();
  mutants.forEach(mutant => {
    const img = mutant.querySelector('.png, .pnghd');
    if (!img) return;
    if (img.src && !img.dataset.src) {
      img.dataset.src = img.src;
      img.removeAttribute('src');
    }
    img.classList.add('hidden');
    const loader = document.createElement('img');
    loader.className = 'loader';
    loader.src = '../IMG/tab-loading.gif'; 
    loader.alt = 'loading';
    mutant.appendChild(loader);
    const tag = mutant.querySelector('.tag');
    mutantStateMap.set(mutant, {
      mutant: mutant,
      loader: loader,
      img: img,
      tag: tag,
      resolved: false,
      isHd: img.classList.contains('pnghd'),
      loadingStarted: false,
      onResolveCallback: null,
    });
  });
  function resolveMutant(state) {
    if (state.resolved) return;
    state.resolved = true;
    if (state.loader) {
      state.loader.remove();
    }
    if (state.img && state.img.naturalWidth > 0) {
      state.img.classList.remove('hidden');
      if (state.isHd && state.tag) {
        state.tag.classList.remove('hidden');
      }
    } else {
      state.mutant.classList.add('hidden');
    }
    if (typeof state.onResolveCallback === 'function') {
      state.onResolveCallback();
    }
  }
  function startLoadingMutant(state, callback = null) {
    if (state.loadingStarted) {
      if (callback) callback();
      return;
    }
    state.loadingStarted = true;
    if (callback) state.onResolveCallback = callback;
    const img = state.img;
    if (img && img.dataset.src) {
      img.src = img.dataset.src;
      img.addEventListener('load', () => resolveMutant(state), { once: true });
      img.addEventListener('error', () => resolveMutant(state), { once: true });
    } else {
      resolveMutant(state);
    }
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const state = mutantStateMap.get(entry.target);
        if (state && !state.loadingStarted) {
          startLoadingMutant(state);
          observer.unobserve(entry.target);
        }
      }
    });
  }, { 
    rootMargin: '350px',
    threshold: 0.01 
  });
  mutantStateMap.forEach((_, mutant) => {
    observer.observe(mutant);
  });
  const loadRemainingMutantsSequentially = () => {
    const statesArray = Array.from(mutantStateMap.values());
    let currentIndex = 0;
    function processNext() {
      while (currentIndex < statesArray.length && statesArray[currentIndex].loadingStarted) {
        currentIndex++;
      }
      if (currentIndex >= statesArray.length) return;
      const nextState = statesArray[currentIndex];
      currentIndex++;
      startLoadingMutant(nextState, () => {
        setTimeout(processNext, 150);
      });
      observer.unobserve(nextState.mutant);
    }
    processNext();
  };
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => setTimeout(loadRemainingMutantsSequentially, 2000));
  } else {
    setTimeout(loadRemainingMutantsSequentially, 3500);
  }
},

function() {
  const overlay = document.getElementById('overlay');
  const modal = document.getElementById('modal');
  const bigPngImg = document.querySelector('.bigpng');
  const bigPngLink = bigPngImg?.closest('a');
  const bigPngHdImg = document.querySelector('.bigpnghd');
  const bigPngHdLink = bigPngHdImg?.closest('a');
  const bigVersionImg = document.querySelector('.bigversion');
  function limpiarModal() {
    if (bigPngImg) bigPngImg.src = '';
    if (bigPngHdImg) bigPngHdImg.src = '';
    if (bigVersionImg) bigVersionImg.src = '';
    if (bigPngLink) {
      bigPngLink.href = '#';
      bigPngLink.removeAttribute('download');
    }
    if (bigPngHdLink) {
      bigPngHdLink.href = '#';
      bigPngHdLink.removeAttribute('download');
    }
  }
  function abrirModal(tipo, src, versionSrc) {
    limpiarModal();
    if (tipo === 'png') {
      if (bigPngImg && bigPngLink) {
        bigPngImg.src = src;
        bigPngLink.href = src;
        bigPngLink.download = src.split('/').pop();
      }
    } else if (tipo === 'pnghd') {
      if (bigPngHdImg && bigPngHdLink) {
        bigPngHdImg.src = src;
        bigPngHdLink.href = src;
        bigPngHdLink.download = src.split('/').pop();
      }
    }
    if (versionSrc && bigVersionImg) {
      bigVersionImg.src = versionSrc;
    }
    overlay.classList.remove('hidden');
    modal.classList.remove('hidden');
  }
  const contenedor = document.getElementById('scale-container');
  if (contenedor) {
    contenedor.addEventListener('click', function(e) {
      const target = e.target;
      if (target.classList && (target.classList.contains('png') || target.classList.contains('pnghd'))) {
        const mutant = target.closest('.mutant');
        if (mutant) {
          const tipo = target.classList.contains('png') ? 'png' : 'pnghd';
          const srcClickeada = target.src;
          const versionImg = mutant.querySelector('.version');
          const versionSrc = versionImg ? versionImg.src : '';
          abrirModal(tipo, srcClickeada, versionSrc);
        }
      }
    });
  }
  if (overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.classList.add('hidden');
        modal.classList.add('hidden');
        limpiarModal();
      }
    });
  }
}

);