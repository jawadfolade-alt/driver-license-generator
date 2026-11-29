export const urlsToCache = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    'https://cdn.jsdelivr.net/npm/pdf417-js@1.1.0/pdf417.min.js'
];`` `javascript
        })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
        .then(response => {
            // Cache hit - return response from cache
            if (response) {
                return response;
            }
            return fetch(event.request);
        })
    );
});
<!-- // 💡✌🏾 In the End, He made them Open-Source 💜❤️ // -->
`;

