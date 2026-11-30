const NOTES = "code-notes/test/dom.cjs.md";
const { JSDOM } = require('jsdom');

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: 'https://example.test/share.html?share=probe-token',
});

const { window } = dom;
globalThis.window = window;
globalThis.document = window.document;
globalThis.navigator = window.navigator;
globalThis.localStorage = window.localStorage;
for (const k of [
  'HTMLElement', 'HTMLInputElement', 'Element', 'Node', 'Event', 'MouseEvent',
  'KeyboardEvent', 'CustomEvent', 'getComputedStyle', 'requestAnimationFrame',
  'cancelAnimationFrame', 'DOMRect', 'Image', 'FileReader', 'Blob',
]) {
  if (window[k] !== undefined) globalThis[k] = window[k];
}
if (typeof globalThis.requestAnimationFrame !== 'function') {
  globalThis.requestAnimationFrame = (fn) => setTimeout(() => fn(Date.now()), 0);
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
  window.requestAnimationFrame = globalThis.requestAnimationFrame;
  window.cancelAnimationFrame = globalThis.cancelAnimationFrame;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = require('react');
const { createRoot } = require('react-dom/client');
const act = React.act || require('react-dom/test-utils').act;
const { loadScorecardModule } = require('./load.cjs');

function mount(element) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => { root.render(element); });

  const buttons = () => [...container.querySelectorAll('button')];
  const api = {
    container,
    text: () => container.textContent,
    has: (s) => container.textContent.includes(s),
    buttons: () => buttons().map((b) => b.textContent.trim()),
    click(label) {
      const b = buttons().find((x) => x.textContent.trim() === label)
             || buttons().find((x) => x.getAttribute('aria-label') === label)
             || buttons().find((x) => x.textContent.trim().includes(label));
      if (!b) {
        const have = buttons().map((x) => x.textContent.trim() || `[aria: ${x.getAttribute('aria-label')}]`);
        throw new Error(`no button ${JSON.stringify(label)}; have: ${JSON.stringify(have)}`);
      }
      if (b.disabled) throw new Error(`button ${JSON.stringify(label)} is disabled`);
      act(() => { b.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); });
      return api;
    },
    enabled(label) {
      const b = buttons().find((x) => x.textContent.trim() === label);
      return !!b && !b.disabled;
    },
    fill(index, value) {
      const input = container.querySelectorAll('input')[index];
      if (!input) throw new Error(`no input at index ${index}`);
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      act(() => {
        setter.call(input, value);
        input.dispatchEvent(new window.Event('input', { bubbles: true }));
      });
      return api;
    },
    async settle() { await act(async () => { await Promise.resolve(); }); return api; },
    unmount() { act(() => { root.unmount(); }); container.remove(); },
  };
  return api;
}

function stubRpc(routes) {
  const calls = [];
  globalThis.fetch = window.fetch = (input, init) => {
    const url = String(input && input.url ? input.url : input);
    const name = (url.match(/\/rpc\/([a-z_]+)/) || [])[1] || url;
    calls.push(name);
    const route = routes[name];
    if (!route) return Promise.reject(new TypeError('Failed to fetch'));
    const body = typeof route === 'function' ? route(init) : route;
    if (body instanceof Error) return Promise.reject(body);
    const Res = globalThis.Response || window.Response;
    return Promise.resolve(new Res(JSON.stringify(body), {
      status: 200, headers: { 'Content-Type': 'application/json' },
    }));
  };
  return calls;
}

try {
  require('node:test').after(() => { try { window.close(); } catch { } });
} catch { }

module.exports = { React, act, mount, stubRpc, loadScorecardModule, window };
