// ============================================
// SCYVIA X4 V9.9.4
// SMART PWA CACHE ENGINE
// Network First + Offline Fallback
// ============================================

const CACHE = 'scyvia-x4-v994';

// ============================================
// 1. REQUIRED APPLICATION FILES
// ============================================

const ASSETS = [

    './index.html',
    './manifest.webmanifest',

    './app.js',
    './global-i18n.js',
    './languages.js',
    './settings.js',
    './pwa.js',
    './time-machine.js',

    './style.css',
    './settings.css',
    './themes.css',
    './ocean-vibrant.css',
    './pwa.css',
    './time-machine.css',

    './icons/icon-180.png',
    './icons/icon-192.png',
    './icons/icon-512.png'

];

// ============================================
// 2. INSTALL LATEST APPLICATION CACHE
// ============================================

self.addEventListener('install', event => {

    event.waitUntil((async () => {

        const cache = await caches.open(CACHE);

        await cache.addAll(

            ASSETS.map(url => new Request(

                new URL(
                    url,
                    self.registration.scope
                ),

                { cache: 'reload' }

            ))

        );

        await self.skipWaiting();

    })());

});

// ============================================
// 3. REMOVE OLD SCYVIA CACHE
// ============================================

self.addEventListener('activate', event => {

    event.waitUntil((async () => {

        const keys = await caches.keys();

        await Promise.all(

            keys.filter(key =>

                key.startsWith('scyvia-x4-') &&
                key !== CACHE

            ).map(key => caches.delete(key))

        );

        await self.clients.claim();

    })());

});

// ============================================
// 4. NETWORK FIRST + OFFLINE FALLBACK
// ============================================

self.addEventListener('fetch', event => {

    const request = event.request;

    if (
        request.method !== 'GET' ||
        !request.url.startsWith(
            self.registration.scope
        )
    ) return;

    event.respondWith((async () => {

        const cache = await caches.open(CACHE);

        // PRIORITY 1: Latest network version

        try {

            const response = await fetch(
                request,
                { cache: 'no-cache' }
            );

            if (
                response.ok &&
                response.type === 'basic'
            ) {

                try {

                    await cache.put(
                        request,
                        response.clone()
                    );

                } catch (error) {

                    console.warn(
                        'Cache update failed:',
                        error
                    );

                }

            }

            if (response.status < 500) {
                return response;
            }

        } catch (error) {

            console.warn(
                'Network unavailable:',
                error
            );

        }

        // PRIORITY 2: Offline cached version

        const cached = await cache.match(request);

        if (cached) {

            return cached;

        }

        // PRIORITY 3: Offline dashboard

        if (request.mode === 'navigate') {

            const page = await cache.match(
                './index.html'
            );

            if (page) return page;

        }

        return new Response(

            'Offline: resource unavailable.',

            {

                status: 503,

                headers: {

                    'Content-Type':
                        'text/plain; charset=UTF-8'

                }

            }

        );

    })());

});