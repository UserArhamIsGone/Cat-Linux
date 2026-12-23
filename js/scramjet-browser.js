/* Scramjet browser transport for Cat Linux. */
const BASE = new URL('.', document.baseURI).pathname;
const ASSETS = BASE + 'public/scramjet/';
const WISP_URL = 'wss://anura.pro';
let runtimePromise;
let controllerPromise;

function loadScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = ASSETS + path;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Could not load ' + path));
    document.head.append(script);
  });
}

async function loadRuntime() {
  if (window.$scramjet && window.$scramjetController?.Controller && window.EpoxyTransport?.default) return;
  if (!runtimePromise) {
    runtimePromise = (async () => {
      await loadScript('scramjet.js');
      await loadScript('controller.api.js');
      await loadScript('epoxy-transport.js');
      if (!window.$scramjet || !window.$scramjetController?.Controller || typeof window.EpoxyTransport?.default !== 'function') {
        throw new Error('Scramjet runtime did not initialize correctly.');
      }
    })().catch(error => { runtimePromise = null; throw error; });
  }
  return runtimePromise;
}

async function getController() {
  if (controllerPromise) return controllerPromise;
  controllerPromise = (async () => {
    if (!('serviceWorker' in navigator)) throw new Error('This browser does not support service workers.');
    await loadRuntime();
    await navigator.serviceWorker.register(BASE + 'sw.js', {scope: BASE, updateViaCache: 'none'});
    await navigator.serviceWorker.ready;
    let worker = navigator.serviceWorker.controller;
    if (!worker) {
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Service worker did not take control. Reload Cat Linux and retry.')), 15000);
        const changed = () => {
          if (navigator.serviceWorker.controller) {
            clearTimeout(timeout);
            navigator.serviceWorker.removeEventListener('controllerchange', changed);
            resolve();
          }
        };
        navigator.serviceWorker.addEventListener('controllerchange', changed);
        changed();
      });
      worker = navigator.serviceWorker.controller;
    }
    if (!worker) throw new Error('Scramjet service worker is not controlling this page.');
    const transport = new window.EpoxyTransport.default({wisp: WISP_URL});
    const controller = new window.$scramjetController.Controller({
      serviceworker: worker,
      transport,
      config: {
        prefix: BASE + '~/sj/',
        scramjetPath: ASSETS + 'scramjet.js',
        injectPath: ASSETS + 'controller.inject.js',
        wasmPath: ASSETS + 'scramjet.wasm'
      }
    });
    await controller.wait();
    return controller;
  })().catch(error => { controllerPromise = null; throw error; });
  return controllerPromise;
}

export async function navigateWithScramjet(frame, url) {
  const controller = await getController();
  frame.removeAttribute('sandbox');
  frame.removeAttribute('srcdoc');
  const scramjetFrame = controller.createFrame(frame);
  scramjetFrame.go(url);
  return scramjetFrame;
}

window.catLinuxNavigate = navigateWithScramjet;
