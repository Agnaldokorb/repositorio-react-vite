import { describe, expect, it, vi } from "vitest";
import { registerPreloadErrorHandler } from "./preloadError";

function createStorage() {
  const data = new Map();

  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}

function dispatchPreloadError(target) {
  const event = new Event("vite:preloadError", { cancelable: true });
  target.dispatchEvent(event);
  return event;
}

describe("registerPreloadErrorHandler", () => {
  it("recarrega a página na primeira falha e impede o erro", () => {
    const target = new EventTarget();
    const reload = vi.fn();

    registerPreloadErrorHandler({
      target,
      storage: createStorage(),
      reload,
      now: () => 1_000,
    });

    const event = dispatchPreloadError(target);

    expect(reload).toHaveBeenCalledTimes(1);
    expect(event.defaultPrevented).toBe(true);
  });

  it("não entra em loop se a falha se repete logo após recarregar", () => {
    const target = new EventTarget();
    const storage = createStorage();
    const reload = vi.fn();
    const now = vi.fn().mockReturnValueOnce(1_000).mockReturnValueOnce(5_000);

    registerPreloadErrorHandler({ target, storage, reload, now });

    dispatchPreloadError(target);
    const secondEvent = dispatchPreloadError(target);

    expect(reload).toHaveBeenCalledTimes(1);
    expect(secondEvent.defaultPrevented).toBe(false);
  });

  it("recarrega de novo quando a nova falha vem depois do intervalo", () => {
    const target = new EventTarget();
    const storage = createStorage();
    const reload = vi.fn();
    const now = vi.fn().mockReturnValueOnce(1_000).mockReturnValueOnce(20_000);

    registerPreloadErrorHandler({ target, storage, reload, now });

    dispatchPreloadError(target);
    dispatchPreloadError(target);

    expect(reload).toHaveBeenCalledTimes(2);
  });

  it("recarrega mesmo quando o armazenamento não está disponível", () => {
    const target = new EventTarget();
    const reload = vi.fn();
    const storage = {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
    };

    registerPreloadErrorHandler({ target, storage, reload });

    dispatchPreloadError(target);

    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("para de ouvir o evento depois da limpeza", () => {
    const target = new EventTarget();
    const reload = vi.fn();

    const cleanup = registerPreloadErrorHandler({
      target,
      storage: createStorage(),
      reload,
    });

    cleanup();
    dispatchPreloadError(target);

    expect(reload).not.toHaveBeenCalled();
  });
});
