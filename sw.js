// Simple service worker for The Author website
self.addEventListener('install', event => {
    console.log('[ServiceWorker] Installing...');
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    console.log('[ServiceWorker] Activating...');
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
    // Pass-through handler - let the network serve files for now
    // This prevents the browser from complaining about missing sw.js
});