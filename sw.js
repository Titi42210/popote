// Garde l'appli utilisable sans réseau (au fond du magasin). Le réseau passe en premier pour rester à jour.
const CACHE = 'popote-26';
const FICHIERS = ['./', 'style.css', 'ouverture.css', 'ouverture/cuisine.webp', 'ouverture/plage.webp', 'ouverture/manga.webp', 'ouverture/deux.webp', 'manifest.webmanifest', 'js/ouverture.js', 'js/ingredients.js', 'js/recettes.js', 'js/familles.js', 'js/fetes.js', 'js/produits.js', 'js/base.js', 'js/saisie.js', 'js/recherche.js', 'js/plats.js', 'js/dessins.js', 'js/peintre.js', 'js/affiche.js', 'js/mouvement.js', 'js/ecrans.js', 'js/synchro.js', 'js/app.js', 'lib/qrcode.js', 'lib/jsbarcode.min.js', 'lib/zxing.min.js', 'polices/bricolage-grotesque-latin-wght-normal.woff2', 'polices/instrument-sans-latin-wght-normal.woff2', 'icones/popote-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('popote-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // « no-cache » : on demande toujours au site si le fichier a changé.
  const reseau = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; });
  const secours = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : undefined));
  // Réseau trop lent : au bout de 3 secondes, on sert la copie gardée.
  e.respondWith(Promise.race([reseau, new Promise(ok => setTimeout(ok, 3000)).then(secours).then(r => r || reseau)]).catch(() => secours().then(r => r || Response.error())));
});
