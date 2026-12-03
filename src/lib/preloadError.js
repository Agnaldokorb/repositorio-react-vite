const STORAGE_KEY = "vite-preload-error-reloaded-at";
const RELOAD_WINDOW_MS = 10_000;

function readStorage(storage) {
  try {
    return storage?.getItem(STORAGE_KEY) ?? null;
  } catch {
    return null;
  }
}

function writeStorage(storage, value) {
  try {
    storage?.setItem(STORAGE_KEY, value);
  } catch {
    // Sem sessionStorage (modo privado, bloqueio): segue sem a proteção.
  }
}

function getSessionStorage() {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Depois de um deploy, os chunks antigos deixam de existir. Quem estava com o
 * site aberto recebe `vite:preloadError` ao navegar para uma página lazy.
 * Recarrega uma vez para buscar a versão nova. Se o erro se repetir logo após
 * o recarregamento, deixa o erro seguir para o ErrorBoundary (sem loop).
 *
 * @returns {() => void} remove o listener
 */
export function registerPreloadErrorHandler({
  target = window,
  storage = getSessionStorage(),
  reload = () => window.location.reload(),
  now = Date.now,
} = {}) {
  function handlePreloadError(event) {
    const currentTime = now();
    const lastReload = Number(readStorage(storage));

    if (lastReload && currentTime - lastReload < RELOAD_WINDOW_MS) {
      return;
    }

    event.preventDefault();
    writeStorage(storage, String(currentTime));
    reload();
  }

  target.addEventListener("vite:preloadError", handlePreloadError);

  return () => {
    target.removeEventListener("vite:preloadError", handlePreloadError);
  };
}
