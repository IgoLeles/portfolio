import '@testing-library/jest-dom/vitest';

// O Node 25+ traz um localStorage próprio (Web Storage experimental). Sem
// --localstorage-file ele fica indefinido e esconde o do jsdom, o que quebrava
// os testes da Lista de Tarefas no Node 26. Aqui usamos o armazenamento do jsdom.
type JsdomGlobal = { jsdom?: { window: Window } };
const domWindow = (globalThis as unknown as JsdomGlobal).jsdom?.window;

if (domWindow) {
  for (const key of ['localStorage', 'sessionStorage'] as const) {
    if (globalThis[key] === undefined) {
      Object.defineProperty(globalThis, key, { configurable: true, value: domWindow[key] });
    }
  }
}
