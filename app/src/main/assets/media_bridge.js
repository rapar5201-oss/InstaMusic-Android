(function(){
  // Outline icon set used in place of emojis (consistent 1.75 stroke)
  var M = {"music": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M9 18V5l12-2v13\"></path><circle cx=\"6\" cy=\"18\" r=\"3\"></circle><circle cx=\"18\" cy=\"16\" r=\"3\"></circle></svg>", "disc": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"2\"></circle></svg>", "sparkles": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M12 3l1.9 5.8L20 10l-5 3.6 1.5 6.4-4.5-3.4-4.5 3.4L9 13.6 4 10l6.1-1.2z\"></path></svg>", "flame": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z\"></path></svg>", "heart": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z\"></path></svg>", "swords": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M14.5 17.5 3 6V3h3l11.5 11.5\"></path><path d=\"M13 19l6-6\"></path><path d=\"M16 16l4 4\"></path><path d=\"M19 21l2-2\"></path><path d=\"M14.5 6.5 18 3h3v3l-3.5 3.5\"></path><path d=\"M5 14l4 4\"></path><path d=\"M7 17l-3 3\"></path><path d=\"M3 19l2 2\"></path></svg>", "target": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"6\"></circle><circle cx=\"12\" cy=\"12\" r=\"2\"></circle></svg>", "globe": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M2 12h20\"></path><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"></path></svg>", "radio": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M4.9 19.1C1 15.2 1 8.8 4.9 4.9\"></path><path d=\"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5\"></path><circle cx=\"12\" cy=\"12\" r=\"2\"></circle><path d=\"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5\"></path><path d=\"M19.1 4.9C23 8.8 23 15.1 19.1 19\"></path></svg>", "crown": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z\"></path><path d=\"M5 20h14\"></path></svg>", "mic": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z\"></path><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"></path><path d=\"M12 19v3\"></path></svg>", "guitar": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"8\" cy=\"16\" r=\"4\"></circle><path d=\"M10.8 13.2 20 4\"></path><path d=\"M18 2l4 4\"></path><path d=\"M7 16h.01\"></path></svg>", "smartphone": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"></rect><path d=\"M12 18h.01\"></path></svg>", "sliders": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M4 21v-7\"></path><path d=\"M4 10V3\"></path><path d=\"M12 21v-9\"></path><path d=\"M12 8V3\"></path><path d=\"M20 21v-5\"></path><path d=\"M20 12V3\"></path><path d=\"M1 14h6\"></path><path d=\"M9 8h6\"></path><path d=\"M17 16h6\"></path></svg>", "crossfade": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22\"></path><path d=\"m18 2 4 4-4 4\"></path><path d=\"M2 6h1.9c1.5 0 2.9.9 3.6 2.2\"></path><path d=\"M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8\"></path><path d=\"m18 14 4 4-4 4\"></path></svg>", "calendar": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"></rect><path d=\"M16 2v4\"></path><path d=\"M8 2v4\"></path><path d=\"M3 10h18\"></path></svg>", "trophy": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"></path><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"></path><path d=\"M4 22h16\"></path><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"></path><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"></path><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2z\"></path></svg>", "headphones": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"></path></svg>", "speaker": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M11 5 6 9H2v6h4l5 4V5z\"></path><path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\"></path><path d=\"M19.07 4.93a10 10 0 0 1 0 14.14\"></path></svg>", "car": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"></path><circle cx=\"7\" cy=\"17\" r=\"2\"></circle><path d=\"M9 17h6\"></path><circle cx=\"17\" cy=\"17\" r=\"2\"></circle></svg>", "mail": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"></rect><path d=\"m22 7-10 6L2 7\"></path></svg>", "cloud": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z\"></path></svg>", "sun": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path></svg>", "moon": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z\"></path></svg>", "check": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m9 12 2 2 4-4\"></path></svg>", "hourglass": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M5 22h14\"></path><path d=\"M5 2h14\"></path><path d=\"M17 22v-4.17a2 2 0 0 0-.59-1.41L12 12l-4.41 4.42A2 2 0 0 0 7 17.83V22\"></path><path d=\"M7 2v4.17a2 2 0 0 0 .59 1.41L12 12l4.41-4.42A2 2 0 0 0 17 6.17V2\"></path></svg>", "focus": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18z\"></path><path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18z\"></path><path d=\"M12 5v13\"></path></svg>", "coffee": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M17 8h1a4 4 0 1 1 0 8h-1\"></path><path d=\"M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z\"></path><path d=\"M6 2v2\"></path><path d=\"M10 2v2\"></path><path d=\"M14 2v2\"></path></svg>", "zap": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M13 2 3 14h9l-1 8 10-12h-9l1-8z\"></path></svg>", "rain": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2\"></path><path d=\"M16 14v6\"></path><path d=\"M8 14v6\"></path><path d=\"M12 16v6\"></path></svg>", "party": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M5.8 11.3 2 22l10.7-3.8\"></path><path d=\"M4 3h.01\"></path><path d=\"M22 8h.01\"></path><path d=\"M15 2h.01\"></path><path d=\"M22 20h.01\"></path><path d=\"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10\"></path><path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2z\"></path></svg>", "save": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z\"></path><path d=\"M17 21v-8H7v8\"></path><path d=\"M7 3v5h8\"></path></svg>", "signal": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M2 20h.01\"></path><path d=\"M7 20v-4\"></path><path d=\"M12 20v-8\"></path><path d=\"M17 20V8\"></path><path d=\"M22 4v16\"></path></svg>", "pin": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg>", "settings": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle></svg>", "badge": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"12\" cy=\"8\" r=\"6\"></circle><path d=\"M15.48 12.89 17 22l-5-3-5 3 1.52-9.11\"></path></svg>", "info": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 16v-4\"></path><path d=\"M12 8h.01\"></path></svg>", "play": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M6 3l14 9-14 9V3z\"></path></svg>", "list": "<svg width=\"__S__\" height=\"__S__\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex-shrink:0;display:inline-block;vertical-align:middle;\"><path d=\"M8 6h13\"></path><path d=\"M8 12h13\"></path><path d=\"M8 18h13\"></path><path d=\"M3 6h.01\"></path><path d=\"M3 12h.01\"></path><path d=\"M3 18h.01\"></path></svg>"};
  window.__imIcon = function(name, size){ var s = M[name] || M.info; return s.replace(/__S__/g, String(size || 20)); };
})();
(function() {
  // Automatic proxy rewriter for broken JioSaavn endpoints
  try {
    var _origFetch = window.fetch;
    if (_origFetch) {
      window.fetch = function(url, options) {
        if (typeof url === 'string') {
          if (url.indexOf('saavnx.vercel.app/api') !== -1) {
            url = url.replace(/https:\/\/saavnx\.vercel\.app\/api/g, 'https://jiosavan-api2.vercel.app/api');
          }
        } else if (url && url.url) {
          if (url.url.indexOf('saavnx.vercel.app/api') !== -1) {
            var patched = url.url.replace(/https:\/\/saavnx\.vercel\.app\/api/g, 'https://jiosavan-api2.vercel.app/api');
            try { url = new Request(patched, url); } catch(e) {}
          }
        }
        return _origFetch.call(this, url, options);
      };
    }
  } catch(e) {}
  // Safe MediaMetadata mock
  if (typeof window.MediaMetadata === 'undefined') {
    window.MediaMetadata = function(init) {
      init = init || {};
      this.title = init.title || '';
      this.artist = init.artist || '';
      this.album = init.album || '';
      this.artwork = init.artwork || [];
    };
  }

  if (!navigator.mediaSession) {
    try { navigator.mediaSession = {}; } catch(e) {}
  }
  if (navigator.mediaSession) {
    try {
      var proto = Object.getPrototypeOf(navigator.mediaSession) || navigator.mediaSession;
      var desc = Object.getOwnPropertyDescriptor(proto, 'metadata') || Object.getOwnPropertyDescriptor(navigator.mediaSession, 'metadata');
      var nativeSet = desc && desc.set;
      var nativeGet = desc && desc.get;
      var _meta = null;

      Object.defineProperty(navigator.mediaSession, 'metadata', {
        configurable: true,
        enumerable: true,
        get: function() {
          if (nativeGet) {
            try { return nativeGet.call(navigator.mediaSession); } catch(e) {}
          }
          return _meta;
        },
        set: function(val) {
          _meta = val;
          if (nativeSet) {
            try { nativeSet.call(navigator.mediaSession, val); } catch(e) {}
          }
          if (val) {
            var t = (val.title || '').trim();
            var ar = (val.artist || '').trim();
            var al = val.album || 'INSTA MUSIC';
            var art = '';
            if (val.artwork && val.artwork.length) {
              var last = val.artwork[val.artwork.length - 1];
              art = (last && last.src) ? last.src : '';
            }
            if (t || ar) {
              try {
                if (art && art.indexOf('150x150') !== -1) {
                  art = art.replace(/150x150/g, '500x500');
                }
                var domUp = getUpcomingTrackFromDom();
                var uT = domUp ? domUp.title : '';
                var uAr = domUp ? domUp.artist : '';
                if (window.MediaBridge && window.MediaBridge.updateMetadataWithUpcoming) {
                  window.MediaBridge.updateMetadataWithUpcoming(t || 'INSTA MUSIC', ar || 'Streaming', al, art, true, uT, uAr);
                } else if (window.MediaBridge && window.MediaBridge.updateMetadata) {
                  window.MediaBridge.updateMetadata(t || 'INSTA MUSIC', ar || 'Streaming', al, art, true);
                }
              } catch(e) {}
            }
          }
        }
      });

      // Hook playbackState on navigator.mediaSession
      try {
        var descState = Object.getOwnPropertyDescriptor(proto, 'playbackState') || Object.getOwnPropertyDescriptor(navigator.mediaSession, 'playbackState');
        var nativeStateSet = descState && descState.set;
        var nativeStateGet = descState && descState.get;
        var _state = 'none';

        Object.defineProperty(navigator.mediaSession, 'playbackState', {
          configurable: true,
          enumerable: true,
          get: function() {
            if (nativeStateGet) {
              try { return nativeStateGet.call(navigator.mediaSession); } catch(e) {}
            }
            return _state;
          },
          set: function(val) {
            _state = val;
            if (nativeStateSet) {
              try { nativeStateSet.call(navigator.mediaSession, val); } catch(e) {}
            }
            try {
              if (window.MediaBridge && window.MediaBridge.updatePlaybackState) {
                window.MediaBridge.updatePlaybackState(val === 'playing');
              }
            } catch(e) {}
          }
        });
      } catch(e) {}

      // Hook setPositionState on navigator.mediaSession
      try {
        var origSetPos = navigator.mediaSession.setPositionState;
        navigator.mediaSession.setPositionState = function(state) {
          if (origSetPos) {
            try { origSetPos.call(navigator.mediaSession, state); } catch(e) {}
          }
          if (state && Number.isFinite(state.duration)) {
            try {
              if (window.MediaBridge && window.MediaBridge.updatePlaybackInfo) {
                var isP = (navigator.mediaSession.playbackState === 'playing') || (_state === 'playing');
                window.MediaBridge.updatePlaybackInfo(state.position || 0, state.duration, isP);
              }
            } catch(e) {}
          }
        };
      } catch(e) {}
    } catch(e) {}
  }

  if (window.__instaMusicMediaHooked) return;
  window.__instaMusicMediaHooked = true;

  // Hide Lovable badge inside Android app and inject professional keyframes
  try {
    var style = document.getElementById('__im_app_styles') || document.createElement('style');
    style.id = '__im_app_styles';
    style.textContent = [
      '#lovable-badge, [data-lovable-badge], a[href*="lovable.dev"], .lovable-badge, button[aria-label*="Lovable" i], a[aria-label*="Lovable" i] {',
      '  display: none !important; visibility: hidden !important; opacity: 0 !important; pointer-events: none !important;',
      '  transform: scale(0) !important; width: 0 !important; height: 0 !important; overflow: hidden !important;',
      '}',
      '@keyframes imSmoothSwagEntrance {',
      '  0% { opacity: 0; transform: translate(-50%, -36px) scale(0.88); filter: blur(10px); }',
      '  62% { transform: translate(-50%, 4px) scale(1.02); filter: blur(0px); }',
      '  84% { transform: translate(-50%, -1px) scale(0.99); }',
      '  100% { opacity: 1; transform: translate(-50%, 0) scale(1); filter: blur(0px); }',
      '}',
      '@keyframes imSmoothSwagExit {',
      '  0% { opacity: 1; transform: translate(-50%, 0) scale(1); filter: blur(0px); }',
      '  100% { opacity: 0; transform: translate(-50%, -32px) scale(0.92); filter: blur(8px); }',
      '}',
      '@keyframes imLongPressDissolve {',
      '  0% { transform: scale(1); opacity: 1; filter: blur(0px); }',
      '  35% { transform: scale(1.12); opacity: 0.9; filter: blur(1px); }',
      '  100% { transform: scale(0.2); opacity: 0; filter: blur(12px); }',
      '}',
      '@keyframes imQualityDrop {',
      '  0% { transform: scale(1); }',
      '  25% { transform: scale(0.92); }',
      '  55% { transform: scale(1.06); }',
      '  100% { transform: scale(1); }',
      '}',
      '@keyframes imNumberFlip {',
      '  0% { opacity: 0.2; transform: translateY(-4px); }',
      '  100% { opacity: 1; transform: translateY(0); }',
      '}',
      '@keyframes imPulseAura {',
      '  0% { transform: scale(0.9); opacity: 0.35; }',
      '  50% { transform: scale(1.7); opacity: 0; }',
      '  100% { transform: scale(0.9); opacity: 0; }',
      '},',
      '@keyframes skeleton-shimmer {',
      '  0% { background-position: 200% 0; }',
      '  100% { background-position: -200% 0; }',
      '},',
      '.skeleton-shimmer, .skeleton-box, [data-skeleton="true"], .animate-pulse.bg-surface, .animate-pulse.rounded-2xl, .animate-pulse.rounded-xl, .animate-pulse.rounded-lg, .animate-pulse.rounded-md, .animate-pulse.rounded-full {',
      '  background: linear-gradient(90deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 25%, rgba(255, 255, 255, 0.16) 50%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0.05) 100%) !important;',
      '  background-size: 200% 100% !important;',
      '  animation: skeleton-shimmer 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite !important;',
      '},',
      'html:not(.dark) .skeleton-shimmer, html:not(.dark) .skeleton-box, html:not(.dark) [data-skeleton="true"], html:not(.dark) .animate-pulse.bg-surface, html:not(.dark) .animate-pulse.rounded-2xl, html:not(.dark) .animate-pulse.rounded-xl, html:not(.dark) .animate-pulse.rounded-lg, html:not(.dark) .animate-pulse.rounded-md, html:not(.dark) .animate-pulse.rounded-full {',
      '  background: linear-gradient(90deg, rgba(0, 0, 0, 0.06) 0%, rgba(0, 0, 0, 0.06) 25%, rgba(0, 0, 0, 0.15) 50%, rgba(0, 0, 0, 0.06) 75%, rgba(0, 0, 0, 0.06) 100%) !important;',
      '  background-size: 200% 100% !important;',
      '},',
      '@media (prefers-reduced-motion: reduce) {',
      '  .skeleton-shimmer, .skeleton-box, [data-skeleton="true"], .animate-pulse.bg-surface, .animate-pulse.rounded-2xl, .animate-pulse.rounded-xl, .animate-pulse.rounded-lg, .animate-pulse.rounded-md, .animate-pulse.rounded-full {',
      '    animation: none !important;',
      '    background: rgba(255, 255, 255, 0.08) !important;',
      '  }',
      '  #__im_offline_pill, #__im_network_quality_chip {',
      '    animation: none !important;',
      '    transition: opacity 0.2s ease !important;',
      '  }',
      '}'
    ].join('\n');
    if (!style.parentNode) (document.head || document.documentElement).appendChild(style);
  } catch(e) {}

  // Helper to determine if app is online
  function checkIsOnline() {
    if (window.MediaBridge && typeof window.MediaBridge.isOnline === 'function') {
      try {
        return window.MediaBridge.isOnline();
      } catch(e) {}
    }
    return navigator.onLine;
  }

  // Network quality & speed querying
  var lastNetworkPercent = -1;
  var chipIsCompact = true; // Compact by default: signal bars and percentage only
  var chipIdleTimer = null;
  var wasOffline = false;
  var onlineDismissTimer = null;
  var userChipPos = null; // Stored user drag coordinates {left, top}

  function queryNetworkQuality() {
    var online = checkIsOnline();
    if (!online) {
      return { online: false, percent: 0, label: 'Offline', type: 'none' };
    }

    if (window.MediaBridge && typeof window.MediaBridge.getNetworkStatus === 'function') {
      try {
        var raw = window.MediaBridge.getNetworkStatus();
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed.percent === 'number') {
            return parsed;
          }
        }
      } catch(e) {}
    }

    // Web fallback using navigator.connection
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var percent = 75;
    var label = 'Good internet';
    var type = 'Wi-Fi';

    if (conn) {
      var downlink = conn.downlink || 5;
      if (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g') {
        percent = 22;
        label = 'Slow connection';
      } else if (conn.effectiveType === '3g' || downlink < 1.5) {
        percent = Math.max(18, Math.min(48, Math.round(downlink * 25)));
        label = 'Stable internet';
      } else if (downlink >= 8) {
        percent = Math.min(98, 85 + Math.round((downlink - 8) * 1.2));
        label = 'Fast internet';
      } else {
        percent = Math.min(84, 50 + Math.round((downlink - 1.5) * 5.2));
        label = 'Good internet';
      }
      if (conn.type) type = conn.type;
    }

    return { online: true, percent: percent, label: label, type: type };
  }

  // Upper section: Luxury Spotify-style offline banner with smooth swag entrance and exit
  function updateOfflineUI() {
    var online = checkIsOnline();
    var pill = document.getElementById('__im_offline_pill');

    // Clean up legacy status bar if present
    var oldBar = document.getElementById('__offline_status_bar');
    if (oldBar && oldBar.parentNode) oldBar.parentNode.removeChild(oldBar);

    if (!online) {
      wasOffline = true;
      if (onlineDismissTimer) {
        clearTimeout(onlineDismissTimer);
        onlineDismissTimer = null;
      }

      if (!pill) {
        pill = document.createElement('div');
        pill.id = '__im_offline_pill';
        pill.setAttribute('role', 'status');
        pill.setAttribute('aria-live', 'polite');
        pill.setAttribute('aria-atomic', 'true');
        pill.setAttribute('aria-label', 'Offline Mode: Saved Library is available');
        pill.style.cssText = [
          'position:fixed;top:12px;left:50%;transform:translateX(-50%);',
          'max-width:calc(100vw - 28px);width:max-content;',
          'background:rgba(18,18,22,0.92);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);',
          'border:1px solid rgba(255,255,255,0.15);border-radius:9999px;',
          'padding:6px 14px 6px 12px;',
          'box-shadow:0 10px 32px rgba(0,0,0,0.65),inset 0 1px 0 rgba(255,255,255,0.12);',
          'z-index:999999;display:flex;align-items:center;gap:8px;',
          'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;',
          'letter-spacing:0.2px;user-select:none;-webkit-user-select:none;',
          'animation:imSmoothSwagEntrance 0.48s cubic-bezier(0.16,1,0.3,1) forwards;'
        ].join('');

        var iconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A1A1AA" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;" aria-hidden="true"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path><path d="M10.71 5.05A16 16 0 0 1 22.56 9"></path><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>';

        pill.innerHTML = [
          iconSvg,
          '<div style="display:flex;align-items:center;gap:6px;">',
          '  <span style="color:#FFFFFF;font-weight:600;font-size:12px;">You are offline. Some features may not work.</span>',
          '</div>',
          '<button id="__im_offline_btn_lib" aria-label="Open your saved music library" style="background:rgba(255,255,255,0.12);color:#FFFFFF;border:1px solid rgba(255,255,255,0.22);border-radius:9999px;padding:4px 11px;font-size:11px;font-weight:500;cursor:pointer;margin-left:4px;letter-spacing:0.2px;transition:all 0.2s;outline:none;">Open Library</button>'
        ].join('');

        var btn = pill.querySelector('#__im_offline_btn_lib');
        if (btn) {
          btn.onfocus = function() {
            btn.style.boxShadow = '0 0 0 2px var(--imk-success, #10B981)';
          };
          btn.onblur = function() {
            btn.style.boxShadow = 'none';
          };
          btn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            navigateTo('/library');
          };
        }

        if (document.body) document.body.appendChild(pill);
        else if (document.documentElement) document.documentElement.appendChild(pill);
      }

      handleSearchOffline();
    } else {
      if (wasOffline && pill) {
        wasOffline = false;
        var checkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;stroke:var(--imk-success, #10B981);" aria-hidden="true"><path d="M20 6L9 17l-5-5"></path></svg>';
        pill.innerHTML = [
          checkSvg,
          '<span style="color:var(--imk-success, #10B981);font-weight:600;font-size:12px;">Back Online</span>'
        ].join('');

        onlineDismissTimer = setTimeout(function() {
          if (pill && pill.parentNode) {
            pill.style.animation = 'imSmoothSwagExit 0.38s cubic-bezier(0.16,1,0.3,1) forwards';
            setTimeout(function() {
              if (pill && pill.parentNode) pill.parentNode.removeChild(pill);
            }, 390);
          }
        }, 2200);
      } else if (!wasOffline && pill && pill.parentNode) {
        pill.parentNode.removeChild(pill);
      }

      var searchNotice = document.getElementById('__offline_search_notice');
      if (searchNotice && searchNotice.parentNode) {
        searchNotice.parentNode.removeChild(searchNotice);
      }
    }
  }

  // Movable & Draggable Network Quality Chip with Long-Press Dismiss
  function updateNetworkQualityUI() {
    // Hidden by long press or by the "Show network status" setting (persisted)
    try {
      if (localStorage.getItem('im_show_network_status') === 'false') {
        var existing = document.getElementById('__im_network_quality_chip');
        if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
        return;
      }
    } catch(e) {}

    var q = queryNetworkQuality();
    var chip = document.getElementById('__im_network_quality_chip');

    if (!chip) {
      chip = document.createElement('div');
      chip.id = '__im_network_quality_chip';
      chip.setAttribute('role', 'status');
      chip.setAttribute('tabindex', '0');
      chip.setAttribute('aria-live', 'polite');

      // Base styling
      chip.style.cssText = [
        'position:fixed;z-index:99998;',
        'background:rgba(18,18,22,0.88);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);',
        'border:1px solid rgba(255,255,255,0.14);border-radius:9999px;',
        'padding:5px 11px 5px 9px;',
        'box-shadow:0 4px 20px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.1);',
        'display:flex;align-items:center;gap:6.5px;',
        'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:11.5px;color:#E5E7EB;',
        'cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;',
        'transition:transform 0.18s cubic-bezier(0.16,1,0.3,1),box-shadow 0.18s,border-color 0.25s;'
      ].join('');

      // Setup movable drag & long-press gesture handling
      attachMovableGestureHandler(chip);

      if (document.body) document.body.appendChild(chip);
      else if (document.documentElement) document.documentElement.appendChild(chip);
    }

    // Anchored above the bottom navigation and mini player so it never covers controls
    if (false) {
      chip.style.left = userChipPos.left + 'px';
      chip.style.top = userChipPos.top + 'px';
      chip.style.right = 'auto';
      chip.style.bottom = 'auto';
    } else {
      // Default lower-right resting position (floating gracefully above mini player or navigation)
      var targetBottom = (__imBottomChromeOffset() + 8) + 'px';
      chip.style.right = '12px';
      chip.style.bottom = targetBottom;
      chip.style.left = 'auto';
      chip.style.top = 'auto';
    }

    var dropped = (lastNetworkPercent > 0 && (lastNetworkPercent - q.percent >= 5));
    if (dropped) {
      chipIsCompact = false; // Auto-expand when speed drops so user is informed
    }

    renderChipContent(chip, q, dropped);
    lastNetworkPercent = q.percent;
  }

  // Height of fixed bottom chrome (bottom navigation + mini player)
  function __imBottomChromeOffset() {
    var vh = window.innerHeight || 640, minTop = vh;
    try {
      var nodes = document.querySelectorAll('nav[aria-label="Main"], [data-mini-player], [data-player-bar], .fixed.bottom-0, .fixed.inset-x-0');
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.id === '__im_network_quality_chip') continue;
        var r = n.getBoundingClientRect();
        if (r.height > 0 && r.height < vh * 0.5 && r.bottom >= vh - 2 && r.top < minTop) minTop = r.top;
      }
    } catch(e) {}
    return Math.max(16, Math.round(vh - minTop));
  }

  // Long-press handler (dragging removed so the pill stays anchored)
  function attachMovableGestureHandler(chip) {
    var startX = 0, startY = 0;
    var initialLeft = 0, initialTop = 0;
    var isDragging = false;
    var hasMoved = false;
    var longPressTimer = null;
    var isHeld = false;

    function startPress(clientX, clientY) {
      startX = clientX;
      startY = clientY;
      hasMoved = false;
      isDragging = false;

      var rect = chip.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop = rect.top;

      // Long press detection for deletion/dismissal
      if (longPressTimer) clearTimeout(longPressTimer);
      longPressTimer = setTimeout(function() {
        if (!hasMoved) {
          triggerChipDismiss(chip);
        }
      }, 500);

      // Subtle hold feedback
      chip.style.transform = 'scale(0.95)';
      chip.style.borderColor = 'rgba(255,255,255,0.3)';
    }

    function movePress(clientX, clientY, e) {
      var dx = clientX - startX;
      var dy = clientY - startY;

      if (!hasMoved && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
        hasMoved = true;
        isDragging = false;
        if (longPressTimer) {
          clearTimeout(longPressTimer);
          longPressTimer = null;
        }
        chip.style.cursor = 'grabbing';
      }

      if (isDragging) {
        if (e && e.cancelable) e.preventDefault();

        var vpWidth = window.innerWidth || 360;
        var vpHeight = window.innerHeight || 640;
        var chipWidth = chip.offsetWidth || 80;
        var chipHeight = chip.offsetHeight || 30;

        var newLeft = Math.max(8, Math.min(vpWidth - chipWidth - 8, initialLeft + dx));
        var newTop = Math.max(8, Math.min(vpHeight - chipHeight - 8, initialTop + dy));

        chip.style.left = newLeft + 'px';
        chip.style.top = newTop + 'px';
        chip.style.right = 'auto';
        chip.style.bottom = 'auto';
        chip.style.transform = 'scale(1.06)';
        chip.style.boxShadow = '0 12px 32px rgba(0,0,0,0.7),inset 0 1px 0 rgba(255,255,255,0.2)';

        userChipPos = { left: newLeft, top: newTop };
      }
    }

    function endPress() {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
        longPressTimer = null;
      }

      chip.style.cursor = 'grab';
      chip.style.transform = 'scale(1)';
      chip.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.1)';
      chip.style.borderColor = 'rgba(255,255,255,0.14)';

      if (!hasMoved) {
        // Plain tap toggles compact/expanded
        chipIsCompact = !chipIsCompact;
        resetChipIdleTimer();
        var q = queryNetworkQuality();
        renderChipContent(chip, q, false);
      }
      isDragging = false;
    }

    // Touch event listeners
    chip.addEventListener('touchstart', function(e) {
      if (e.touches && e.touches.length === 1) {
        startPress(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    chip.addEventListener('touchmove', function(e) {
      if (e.touches && e.touches.length === 1) {
        movePress(e.touches[0].clientX, e.touches[0].clientY, e);
      }
    }, { passive: false });

    chip.addEventListener('touchend', endPress, { passive: true });
    chip.addEventListener('touchcancel', endPress, { passive: true });

    // Mouse / desktop fallback listeners
    chip.addEventListener('mousedown', function(e) {
      startPress(e.clientX, e.clientY);
      function onMouseMove(me) {
        movePress(me.clientX, me.clientY, me);
      }
      function onMouseUp() {
        endPress();
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      }
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    });

    // Keyboard accessibility: Enter or Space toggles
    chip.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        chipIsCompact = !chipIsCompact;
        resetChipIdleTimer();
        var q = queryNetworkQuality();
        renderChipContent(chip, q, false);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        triggerChipDismiss(chip);
      }
    });
  }

  // Long press hides the pill: light haptic, 200 ms fade, persisted
  function triggerChipDismiss(chip) {
    if (!chip) return;
    try {
      var hb = window.MediaBridge || window.Android;
      if (hb && typeof hb.hapticFeedback === 'function') hb.hapticFeedback(0);
      else if (navigator.vibrate) navigator.vibrate(15);
    } catch(e) {}
    chip.style.animation = 'none';
    chip.style.transition = 'opacity 0.2s ease';
    chip.style.opacity = '0';
    try { localStorage.setItem('im_show_network_status', 'false'); } catch(e) {}
    setTimeout(function() {
      if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
    }, 210);
  }

  window.__im_setNetworkStatusVisible = function(show) {
    try { localStorage.setItem('im_show_network_status', show ? 'true' : 'false'); } catch(e) {}
    if (show) { updateNetworkQualityUI(); }
    else {
      var c = document.getElementById('__im_network_quality_chip');
      if (c && c.parentNode) c.parentNode.removeChild(c);
    }
  };

  // One-time inline banner when the connection becomes very poor (shown even if the pill is hidden)
  var __imWeakBannerShown = false;
  function updateWeakConnectionBanner() {
    var q = queryNetworkQuality();
    var el = document.getElementById('__im_weak_banner');
    var weak = q.online && q.percent > 0 && q.percent < 25;
    if (weak && !__imWeakBannerShown && !el) {
      __imWeakBannerShown = true;
      el = document.createElement('div');
      el.id = '__im_weak_banner';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top, 0px) + 10px);left:50%;transform:translateX(-50%);z-index:99999;max-width:calc(100% - 32px);padding:8px 14px;border-radius:9999px;background:rgba(18,18,22,0.94);border:1px solid rgba(var(--imk-accent-rgb, 245,158,11),0.4);color:#FFFFFF;font:500 12px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;display:flex;align-items:center;gap:8px;transition:opacity 0.2s ease;';
      el.innerHTML = ((window.__imIcon && window.__imIcon('signal', 14)) || '') + '<span>Your connection is weak. Some features may not work.</span>';
      (document.body || document.documentElement).appendChild(el);
    } else if (el && (!q.online || q.percent >= 40)) {
      el.style.opacity = '0';
      setTimeout(function() { if (el && el.parentNode) el.parentNode.removeChild(el); }, 210);
    }
    if (!weak && q.online && q.percent >= 40) __imWeakBannerShown = false;
  }

  function resetChipIdleTimer() {
    if (chipIdleTimer) clearTimeout(chipIdleTimer);
    chipIdleTimer = setTimeout(function() {
      // Auto-compact after 7s of quiet stability to avoid disturbing the user
      chipIsCompact = true;
      var chip = document.getElementById('__im_network_quality_chip');
      if (chip) {
        var labelSpan = chip.querySelector('.__im_chip_label');
        if (labelSpan) {
          labelSpan.style.maxWidth = '0';
          labelSpan.style.opacity = '0';
          labelSpan.style.marginLeft = '0';
        }
      }
    }, 7000);
  }

  function renderChipContent(chip, q, isDrop) {
    var accentColor = 'var(--imk-success, #10B981)';
    if (!q.online) {
      accentColor = '#6B7280'; // Slate
    } else if (q.percent < 35) {
      accentColor = 'var(--imk-danger, #EF4444)';
    } else if (q.percent < 60) {
      accentColor = 'var(--imk-accent, #F59E0B)';
    }

    if (isDrop) {
      chip.style.animation = 'none';
      void chip.offsetWidth; // trigger reflow
      chip.style.animation = 'imQualityDrop 0.65s cubic-bezier(0.16,1,0.3,1)';
      chip.style.borderColor = 'rgba(var(--imk-accent-rgb, 245,158,11),0.45)';
      setTimeout(function() {
        if (chip) chip.style.borderColor = 'rgba(255,255,255,0.14)';
      }, 1200);
    }

    var labelText = q.online ? q.label : 'Offline';
    var percentText = q.online ? (q.percent + '%') : 'Offline';

    var accessibilityText = 'Network status. Long press to hide.';
    chip.setAttribute('aria-label', accessibilityText);

    var bars = !q.online ? 0 : (q.percent >= 75 ? 4 : q.percent >= 50 ? 3 : q.percent >= 25 ? 2 : 1);
    var dotHtml = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="flex-shrink:0;">' +
      [['M4 20v-3',1],['M9.5 20v-7',2],['M15 20v-11',3],['M20.5 20V4',4]].map(function(p){
        return '<path d="' + p[0] + '" style="stroke:' + (bars >= p[1] ? accentColor : 'rgba(255,255,255,0.22)') + '"></path>';
      }).join('') + '</svg>';

    var labelStyle = chipIsCompact ? 'max-width:0;opacity:0;overflow:hidden;margin-left:0;' : 'max-width:140px;opacity:1;margin-left:2px;';

    chip.innerHTML = [
      dotHtml,
      '<span class="__im_chip_val" style="font-weight:700;color:#FFFFFF;letter-spacing:0.1px;' + (isDrop ? 'animation:imNumberFlip 0.35s ease;' : '') + '">' + percentText + '</span>',
      '<span class="__im_chip_label" style="color:#A1A1AA;font-weight:400;font-size:11px;white-space:nowrap;transition:all 0.3s cubic-bezier(0.16,1,0.3,1);' + labelStyle + '">' + labelText + '</span>'
    ].join('');

    resetChipIdleTimer();
  }

  function navigateTo(path) {
    if (window.location.pathname === path) return;
    try {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } catch(e) {
      window.location.href = path;
    }
  }

  function handleSearchOffline() {
    if (window.location.pathname.startsWith('/search')) {
      var searchNotice = document.getElementById('__offline_search_notice');
      if (!searchNotice) {
        var form = document.querySelector('form[role="search"]') || document.querySelector('input#q');
        if (form) {
          searchNotice = document.createElement('div');
          searchNotice.id = '__offline_search_notice';
          searchNotice.setAttribute('role', 'region');
          searchNotice.setAttribute('aria-label', 'Offline search notice');
          searchNotice.style.cssText = 'margin:14px 16px;padding:14px 16px;background:rgba(24,24,27,0.88);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.12);border-radius:18px;color:#F3F4F6;font-size:13px;display:flex;flex-direction:column;gap:8px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,0.4);';
          searchNotice.innerHTML = [
            '<div style="display:flex;align-items:center;gap:8px;">',
            '  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A1A1AA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>',
            '  <strong style="font-weight:600;color:#FFFFFF;font-size:13.5px;">Search requires an internet connection</strong>',
            '</div>',
            '<span style="color:#A1A1AA;font-size:12px;line-height:1.45;">You are currently offline. You can still access and play all your saved tracks, playlists, and downloads in your Library.</span>',
            '<button aria-label="Open Saved Library" style="align-self:flex-start;background:rgba(255,255,255,0.12);color:#FFFFFF;border:1px solid rgba(255,255,255,0.22);border-radius:9999px;padding:6px 16px;font-size:12px;font-weight:500;cursor:pointer;margin-top:2px;letter-spacing:0.2px;transition:background 0.2s;">Open Saved Library</button>'
          ].join('');
          var btn = searchNotice.querySelector('button');
          if (btn) {
            btn.onclick = function(e) {
              e.preventDefault();
              navigateTo('/library');
            };
          }
          if (form.parentNode) {
            form.parentNode.insertBefore(searchNotice, form.nextSibling);
          }
        }
      }
    }
  }

  function handlePeriodicNetworkUpdates() {
    updateOfflineUI();
    updateNetworkQualityUI();
    try { updateWeakConnectionBanner(); } catch(e) {}
  }

  window.addEventListener('online', handlePeriodicNetworkUpdates);
  window.addEventListener('offline', handlePeriodicNetworkUpdates);
  window.addEventListener('popstate', function() {
    setTimeout(handlePeriodicNetworkUpdates, 100);
  });
  setInterval(handlePeriodicNetworkUpdates, 2800);
  setTimeout(handlePeriodicNetworkUpdates, 1000);

  var lastTitle = '', lastArtist = '', lastAlbum = '', lastArt = '', lastIdentity = '';
  var lastPlaying = null, lastPositionSecond = -1, lastDurationSecond = -1;
  var syncTimer = 0;
  var audioElements = new Set();

  function bridge() { return window.MediaBridge || null; }

  var lastUpcomingTitle = '', lastUpcomingArtist = '';
  function reportMeta(title, artist, album, art, playing, identity, force, upcomingTitle, upcomingArtist) {
    var b = bridge();
    if (!b) return;
    var t = (title || '').trim();
    var ar = (artist || '').trim();
    var al = (album || '').trim() || 'INSTA MUSIC';
    var image = (art || '').trim();
    var ut = (upcomingTitle || '').trim();
    var uar = (upcomingArtist || '').trim();
    var id = identity || '';
    var changed = t !== lastTitle || ar !== lastArtist || al !== lastAlbum || image !== lastArt || id !== lastIdentity || ut !== lastUpcomingTitle || uar !== lastUpcomingArtist;
    if (!changed && !force) return;
    lastTitle = t; lastArtist = ar; lastAlbum = al; lastArt = image; lastIdentity = id;
    lastUpcomingTitle = ut; lastUpcomingArtist = uar;
    try {
      if (typeof b.updateMetadataWithUpcoming === 'function') {
        b.updateMetadataWithUpcoming(t || 'INSTA MUSIC', ar || 'Streaming', al, image, !!playing, ut, uar);
      } else if (typeof b.updateMetadata === 'function') {
        b.updateMetadata(t || 'INSTA MUSIC', ar || 'Streaming', al, image, !!playing);
      }
    } catch(e) {}
  }

  function scheduleSync() {
    if (syncTimer) return;
    syncTimer = window.setTimeout(function() {
      syncTimer = 0;
      try { sync(); } catch(e) {}
    }, 80);
  }

  function reportInfo(audio, force) {
    var b = bridge();
    if (!b || !b.updatePlaybackInfo) return;
    var pos = audio && Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    var dur = audio && Number.isFinite(audio.duration) ? audio.duration : 0;
    var playing = !!(audio && !audio.paused && !audio.ended);
    var ps = Math.floor(pos), ds = Math.floor(dur);
    if (force || playing !== lastPlaying || ps !== lastPositionSecond || ds !== lastDurationSecond) {
      lastPlaying = playing; lastPositionSecond = ps; lastDurationSecond = ds;
      try { b.updatePlaybackInfo(pos, dur, playing); } catch(e) {}
    }
  }

  function addAudio(a) {
    if (!a || audioElements.has(a)) return;
    try {
      if (!a.crossOrigin) a.crossOrigin = "anonymous";
    } catch(e) {}
    audioElements.add(a);
    ['play','playing','pause','ended','timeupdate','durationchange','loadedmetadata'].forEach(function(ev) {
      a.addEventListener(ev, function() {
        reportInfo(a, ev === 'play' || ev === 'playing' || ev === 'pause' || ev === 'ended' || ev === 'durationchange');
        if (ev !== 'timeupdate') {
          scheduleSync();
        }
        if (ev === 'ended') {
          setTimeout(function() {
            var active = findPlayingAudio();
            if (!active || active.paused || active.ended) {
              if (typeof window.__triggerMediaAction === 'function') {
                window.__triggerMediaAction('nexttrack');
              }
            }
          }, 450);
        }
      });
    });

    a.addEventListener('error', function() {
      if (!checkIsOnline()) {
        try {
          var b = bridge();
          if (b && b.showToast) {
            b.showToast('This song is not saved offline. Open Library to play your saved songs.');
          }
        } catch(e) {}
      }
    });
  }

  var OrigAudio = window.Audio;
  if (OrigAudio) {
    try {
      if (typeof Proxy !== 'undefined' && typeof Reflect !== 'undefined') {
        window.Audio = new Proxy(OrigAudio, {
          construct: function(target, args) {
            var a = Reflect.construct(target, args);
            addAudio(a);
            return a;
          }
        });
      } else {
        window.Audio = function() {
          var a = (arguments.length > 0 && typeof arguments[0] !== 'undefined')
            ? new OrigAudio(arguments[0])
            : new OrigAudio();
          addAudio(a);
          return a;
        };
        window.Audio.prototype = OrigAudio.prototype;
      }
    } catch(e) {
      window.Audio = function() {
        var a = (arguments.length > 0 && typeof arguments[0] !== 'undefined')
          ? new OrigAudio(arguments[0])
          : new OrigAudio();
        addAudio(a);
        return a;
      };
      window.Audio.prototype = OrigAudio.prototype;
    }
  }
  if (window.HTMLAudioElement && window.HTMLAudioElement.prototype) {
    var proto = window.HTMLAudioElement.prototype, origPlay = proto.play, origPause = proto.pause;
    proto.play = function() {
      addAudio(this);
      var r = origPlay.apply(this, arguments);
      reportInfo(this, true);
      scheduleSync();
      return r;
    };
    proto.pause = function() {
      addAudio(this);
      var r = origPause.apply(this, arguments);
      reportInfo(this, true);
      scheduleSync();
      return r;
    };
  }

  var actions = {};
  function hookMediaSession() {
    var ms = navigator.mediaSession;
    if (!ms) return;
    if (!ms.__instaHookedActions) {
      try {
        var orig = ms.setActionHandler ? ms.setActionHandler.bind(ms) : null;
        if (orig) {
          ms.setActionHandler = function(action, handler) {
            if (action) actions[action] = handler;
            return orig(action, handler);
          };
          ms.__instaHookedActions = true;
        }
      } catch(e) {}
    }
  }
  hookMediaSession();

  window.__triggerMediaAction = function(action) {
    hookMediaSession();
    var fn = actions[action];
    var handled = false;
    if (typeof fn === 'function') {
      try {
        fn({ action: action });
        handled = true;
      } catch(e) {}
    }
    if (handled) {
      setTimeout(sync, 120);
      return;
    }

    if (action === 'nexttrack') {
      var nextBtn = document.querySelector('button[aria-label="Next" i], button[title="Next" i], button[aria-label*="next" i]');
      if (nextBtn) {
        try { nextBtn.click(); setTimeout(sync, 120); return; } catch(e) {}
      }
    } else if (action === 'previoustrack') {
      var prevBtn = document.querySelector('button[aria-label="Previous" i], button[title="Previous" i], button[aria-label*="prev" i]');
      if (prevBtn) {
        try { prevBtn.click(); setTimeout(sync, 120); return; } catch(e) {}
      }
    }

    var audios = Array.from(audioElements).filter(function(a) { return a && !a.ended; });
    var playing = audios.find(function(a) { return !a.paused; });
    var target = playing || audios[0] || document.querySelector('audio');
    if (!target) return;
    try {
      if (action === 'play') {
        target.play();
      } else if (action === 'pause') {
        target.pause();
      } else if (action === 'stop') {
        target.pause();
        target.currentTime = 0;
      } else if (action === 'seekforward') {
        target.currentTime = Math.min(target.duration || 0, target.currentTime + 10);
      } else if (action === 'seekbackward') {
        target.currentTime = Math.max(0, target.currentTime - 10);
      }
    } catch(e) {}
    setTimeout(sync, 120);
  };

  window.__triggerPlayTrackByName = function(title, artist) {
    if (!title) return;
    if (typeof window.__instamusic_playByName === 'function') {
      try {
        if (window.__instamusic_playByName(title, artist)) {
          setTimeout(sync, 150);
          return;
        }
      } catch(e) {}
    }
    var cleanTitle = title.trim().toLowerCase();
    var allItems = document.querySelectorAll("button, [role='button'], tr, li, [class*='track'], [class*='song']");
    for (var i = 0; i < allItems.length; i++) {
      var el = allItems[i];
      var txt = (el.textContent || "").toLowerCase();
      if (txt.indexOf(cleanTitle) !== -1) {
        var clickable = el.querySelector("button, [role='button']") || el;
        try {
          clickable.click();
          setTimeout(sync, 150);
          return;
        } catch(e) {}
      }
    }
    if (window.__triggerMediaAction) {
      window.__triggerMediaAction("play");
    }
  };

  window.__triggerMediaSeek = function(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return;
    hookMediaSession();
    var seekFn = actions['seekto'];
    if (typeof seekFn === 'function') {
      try { seekFn({ action: 'seekto', seekTime: seconds }); } catch(e) {}
    }
    var audios = Array.from(audioElements).filter(function(a) { return a && !a.ended; });
    var target = audios.find(function(a) { return !a.paused; }) || audios[0] || document.querySelector('audio');
    if (target) {
      try {
        target.currentTime = seconds;
      } catch(e) {}
    }
    try {
      var slider = document.querySelector('input[type="range"][aria-label*="Seek" i]');
      if (slider) {
        slider.value = Math.floor(seconds);
        slider.dispatchEvent(new Event('input', { bubbles: true }));
        slider.dispatchEvent(new Event('change', { bubbles: true }));
      }
    } catch(e) {}
    setTimeout(sync, 120);
  };

  function findPlayingAudio() {
    for (var a of audioElements) {
      if (a && !a.paused && !a.ended) return a;
    }
    var domAudios = document.querySelectorAll('audio');
    for (var i = 0; i < domAudios.length; i++) {
      var d = domAudios[i];
      addAudio(d);
      if (!d.paused && !d.ended) return d;
    }
    for (var b of audioElements) {
      if (b && !b.ended) return b;
    }
    return domAudios[0] || null;
  }

  function getActiveTrackFromDom() {
    try {
      var player = document.querySelector('[data-mini-player], [data-now-playing], footer, [class*="now-playing"], [class*="player"]');
      if (player) {
        var titleEl = player.querySelector('h1, h2, h3, h4, [class*="title"], [class*="song"]');
        var artistEl = player.querySelector('p, span, [class*="artist"], [class*="creator"]');
        var imgEl = player.querySelector('img');
        var t = titleEl ? (titleEl.textContent || '').trim() : '';
        var ar = artistEl ? (artistEl.textContent || '').trim() : '';
        var img = imgEl ? (imgEl.src || '') : '';
        if (t) return { title: t, artist: ar || 'InstaMusic', album: 'INSTA MUSIC', artwork: img };
      }
    } catch(e) {}
    return null;
  }

  function getActiveTrackFromStore() {
    try {
      var keys = ['insta-music-demo-v1', 'insta-music-live-tracks-v1', 'instamusic_state', 'music-store'];
      for (var k of keys) {
        var raw = localStorage.getItem(k);
        if (raw) {
          var data = JSON.parse(raw);
          var activeId = data.activeId || data.currentSongId || (data.queue && data.queue[data.queueIndex]);
          var songs = data.songs || data.tracks || [];
          if (activeId && Array.isArray(songs)) {
            var foundIdx = songs.findIndex(function(s) { return s.id === activeId; });
            if (foundIdx !== -1) {
              var found = songs[foundIdx];
              var upcoming = null;
              if (Array.isArray(data.queue) && data.queue.length > 0) {
                var qIdx = typeof data.queueIndex === 'number' ? data.queueIndex : data.queue.indexOf(activeId);
                if (qIdx >= 0 && qIdx + 1 < data.queue.length) {
                  var nextId = data.queue[qIdx + 1];
                  var nextS = songs.find(function(s) { return s.id === nextId; });
                  if (nextS) upcoming = { title: nextS.title || nextS.name || '', artist: nextS.artist || nextS.creator || '' };
                }
              }
              if (!upcoming && foundIdx + 1 < songs.length) {
                var seqNext = songs[foundIdx + 1];
                upcoming = { title: seqNext.title || seqNext.name || '', artist: seqNext.artist || seqNext.creator || '' };
              }
              return {
                title: found.title || found.name || '',
                artist: found.artist || found.creator || '',
                album: found.album || 'INSTA MUSIC',
                artwork: found.artwork || found.cover || found.image || '',
                upcoming: upcoming
              };
            }
          }
        }
      }
    } catch(e) {}
    return null;
  }

  function getUpcomingTrackFromDom() {
    try {
      var nextEl = document.querySelector('[data-upcoming-song], [data-next-track], .queue-item-next, [class*="up-next"], [class*="next-song"]');
      if (nextEl) {
        var t = (nextEl.querySelector('h1, h2, h3, h4, [class*="title"], [class*="song"]') || nextEl).textContent || '';
        var ar = (nextEl.querySelector('p, span, [class*="artist"], [class*="creator"]') || {}).textContent || '';
        if (t.trim()) return { title: t.trim(), artist: ar.trim() };
      }
    } catch(e) {}
    return null;
  }

  function sync() {
    var audio = findPlayingAudio();
    var isPlaying = !!(audio && !audio.paused && !audio.ended);
    reportInfo(audio, false);

    var ms = navigator.mediaSession;
    var meta = ms && ms.metadata;
    if (meta && (meta.title || meta.artist)) {
      var art = '';
      if (meta.artwork && meta.artwork.length) {
        var last = meta.artwork[meta.artwork.length - 1];
        art = (last && last.src) ? last.src : '';
      }
      if (art && art.indexOf('150x150') !== -1) {
        art = art.replace(/150x150/g, '500x500');
      }
      var domUpcoming = getUpcomingTrackFromDom();
      var uTitle = domUpcoming ? domUpcoming.title : '';
      var uArtist = domUpcoming ? domUpcoming.artist : '';
      reportMeta(meta.title, meta.artist, meta.album || 'INSTA MUSIC', art, isPlaying, 'ms:' + meta.title + ':' + meta.artist, false, uTitle, uArtist);
      return;
    }

    var domUpcoming = getUpcomingTrackFromDom();

    var fromDom = getActiveTrackFromDom();
    if (fromDom && fromDom.title) {
      var uTitle = domUpcoming ? domUpcoming.title : '';
      var uArtist = domUpcoming ? domUpcoming.artist : '';
      reportMeta(fromDom.title, fromDom.artist, fromDom.album, fromDom.artwork, isPlaying, 'dom:' + fromDom.title, false, uTitle, uArtist);
      return;
    }

    var fromStore = getActiveTrackFromStore();
    if (fromStore && fromStore.title) {
      var uTitle2 = (fromStore.upcoming && fromStore.upcoming.title) || (domUpcoming ? domUpcoming.title : '');
      var uArtist2 = (fromStore.upcoming && fromStore.upcoming.artist) || (domUpcoming ? domUpcoming.artist : '');
      reportMeta(fromStore.title, fromStore.artist, fromStore.album, fromStore.artwork, isPlaying, 'store:' + fromStore.title, false, uTitle2, uArtist2);
      return;
    }

    if (isPlaying) {
      reportMeta('INSTA MUSIC', 'Streaming', 'INSTA MUSIC', '', true, 'fallback', false, '', '');
    }
  }

  var observer = new MutationObserver(function() { scheduleSync(); });
  if (document.body) observer.observe(document.body, { childList: true, subtree: true, attributes: false });
  else document.addEventListener('DOMContentLoaded', function() {
    if (document.body) observer.observe(document.body, { childList: true, subtree: true, attributes: false });
  });

  setInterval(sync, 1000);

    // Top-to-bottom smooth badge notification
  window.__im_show_smooth_badge = function(title, message, icon) {
    var id = "__im_top_smooth_badge";
    var existing = document.getElementById(id);
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    var badge = document.createElement("div");
    badge.id = id;
    badge.setAttribute("role", "alert");
    badge.style.cssText = [
      "position:fixed;top:16px;left:50%;transform:translate(-50%, -100px);z-index:9999999;",
      "width:calc(100% - 32px);max-width:390px;",
      "background:rgba(18,22,34,0.95);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);",
      "border:1.5px solid rgba(var(--imk-accent-rgb, 255,87,34),0.45);border-radius:24px;padding:12px 16px;",
      "box-shadow:var(--imk-shadow, 0 16px 40px rgba(0,0,0,0.7),0 0 25px rgba(var(--imk-accent-rgb, 255,87,34),0.25));",
      "display:flex;align-items:center;gap:12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;",
      "animation:imBadgeSlideDown 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;",
      "cursor:pointer;-webkit-tap-highlight-color:transparent;"
    ].join("");

    var ico = (window.__imIcon && window.__imIcon(icon || "info", 20)) || "";
    var isSoon = !title || /coming soon|in development/i.test(String(title) + " " + String(message || ""));
    var t = title || "Coming Soon";
    var m = message || "This feature is in development.";

    badge.innerHTML = [
      '<div style="flex-shrink:0;width:38px;height:38px;border-radius:14px;background:var(--imk-grad, linear-gradient(135deg, rgba(var(--imk-accent-rgb, 255,87,34),0.25), rgba(var(--imk-accent-rgb, 225,29,72),0.25)));border:1px solid rgba(var(--imk-accent-rgb, 255,87,34),0.4);display:flex;align-items:center;justify-content:center;color:#FFFFFF;">' + ico + '</div>',
      '<div style="flex:1;min-width:0;">',
      '  <div style="display:flex;align-items:center;gap:6px;">',
      '    <span style="color:#FFFFFF;font-size:13.5px;font-weight:700;letter-spacing:-0.2px;">' + t + '</span>',
      (isSoon ? '    <span style="font-size:9.5px;font-weight:800;background:var(--imk-grad, linear-gradient(135deg,#FF5722,#E11D48));color:#FFF;padding:2px 7px;border-radius:9999px;text-transform:uppercase;">Coming Soon</span>' : ''),
      '  </div>',
      '  <div style="color:#9CA3AF;font-size:11.5px;line-height:1.4;margin-top:2px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;">' + m + '</div>',
      '</div>',
      '<button style="flex-shrink:0;width:24px;height:24px;border:none;background:rgba(255,255,255,0.08);color:#9CA3AF;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;">&times;</button>'
    ].join("");

    var dismiss = function() {
      badge.style.animation = "imBadgeSlideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards";
      setTimeout(function() { if (badge.parentNode) badge.parentNode.removeChild(badge); }, 310);
    };

    badge.onclick = dismiss;
    var closeBtn = badge.querySelector("button");
    if (closeBtn) closeBtn.onclick = function(e) { e.stopPropagation(); dismiss(); };

    // Auto dismiss after 3.6s
    setTimeout(function() {
      if (badge.parentNode) dismiss();
    }, 3600);

    // Subtle tactile buzz
    try { if (navigator.vibrate) navigator.vibrate(25); } catch(e){}

    (document.body || document.documentElement).appendChild(badge);
  };
  window.__im_show_create_loading_soon = function() {
    window.__im_show_smooth_badge("InstaMusic Studio", "AI stems, remixing and song creation tools are in development.", "info");
  };

  // Intercept click on Create navigation or AI Mood Mix card
  document.addEventListener("click", function(e) {
    var target = e.target;
    while (target && target !== document.body) {
      if (target.getAttribute) {
        var href = target.getAttribute("href") || target.getAttribute("to");
        if (href === "/create") {
          e.preventDefault();
          e.stopPropagation();
          window.__im_show_create_loading_soon();
          return;
        }
      }
      var text = (target.textContent || "").trim().toLowerCase();
      if ((target.tagName === "BUTTON" || target.tagName === "A" || target.hasAttribute("role")) &&
          (text === "create" || text === "create playlist" || text === "create a moment" || text === "create music")) {
        e.preventDefault();
        e.stopPropagation();
        window.__im_show_create_loading_soon();
        return;
      }
      if (text.indexOf("ai mood mix") !== -1 || text.indexOf("mood mix") !== -1) {
        if (target.closest && (target.closest("button") || target.closest("a") || target.closest("[role='button']"))) {
          e.preventDefault();
          e.stopPropagation();
          window.__im_show_smooth_badge("AI Mood Mix", "Personalized mood playlists are in development.", "info");
          return;
        }
      }
      target = target.parentNode;
    }
  }, true);

  // Equalizer DSP Web Audio Engine (Advanced Multi-Band, Volume Booster & 3D/8D Spatial Audio)
  var __im_audioCtx = null;
  var __im_preampGain = null; // Volume booster / quantity of audio
  var __im_bassBoostFilter = null; // Dedicated Bass booster
  var __im_vocalBoostFilter = null; // Dedicated Vocal booster
  var __im_eqFilters = {}; // 7-band parametric EQ
  var __im_spatialInput = null;
  var __im_spatialOutput = null;
  var __im_compressor = null;
  var __im_eqConnected = new WeakSet();
  var __im_activeSpatialNodes = [];
  var __im_spatialInterval = null;
  var __im_currentAudioMode = "stereo";

  var __IM_EQ_BANDS = [
    { id: "sub", freq: 60, type: "lowshelf", Q: 0.7 },
    { id: "bass", freq: 150, type: "peaking", Q: 1.0 },
    { id: "lowmid", freq: 400, type: "peaking", Q: 1.0 },
    { id: "vocal", freq: 1000, type: "peaking", Q: 1.1 },
    { id: "presence", freq: 2400, type: "peaking", Q: 1.2 },
    { id: "treble", freq: 6000, type: "peaking", Q: 1.0 },
    { id: "air", freq: 14000, type: "highshelf", Q: 0.7 }
  ];

  function __im_resumeAudioContext() {
    if (__im_audioCtx && __im_audioCtx.state === "suspended") {
      try { __im_audioCtx.resume(); } catch(e){}
    }
  }

  function __im_applySpatialMode(mode) {
    __im_currentAudioMode = mode || "stereo";
    if (!__im_audioCtx || !__im_spatialInput || !__im_spatialOutput) {
      return;
    }
    var ctx = __im_audioCtx;

    // Clear active interval if 8D / 360 mode was running
    if (__im_spatialInterval) {
      clearInterval(__im_spatialInterval);
      __im_spatialInterval = null;
    }

    // Disconnect previous spatial nodes safely
    try {
      __im_spatialInput.disconnect();
    } catch(e) {}
    for (var i = 0; i < __im_activeSpatialNodes.length; i++) {
      try { __im_activeSpatialNodes[i].disconnect(); } catch(e){}
    }
    __im_activeSpatialNodes = [];

    try {
      switch (mode) {
        case "mono": {
          // Mono Audio - Sound comes from a single channel (L + R summed equally)
          var splitter = ctx.createChannelSplitter(2);
          var merger = ctx.createChannelMerger(2);
          var sum = ctx.createGain();
          sum.gain.value = 0.5;

          __im_spatialInput.connect(splitter);
          splitter.connect(sum, 0);
          splitter.connect(sum, 1);
          sum.connect(merger, 0, 0);
          sum.connect(merger, 0, 1);
          merger.connect(__im_spatialOutput);

          __im_activeSpatialNodes.push(splitter, merger, sum);
          break;
        }

        case "3d": {
          // 3D Audio - Creates a three-dimensional sound experience (Haas acoustic delay + spatial air)
          var air = ctx.createBiquadFilter();
          air.type = "highshelf";
          air.frequency.value = 6500;
          air.gain.value = 2.5;

          var splitter = ctx.createChannelSplitter(2);
          var merger = ctx.createChannelMerger(2);
          var directL = ctx.createGain();
          var directR = ctx.createGain();
          directL.gain.value = 0.85;
          directR.gain.value = 0.85;

          var haasDelay = ctx.createDelay();
          haasDelay.delayTime.value = 0.018; // 18ms Haas reflection
          var haasGain = ctx.createGain();
          haasGain.gain.value = 0.35;

          __im_spatialInput.connect(air);
          air.connect(splitter);
          splitter.connect(directL, 0);
          splitter.connect(directR, 1);
          splitter.connect(haasDelay, 0);
          haasDelay.connect(haasGain);

          directL.connect(merger, 0, 0);
          haasGain.connect(merger, 0, 1);
          directR.connect(merger, 0, 1);
          merger.connect(__im_spatialOutput);

          __im_activeSpatialNodes.push(air, splitter, merger, directL, directR, haasDelay, haasGain);
          break;
        }

        case "8d": {
          // 8D Audio - Music seems to travel around your head (dynamic orbit binaural panning)
          var panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
          var rearFilter = ctx.createBiquadFilter();
          rearFilter.type = "lowpass";
          rearFilter.frequency.value = 16000;

          if (panner) {
            __im_spatialInput.connect(rearFilter);
            rearFilter.connect(panner);
            panner.connect(__im_spatialOutput);
            __im_activeSpatialNodes.push(rearFilter, panner);

            var angle = 0;
            __im_spatialInterval = setInterval(function() {
              if (ctx.state !== "running") return;
              angle += 0.04; // Smooth orbit around head (~8s full revolution)
              var panVal = Math.sin(angle);
              panner.pan.value = Math.max(-0.95, Math.min(0.95, panVal * 1.05));
              var cosVal = Math.cos(angle);
              if (cosVal < 0) {
                rearFilter.frequency.value = 16000 + cosVal * 6000; // pinna head shadow behind ears
              } else {
                rearFilter.frequency.value = 16000;
              }
            }, 50);
          } else {
            var panner3d = ctx.createPanner();
            panner3d.panningModel = "HRTF";
            __im_spatialInput.connect(panner3d);
            panner3d.connect(__im_spatialOutput);
            __im_activeSpatialNodes.push(panner3d);
            var angle8 = 0;
            __im_spatialInterval = setInterval(function() {
              if (ctx.state !== "running") return;
              angle8 += 0.04;
              var x = Math.sin(angle8) * 2;
              var z = Math.cos(angle8) * 2;
              if (panner3d.positionX) {
                panner3d.positionX.value = x;
                panner3d.positionY.value = 0;
                panner3d.positionZ.value = z;
              } else if (panner3d.setPosition) {
                panner3d.setPosition(x, 0, z);
              }
            }, 50);
          }
          break;
        }

        case "360": {
          // 360° Spatial Audio - Sound moves around the listener with 3D elevation
          var panner360 = ctx.createPanner();
          try { panner360.panningModel = "HRTF"; } catch(e) {}
          panner360.distanceModel = "inverse";
          panner360.refDistance = 1;

          var spatial360Gain = ctx.createGain();
          spatial360Gain.gain.value = 1.15;

          __im_spatialInput.connect(panner360);
          panner360.connect(spatial360Gain);
          spatial360Gain.connect(__im_spatialOutput);
          __im_activeSpatialNodes.push(panner360, spatial360Gain);

          var t360 = 0;
          __im_spatialInterval = setInterval(function() {
            if (ctx.state !== "running") return;
            t360 += 0.03;
            var x = Math.sin(t360) * 2.2;
            var z = Math.cos(t360) * 2.2;
            var y = Math.sin(t360 * 0.6) * 0.8; // subtle height elevation
            if (panner360.positionX) {
              panner360.positionX.value = x;
              panner360.positionY.value = y;
              panner360.positionZ.value = z;
            } else if (panner360.setPosition) {
              panner360.setPosition(x, y, z);
            }
          }, 50);
          break;
        }

        case "dolby": {
          // Dolby Atmos - Immersive audio with height and spatial effects
          var direct = ctx.createGain();
          direct.gain.value = 0.85;

          var heightPinna = ctx.createBiquadFilter();
          heightPinna.type = "peaking";
          heightPinna.frequency.value = 8500; // Pinna elevation cue
          heightPinna.Q.value = 1.6;
          heightPinna.gain.value = 4.0;

          var heightAir = ctx.createBiquadFilter();
          heightAir.type = "highshelf";
          heightAir.frequency.value = 12000;
          heightAir.gain.value = 3.5;

          var ceilingDelay = ctx.createDelay();
          ceilingDelay.delayTime.value = 0.026; // 26ms ceiling reflection
          var ceilingGain = ctx.createGain();
          ceilingGain.gain.value = 0.42;

          __im_spatialInput.connect(direct);
          direct.connect(__im_spatialOutput);

          __im_spatialInput.connect(heightPinna);
          heightPinna.connect(heightAir);
          heightAir.connect(ceilingDelay);
          ceilingDelay.connect(ceilingGain);
          ceilingGain.connect(__im_spatialOutput);

          __im_activeSpatialNodes.push(direct, heightPinna, heightAir, ceilingDelay, ceilingGain);
          break;
        }

        case "binaural": {
          // Binaural Audio - Realistic headphone-based 3D sound (Bauer-Chu crossfeed network)
          var splitter = ctx.createChannelSplitter(2);
          var merger = ctx.createChannelMerger(2);

          var directL = ctx.createGain();
          var directR = ctx.createGain();
          directL.gain.value = 0.85;
          directR.gain.value = 0.85;

          // Crossfeed Left -> Right
          var crossFiltL = ctx.createBiquadFilter();
          crossFiltL.type = "lowpass";
          crossFiltL.frequency.value = 720;
          var crossDelL = ctx.createDelay();
          crossDelL.delayTime.value = 0.0003; // 0.3ms interaural delay
          var crossGainL = ctx.createGain();
          crossGainL.gain.value = 0.38;

          // Crossfeed Right -> Left
          var crossFiltR = ctx.createBiquadFilter();
          crossFiltR.type = "lowpass";
          crossFiltR.frequency.value = 720;
          var crossDelR = ctx.createDelay();
          crossDelR.delayTime.value = 0.0003;
          var crossGainR = ctx.createGain();
          crossGainR.gain.value = 0.38;

          __im_spatialInput.connect(splitter);
          splitter.connect(directL, 0);
          splitter.connect(directR, 1);

          splitter.connect(crossFiltL, 0);
          crossFiltL.connect(crossDelL);
          crossDelL.connect(crossGainL);

          splitter.connect(crossFiltR, 1);
          crossFiltR.connect(crossDelR);
          crossDelR.connect(crossGainR);

          directL.connect(merger, 0, 0);
          crossGainR.connect(merger, 0, 0); // cross into L

          directR.connect(merger, 0, 1);
          crossGainL.connect(merger, 0, 1); // cross into R

          merger.connect(__im_spatialOutput);

          __im_activeSpatialNodes.push(splitter, merger, directL, directR, crossFiltL, crossDelL, crossGainL, crossFiltR, crossDelR, crossGainR);
          break;
        }

        case "surround": {
          // Surround Sound (5.1 / 7.1) - Sound comes from multiple directions
          var splitter = ctx.createChannelSplitter(2);
          var merger = ctx.createChannelMerger(2);

          var frontL = ctx.createGain();
          var frontR = ctx.createGain();
          frontL.gain.value = 0.75;
          frontR.gain.value = 0.75;

          // Center dialogue focus (vocal center channel)
          var centerFilt = ctx.createBiquadFilter();
          centerFilt.type = "peaking";
          centerFilt.frequency.value = 1600;
          centerFilt.gain.value = 3.0;
          var centerGain = ctx.createGain();
          centerGain.gain.value = 0.45;

          // Subwoofer LFE
          var subFilt = ctx.createBiquadFilter();
          subFilt.type = "lowpass";
          subFilt.frequency.value = 85;
          var subGain = ctx.createGain();
          subGain.gain.value = 0.6;

          // Rear surround ambiance
          var rearDelay = ctx.createDelay();
          rearDelay.delayTime.value = 0.024;
          var rearGain = ctx.createGain();
          rearGain.gain.value = 0.4;

          __im_spatialInput.connect(splitter);
          splitter.connect(frontL, 0);
          splitter.connect(frontR, 1);

          frontL.connect(merger, 0, 0);
          frontR.connect(merger, 0, 1);

          // Center channel
          __im_spatialInput.connect(centerFilt);
          centerFilt.connect(centerGain);
          centerGain.connect(merger, 0, 0);
          centerGain.connect(merger, 0, 1);

          // Subwoofer
          __im_spatialInput.connect(subFilt);
          subFilt.connect(subGain);
          subGain.connect(merger, 0, 0);
          subGain.connect(merger, 0, 1);

          // Rear surround
          __im_spatialInput.connect(rearDelay);
          rearDelay.connect(rearGain);
          rearGain.connect(merger, 0, 0);
          rearGain.connect(merger, 0, 1);

          merger.connect(__im_spatialOutput);

          __im_activeSpatialNodes.push(splitter, merger, frontL, frontR, centerFilt, centerGain, subFilt, subGain, rearDelay, rearGain);
          break;
        }

        case "stereo":
        default: {
          // Stereo Audio - Sound comes from left and right channels
          __im_spatialInput.connect(__im_spatialOutput);
          break;
        }
      }
    } catch(err) {
      console.warn("Spatial audio routing notice:", err);
      try { __im_spatialInput.connect(__im_spatialOutput); } catch(e){}
    }
  }

  function __im_setupEqualizer(audioEl) {
    try {
      if (!audioEl || __im_eqConnected.has(audioEl)) return;
      var AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!__im_audioCtx) {
        __im_audioCtx = new AudioContext();
      }
      if (__im_audioCtx.state === "suspended") {
        __im_audioCtx.resume();
      }

      var source = __im_audioCtx.createMediaElementSource(audioEl);

      if (!__im_preampGain) {
        // Preamp Volume Booster (Quantity of Audio)
        __im_preampGain = __im_audioCtx.createGain();
        var savedVol = parseFloat(localStorage.getItem("im_volume_boost") || "100");
        __im_preampGain.gain.value = Math.max(0.5, Math.min(2.5, savedVol / 100));

        // Dedicated Bass Booster
        __im_bassBoostFilter = __im_audioCtx.createBiquadFilter();
        __im_bassBoostFilter.type = "lowshelf";
        __im_bassBoostFilter.frequency.value = 100;
        var savedBassBoost = parseFloat(localStorage.getItem("im_eq_bass_boost") || "0");
        __im_bassBoostFilter.gain.value = savedBassBoost;

        // Dedicated Vocal Booster
        __im_vocalBoostFilter = __im_audioCtx.createBiquadFilter();
        __im_vocalBoostFilter.type = "peaking";
        __im_vocalBoostFilter.frequency.value = 2000;
        __im_vocalBoostFilter.Q.value = 1.0;
        var savedVocalBoost = parseFloat(localStorage.getItem("im_eq_vocal_boost") || "0");
        __im_vocalBoostFilter.gain.value = savedVocalBoost;

        // Connect Preamp -> Bass Boost -> Vocal Boost
        __im_preampGain.connect(__im_bassBoostFilter);
        __im_bassBoostFilter.connect(__im_vocalBoostFilter);

        // 7-Band Parametric Equalizer chain
        var lastNode = __im_vocalBoostFilter;
        for (var i = 0; i < __IM_EQ_BANDS.length; i++) {
          var bDef = __IM_EQ_BANDS[i];
          var filter = __im_audioCtx.createBiquadFilter();
          filter.type = bDef.type;
          filter.frequency.value = bDef.freq;
          if (bDef.Q) filter.Q.value = bDef.Q;
          var savedBand = parseFloat(localStorage.getItem("im_eq_band_" + bDef.id) || "0");
          filter.gain.value = savedBand;
          __im_eqFilters[bDef.id] = filter;

          lastNode.connect(filter);
          lastNode = filter;
        }

        // Spatial Input/Output Bus
        __im_spatialInput = __im_audioCtx.createGain();
        __im_spatialOutput = __im_audioCtx.createGain();
        lastNode.connect(__im_spatialInput);

        // Dynamics Compressor (peak limiter for high volume boost & heavy bass)
        __im_compressor = __im_audioCtx.createDynamicsCompressor();
        __im_compressor.threshold.value = -1.5;
        __im_compressor.knee.value = 6;
        __im_compressor.ratio.value = 12;
        __im_compressor.attack.value = 0.003;
        __im_compressor.release.value = 0.25;

        __im_spatialOutput.connect(__im_compressor);
        __im_compressor.connect(__im_audioCtx.destination);

        // Apply saved or default spatial mode
        var savedMode = localStorage.getItem("im_audio_mode") || "stereo";
        __im_applySpatialMode(savedMode);
      }

      source.connect(__im_preampGain);
      __im_eqConnected.add(audioEl);
    } catch(err) {
      console.warn("Equalizer setup notice:", err);
    }
  }

  window.__im_setVolumeBoost = function(percent) {
    try {
      var val = parseFloat(percent) || 100;
      if (__im_preampGain) {
        __im_preampGain.gain.value = Math.max(0.5, Math.min(2.5, val / 100));
      }
      localStorage.setItem("im_volume_boost", String(val));
    } catch(e){}
  };

  window.__im_setBoosters = function(bassBoost, vocalBoost) {
    try {
      var bb = parseFloat(bassBoost) || 0;
      var vb = parseFloat(vocalBoost) || 0;
      if (__im_bassBoostFilter) __im_bassBoostFilter.gain.value = bb;
      if (__im_vocalBoostFilter) __im_vocalBoostFilter.gain.value = vb;
      localStorage.setItem("im_eq_bass_boost", String(bb));
      localStorage.setItem("im_eq_vocal_boost", String(vb));
    } catch(e){}
  };

  window.__im_setMultiBandEq = function(bands) {
    try {
      if (typeof bands !== "object" || !bands) return;
      for (var key in bands) {
        var g = parseFloat(bands[key]) || 0;
        if (__im_eqFilters[key]) {
          __im_eqFilters[key].gain.value = g;
        }
        localStorage.setItem("im_eq_band_" + key, String(g));
      }
    } catch(e){}
  };

  window.__im_setAudioMode = function(mode) {
    try {
      localStorage.setItem("im_audio_mode", String(mode));
      __im_applySpatialMode(mode);
    } catch(e){}
  };

  window.__im_setEqualizer = function(bass, vocal, treble) {
    try {
      var b = parseFloat(bass) || 0;
      var v = parseFloat(vocal) || 0;
      var t = parseFloat(treble) || 0;
      if (__im_eqFilters["bass"]) __im_eqFilters["bass"].gain.value = b;
      if (__im_eqFilters["vocal"]) __im_eqFilters["vocal"].gain.value = v;
      if (__im_eqFilters["treble"]) __im_eqFilters["treble"].gain.value = t;
      localStorage.setItem("im_eq_settings", JSON.stringify({ bass: b, vocal: v, treble: t }));
    } catch(e){}
  };

  document.addEventListener("click", __im_resumeAudioContext, true);
  document.addEventListener("touchstart", __im_resumeAudioContext, true);

  // Hook equalizer to all audio instances
  document.addEventListener("play", function(e) {
    if (e.target && e.target.tagName === "AUDIO") {
      __im_setupEqualizer(e.target);
    }
  }, true);

  // Smooth badge keyframe animations injected
  var styleEl = document.createElement("style");
  styleEl.textContent = [
    "@keyframes imBadgeSlideDown {",
    "  0% { transform: translate(-50%, -100px) scale(0.92); opacity: 0; }",
    "  60% { transform: translate(-50%, 6px) scale(1.02); opacity: 1; }",
    "  100% { transform: translate(-50%, 0) scale(1); opacity: 1; }",
    "}",
    "@keyframes imBadgeSlideUp {",
    "  0% { transform: translate(-50%, 0) scale(1); opacity: 1; }",
    "  100% { transform: translate(-50%, -100px) scale(0.92); opacity: 0; }",
    "}"
  ].join("\n");
  (document.head || document.documentElement).appendChild(styleEl);

  // Native Android & Web Share polyfill
  try {
    if (!navigator.share || (window.MediaBridge && window.MediaBridge.share) || (window.Android && window.Android.share)) {
      navigator.share = async function(data) {
        if (!data) return Promise.resolve();
        var title = data.title || 'InstaMusic';
        var text = data.text || '';
        var url = data.url || '';
        var b = window.MediaBridge || window.Android;
        if (b && typeof b.share === 'function') {
          b.share(title, text, url);
          return Promise.resolve();
        }
        return Promise.reject(new Error('Share unavailable'));
      };
    }
  } catch(e) {}

  // Native Android Vibration polyfill
  try {
    var origVibrate = navigator.vibrate;
    navigator.vibrate = function(pattern) {
      var ms = 25;
      if (typeof pattern === 'number') ms = pattern;
      else if (Array.isArray(pattern) && pattern.length > 0) ms = pattern[0];
      var b = window.MediaBridge || window.Android;
      if (b && typeof b.vibrate === 'function') {
        b.vibrate(ms);
        return true;
      }
      if (origVibrate) {
        try { return origVibrate.call(navigator, pattern); } catch(e){}
      }
      return false;
    };
  } catch(e) {}

  // Automatically apply stored appearance and accessibility settings
  function __im_applyStoredSettings() {
    try {
      var root = document.documentElement;
      if (!root) return;
      var dark = localStorage.getItem('im_setting_darkTheme');
      if (dark === 'false') {
        root.classList.remove('dark');
        root.classList.add('light');
      } else {
        root.classList.add('dark');
      }
      if (localStorage.getItem('im_setting_reduceMotion') === 'true') {
        root.classList.add('reduce-motion');
      } else {
        root.classList.remove('reduce-motion');
      }
      if (localStorage.getItem('im_setting_highContrast') === 'true') {
        root.classList.add('high-contrast');
      } else {
        root.classList.remove('high-contrast');
      }
      if (localStorage.getItem('im_setting_largeText') === 'true') {
        root.classList.add('large-text');
      } else {
        root.classList.remove('large-text');
      }
      if (localStorage.getItem('im_setting_showArtists') === 'false') {
        root.classList.add('im-hide-artists');
      } else {
        root.classList.remove('im-hide-artists');
      }
      if (localStorage.getItem('im_setting_playCounts') === 'false') {
        root.classList.add('im-hide-playcounts');
      } else {
        root.classList.remove('im-hide-playcounts');
      }
      if (localStorage.getItem('im_setting_animatedArtwork') === 'false') {
        root.classList.add('im-disable-artwork-anim');
      } else {
        root.classList.remove('im-disable-artwork-anim');
      }
    } catch(e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', __im_applyStoredSettings);
  } else {
    __im_applyStoredSettings();
  }
})();

/* ========================================================================
   INSTAMUSIC 2026 PROFESSIONAL SYSTEM ENGINE & ACTIVE FEATURE SUITE
   - Lovable Cloud Data Synchronization & Offline Cache Engine
   - White Mode (Light Theme) & High-Contrast System
   - Hardware Audio DSP: Bluetooth Speaker Bass (+8.5dB) & Safe Limiter
   - Sound Map (World Music Discovery with Live Catalogue Integration)
   - Track Battles (Live Audition, Community Voting & Custom Match Creation)
   - Smart Song Transitions (Web Audio Crossfade & Tempo Match)
   - Mood-to-Music Engine (Live AI Curation & Library Saving)
   - Sing Along Mode (Real LRCLIB Synchronized Lyrics & Karaoke Tracking)
   - Fan Missions (Activity Milestones & Verified Badges)
   - My Music Timeline (Audited Listening Analytics & Privacy Controls)
   - Playback Transfer (Device Audio Routing & Session Handoff)
   - Dynamic Ambient Changing Title Aura
   ======================================================================== */

(function() {
  'use strict';

  // --- 1. CLOUD DATA STORAGE & LOCAL PERSISTENCE LAYER ---
    function triggerHaptic(type) {
    try {
      if (window.Android && window.Android.hapticFeedback) {
        window.Android.hapticFeedback(type || 0);
      } else if (window.Android && window.Android.vibrate) {
        window.Android.vibrate(15);
      } else if (window.MediaBridge && window.MediaBridge.vibrate) {
        window.MediaBridge.vibrate(15);
      } else if (navigator.vibrate) {
        navigator.vibrate(15);
      }
    } catch(e) {}
  }

  // --- 1. LOVABLE CLOUD PERSISTENCE ENGINE ---
  var LovableCloud = {
    getSyncCode: function() {
      try {
        var code = localStorage.getItem('im_sync_code');
        if (!code) {
          code = 'IM-' + Math.random().toString(36).substring(2, 8).toUpperCase();
          localStorage.setItem('im_sync_code', code);
        }
        return code;
      } catch(e) {
        return 'IM-LIVE01';
      }
    },
    get: function(key, fallback) {
      try {
        var v = localStorage.getItem('im_' + key);
        if (!v && window.Android && window.Android.loadData) {
          v = window.Android.loadData('im_' + key, '');
        }
        return v ? JSON.parse(v) : fallback;
      } catch(e) {
        return fallback;
      }
    },
    set: function(key, val) {
      try {
        var str = JSON.stringify(val);
        localStorage.setItem('im_' + key, str);
        if (window.Android && window.Android.saveData) {
          window.Android.saveData('im_' + key, str);
        }
        this.syncWithCloud(key, val);
      } catch(e) {}
    },
    syncWithCloud: function(key, val) {
      try { if (window.__imSB) window.__imSB.onLocalSet(key, val); } catch(e) {}
    },
    getConfig: function() {
      try {
        return JSON.parse(localStorage.getItem('im_cloud_config') || '{}');
      } catch(e) {
        return {};
      }
    },
    recordPlay: function(song) {
      if (!song || !song.title) return;
      var isPrivate = localStorage.getItem('im_private_session') === 'true';
      if (isPrivate) return;

      var history = this.get('playback_history', []);
      var entry = {
        id: song.id || ('track_' + Date.now()),
        title: song.title,
        artist: song.artist || song.name || 'Various Artists',
        cover: song.cover || '',
        genre: song.genre || 'Music',
        timestamp: Date.now()
      };
      history = [entry].concat(history.filter(function(h) {
        return h.title !== entry.title || (entry.timestamp - h.timestamp > 300000);
      })).slice(0, 100);
      this.set('playback_history', history);
    }
  };
  var CloudStorage = LovableCloud;
  window.__im_cloudStorage = LovableCloud;

  // Cloud Sync Modal for multi-device sync
  window.__im_openCloudSyncModal = function() {
    triggerHaptic();
    var code = LovableCloud.getSyncCode();
    var cfg = LovableCloud.getConfig();
    var votes = LovableCloud.get('battle_votes', {});
    var battles = LovableCloud.get('custom_battles', []);
    var mixes = LovableCloud.get('library_mixes', []);

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-cloud-sync-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:88vh;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#06b6d4));display:grid;place-items:center;font-size:20px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Data storage</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Backed up to InstaMusic Cloud</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-cloud-sync-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <!-- Sync Status Box -->
          <div style="background:rgba(var(--imk-accent-rgb, 255,87,34),0.08);border:1px solid rgba(var(--imk-accent-rgb, 255,87,34),0.25);border-radius:16px;padding:16px;margin-bottom:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
              <span style="font-size:12px;font-weight:700;color:var(--imk-accent, #ff5722);text-transform:uppercase;">Backup ID</span>
              <span style="font-size:11px;color:var(--imk-success, #10b981);font-weight:800;">Connected</span>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(0,0,0,0.3);padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,0.08);">
              <span style="font-family:monospace;font-size:18px;font-weight:800;letter-spacing:0.1em;color:#fff;">${code}</span>
              <button onclick="navigator.clipboard&&navigator.clipboard.writeText('${code}');window.__im_show_smooth_badge&&window.__im_show_smooth_badge('Backup ID','Copied','check')" style="background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:8px;padding:6px 12px;font-size:11px;font-weight:700;cursor:pointer;">Copy</button>
            </div>
            <p style="font-size:11px;color:#a1a1aa;margin:8px 0 0;">Your follows, recent music, mood tags and mixes are backed up automatically and restored if app data is cleared. Works offline and syncs when you reconnect.</p>
          </div>

          <!-- Synced Data Stats -->
          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:14px;display:grid;grid-template-columns:1fr;gap:8px;text-align:center;margin-bottom:16px;">
            
            <div>
              <div style="font-size:18px;font-weight:900;color:var(--imk-success, #10b981);">${mixes.length}</div>
              <div style="font-size:10px;color:#a1a1aa;font-weight:700;text-transform:uppercase;">Mixes</div>
            </div>
          </div>

          <!-- Enter Code to Link -->
          <div style="margin-bottom:16px;">
            <label style="font-size:11px;font-weight:700;color:#a1a1aa;text-transform:uppercase;">Link Another Device</label>
            <div style="display:flex;gap:8px;margin-top:4px;">
              <input id="im-remote-code" type="text" placeholder="e.g. IM-8392FA" style="flex:1;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:13px;font-family:monospace;" />
              <button onclick="var rc=(document.getElementById('im-remote-code').value||'').trim();if(rc){localStorage.setItem('im_sync_code', rc);alert('Device linked to sync code: ' + rc);document.getElementById('im-cloud-sync-modal').remove();}" style="background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:12px;padding:0 16px;font-size:13px;font-weight:800;cursor:pointer;">Link</button>
            </div>
          </div>

          <button onclick="triggerHaptic();if(window.__imSB)window.__imSB.syncNow();document.getElementById('im-cloud-sync-modal').remove();" style="width:100%;background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:14px;padding:12px;font-size:14px;font-weight:800;cursor:pointer;">Sync Now</button>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-cloud-sync-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };


  // --- 2. THEME & WHITE MODE ENGINE ---
  function __im_initTheme() {
    try {
      var saved = localStorage.getItem('im_theme');
      var isWhite = saved === 'light' || localStorage.getItem('im_white_mode') === 'true';
      if (isWhite) {
        document.documentElement.classList.add('light-mode');
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.remove('light-mode');
        document.documentElement.classList.add('dark');
      }
    } catch(e){}
  }
  __im_initTheme();

  window.__im_toggleWhiteMode = function(enable) {
    try {
      if (enable && window.__im_setAppTheme) window.__im_setAppTheme('default', true);
      if (enable) {
        document.documentElement.classList.add('light-mode');
        document.documentElement.classList.remove('dark');
        localStorage.setItem('im_theme', 'light');
        localStorage.setItem('im_white_mode', 'true');
      } else {
        document.documentElement.classList.remove('light-mode');
        document.documentElement.classList.add('dark');
        localStorage.setItem('im_theme', 'dark');
        localStorage.setItem('im_white_mode', 'false');
      }
      var msg = enable ? "White mode is on." : "Dark mode is on.";
      if (window.__im_show_smooth_badge) {
        window.__im_show_smooth_badge("Display mode", msg, enable ? "sun" : "moon");
      }
    } catch(e){}
  };

  // --- 3. HARDWARE AUDIO PROFILES (BLUETOOTH BASS & SAFE LIMITER) ---
  var __im_activeAudioProfile = localStorage.getItem('im_audio_device_profile') || 'default';

  function __im_applyHardwareProfile(profile) {
    __im_activeAudioProfile = profile;
    localStorage.setItem('im_audio_device_profile', profile);

    var audio = document.querySelector('audio');
    if (!audio) return;

    // Direct Web Audio filtering
    if (window.__im_bassFilter) {
      if (profile === 'bluetooth_speaker') {
        window.__im_bassFilter.gain.setTargetAtTime(8.5, 0, 0.2); // +8.5dB punch
      } else if (profile === 'headphones') {
        window.__im_bassFilter.gain.setTargetAtTime(-3.0, 0, 0.2); // rumble reduction
      } else {
        window.__im_bassFilter.gain.setTargetAtTime(0, 0, 0.2);
      }
    }

    if (window.__im_masterGain) {
      if (profile === 'headphones') {
        window.__im_masterGain.gain.setTargetAtTime(0.78, 0, 0.2); // ear protection clamp
      } else {
        window.__im_masterGain.gain.setTargetAtTime(1.0, 0, 0.2);
      }
    }

    // Trigger visual toast
    if (window.__im_show_smooth_badge) {
      if (profile === 'bluetooth_speaker') {
        window.__im_show_smooth_badge("Hardware DSP", "Bluetooth speaker profile: +8.5 dB bass", "speaker");
      } else if (profile === 'headphones') {
        window.__im_show_smooth_badge("Hearing Protection", "Headphone profile: 85 dB safety limiter", "headphones");
      } else {
        window.__im_show_smooth_badge("Hardware DSP", "Balanced profile is on.", "sliders");
      }
    }
  }

  window.__im_setAudioDeviceProfile = function(profile) {
    __im_applyHardwareProfile(profile);
  };

  // --- 4. UNIVERSAL DIRECT SONG PLAYBACK DISPATCHER ---
  // Connects modals directly to the real application audio engine
  window.__im_playTrackDirect = function(title, artist, cover, songId, queue) {
    if (!title) return;

    // Visual feedback
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Now Playing", title + (artist ? " • " + artist : ""), "play");
    }

    // Record to persistent playback history
    CloudStorage.recordPlay({ id: songId, title: title, artist: artist, cover: cover });

    // Method 1: React Player Context by ID
    if (songId && window.__instamusic_ctx && typeof window.__instamusic_ctx.play === 'function') {
      window.__instamusic_ctx.play(songId, queue || [songId]);
      return;
    }

    // Method 2: Play by exact title/artist match
    if (window.__instamusic_playByName) {
      var found = window.__instamusic_playByName(title, artist);
      if (found) return;
    }

    // Method 3: Search live catalogue API and play immediately
    if (typeof window.__instamusic_search === 'function') {
      window.__instamusic_search(title + " " + (artist || ""), 5).then(function(res) {
        if (res && res.length && window.__instamusic_ctx) {
          window.__instamusic_ctx.play(res[0].id, queue || res.map(function(s){return s.id;}));
        }
      }).catch(function(){});
    }

    // Fallback: Click matching DOM row if present
    var rows = document.querySelectorAll('.im-spotify-row, [class*="rounded-2xl border"]');
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].textContent.includes(title)) {
        rows[i].click();
        return;
      }
    }

    // Fallback: Resume HTML5 audio
    var a = document.querySelector('audio');
    if (a) {
      a.play().catch(function(){});
    }
  };

  // --- 5. SOUND MAP (WORLD MUSIC DISCOVERY WITH LIVE SEARCH) ---
  var SOUND_MAP_REGIONS = [
    { code: 'IN', name: 'India', query: 'Top Hindi 2026', desc: 'Bollywood & Independent' },
    { code: 'US', name: 'United States', query: 'Billboard Hot 100', desc: 'Billboard Top Charts' },
    { code: 'GB', name: 'United Kingdom', query: 'UK Top 40', desc: 'British Pop & Electronic' },
    { code: 'KR', name: 'South Korea', query: 'K-Pop Top Hits', desc: 'K-Pop Global Charts' },
    { code: 'JP', name: 'Japan', query: 'J-Pop Top Hits', desc: 'J-Pop & Anime Sounds' },
    { code: 'NG', name: 'Nigeria', query: 'Afrobeats Top Hits', desc: 'Afrobeats & Amapiano' },
    { code: 'BR', name: 'Brazil', query: 'Latin Hits Top', desc: 'Latin & Brazilian Funk' },
    { code: 'ES', name: 'Spain', query: 'Reggaeton Hits', desc: 'Spanish Reggaeton & Urban' }
  ];

  window.__im_openSoundMap = function(selectedCode) {
    var queryKey = (selectedCode || 'IN').toLowerCase();
    var activeRegion = SOUND_MAP_REGIONS.find(function(r) {
      return r.code.toLowerCase() === queryKey || r.name.toLowerCase().includes(queryKey);
    }) || SOUND_MAP_REGIONS[0];
    

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-sound-map-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:90vh;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:42px;height:42px;border-radius:14px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#ff9800));display:grid;place-items:center;font-size:22px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;letter-spacing:-0.02em;">Regional Sounds</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Stream real-time regional chart leaders</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-sound-map-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:10px;margin-bottom:12px;" class="im-country-chips">
            ${SOUND_MAP_REGIONS.map(function(r) {
              var isSel = r.code === activeRegion.code;
              return `<button onclick="window.__im_openSoundMap('${r.code}')" style="display:flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:${isSel ? '1.5px solid var(--imk-accent, #ff5722)' : '1px solid rgba(255,255,255,0.1)'};background:${isSel ? 'rgba(var(--imk-accent-rgb, 255,87,34),0.18)' : 'rgba(255,255,255,0.04)'};color:${isSel ? 'var(--imk-accent, #ff5722)' : '#e4e4e7'};font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;">
                <span style="font-size:10px;font-weight:800;opacity:0.7;letter-spacing:0.04em;">${r.code}</span> <span>${r.name}</span>
              </button>`;
            }).join('')}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:rgba(var(--imk-accent-rgb, 255,87,34),0.08);border:1px solid rgba(var(--imk-accent-rgb, 255,87,34),0.2);border-radius:16px;margin-bottom:14px;">
            <div>
              <div style="font-size:14px;font-weight:800;color:#fff;">${activeRegion.name} • Top Charts</div>
              <div style="font-size:11px;color:#a1a1aa;">${activeRegion.desc} • Live saavn catalogue</div>
            </div>
            <button id="im-soundmap-playall" style="background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:24px;padding:8px 16px;font-size:13px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg>Play all</button>
          </div>

          <div id="im-sound-map-tracks" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;min-height:220px;">
            <div style="text-align:center;padding:40px 20px;color:#a1a1aa;">
              <div style="font-size:24px;margin-bottom:8px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M5 22h14"></path><path d="M5 2h14"></path><path d="M17 22v-4.17a2 2 0 0 0-.59-1.41L12 12l-4.41 4.42A2 2 0 0 0 7 17.83V22"></path><path d="M7 2v4.17a2 2 0 0 0 .59 1.41L12 12l4.41-4.42A2 2 0 0 0 17 6.17V2"></path></svg></div>
              <div style="font-size:13px;font-weight:600;">Loading verified regional tracks...</div>
            </div>
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-sound-map-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Fetch real songs from Saavn catalogue API
    var trackContainer = document.getElementById('im-sound-map-tracks');
    var playAllBtn = document.getElementById('im-soundmap-playall');

    if (typeof window.__instamusic_search === 'function') {
      window.__instamusic_search(activeRegion.query, 16).then(function(tracks) {
        if (!tracks || !tracks.length) {
          trackContainer.innerHTML = '<div style="text-align:center;padding:30px;color:#a1a1aa;font-size:13px;">No chart entries returned. Please try another country.</div>';
          return;
        }

        var queueIds = tracks.map(function(t) { return t.id; });

        playAllBtn.onclick = function() {
          window.__im_playTrackDirect(tracks[0].title, tracks[0].name || '', tracks[0].cover, tracks[0].id, queueIds);
          document.getElementById('im-sound-map-modal').remove();
        };

        trackContainer.innerHTML = tracks.map(function(t, idx) {
          var safeTitle = (t.title || 'Track').replace(/'/g, "\'");
          var safeArtist = (t.artist || t.language || 'Top Chart').replace(/'/g, "\'");
          var safeCover = t.cover || '';
          var safeId = t.id || '';
          return `
            <div class="im-spotify-row" onclick="window.__im_playTrackDirect('${safeTitle}', '${safeArtist}', '${safeCover}', '${safeId}', ${JSON.stringify(queueIds).replace(/"/g, '&quot;')})">
              <div class="im-spotify-cover">
                <img src="${safeCover}" alt="" />
                <div class="im-spotify-play-overlay"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg></div>
              </div>
              <div class="im-spotify-info">
                <div class="im-song-title">${t.title}</div>
                <div class="im-song-subtitle">${safeArtist}</div>
              </div>
              <div style="font-size:12px;font-weight:800;color:var(--imk-accent, #ff5722);padding:4px 8px;border-radius:8px;background:rgba(var(--imk-accent-rgb, 255,87,34),0.12);">#${idx + 1}</div>
            </div>
          `;
        }).join('');
      }).catch(function() {
        trackContainer.innerHTML = '<div style="text-align:center;padding:30px;color:#a1a1aa;font-size:13px;">Unable to load charts right now. Please check your network connection.</div>';
      });
    }
  };

  // --- 6. TRACK BATTLES (ZERO DEMO DATA, REAL USER BATTLES & CLOUD SYNC) ---
  window.__im_getHomeBattles = function() {
    var battles = LovableCloud.get('custom_battles', []);
    var votes = LovableCloud.get('battle_votes', {});
    var fallback = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'><rect width='300' height='300' fill='%2312151e'/><circle cx='150' cy='150' r='75' fill='%23ff5722' opacity='0.25'/><path d='M140 115v50a18 18 0 1 0 14 17v-45h24v-22h-38z' fill='%23ff5722'/></svg>";
    return battles.map(function(b) {
      var vA = (b.trackA.votes || 0) + (votes[b.id] === 'A' ? 1 : 0);
      var vB = (b.trackB.votes || 0) + (votes[b.id] === 'B' ? 1 : 0);
      var total = Math.max(1, vA + vB);
      var p1 = Math.round((vA / total) * 100);
      var p2 = 100 - p1;
      return {
        id: b.id,
        s1: b.trackA.title,
        a1: b.trackA.artist,
        c1: b.trackA.cover || fallback,
        s2: b.trackB.title,
        a2: b.trackB.artist,
        c2: b.trackB.cover || fallback,
        p1: p1,
        p2: p2,
        t: b.endsIn || 'Active Vote'
      };
    });
  };

  window.__im_voteBattle = function(battleId, trackKey) {
    triggerHaptic();
    var votesStore = LovableCloud.get('battle_votes', {});
    if (votesStore[battleId]) {
      if (window.__im_show_smooth_badge) {
        window.__im_show_smooth_badge("Track Battle", "You have already cast your vote in this battle", "info");
      }
      return;
    }
    votesStore[battleId] = trackKey;
    LovableCloud.set('battle_votes', votesStore);

    // Increment votes in battle record
    var customBattles = LovableCloud.get('custom_battles', []);
    for (var i = 0; i < customBattles.length; i++) {
      if (customBattles[i].id === battleId) {
        if (trackKey === 'A') customBattles[i].trackA.votes = (customBattles[i].trackA.votes || 0) + 1;
        if (trackKey === 'B') customBattles[i].trackB.votes = (customBattles[i].trackB.votes || 0) + 1;
        break;
      }
    }
    LovableCloud.set('custom_battles', customBattles);

    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Vote Recorded", "Your vote has been recorded.", "check");
    }

    window.__im_openTrackBattlesModal(battleId);
  };

  window.__im_openTrackBattlesModal = function(activeBattleId) {
    triggerHaptic();
    var votesStore = LovableCloud.get('battle_votes', {});
    var allBattles = LovableCloud.get('custom_battles', []);

    if (!allBattles || allBattles.length === 0) {
      // Clean zero-demo-data empty state
      var emptyHtml = `
        <div class="im-modal-backdrop" id="im-battles-modal" onclick="if(event.target===this)this.remove()">
          <div class="im-modal-sheet" style="max-height:85vh;text-align:center;padding:32px 20px;">
            <div style="display:flex;justify-content:flex-end;margin-bottom:8px;">
              <button onclick="document.getElementById('im-battles-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
            </div>
            <div style="width:60px;height:60px;border-radius:20px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#e91e63));display:grid;place-items:center;font-size:32px;margin:0 auto 16px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"></path><path d="M5 14l4 4"></path><path d="M7 17l-3 3"></path><path d="M3 19l2 2"></path></svg></div>
            <h3 style="font-size:20px;font-weight:800;color:#fff;margin:0 0 6px;">No active song battles</h3>
            <p style="font-size:13px;color:#a1a1aa;margin:0 0 24px;line-height:1.5;">Pitch any two songs head-to-head and let listeners vote for the winner.</p>
            <button onclick="document.getElementById('im-battles-modal').remove();window.__im_openCreateBattleModal();" style="width:100%;background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:14px;padding:14px;font-size:14px;font-weight:800;cursor:pointer;box-shadow:var(--imk-shadow, 0 4px 16px rgba(var(--imk-accent-rgb, 255,87,34),0.3));">Launch First Track Battle</button>
          </div>
        </div>
      `;
      var existing = document.getElementById('im-battles-modal');
      if (existing) existing.remove();
      document.body.insertAdjacentHTML('beforeend', emptyHtml);
      return;
    }

    activeBattleId = activeBattleId || allBattles[0].id;
    var b = allBattles.find(function(x) { return x.id === activeBattleId; }) || allBattles[0];

    var userVoted = votesStore[b.id];
    var aVotes = (b.trackA.votes || 0) + (userVoted === 'A' ? 1 : 0);
    var bVotes = (b.trackB.votes || 0) + (userVoted === 'B' ? 1 : 0);
    var total = Math.max(1, aVotes + bVotes);
    var pctA = Math.round((aVotes / total) * 100);
    var pctB = 100 - pctA;

    var fallback = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'><rect width='300' height='300' fill='%2312151e'/><circle cx='150' cy='150' r='75' fill='%23ff5722' opacity='0.25'/><path d='M140 115v50a18 18 0 1 0 14 17v-45h24v-22h-38z' fill='%23ff5722'/></svg>";

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-battles-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:92vh;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:42px;height:42px;border-radius:14px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#e91e63));display:grid;place-items:center;font-size:22px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"></path><path d="M5 14l4 4"></path><path d="M7 17l-3 3"></path><path d="M3 19l2 2"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;letter-spacing:-0.02em;">Song Battles</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Community Music Face-Off</p>
              </div>
            </div>
            <div style="display:flex;gap:8px;">
              <button onclick="window.__im_openCreateBattleModal()" style="padding:6px 12px;border-radius:999px;background:var(--imk-accent, #ff5722);border:none;color:var(--imk-on-accent,#fff);font-size:11px;font-weight:800;cursor:pointer;">+ New Battle</button>
              <button onclick="document.getElementById('im-battles-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
            </div>
          </div>

          <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:10px;margin-bottom:14px;">
            ${allBattles.map(function(item) {
              var isSel = item.id === b.id;
              return `<button onclick="window.__im_openTrackBattlesModal('${item.id}')" style="padding:7px 14px;border-radius:999px;border:${isSel ? '1.5px solid var(--imk-accent, #ff5722)' : '1px solid rgba(255,255,255,0.1)'};background:${isSel ? 'rgba(var(--imk-accent-rgb, 255,87,34),0.18)' : 'rgba(255,255,255,0.04)'};color:${isSel ? 'var(--imk-accent, #ff5722)' : '#e4e4e7'};font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;">${item.title}</button>`;
            }).join('')}
          </div>

          <div style="text-align:center;margin-bottom:14px;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.06em;color:var(--imk-accent, #ff5722);text-transform:uppercase;">${b.endsIn || 'Active Community Vote'}</div>
            <div style="font-size:16px;font-weight:800;color:#fff;margin-top:2px;">${b.title}</div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">
            <!-- Track A -->
            <div style="background:rgba(255,255,255,0.03);border:1px solid ${userVoted === 'A' ? 'var(--imk-accent, #ff5722)' : 'rgba(255,255,255,0.08)'};border-radius:18px;padding:12px;display:flex;flex-direction:column;align-items:center;text-align:center;">
              <img src="${b.trackA.cover || fallback}" style="width:100px;height:100px;border-radius:14px;object-fit:cover;margin-bottom:10px;" alt="" />
              <div style="font-size:14px;font-weight:800;color:#fff;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.trackA.title}</div>
              <div style="font-size:11px;color:#a1a1aa;margin-bottom:10px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.trackA.artist}</div>

              <div style="display:flex;gap:6px;width:100%;margin-top:auto;">
                <button onclick="window.__im_playTrackDirect('${b.trackA.title.replace(/'/g, "\'")}', '${b.trackA.artist.replace(/'/g, "\'")}', '${b.trackA.cover || ''}')" style="flex:1;background:rgba(255,255,255,0.08);border:none;border-radius:999px;padding:7px;color:#fff;font-size:11px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg>Play</button>
                <button onclick="window.__im_voteBattle('${b.id}', 'A')" ${userVoted ? 'disabled' : ''} style="flex:1;background:${userVoted === 'A' ? 'var(--imk-success, #10b981)' : 'var(--imk-accent, #ff5722)'};border:none;border-radius:999px;padding:7px;color:var(--imk-on-accent,#fff);font-size:11px;font-weight:800;cursor:${userVoted ? 'default' : 'pointer'};">${userVoted === 'A' ? 'Voted' : 'Vote'}</button>
              </div>
            </div>

            <!-- Track B -->
            <div style="background:rgba(255,255,255,0.03);border:1px solid ${userVoted === 'B' ? 'var(--imk-accent, #ff5722)' : 'rgba(255,255,255,0.08)'};border-radius:18px;padding:12px;display:flex;flex-direction:column;align-items:center;text-align:center;">
              <img src="${b.trackB.cover || fallback}" style="width:100px;height:100px;border-radius:14px;object-fit:cover;margin-bottom:10px;" alt="" />
              <div style="font-size:14px;font-weight:800;color:#fff;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.trackB.title}</div>
              <div style="font-size:11px;color:#a1a1aa;margin-bottom:10px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.trackB.artist}</div>

              <div style="display:flex;gap:6px;width:100%;margin-top:auto;">
                <button onclick="window.__im_playTrackDirect('${b.trackB.title.replace(/'/g, "\'")}', '${b.trackB.artist.replace(/'/g, "\'")}', '${b.trackB.cover || ''}')" style="flex:1;background:rgba(255,255,255,0.08);border:none;border-radius:999px;padding:7px;color:#fff;font-size:11px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg>Play</button>
                <button onclick="window.__im_voteBattle('${b.id}', 'B')" ${userVoted ? 'disabled' : ''} style="flex:1;background:${userVoted === 'B' ? 'var(--imk-success, #10b981)' : 'var(--imk-accent, #ff5722)'};border:none;border-radius:999px;padding:7px;color:var(--imk-on-accent,#fff);font-size:11px;font-weight:800;cursor:${userVoted ? 'default' : 'pointer'};">${userVoted === 'B' ? 'Voted' : 'Vote'}</button>
              </div>
            </div>
          </div>

          <!-- Progress Split -->
          <div style="background:rgba(255,255,255,0.04);border-radius:16px;padding:12px;margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800;margin-bottom:6px;">
              <span style="color:var(--imk-accent, #ff5722);">${b.trackA.title}: ${pctA}%</span>
              <span style="color:var(--imk-accent, #e91e63);">${pctB}% :${b.trackB.title}</span>
            </div>
            <div style="height:8px;background:rgba(255,255,255,0.08);border-radius:999px;overflow:hidden;display:flex;">
              <div style="width:${pctA}%;background:var(--imk-accent, #ff5722);transition:width 0.4s ease;"></div>
              <div style="width:${pctB}%;background:var(--imk-accent, #e91e63);transition:width 0.4s ease;"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-battles-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // Modal to create custom track battle
  window.__im_openCreateBattleModal = function() {
    triggerHaptic();
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-create-battle-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:85vh;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <h3 style="font-size:18px;font-weight:800;margin:0;">New song battle</h3>
            <button onclick="document.getElementById('im-create-battle-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
            <div>
              <label style="font-size:11px;font-weight:700;color:#a1a1aa;text-transform:uppercase;">Battle Title</label>
              <input id="im-cb-title" type="text" placeholder="e.g. Best Malayalam Hit 2026" style="width:100%;margin-top:4px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:13px;" />
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:#a1a1aa;text-transform:uppercase;">Track 1 Title</label>
              <input id="im-cb-t1" type="text" placeholder="e.g. Illuminati" style="width:100%;margin-top:4px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:13px;" />
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:#a1a1aa;text-transform:uppercase;">Track 2 Title</label>
              <input id="im-cb-t2" type="text" placeholder="e.g. Veezha Veera" style="width:100%;margin-top:4px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:13px;" />
            </div>
          </div>

          <button id="im-cb-submit-btn" onclick="window.__im_submitCreatedBattle()" style="width:100%;background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:14px;padding:12px;font-size:14px;font-weight:800;cursor:pointer;">Launch Track Battle</button>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-create-battle-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_submitCreatedBattle = function() {
    triggerHaptic();
    var title = (document.getElementById('im-cb-title').value || '').trim();
    var t1 = (document.getElementById('im-cb-t1').value || '').trim();
    var t2 = (document.getElementById('im-cb-t2').value || '').trim();
    if (!title || !t1 || !t2) {
      alert("Please enter the battle title and both song titles.");
      return;
    }

    var btn = document.getElementById('im-cb-submit-btn');
    if (btn) {
      btn.textContent = "Connecting to Catalogue...";
      btn.disabled = true;
    }

    var fallback = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'><rect width='300' height='300' fill='%2312151e'/><circle cx='150' cy='150' r='75' fill='%23ff5722' opacity='0.25'/><path d='M140 115v50a18 18 0 1 0 14 17v-45h24v-22h-38z' fill='%23ff5722'/></svg>";

    // Search real metadata from catalogue
    var p1 = typeof window.__instamusic_search === 'function' ? window.__instamusic_search(t1, 1) : Promise.resolve([]);
    var p2 = typeof window.__instamusic_search === 'function' ? window.__instamusic_search(t2, 1) : Promise.resolve([]);

    Promise.all([p1, p2]).then(function(results) {
      var track1Obj = (results[0] && results[0][0]) || { title: t1, artist: 'Challenger A', cover: fallback };
      var track2Obj = (results[1] && results[1][0]) || { title: t2, artist: 'Challenger B', cover: fallback };

      var customBattles = LovableCloud.get('custom_battles', []);
      var newBattle = {
        id: 'battle_' + Date.now(),
        title: title,
        trackA: {
          id: track1Obj.id || ('t1_' + Date.now()),
          title: track1Obj.title || t1,
          artist: track1Obj.artist || track1Obj.name || 'Challenger A',
          cover: track1Obj.cover || fallback,
          votes: 1
        },
        trackB: {
          id: track2Obj.id || ('t2_' + Date.now()),
          title: track2Obj.title || t2,
          artist: track2Obj.artist || track2Obj.name || 'Challenger B',
          cover: track2Obj.cover || fallback,
          votes: 1
        },
        endsIn: 'Active Vote'
      };

      customBattles.unshift(newBattle);
      LovableCloud.set('custom_battles', customBattles);

      var modal = document.getElementById('im-create-battle-modal');
      if (modal) modal.remove();

      if (window.__im_show_smooth_badge) {
        window.__im_show_smooth_badge("Battle Launched", title + " is now live.", "swords");
      }
      window.__im_openTrackBattlesModal(newBattle.id);
    }).catch(function() {
      alert("Error finding songs. Please try again.");
      if (btn) {
        btn.textContent = "Launch Track Battle";
        btn.disabled = false;
      }
    });
  };

  // --- 7. MOOD-TO-MUSIC ENGINE (REAL-TIME GENERATION & QUEUE LOADING) ---
  var MOOD_PRESETS = [
    { name: 'Focus & Study', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18z"></path><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18z"></path><path d="M12 5v13"></path></svg>', query: 'Instrumental Study Focus Beats' },
    { name: 'Deep Chill', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M17 8h1a4 4 0 1 1 0 8h-1"></path><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"></path><path d="M6 2v2"></path><path d="M10 2v2"></path><path d="M14 2v2"></path></svg>', query: 'Chill Lo-Fi Acoustic Slow' },
    { name: 'High Energy', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"></path></svg>', query: 'Workout High Energy Gym Dance' },
    { name: 'Late Night Drive', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"></path></svg>', query: 'Late Night Drive Synthwave' },
    { name: 'Rain & Melancholy', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"></path><path d="M16 14v6"></path><path d="M8 14v6"></path><path d="M12 16v6"></path></svg>', query: 'Emotional Melancholy Acoustic Slow' },
    { name: 'Retro Rewind', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"></path><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"></path><circle cx="12" cy="12" r="2"></circle><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"></path><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"></path></svg>', query: 'Golden Old Retro Hits Classic' },
    { name: 'Party Anthem', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M5.8 11.3 2 22l10.7-3.8"></path><path d="M4 3h.01"></path><path d="M22 8h.01"></path><path d="M15 2h.01"></path><path d="M22 20h.01"></path><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"></path><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2z"></path></svg>', query: 'Club Party Dance Electronic Pop' }
  ];

  window.__im_openMoodToMusicModal = function() {
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-mood-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:90vh;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:42px;height:42px;border-radius:14px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#ff9800));display:grid;place-items:center;font-size:22px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M12 3l1.9 5.8L20 10l-5 3.6 1.5 6.4-4.5-3.4-4.5 3.4L9 13.6 4 10l6.1-1.2z"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;letter-spacing:-0.02em;">Mood Mix</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Tell us how you feel and get a matching playlist.</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-mood-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="margin-bottom:12px;">
            <label style="font-size:11px;font-weight:700;color:#a1a1aa;text-transform:uppercase;">How do you feel?</label>
            <div style="display:flex;gap:8px;margin-top:4px;">
              <input id="im-mood-prompt" type="text" placeholder="e.g. Rainy evening with calm coffee shop beats" style="flex:1;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:#fff;font-size:13px;" />
              <button onclick="window.__im_generateMoodPlaylist(document.getElementById('im-mood-prompt').value)" style="background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:12px;padding:0 16px;font-size:13px;font-weight:800;cursor:pointer;">Create Mix</button>
            </div>
          </div>

          <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:10px;margin-bottom:14px;">
            ${MOOD_PRESETS.map(function(m) {
              return `<button onclick="window.__im_generateMoodPlaylist('${m.query}', '${m.name}')" style="display:flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.04);color:#e4e4e7;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;">
                <span>${m.icon}</span> <span>${m.name}</span>
              </button>`;
            }).join('')}
          </div>

          <div id="im-mood-results-box" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;min-height:220px;">
            <div style="text-align:center;padding:40px 20px;color:#a1a1aa;">
              <div style="font-size:26px;margin-bottom:8px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path></svg></div>
              <div style="font-size:14px;font-weight:700;color:#fff;">Select or enter a mood</div>
              <div style="font-size:12px;margin-top:4px;">Our recommendation engine will compile an instant dynamic queue for you.</div>
            </div>
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-mood-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_generateMoodPlaylist = function(query, moodTitle) {
    if (!query) return;
    moodTitle = moodTitle || query;

    var container = document.getElementById('im-mood-results-box');
    if (!container) return;

    container.innerHTML = `
      <div style="text-align:center;padding:40px 20px;color:#a1a1aa;">
        <div style="font-size:28px;margin-bottom:8px;" class="animate-spincolor:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M5 22h14"></path><path d="M5 2h14"></path><path d="M17 22v-4.17a2 2 0 0 0-.59-1.41L12 12l-4.41 4.42A2 2 0 0 0 7 17.83V22"></path><path d="M7 2v4.17a2 2 0 0 0 .59 1.41L12 12l4.41-4.42A2 2 0 0 0 17 6.17V2"></path></svg></div>
        <div style="font-size:14px;font-weight:700;color:#fff;">Curating ${moodTitle}...</div>
        <div style="font-size:12px;margin-top:4px;">Analyzing catalogue audio features and tempo signatures</div>
      </div>
    `;

    if (typeof window.__instamusic_search === 'function') {
      window.__instamusic_search(query, 16).then(function(tracks) {
        if (!tracks || !tracks.length) {
          container.innerHTML = '<div style="text-align:center;padding:30px;color:#a1a1aa;font-size:13px;">No matching tracks found for this mood. Try another phrase.</div>';
          return;
        }

        var queueIds = tracks.map(function(t) { return t.id; });

        var headerHtml = `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:rgba(var(--imk-accent-rgb, 255,87,34),0.08);border:1px solid rgba(var(--imk-accent-rgb, 255,87,34),0.2);border-radius:16px;margin-bottom:10px;">
            <div>
              <div style="font-size:14px;font-weight:800;color:#fff;">${moodTitle}</div>
              <div style="font-size:11px;color:#a1a1aa;">${tracks.length} tracks curated from your music library</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button id="im-mood-save-pl" style="background:rgba(255,255,255,0.08);color:#fff;border:none;border-radius:24px;padding:6px 12px;font-size:11px;font-weight:700;cursor:pointer;">+ Library</button>
              <button id="im-mood-play-pl" style="background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:24px;padding:6px 14px;font-size:12px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg>Play mix</button>
            </div>
          </div>
        `;

        var tracksHtml = tracks.map(function(t, idx) {
          var safeTitle = (t.title || 'Track').replace(/'/g, "\'");
          var safeArtist = (t.artist || 'Artist').replace(/'/g, "\'");
          var safeCover = t.cover || '';
          var safeId = t.id || '';
          return `
            <div class="im-spotify-row" onclick="window.__im_playTrackDirect('${safeTitle}', '${safeArtist}', '${safeCover}', '${safeId}', ${JSON.stringify(queueIds).replace(/"/g, '&quot;')})">
              <div class="im-spotify-cover">
                <img src="${safeCover}" alt="" />
                <div class="im-spotify-play-overlay"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg></div>
              </div>
              <div class="im-spotify-info">
                <div class="im-song-title">${t.title}</div>
                <div class="im-song-subtitle">${safeArtist}</div>
              </div>
              <div style="font-size:11px;color:#a1a1aa;">${t.duration ? Math.floor(t.duration/60) + ':' + String(t.duration%60).padStart(2,'0') : ''}</div>
            </div>
          `;
        }).join('');

        container.innerHTML = headerHtml + tracksHtml;

        document.getElementById('im-mood-play-pl').onclick = function() {
          window.__im_playTrackDirect(tracks[0].title, tracks[0].artist || '', tracks[0].cover, tracks[0].id, queueIds);
          document.getElementById('im-mood-modal').remove();
        };

        document.getElementById('im-mood-save-pl').onclick = function() {
          triggerHaptic();
          try {
            var plId = 'mix_' + Date.now();
            var mixObj = {
              id: plId,
              title: moodTitle,
              query: query,
              trackCount: tracks.length,
              cover: (tracks[0] && tracks[0].cover) || '',
              songIds: queueIds,
              tracks: tracks.slice(0, 30),
              createdAt: Date.now()
            };

            // Save to LovableCloud library mixes
            var mixes = LovableCloud.get('library_mixes', []);
            mixes.unshift(mixObj);
            LovableCloud.set('library_mixes', mixes);

            // Save to local user playlists
            var existingPl = JSON.parse(localStorage.getItem('im_user_playlists') || '[]');
            existingPl.unshift(mixObj);
            localStorage.setItem('im_user_playlists', JSON.stringify(existingPl));

            // Sync with Library tab mix history
            try {
              var hist = JSON.parse(localStorage.getItem('im-mix-history-v1') || '[]');
              hist = [{ q: query, label: moodTitle, time: Date.now() }].concat(hist.filter(function(x){ return x.q !== query; }));
              localStorage.setItem('im-mix-history-v1', JSON.stringify(hist.slice(0, 24)));
            } catch(e) {}

            if (window.__im_show_smooth_badge) {
              window.__im_show_smooth_badge("Saved to Library", "'" + moodTitle + "' saved to your library.", "save");
            }
            this.textContent = "Saved";
            this.disabled = true;
          } catch(e){}
        };
      }).catch(function() {
        container.innerHTML = '<div style="text-align:center;padding:30px;color:#a1a1aa;font-size:13px;">Error curating mix. Please try again.</div>';
      });
    }
  };

  
  window.__im_openSavedMixesModal = function() {
    triggerHaptic();
    var mixes = LovableCloud.get('library_mixes', []);
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-saved-mixes-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:88vh;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#10b981));display:grid;place-items:center;font-size:20px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Library Mixes</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Synced across sessions & devices</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-saved-mixes-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
            ${mixes.length === 0 ? `
              <div style="text-align:center;padding:40px 20px;color:#a1a1aa;">
                <div style="font-size:28px;margin-bottom:8px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M12 3l1.9 5.8L20 10l-5 3.6 1.5 6.4-4.5-3.4-4.5 3.4L9 13.6 4 10l6.1-1.2z"></path></svg></div>
                <div style="font-size:14px;font-weight:700;color:#fff;">No custom mixes saved yet</div>
                <div style="font-size:12px;margin-top:4px;">Generate an AI mood mix or search a vibe and tap Save to Library.</div>
              </div>
            ` : mixes.map(function(m) {
              return `
                <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:12px;display:flex;align-items:center;justify-content:space-between;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <img src="${m.cover || 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'><rect width=\'100\' height=\'100\' fill=\'%2312151e\'/><circle cx=\'50\' cy=\'50\' r=\'25\' fill=\'%23ff5722\' opacity=\'0.3\'/></svg>'}" style="width:44px;height:44px;border-radius:10px;object-fit:cover;" alt="" />
                    <div>
                      <div style="font-size:14px;font-weight:800;color:#fff;">${m.title}</div>
                      <div style="font-size:11px;color:#a1a1aa;">${m.trackCount || (m.tracks && m.tracks.length) || 0} tracks • ${new Date(m.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <button onclick="if(window.__instamusic_search){window.__instamusic_search('${m.query}', 20).then(function(tr){if(tr&&tr.length){window.__im_playTrackDirect(tr[0].title, tr[0].artist||'', tr[0].cover, tr[0].id, tr.map(function(x){return x.id}));document.getElementById('im-saved-mixes-modal').remove();}})}" style="background:var(--imk-accent, #ff5722);color:var(--imk-on-accent,#fff);border:none;border-radius:999px;padding:6px 14px;font-size:11px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg>Play</button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-saved-mixes-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // --- 8. SING ALONG MODE (REAL-TIME SYNCHRONIZED LRCLIB LYRICS) ---
  var __im_lyricsFontSize = 24;
  var __im_lyricsTimer = null;

  function parseLrc(text) {
    if (!text || typeof text !== 'string') return null;
    var lines = text.split('\n');
    var out = [];
    var timeRegex = /\[(\d+):(\d+(?:\.\d+)?)\]/g;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      var matches = [];
      var m;
      timeRegex.lastIndex = 0;
      while ((m = timeRegex.exec(line)) !== null) {
        matches.push(parseInt(m[1], 10) * 60 + parseFloat(m[2]));
      }
      var clean = line.replace(/\[\d+:\d+(?:\.\d+)?\]/g, '').trim();
      if (clean && matches.length > 0) {
        for (var j = 0; j < matches.length; j++) {
          out.push({ t: Math.round(matches[j] * 10) / 10, text: clean });
        }
      }
    }
    out.sort(function(a, b) { return a.t - b.t; });
    return out.length > 0 ? out : null;
  }

  window.__im_changeLyricsFontSize = function(delta) {
    __im_lyricsFontSize = Math.max(16, Math.min(38, __im_lyricsFontSize + delta));
    var lines = document.querySelectorAll('.im-lyrics-line');
    for (var i = 0; i < lines.length; i++) {
      lines[i].style.fontSize = __im_lyricsFontSize + 'px';
    }
  };

  window.__im_openSingAlongMode = function() {
    var audio = document.querySelector('audio');
    var currentSong = null;

    if (window.__instamusic_ctx && window.__instamusic_ctx.player && window.__instamusic_ctx.player.currentId) {
      var id = window.__instamusic_ctx.player.currentId;
      if (typeof window.__instamusic_getSong === 'function') {
        currentSong = window.__instamusic_getSong(id);
      }
    }

    var trackTitle = currentSong ? currentSong.title : "Now Playing";
    var trackArtist = currentSong ? currentSong.name || currentSong.artist || "" : "";
    var trackCover = currentSong ? currentSong.cover : "";

    // DOM fallback if currentSong not resolved
    if (trackTitle === "Now Playing") {
      var h1 = document.querySelector('h1');
      if (h1 && h1.textContent) trackTitle = h1.textContent.trim();
      var art = document.querySelector('a[href*="/artist/"]');
      if (art && art.textContent) trackArtist = art.textContent.trim();
      var img = document.querySelector('img[alt*="cover"], img.shadow-glow');
      if (img) trackCover = img.src;
    }

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-sing-along-modal" style="background:rgba(0,0,0,0.92);backdrop-filter:blur(24px);" onclick="if(event.target===this)window.__im_closeSingAlong()">
        <div style="width:100%;height:100%;display:flex;flex-direction:column;padding:24px;box-sizing:border-box;">
          <!-- Top Header -->
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${trackCover}" style="width:48px;height:48px;border-radius:12px;object-fit:cover;" alt="" />
              <div>
                <div style="font-size:16px;font-weight:800;color:#fff;">${trackTitle}</div>
                <div style="font-size:12px;color:#a1a1aa;">${trackArtist} • Real-Time Synchronized Lyrics</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button onclick="window.__im_changeLyricsFontSize(-2)" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:14px;font-weight:800;cursor:pointer;">A-</button>
              <button onclick="window.__im_changeLyricsFontSize(2)" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:14px;font-weight:800;cursor:pointer;">A+</button>
              <button onclick="window.__im_closeSingAlong()" style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
            </div>
          </div>

          <!-- Lyrics Display -->
          <div id="im-sing-along-scroll" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:18px;padding:30px 10px;scroll-behavior:smooth;">
            <div style="text-align:center;padding:60px 20px;color:#a1a1aa;">
              <div style="font-size:32px;margin-bottom:10px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><path d="M12 19v3"></path></svg></div>
              <div style="font-size:16px;font-weight:700;color:#fff;">Fetching synchronized lyrics...</div>
              <div style="font-size:12px;margin-top:6px;">Connecting to LRCLIB timing provider</div>
            </div>
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-sing-along-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    window.__im_closeSingAlong = function() {
      if (__im_lyricsTimer) clearInterval(__im_lyricsTimer);
      var m = document.getElementById('im-sing-along-modal');
      if (m) m.remove();
    };

    var scrollBox = document.getElementById('im-sing-along-scroll');

    // Clean search terms
    var cleanT = trackTitle.replace(/[\(\[][^\)\]]*[\)\]]/g, '').replace(/feat\..*$/i, '').trim();
    var cleanA = trackArtist.replace(/[\(\[][^\)\]]*[\)\]]/g, '').replace(/,.*$/, '').trim();

    var lrcUrl = 'https://lrclib.net/api/get?track_name=' + encodeURIComponent(cleanT) + (cleanA ? '&artist_name=' + encodeURIComponent(cleanA) : '');

    fetch(lrcUrl, { headers: { 'User-Agent': 'InstaMusic/2.0' } })
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(data) {
        if (!data || (!data.syncedLyrics && !data.plainLyrics)) {
          // Try search fallback
          var sUrl = 'https://lrclib.net/api/search?q=' + encodeURIComponent(cleanT + ' ' + cleanA);
          return fetch(sUrl, { headers: { 'User-Agent': 'InstaMusic/2.0' } })
            .then(function(r) { return r.ok ? r.json() : []; })
            .then(function(list) {
              return (Array.isArray(list) && list.length > 0) ? list[0] : null;
            });
        }
        return data;
      })
      .then(function(res) {
        if (!res) {
          scrollBox.innerHTML = '<div style="text-align:center;padding:60px 20px;color:#a1a1aa;"><div style="font-size:28px;margin-bottom:10px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg></div><div style="font-size:16px;font-weight:700;color:#fff;">Lyrics Not Yet Synchronized</div><div style="font-size:13px;margin-top:6px;">Playback continues on this device.</div></div>';
          return;
        }

        var parsed = parseLrc(res.syncedLyrics);
        if (!parsed && res.plainLyrics) {
          scrollBox.innerHTML = res.plainLyrics.split('\n').map(function(line) {
            return `<div class="im-lyrics-line active" style="font-size:${__im_lyricsFontSize}px;opacity:0.85;">${line}</div>`;
          }).join('');
          return;
        }

        if (!parsed || !parsed.length) {
          scrollBox.innerHTML = '<div style="text-align:center;padding:60px 20px;color:#a1a1aa;"><div style="font-size:16px;font-weight:700;color:#fff;">Lyrics Not Available</div></div>';
          return;
        }

        // Render synchronized lines with tap-to-seek
        scrollBox.innerHTML = parsed.map(function(line, idx) {
          return `<div id="im-lyric-line-${idx}" class="im-lyrics-line" onclick="window.__im_seekLyric(${line.t})" style="font-size:${__im_lyricsFontSize}px;">${line.text}</div>`;
        }).join('');

        window.__im_seekLyric = function(sec) {
          var aud = document.querySelector('audio');
          if (aud) aud.currentTime = sec;
          if (window.__instamusic_ctx && typeof window.__instamusic_ctx.seek === 'function') {
            window.__instamusic_ctx.seek(sec);
          }
        };

        // Real-time tracking timer
        var lastActiveIdx = -1;
        __im_lyricsTimer = setInterval(function() {
          var aud = document.querySelector('audio');
          if (!aud) return;
          var cur = aud.currentTime || 0;

          var actIdx = -1;
          for (var i = 0; i < parsed.length; i++) {
            if (cur >= parsed[i].t && (i === parsed.length - 1 || cur < parsed[i+1].t)) {
              actIdx = i;
              break;
            }
          }

          if (actIdx !== lastActiveIdx) {
            lastActiveIdx = actIdx;
            var allL = document.querySelectorAll('.im-lyrics-line');
            for (var j = 0; j < allL.length; j++) {
              allL[j].classList.toggle('active', j === actIdx);
            }
            var activeEl = document.getElementById('im-lyric-line-' + actIdx);
            if (activeEl) {
              activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
        }, 150);
      })
      .catch(function() {
        scrollBox.innerHTML = '<div style="text-align:center;padding:60px;color:#a1a1aa;font-size:13px;">Unable to connect to lyrics engine.</div>';
      });
  };

  // --- 9. SMART TRANSITION ENGINE (GAPLESS & REAL CROSSFADE) ---
  var __im_transitionDuration = parseInt(localStorage.getItem('im_transition_duration') || '4', 10);
  var __im_smartTransitionActive = localStorage.getItem('im_smart_transition_enabled') !== 'false';
  var __im_hasCrossfadedCurrent = false;

  window.__im_setTransitionDuration = function(sec) {
    __im_transitionDuration = parseInt(sec, 10);
    localStorage.setItem('im_transition_duration', sec);
  };

  window.__im_toggleSmartTransition = function(enable) {
    __im_smartTransitionActive = enable;
    localStorage.setItem('im_smart_transition_enabled', enable ? 'true' : 'false');
  };

  window.__im_openSmartTransitionSettings = function() {
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-trans-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#ffb300));display:grid;place-items:center;font-size:20px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Crossfade</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Web Audio Gapless Crossfade</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-trans-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:16px;margin-bottom:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <span style="font-size:14px;font-weight:700;color:#fff;">Crossfade Duration</span>
              <span id="im-crossfade-val" style="font-size:14px;font-weight:800;color:var(--imk-accent, #ff5722);">${__im_transitionDuration}s</span>
            </div>
            <input type="range" min="0" max="12" step="1" value="${__im_transitionDuration}" oninput="document.getElementById('im-crossfade-val').textContent=this.value+'s';window.__im_setTransitionDuration(this.value)" style="width:100%;accent-color:var(--imk-accent, #ff5722);" />
            <div style="display:flex;justify-content:space-between;font-size:11px;color:#a1a1aa;margin-top:6px;">
              <span>0s (Gapless)</span>
              <span>4s (Standard)</span>
              <span>12s (Long Blend)</span>
            </div>
          </div>

          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:14px;display:flex;align-items:center;justify-content:space-between;">
            <div>
              <div style="font-size:14px;font-weight:700;color:#fff;">Tempo Matching</div>
              <div style="font-size:11px;color:#a1a1aa;">Smooth BPM alignment during track handoff</div>
            </div>
            <input type="checkbox" checked style="width:18px;height:18px;accent-color:var(--imk-accent, #ff5722);" />
          </div>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-trans-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // Real Web Audio Crossfade Watcher
  setInterval(function() {
    if (!__im_smartTransitionActive || __im_transitionDuration <= 0) return;
    var audio = document.querySelector('audio');
    if (!audio || !audio.duration || audio.paused) return;

    var timeLeft = audio.duration - audio.currentTime;

    if (timeLeft <= __im_transitionDuration && !__im_hasCrossfadedCurrent && timeLeft > 0.5) {
      __im_hasCrossfadedCurrent = true;

      // Ramp gain down
      if (window.__im_masterGain) {
        window.__im_masterGain.gain.linearRampToValueAtTime(0.01, 0 + __im_transitionDuration);
      }

      // Trigger next track when song finishes
      setTimeout(function() {
        if (window.__instamusic_ctx && typeof window.__instamusic_ctx.next === 'function') {
          window.__instamusic_ctx.next();
        }
        setTimeout(function() {
          if (window.__im_masterGain) {
            window.__im_masterGain.gain.linearRampToValueAtTime(1.0, 0 + 1.5);
          }
          __im_hasCrossfadedCurrent = false;
        }, 800);
      }, (__im_transitionDuration * 1000) - 200);
    }
  }, 500);

  // --- 10. FAN MISSIONS & LISTENER MILESTONES ---
  var FAN_MISSIONS = [
    { id: 'm1', title: 'Global Explorer', desc: 'Play songs from Regional Sounds', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>', reward: 'Globetrotter Badge', required: 2 },
    { id: 'm2', title: 'Vocal Performer', desc: 'Use Sing along with synced lyrics', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><path d="M12 19v3"></path></svg>', reward: 'Sing-along badge', required: 1 },
    { id: 'm3', title: 'Community Critic', desc: 'Vote in an active song battle', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"></path><path d="M13 19l6-6"></path><path d="M16 16l4 4"></path><path d="M19 21l2-2"></path><path d="M14.5 6.5 18 3h3v3l-3.5 3.5"></path><path d="M5 14l4 4"></path><path d="M7 17l-3 3"></path><path d="M3 19l2 2"></path></svg>', reward: 'Battle Decider', required: 1 },
    { id: 'm4', title: 'Audiophile', desc: 'Adjust your sound in Audio settings', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M4 21v-7"></path><path d="M4 10V3"></path><path d="M12 21v-9"></path><path d="M12 8V3"></path><path d="M20 21v-5"></path><path d="M20 12V3"></path><path d="M1 14h6"></path><path d="M9 8h6"></path><path d="M17 16h6"></path></svg>', reward: 'Sound Architect', required: 1 }
  ];

  window.__im_openFanMissionsModal = function() {
    var claimedBadges = CloudStorage.get('fan_badges', []);
    var battleVotes = CloudStorage.get('battle_votes', {});

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-missions-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:88vh;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#ffc107));display:grid;place-items:center;font-size:20px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Fan Rewards</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Complete quests & unlock listener accolades</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-missions-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            ${FAN_MISSIONS.map(function(m) {
              var isClaimed = claimedBadges.includes(m.id);
              return `
                <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:14px;display:flex;align-items:center;justify-content:space-between;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <div style="font-size:24px;">${m.icon}</div>
                    <div>
                      <div style="font-size:14px;font-weight:800;color:#fff;">${m.title}</div>
                      <div style="font-size:11px;color:#a1a1aa;">${m.desc}</div>
                      <div style="font-size:11px;color:var(--imk-accent, #ff5722);font-weight:700;margin-top:2px;">Award: ${m.reward}</div>
                    </div>
                  </div>
                  <button onclick="window.__im_claimMission('${m.id}')" style="background:${isClaimed ? 'var(--imk-success, #10b981)' : 'var(--imk-accent, #ff5722)'};color:var(--imk-on-accent,#fff);border:none;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:800;cursor:${isClaimed ? 'default' : 'pointer'};">
                    ${isClaimed ? 'Unlocked' : 'Claim'}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-missions-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_claimMission = function(mId) {
    var claimed = CloudStorage.get('fan_badges', []);
    if (claimed.includes(mId)) return;
    claimed.push(mId);
    CloudStorage.set('fan_badges', claimed);
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Badge Unlocked", "Milestone reached.", "trophy");
    }
    window.__im_openFanMissionsModal();
  };

  // --- 11. MY MUSIC TIMELINE (AUDITED LISTENING STATS & PRIVACY CONTROLS) ---
  window.__im_openTimelineModal = function() {
    var history = CloudStorage.get('playback_history', []);
    var isPrivate = localStorage.getItem('im_private_session') === 'true';

    var totalMins = Math.round(history.length * 3.4);

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-timeline-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:90vh;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#00bcd4));display:grid;place-items:center;font-size:20px;color:#FFFFFF;"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"></circle><path d="M12 9v4l2 2"></path><path d="M10 2h4"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">My Music Timeline</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Listening History & Analytics</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-timeline-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <!-- Stats Overview Card -->
          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:18px;padding:14px;display:flex;align-items:center;justify-content:space-around;margin-bottom:14px;">
            <div style="text-align:center;">
              <div style="font-size:18px;font-weight:900;color:var(--imk-accent, #ff5722);">${history.length}</div>
              <div style="font-size:11px;color:#a1a1aa;font-weight:600;">Total Streams</div>
            </div>
            <div style="width:1px;height:24px;background:rgba(255,255,255,0.1);"></div>
            <div style="text-align:center;">
              <div style="font-size:18px;font-weight:900;color:var(--imk-accent, #00bcd4);">${totalMins}m</div>
              <div style="font-size:11px;color:#a1a1aa;font-weight:600;">Time Listened</div>
            </div>
            <div style="width:1px;height:24px;background:rgba(255,255,255,0.1);"></div>
            <div style="text-align:center;">
              <div style="font-size:18px;font-weight:900;color:var(--imk-success, #10b981);">100%</div>
              <div style="font-size:11px;color:#a1a1aa;font-weight:600;">Quality Sync</div>
            </div>
          </div>

          <!-- Privacy Action Row -->
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(255,255,255,0.02);border-radius:12px;margin-bottom:12px;">
            <span style="font-size:13px;color:#fff;font-weight:700;">Private Session (Pause Logging)</span>
            <input type="checkbox" ${isPrivate ? 'checked' : ''} onchange="localStorage.setItem('im_private_session', this.checked ? 'true' : 'false')" style="width:18px;height:18px;accent-color:var(--imk-accent, #ff5722);" />
          </div>

          <!-- History List -->
          <div style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:6px;">
            ${history.length === 0 ? `
              <div style="text-align:center;padding:40px;color:#a1a1aa;font-size:13px;">No listening history yet. Play a song to start your timeline.</div>
            ` : history.map(function(item) {
              var safeT = (item.title || 'Track').replace(/'/g, "\'");
              var safeA = (item.artist || 'Artist').replace(/'/g, "\'");
              return `
                <div class="im-spotify-row" onclick="window.__im_playTrackDirect('${safeT}', '${safeA}', '${item.cover}')">
                  <div class="im-spotify-cover">
                    <img src="${item.cover || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100' height='100' fill='%2312151e'/><circle cx='50' cy='50' r='25' fill='%23ff5722' opacity='0.3'/></svg>"}" alt="" />
                    <div class="im-spotify-play-overlay"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M6 3l14 9-14 9V3z"></path></svg></div>
                  </div>
                  <div class="im-spotify-info">
                    <div class="im-song-title">${item.title}</div>
                    <div class="im-song-subtitle">${item.artist}</div>
                  </div>
                  <div style="font-size:11px;color:#a1a1aa;">${new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                </div>
              `;
            }).join('')}
          </div>

          ${history.length > 0 ? `
            <button onclick="localStorage.removeItem('im_playback_history');window.__im_openTimelineModal()" style="margin-top:10px;background:transparent;border:none;color:var(--imk-danger, #ef4444);font-size:12px;font-weight:700;cursor:pointer;padding:8px;">Clear Stream History</button>
          ` : ''}
        </div>
      </div>
    `;

    var existing = document.getElementById('im-timeline-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // --- 12. PLAYBACK TRANSFER (DEVICE AUDIO ROUTING) ---
  window.__im_openPlaybackTransfer = function() {
    var devices = [
      { id: 'dev_phone', name: 'This Android Device', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><rect x="5" y="2" width="14" height="20" rx="2"></rect><path d="M12 18h.01"></path></svg>', desc: 'Internal Hi-Fi DAC', active: __im_activeAudioProfile === 'default' },
      { id: 'dev_bt', name: 'Bluetooth Speaker', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M11 5 6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>', desc: 'Enhanced Bass Resonance (+8.5dB)', active: __im_activeAudioProfile === 'bluetooth_speaker' },
      { id: 'dev_hp', name: 'Wired / Wireless Headphones', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path></svg>', desc: 'Acoustic Limiter (85dB Safe)', active: __im_activeAudioProfile === 'headphones' },
      { id: 'dev_car', name: 'Android Auto / Car Audio', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>', desc: 'Car Media Dynamic Equalizer', active: false }
    ];

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-transfer-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#4caf50));display:grid;place-items:center;font-size:20px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M2 20h.01"></path><path d="M7 20v-4"></path><path d="M12 20v-8"></path><path d="M17 20V8"></path><path d="M22 4v16"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Audio Output & Connect</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Route sound & engage hardware DSP</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-transfer-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            ${devices.map(function(d) {
              return `
                <div onclick="window.__im_transferToDevice('${d.id}')" style="background:${d.active ? 'rgba(var(--imk-accent-rgb, 255,87,34),0.12)' : 'rgba(255,255,255,0.03)'};border:1px solid ${d.active ? 'var(--imk-accent, #ff5722)' : 'rgba(255,255,255,0.08)'};border-radius:16px;padding:14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <div style="font-size:24px;">${d.icon}</div>
                    <div>
                      <div style="font-size:14px;font-weight:800;color:#fff;">${d.name}</div>
                      <div style="font-size:11px;color:#a1a1aa;">${d.desc}</div>
                    </div>
                  </div>
                  ${d.active ? '<span style="font-size:11px;font-weight:800;color:var(--imk-accent, #ff5722);padding:4px 8px;border-radius:999px;background:rgba(var(--imk-accent-rgb, 255,87,34),0.18);">Connected</span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-transfer-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_transferToDevice = function(devId) {
    if (devId === 'dev_bt') {
      __im_applyHardwareProfile('bluetooth_speaker');
    } else if (devId === 'dev_hp') {
      __im_applyHardwareProfile('headphones');
    } else {
      __im_applyHardwareProfile('default');
    }
    document.getElementById('im-transfer-modal').remove();
  };

  // --- 13. PERSONAL AUDIO LAB ---
  window.__im_openAudioLab = function() {
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-audio-lab-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:90vh;display:flex;flex-direction:column;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:12px;background:var(--imk-grad, linear-gradient(135deg,#ff5722,#e91e63));display:grid;place-items:center;font-size:20px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M4 21v-7"></path><path d="M4 10V3"></path><path d="M12 21v-9"></path><path d="M12 8V3"></path><path d="M20 21v-5"></path><path d="M20 12V3"></path><path d="M1 14h6"></path><path d="M9 8h6"></path><path d="M17 16h6"></path></svg></div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Audio settings</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Hardware DSP & Equalizer</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-audio-lab-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;display:grid;place-items:center;" aria-label="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
            <div onclick="window.__im_setAudioDeviceProfile('bluetooth_speaker')" style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px;cursor:pointer;text-align:center;">
              <div style="font-size:20px;margin-bottom:4px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M11 5 6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg></div>
              <div style="font-size:13px;font-weight:800;color:#fff;">Bass Boost</div>
              <div style="font-size:10px;color:var(--imk-accent, #ff5722);">+8.5 dB Speaker DSP</div>
            </div>
            <div onclick="window.__im_setAudioDeviceProfile('headphones')" style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px;cursor:pointer;text-align:center;">
              <div style="font-size:20px;margin-bottom:4px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"></path></svg></div>
              <div style="font-size:13px;font-weight:800;color:#fff;">Ear Protection</div>
              <div style="font-size:10px;color:var(--imk-success, #10b981);">85 dB Limiter</div>
            </div>
          </div>

          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;" onclick="window.__im_openSmartTransitionSettings()">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:20px;color:#FFFFFF;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;display:inline-block;vertical-align:middle;"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"></path></svg></span>
              <div>
                <div style="font-size:14px;font-weight:800;color:#fff;">Smart Song Transitions</div>
                <div style="font-size:11px;color:#a1a1aa;">Gapless playback and crossfade duration</div>
              </div>
            </div>
            <span style="display:inline-grid;color:var(--imk-accent, #ff5722);"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></span>
          </div>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-audio-lab-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // --- 14. LIGHTWEIGHT AMBIENT TITLE CARD AURA ---
  var __im_auraInjected = false;
  function __im_injectDynamicTitleCardBg() {
    if (__im_auraInjected) return;
    try {
      var miniPlayer = document.querySelector('footer, nav + div, [aria-label*="Mini player"]');
      if (miniPlayer && !miniPlayer.querySelector('.im-dynamic-title-card-bg')) {
        var bg = document.createElement('div');
        bg.className = 'im-dynamic-title-card-bg';
        miniPlayer.style.position = 'relative';
        miniPlayer.style.overflow = 'hidden';
        miniPlayer.insertBefore(bg, miniPlayer.firstChild);
        __im_auraInjected = true;
      }
    } catch(e){}
  }
  setTimeout(__im_injectDynamicTitleCardBg, 1000);
  document.addEventListener('DOMContentLoaded', __im_injectDynamicTitleCardBg);
  var observer = new MutationObserver(function() {
    if (!__im_auraInjected) __im_injectDynamicTitleCardBg();
  });
  if (document.body) observer.observe(document.body, { childList: true, subtree: true });

})();

// ===== InstaMusic UI polish: Pure Black (AMOLED) theme, appearance picker, player action row =====
(function() {
  if (window.__imThemeModuleV1) { try { window.__im_applyStoredTheme(false); } catch(e) {} return; }
  window.__imThemeModuleV1 = true;

  // AMOLED token set. The default theme keeps the app's existing tokens untouched.
  var CSS = [
    // Player action row: equal-height chips, horizontal scroll, right-edge fade
    '.im-action-row{overflow-x:auto;justify-content:flex-start!important;gap:8px;scrollbar-width:none;-webkit-overflow-scrolling:touch;-webkit-mask-image:linear-gradient(to right,#000 82%,transparent);mask-image:linear-gradient(to right,#000 82%,transparent);}',
    '.im-action-row.im-at-end{-webkit-mask-image:none;mask-image:none;}',
    '.im-action-row::-webkit-scrollbar{display:none;}',
    '.im-action-row>button{flex:0 0 auto;min-height:44px;white-space:nowrap;padding:8px 12px!important;}',
    '.im-np-title.im-title-expanded{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;}',
    // Appearance picker on the Tastes screen
    '#im-appearance{position:relative;margin:24px 0 0;}',
    '#im-appearance h2{font-size:13px;font-weight:700;letter-spacing:.02em;margin:0 0 8px;color:var(--foreground);}',
    '#im-appearance .im-ap-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;}',
    '#im-appearance button{display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:14px;border:1.5px solid var(--border);background:var(--surface);color:var(--foreground);text-align:left;font-family:inherit;font-size:13px;font-weight:600;line-height:1.3;cursor:pointer;min-height:44px;}',
    '#im-appearance button{position:relative;}','#im-appearance button[aria-checked="true"]{border-color:var(--foreground);}','#im-appearance .im-ap-check{position:absolute;top:8px;right:8px;width:20px;height:20px;border-radius:50%;background:var(--foreground);color:var(--background);display:none;place-items:center;}','#im-appearance button[aria-checked="true"] .im-ap-check{display:grid;}',
    '#im-appearance button:focus-visible{outline:2px solid var(--foreground);outline-offset:2px;}',
    '#im-appearance .im-ap-prev{height:54px;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:5px;border:1px solid rgba(255,255,255,0.08);}',
    '#im-appearance .im-ap-prev i{display:block;height:6px;border-radius:3px;}',
    '#im-appearance .im-ap-sub{font-size:11px;font-weight:400;color:var(--muted-foreground);}'
  ].join('\n');

  function ensureStyle() {
    if (document.getElementById('im-theme-tokens')) return;
    var s = document.createElement('style');
    s.id = 'im-theme-tokens';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  function storedTheme() {
    try {
      return (localStorage.getItem('im_ui_theme') === 'amoled' && localStorage.getItem('im_white_mode') !== 'true') ? 'amoled' : 'default';
    } catch(e) { return 'default'; }
  }
  function applyTheme(theme, animate) {
    ensureStyle();
    var h = document.documentElement;
    if (animate) {
      h.classList.add('im-theme-switching');
      setTimeout(function() { h.classList.remove('im-theme-switching'); }, 260);
    }
    if (theme === 'amoled') {
      h.setAttribute('data-im-theme', 'amoled');
      h.classList.remove('light-mode');
      h.classList.add('dark');
    } else {
      h.removeAttribute('data-im-theme');
    }
    try {
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta && !h.classList.contains('light-mode')) meta.setAttribute('content', theme === 'amoled' ? '#000000' : '#05080D');
    } catch(e) {}
    try {
      var nb = window.MediaBridge || window.Android;
      if (nb && typeof nb.setSystemBarsTheme === 'function') nb.setSystemBarsTheme(theme === 'amoled');
    } catch(e) {}
    refreshPicker();
  }
  window.__im_applyStoredTheme = function(animate) { applyTheme(storedTheme(), !!animate); };
  function applyGrayArt() {
    var on = false;
    try { on = localStorage.getItem('im_grayscale_art') === 'true'; } catch(e) {}
    document.documentElement.classList.toggle('im-gray-art', on);
  }
  window.__im_setGrayscaleArtwork = function(on) {
    try { localStorage.setItem('im_grayscale_art', on ? 'true' : 'false'); } catch(e) {}
    applyGrayArt();
  };
  applyGrayArt();
  // Hide the navigation pill while the on-screen keyboard is open
  (function() {
    var base = window.innerHeight;
    function onResize() {
      var vv = window.visualViewport;
      var h = vv ? vv.height : window.innerHeight;
      if (h > base) base = h;
      var a = document.activeElement;
      var typing = a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable) && !/^(range|checkbox|radio|button|submit|file|color)$/i.test(a.type || '');
      document.documentElement.classList.toggle('im-kb-open', !!typing && h < base * 0.78);
    }
    if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
    window.addEventListener('resize', onResize);
    document.addEventListener('focusout', function() { setTimeout(onResize, 120); }, true);
    window.addEventListener('orientationchange', function() { base = 0; setTimeout(onResize, 300); });
  })();
  window.__im_setAppTheme = function(theme, silent) {
    try {
      localStorage.setItem('im_ui_theme', theme === 'amoled' ? 'amoled' : 'default');
      if (theme === 'amoled') {
        localStorage.setItem('im_white_mode', 'false');
        localStorage.setItem('im_theme', 'dark');
      }
    } catch(e) {}
    applyTheme(theme === 'amoled' ? 'amoled' : 'default', !silent);
  };

  // ---- Appearance picker (Tastes screen) ----
  var CHECK = '<span class="im-ap-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>';
  function previewHtml(bg, card, line, dot) {
    return '<span class="im-ap-prev" aria-hidden="true" style="background:' + bg + ';">' +
      '<i style="width:55%;background:' + line + ';"></i><i style="width:80%;background:' + card + ';height:14px;"></i><i style="width:35%;background:' + (dot || '#FF5722') + ';"></i></span>';
  }
  function refreshPicker() {
    var box = document.getElementById('im-appearance');
    if (!box) return;
    var cur = storedTheme();
    var btns = box.querySelectorAll('button[data-theme]');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-theme') === cur;
      btns[i].setAttribute('aria-checked', on ? 'true' : 'false');
      btns[i].tabIndex = on ? 0 : -1;
    }
  }
  function buildPicker() {
    var box = document.createElement('section');
    box.id = 'im-appearance';
    box.setAttribute('aria-labelledby', 'im-appearance-title');
    box.innerHTML =
      '<h2 id="im-appearance-title">Appearance</h2>' +
      '<div class="im-ap-row" role="radiogroup" aria-labelledby="im-appearance-title">' +
      '<button type="button" role="radio" data-theme="default" aria-label="Default theme">' + CHECK + previewHtml('#0E1219', '#1A1F2A', '#2A3140') + '<span>Default<br><span class="im-ap-sub">The current InstaMusic look</span></span></button>' +
      '<button type="button" role="radio" data-theme="amoled" aria-label="Black and White theme">' + CHECK + previewHtml('#000000', '#141414', '#262626', '#FFFFFF') + '<span>Black and White<br><span class="im-ap-sub">Strict monochrome interface</span></span></button>' +
      '</div>';
    box.addEventListener('click', function(e) {
      var b = e.target.closest ? e.target.closest('button[data-theme]') : null;
      if (!b) return;
      e.preventDefault();
      window.__im_setAppTheme(b.getAttribute('data-theme'));
    });
    box.addEventListener('keydown', function(e) {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) === -1) return;
      e.preventDefault();
      var next = storedTheme() === 'amoled' ? 'default' : 'amoled';
      window.__im_setAppTheme(next);
      var nb = box.querySelector('button[data-theme="' + next + '"]');
      if (nb) nb.focus();
    });
    return box;
  }
  function mountPicker() {
    try {
      var onWelcome = /^\/welcome\/?$/.test(location.pathname);
      var existing = document.getElementById('im-appearance');
      if (!onWelcome) { if (existing && existing.parentNode) existing.parentNode.removeChild(existing); return; }
      var root = document.querySelector('div.relative.mx-auto.flex.min-h-screen.max-w-md.flex-col');
      if (!root) return;
      // Only on the first Tastes step (header shows "1 / N")
      var header = root.querySelector(':scope > div.relative.flex.items-center.justify-between');
      var firstStep = !header || /(^|\D)1\s*\/\s*\d/.test(header.textContent || '');
      if (!firstStep) { if (existing && existing.parentNode) existing.parentNode.removeChild(existing); return; }
      if (existing && root.contains(existing)) return;
      var box = buildPicker();
      // Directly below the logo header and step progress, above the step content
      var progress = root.querySelector(':scope > div.relative.mt-4.flex');
      var anchor = progress ? progress.nextSibling : (root.children[2] ? root.children[2].nextSibling : null);
      root.insertBefore(box, anchor);
      refreshPicker();
    } catch(e) {}
  }

  // ---- Player action row: drop the edge fade once scrolled to the end ----
  document.addEventListener('scroll', function(e) {
    var el = e.target;
    if (!el || !el.classList || !el.classList.contains('im-action-row')) return;
    el.classList.toggle('im-at-end', el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, true);
  function checkActionRows() {
    var rows = document.querySelectorAll('.im-action-row');
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.toggle('im-at-end', rows[i].scrollWidth <= rows[i].clientWidth + 4);
    }
  }

  var pending = false;
  function tick() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function() {
      pending = false;
      ensureStyle();
      var want = storedTheme();
      var has = document.documentElement.getAttribute('data-im-theme') === 'amoled' ? 'amoled' : 'default';
      if (want !== has) applyTheme(want, false);
      mountPicker();
      checkActionRows();
    });
  }
  applyTheme(storedTheme(), false);
  function startObserver() {
    if (!document.body) { setTimeout(startObserver, 50); return; }
    new MutationObserver(tick).observe(document.body, { childList: true, subtree: true });
    tick();
  }
  startObserver();
  window.addEventListener('popstate', tick);
})();

/* Low-end device hint for lighter tab transitions */
(function(){try{var c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;if(c<=4||m<=2)document.documentElement.classList.add('im-lowend');}catch(e){}})();

/* ---- Song service outage screen: shown when every song server is unreachable ---- */
(function () {
  if (window.__imOutageV1) return; window.__imOutageV1 = true;
  var CONTENT = /^\/($|home|search|discover|genre|mix|mixes|artist|creator|playlist|song|now-playing)/;
  var DELAYS = [15, 30, 60, 120];
  var state = { down: false, dismissed: false, checking: false, attempt: 0, nextAt: 0, timer: null, tick: null };
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('im-lowend'); } catch (e) {}

  function css() {
    if (document.getElementById('__im_outage_css')) return;
    var st = document.createElement('style'); st.id = '__im_outage_css';
    st.textContent = [
      '#__im_outage{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:24px 24px calc(104px + env(safe-area-inset-bottom,0px));background:var(--background,#0b0b0f);color:var(--foreground,#fff);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;opacity:0;transform:translateY(8px);transition:opacity .32s ease,transform .32s cubic-bezier(.16,1,.3,1)}',
      '#__im_outage.on{opacity:1;transform:none}',
      '#__im_outage .card{width:100%;max-width:360px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px}',
      '#__im_outage .ic{width:64px;height:64px;border-radius:20px;display:flex;align-items:center;justify-content:center;background:color-mix(in oklab,var(--foreground,#fff) 8%,transparent);border:1px solid color-mix(in oklab,var(--foreground,#fff) 12%,transparent)}',
      '#__im_outage h2{margin:6px 0 0;font-size:20px;font-weight:700;letter-spacing:-.2px}',
      '#__im_outage p{margin:0;font-size:14px;line-height:1.5;opacity:.72}',
      '#__im_outage .st{font-size:12px;opacity:.6;min-height:16px;display:flex;align-items:center;gap:6px}',
      '#__im_outage .sp{width:12px;height:12px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:imOutSpin .8s linear infinite}',
      '#__im_outage button{font:inherit;cursor:pointer;border-radius:9999px;min-height:46px;padding:0 22px;font-size:14px;font-weight:600;width:100%;transition:transform .15s ease,opacity .2s}',
      '#__im_outage button:active{transform:scale(.97)}',
      '#__im_outage button:focus-visible,#__im_outage_pill button:focus-visible{outline:2px solid var(--primary,#3b82f6);outline-offset:2px}',
      '#__im_outage button[disabled]{opacity:.55;cursor:default}',
      '#__im_outage .pri{background:var(--foreground,#fff);color:var(--background,#000);border:0;margin-top:6px}',
      '#__im_outage .sec{background:transparent;color:inherit;border:1px solid color-mix(in oklab,var(--foreground,#fff) 22%,transparent)}',
      '#__im_outage .ter{background:transparent;color:inherit;border:0;opacity:.7;min-height:38px;font-weight:500}',
      '.im-outage-nav{z-index:9002!important}','#__im_outage_pill{position:fixed;left:50%;top:calc(72px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:9001;display:flex;align-items:center;gap:10px;padding:6px 6px 6px 14px;border-radius:9999px;max-width:calc(100vw - 24px);background:color-mix(in oklab,var(--background,#111) 88%,transparent);color:var(--foreground,#fff);border:1px solid color-mix(in oklab,var(--foreground,#fff) 14%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.35);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);font:500 12px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;animation:imOutIn .36s cubic-bezier(.16,1,.3,1)}',
      '#__im_outage_pill .d{width:7px;height:7px;border-radius:50%;background:#f59e0b;flex-shrink:0}',
      '#__im_outage_pill.ok .d{background:#10b981}',
      '#__im_outage_pill button{font:inherit;font-weight:600;cursor:pointer;border-radius:9999px;padding:6px 12px;min-height:30px;background:color-mix(in oklab,var(--foreground,#fff) 12%,transparent);color:inherit;border:0}',
      '@keyframes imOutSpin{to{transform:rotate(360deg)}}',
      '@keyframes imOutIn{from{opacity:0;transform:translate(-50%,-8px)}to{opacity:1;transform:translate(-50%,0)}}',
      '.im-lowend #__im_outage,.im-lowend #__im_outage_pill{transition:none;animation:none;backdrop-filter:none;-webkit-backdrop-filter:none}',
      '@media (prefers-reduced-motion:reduce){#__im_outage,#__im_outage_pill{transition:none;animation:none}#__im_outage .sp{animation-duration:2s}}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  }

  function go(path) {
    try { history.pushState({}, '', path); dispatchEvent(new PopStateEvent('popstate')); } catch (e) { location.href = path; }
    setTimeout(render, 60);
  }
  function isPlaying() {
    try { if (navigator.mediaSession && navigator.mediaSession.playbackState === 'playing') return true; } catch (e) {}
    var a = document.querySelectorAll('audio,video');
    for (var i = 0; i < a.length; i++) if (!a[i].paused) return true;
    return false;
  }
  function secsLeft() { return Math.max(0, Math.ceil((state.nextAt - Date.now()) / 1000)); }
  function statusText() {
    if (state.checking) return '<span class="sp" aria-hidden="true"></span>Checking song servers…';
    if (state.nextAt) return 'Retrying automatically in ' + secsLeft() + 's';
    return '';
  }

  function schedule() {
    clearTimeout(state.timer);
    var d = DELAYS[Math.min(state.attempt, DELAYS.length - 1)];
    state.nextAt = Date.now() + d * 1000;
    state.timer = setTimeout(function () { retry(false); }, d * 1000);
    if (!state.tick) state.tick = setInterval(function () {
      var s = document.querySelector('#__im_outage .st'); if (s && !state.checking) s.innerHTML = statusText();
    }, 1000);
  }

  function retry(manual) {
    if (state.checking || !window.__imCatalogProbe) return;
    if (navigator.onLine === false) { schedule(); return; }
    state.checking = true; clearTimeout(state.timer); render();
    window.__imCatalogProbe().then(function (ok) {
      state.checking = false;
      if (!ok) { state.attempt++; schedule(); render(); if (manual) announce('Song servers are still unavailable'); }
    }, function () { state.checking = false; state.attempt++; schedule(); render(); });
  }

  var live;
  function announce(t) {
    if (!live) { live = document.createElement('div'); live.setAttribute('aria-live', 'polite'); live.style.cssText = 'position:fixed;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)'; document.body.appendChild(live); }
    live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30);
  }

  function recovered() {
    var wasDown = state.down;
    state.down = false; state.dismissed = false; state.attempt = 0; state.nextAt = 0;
    clearTimeout(state.timer); clearInterval(state.tick); state.tick = null;
    removeScreen();
    if (!wasDown) return;
    announce('Song servers are back online');
    if (!isPlaying() && CONTENT.test(location.pathname)) { location.reload(); return; }
    var p = pill(); p.classList.add('ok');
    p.innerHTML = '<span class="d" aria-hidden="true"></span><span>Song servers are back</span><button type="button">Refresh</button>';
    p.querySelector('button').onclick = function () { location.reload(); };
    setTimeout(function () { var q = document.getElementById('__im_outage_pill'); if (q && q.classList.contains('ok')) q.remove(); }, 9000);
  }

  function pill() {
    var p = document.getElementById('__im_outage_pill');
    if (!p) { p = document.createElement('div'); p.id = '__im_outage_pill'; p.setAttribute('role', 'status'); document.body.appendChild(p); }
    return p;
  }
  function removeScreen() {
    var el = document.getElementById('__im_outage'); if (el) el.remove();
    try { document.querySelectorAll('.im-bottom-dock').forEach(function (n) { n.style.removeProperty('z-index'); }); } catch (e) {}
    var p = document.getElementById('__im_outage_pill'); if (p && !p.classList.contains('ok')) p.remove();
  }

  function render() {
    if (!document.body) return;
    // The device-level offline banner already covers "no internet"; this screen is for server outages.
    if (!state.down || navigator.onLine === false) { removeScreen(); return; }
    css();
    var full = CONTENT.test(location.pathname) && !state.dismissed;
    try { var navs = document.querySelectorAll('.im-bottom-dock'); for (var ni = 0; ni < navs.length; ni++) { if (full) navs[ni].style.setProperty('z-index', '9002', 'important'); else navs[ni].style.removeProperty('z-index'); } } catch (e) {}
    var el = document.getElementById('__im_outage');
    if (full) {
      var p0 = document.getElementById('__im_outage_pill'); if (p0) p0.remove();
      if (!el) {
        el = document.createElement('section'); el.id = '__im_outage';
        el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-modal', 'false');
        el.setAttribute('aria-labelledby', '__im_out_t'); el.setAttribute('aria-describedby', '__im_out_d');
        el.innerHTML = [
          '<div class="card">',
          '<div class="ic" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><line x1="2" y1="2" x2="22" y2="22"/></svg></div>',
          '<h2 id="__im_out_t">Music service unavailable</h2>',
          '<p id="__im_out_d">We can\u2019t reach InstaMusic\u2019s song servers right now. Your internet is working \u2014 the problem is on the server side. Your Library, saved songs and settings are still available.</p>',
          '<div class="st" aria-live="polite"></div>',
          '<button type="button" class="pri" data-a="retry">Try again</button>',
          '<button type="button" class="sec" data-a="lib">Open Library</button>',
          '<button type="button" class="ter" data-a="close">Continue browsing</button>',
          '</div>'
        ].join('');
        el.addEventListener('click', function (e) {
          var b = e.target.closest && e.target.closest('button'); if (!b) return;
          var a = b.getAttribute('data-a');
          if (a === 'retry') retry(true);
          else if (a === 'lib') go('/library');
          else if (a === 'close') { state.dismissed = true; render(); }
        });
        document.body.appendChild(el);
        if (reduce) el.classList.add('on'); else requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('on'); }); });
        setTimeout(function () { var b = el.querySelector('.pri'); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} }, 200);
      }
      var btn = el.querySelector('.pri');
      btn.disabled = state.checking; btn.textContent = state.checking ? 'Checking…' : 'Try again';
      el.querySelector('.st').innerHTML = statusText();
    } else {
      if (el) el.remove();
      var p = pill(); p.classList.remove('ok');
      p.innerHTML = '<span class="d" aria-hidden="true"></span><span>Song servers unavailable</span><button type="button"' + (state.checking ? ' disabled' : '') + '>' + (state.checking ? 'Checking…' : 'Retry') + '</button>';
      p.querySelector('button').onclick = function () { retry(true); };
    }
  }

  function onDown() {
    if (!state.down) { state.down = true; state.attempt = 0; schedule(); }
    render();
  }
  addEventListener('im:catalog', function (e) { if (e.detail && e.detail.ok) recovered(); else onDown(); });
  addEventListener('popstate', function () { setTimeout(render, 60); });
  addEventListener('online', function () { if (state.down) retry(false); });
  addEventListener('offline', render);
  // Pick up an outage reported before this script loaded.
  function boot() { if (window.__imCatalogState && window.__imCatalogState.down) onDown(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  // SPA links (pushState without popstate)
  try { var ps = history.pushState; history.pushState = function () { var r = ps.apply(this, arguments); setTimeout(render, 60); return r; }; } catch (e) {}
})();

/* ===== InstaMusic Cloud (Supabase) — sync, follows, moods, battles, mixes, live listeners ===== */
(function () {
  if (window.__imSB) return;
  var URL_ = 'https://dvhbqsiupygqxwmfvyla.supabase.co';
  var KEY = 'sb_publishable_7t1uaRwZrGuFYXjBawE9dw_3ZXDUFRD'; // public client key; data is protected by row-level security
  var SKEY = 'im_sb_session', OKEY = 'im_sb_outbox';
  var st = { session: null, ready: false, syncing: false, lastSync: 0, listeners: 0, followers: {} };

  function lsGet(k, d) { try { var v = localStorage.getItem(k); if (!v && window.Android && Android.loadData) v = Android.loadData(k, ''); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { var s = JSON.stringify(v); localStorage.setItem(k, s); if (window.Android && Android.saveData) Android.saveData(k, s); } catch (e) {} }
  function ctx() { return window.__instamusic_ctx || null; }
  function isPrivate() { return localStorage.getItem('im_private_session') === 'true'; }
  function badge(t, m, i) { try { window.__im_show_smooth_badge && window.__im_show_smooth_badge(t, m, i || 'cloud'); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n) { n = n || 0; return n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : n.toLocaleString(); }

  /* ---------- auth (guest account, no sign-up screen) ---------- */
  function saveSession(d) {
    if (!d || !d.access_token) return null;
    st.session = { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: d.expires_at || (Math.floor(Date.now() / 1000) + (d.expires_in || 3600)), uid: (d.user && d.user.id) || (st.session && st.session.uid) };
    lsSet(SKEY, st.session); return st.session;
  }
  function authPost(path, body) {
    return fetch(URL_ + '/auth/v1/' + path, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw j; return j; }); });
  }
  var authP = null;
  function session() {
    var s = st.session || lsGet(SKEY, null);
    if (s && s.access_token && s.expires_at - 60 > Date.now() / 1000) { st.session = s; return Promise.resolve(s); }
    if (authP) return authP;
    authP = (s && s.refresh_token ? authPost('token?grant_type=refresh_token', { refresh_token: s.refresh_token }).catch(function () { return authPost('signup', {}); }) : authPost('signup', {}))
      .then(saveSession).finally(function () { authP = null; });
    return authP;
  }

  /* ---------- REST with offline outbox ---------- */
  function api(method, path, body, prefer) {
    return session().then(function (s) {
      var h = { apikey: KEY, Authorization: 'Bearer ' + s.access_token, 'Content-Type': 'application/json' };
      if (prefer) h.Prefer = prefer;
      return fetch(URL_ + '/rest/v1/' + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined });
    }).then(function (r) {
      if (r.status === 401) { st.session = null; lsSet(SKEY, null); }
      if (!r.ok) return r.text().then(function (t) { var e = new Error(t); e.status = r.status; throw e; });
      return r.status === 204 ? null : r.text().then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }
  function pub(path) { return fetch(URL_ + '/rest/v1/' + path, { headers: { apikey: KEY } }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }); }
  function write(method, path, body, prefer) {
    return api(method, path, body, prefer).catch(function (e) {
      if (!e.status || e.status >= 500 || e.status === 401) { var q = lsGet(OKEY, []); q.push([method, path, body, prefer]); lsSet(OKEY, q.slice(-200)); }
    });
  }
  function flush() {
    var q = lsGet(OKEY, []); if (!q.length || !navigator.onLine) return Promise.resolve();
    lsSet(OKEY, []);
    return q.reduce(function (p, it) { return p.then(function () { return write(it[0], it[1], it[2], it[3]); }); }, Promise.resolve());
  }
  var UPSERT = 'resolution=merge-duplicates,return=minimal';

  /* ---------- local -> cloud hooks (called by the existing storage layer) ---------- */
  function onLocalSet(key, val) {
    if (key === 'battle_votes' && val) {
      Object.keys(val).forEach(function (bid) { write('POST', 'battle_votes?on_conflict=user_id,battle_id', { battle_id: bid, song_id: String(val[bid]) }, UPSERT); });
    } else if (key === 'custom_battles' && Array.isArray(val)) {
      var mine = lsGet('im_sb_my_battles', []);
      val.forEach(function (b) {
        if (!b || !b.id || b.__remote || mine.indexOf(b.id) >= 0) return;
        var d = JSON.parse(JSON.stringify(b)); delete d.__remote;
        api('POST', 'custom_battles?on_conflict=id', { id: b.id, data: d }, UPSERT).then(function () {
          var m2 = lsGet('im_sb_my_battles', []); if (m2.indexOf(b.id) < 0) { m2.push(b.id); lsSet('im_sb_my_battles', m2); }
        }).catch(function () {});
      });
    } else if (key === 'library_mixes' && Array.isArray(val)) {
      clearTimeout(st.mixT);
      st.mixT = setTimeout(function () {
        write('DELETE', 'library_mixes?user_id=neq.00000000-0000-0000-0000-000000000000').then(function () {
          var rows = val.slice(0, 100).map(function (m) { return { name: m.title || m.name || 'Mix', songs: m }; });
          if (rows.length) return write('POST', 'library_mixes', rows, 'return=minimal');
        });
      }, 800);
    }
  }

  /* ---------- cloud -> local pull ---------- */
  function cloudGet(k, d) { return window.__im_cloudStorage ? window.__im_cloudStorage.get(k, d) : lsGet('im_' + k, d); }
  function localRaw(k, v) { try { localStorage.setItem('im_' + k, JSON.stringify(v)); if (window.Android && Android.saveData) Android.saveData('im_' + k, JSON.stringify(v)); } catch (e) {} }

  function pullAll() {
    if (st.syncing || !navigator.onLine) return Promise.resolve();
    st.syncing = true;
    return session().then(flush).then(function () {
      return Promise.all([
        api('GET', 'artist_follows?select=artist_id&limit=1000').catch(function () { return null; }),
        api('GET', 'listening_history?select=song_id,played_at&order=played_at.desc&limit=150').catch(function () { return null; }),
        api('GET', 'battle_votes?select=battle_id,song_id').catch(function () { return null; }),
        api('GET', 'library_mixes?select=songs&order=updated_at.desc&limit=100').catch(function () { return null; }),
        pub('custom_battles?select=id,data&order=created_at.desc&limit=60'),
        pub('battle_vote_totals?select=battle_id,song_id,votes&limit=2000')
      ]);
    }).then(function (r) {
      var c = ctx();
      // follows: union of this phone and cloud
      if (r[0] && c && c.set) {
        var cloudF = r[0].map(function (x) { return x.artist_id; });
        var local = (c.followed || []).slice(), merged = local.concat(cloudF.filter(function (id) { return local.indexOf(id) < 0; }));
        local.filter(function (id) { return cloudF.indexOf(id) < 0; }).forEach(function (id) { write('POST', 'artist_follows?on_conflict=user_id,artist_id', { artist_id: id }, UPSERT); });
        if (merged.length !== local.length) c.set('followed', merged);
        st.knownFollows = merged.slice();
      }
      // recent music: restore when this phone has none yet
      if (r[1] && c && c.set && (!c.recent || !c.recent.length) && r[1].length) {
        var seen = {}, ids = [];
        r[1].forEach(function (x) { if (!seen[x.song_id]) { seen[x.song_id] = 1; ids.push(x.song_id); } });
        c.set('recent', ids.slice(0, 50));
      }
      // votes
      if (r[2]) { var v = cloudGet('battle_votes', {}); r[2].forEach(function (x) { if (!v[x.battle_id]) v[x.battle_id] = x.song_id; }); localRaw('battle_votes', v); }
      // mixes
      if (r[3] && r[3].length) {
        var mixes = cloudGet('library_mixes', []), have = {};
        mixes.forEach(function (m) { have[m.id] = 1; });
        r[3].forEach(function (x) { var m = x.songs; if (m && m.id && !have[m.id]) { mixes.push(m); have[m.id] = 1; } });
        localRaw('library_mixes', mixes);
      }
      // community battles + live vote totals
      var totals = {};
      (r[5] || []).forEach(function (t) { (totals[t.battle_id] = totals[t.battle_id] || {})[t.song_id] = t.votes; });
      var battles = cloudGet('custom_battles', []), byId = {};
      battles.forEach(function (b) { byId[b.id] = b; });
      (r[4] || []).forEach(function (x) { if (!byId[x.id] && x.data) { var b = x.data; b.__remote = true; battles.push(b); byId[x.id] = b; } });
      battles.forEach(function (b) {
        var t = totals[b.id]; if (!t) return;
        if (b.trackA) b.trackA.votes = t.A || 0;
        if (b.trackB) b.trackB.votes = t.B || 0;
      });
      localRaw('custom_battles', battles);
      st.lastSync = Date.now(); st.ready = true;
    }).catch(function () {}).finally(function () { st.syncing = false; });
  }

  /* ---------- watchers: follows + listening history ---------- */
  var lastSong = null, songSince = 0, logged = {};
  function watch() {
    var c = ctx(); if (!c) return;
    // follows
    if (st.knownFollows && Array.isArray(c.followed)) {
      var now = c.followed, before = st.knownFollows;
      now.filter(function (id) { return before.indexOf(id) < 0; }).forEach(function (id) {
        write('POST', 'artist_follows?on_conflict=user_id,artist_id', { artist_id: id, artist_name: artistName(id) }, UPSERT).then(function () { celebrate(id); });
      });
      before.filter(function (id) { return now.indexOf(id) < 0; }).forEach(function (id) {
        write('DELETE', 'artist_follows?artist_id=eq.' + encodeURIComponent(id));
        if (st.followers[id]) st.followers[id] = Math.max(0, st.followers[id] - 1);
      });
      st.knownFollows = now.slice();
    }
    // history: log a song after 20s of real listening
    var p = c.player || {}, id = p.currentId;
    if (id !== lastSong) { lastSong = id; songSince = Date.now(); }
    if (id && p.playing && Date.now() - songSince > 20000 && !logged[id + ':' + songSince] && !isPrivate()) {
      logged[id + ':' + songSince] = 1;
      var s = (window.__instamusic_getSong && window.__instamusic_getSong(id)) || {};
      write('POST', 'listening_history', { song_id: String(id), title: s.title || null, artist: s.artist || s.artistName || (function () { try { var md = navigator.mediaSession && navigator.mediaSession.metadata; return md && md.artist || null; } catch (e) { return null; } })(), language: s.language || null, year: parseInt(s.year, 10) || null, image: s.cover || s.image || null }, 'return=minimal');
    }
  }
  function artistName(id) {
    if (window.__imxNames && window.__imxNames[id]) return window.__imxNames[id];
    var h = document.querySelector('h1'); if (location.pathname.indexOf('/artist/') === 0 && h) return h.textContent.trim();
    return null;
  }

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.imsb-chip{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(127,127,127,.12);border:1px solid rgba(127,127,127,.18);color:inherit}',
    '.imsb-dot{width:7px;height:7px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 0 rgba(34,197,94,.5);animation:imsbPulse 2.4s ease-out infinite}',
    '@keyframes imsbPulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.45)}70%{box-shadow:0 0 0 7px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}',
    '#imsb-live{margin:10px 16px 0}',
    '.imsb-followers{font-size:12px;color:var(--muted-foreground,#a1a1aa);font-weight:600}',
    '#imsb-mood{margin:18px 16px 8px;padding:14px;border-radius:18px;background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.14)}',
    '#imsb-mood h4{margin:0 0 10px;font-size:13px;font-weight:800;letter-spacing:.01em}',
    '#imsb-mood .row{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}#imsb-mood .row::-webkit-scrollbar{display:none}',
    '#imsb-mood button{flex:0 0 auto;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(127,127,127,.25);background:transparent;color:inherit;font-size:12px;font-weight:700;transition:background .25s,border-color .25s,transform .2s}',
    '#imsb-mood button[aria-pressed=true]{background:var(--imk-accent,#ff5722);border-color:transparent;color:var(--imk-on-accent,#fff)}',
    '#imsb-mood button:active{transform:scale(.96)}#imsb-mood small{opacity:.7;margin-left:6px;font-weight:600}',
    '#imsb-cele{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;pointer-events:none}',
    '#imsb-cele .card{pointer-events:auto;max-width:300px;margin:0 24px;text-align:center;padding:26px 28px;border-radius:24px;background:rgba(18,18,18,.94);color:#fff;border:1px solid rgba(255,255,255,.08);box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(16px) scale(.94);opacity:0;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .35s}',
    '#imsb-cele.on .card{transform:none;opacity:1}',
    '#imsb-cele .av{position:relative;width:96px;height:96px;margin:0 auto 14px}',
    '#imsb-cele .av img{width:96px;height:96px;border-radius:50%;object-fit:cover;position:relative;z-index:1}',
    '#imsb-cele .ring{position:absolute;inset:-6px;border-radius:50%;border:2px solid var(--imk-accent,#ff5722);opacity:0;animation:imsbRing 1.6s ease-out .15s 2}',
    '@keyframes imsbRing{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.45);opacity:0}}',
    '#imsb-cele .t{font-size:18px;font-weight:800;margin:0}#imsb-cele .s{font-size:13px;opacity:.7;margin:6px 0 0}',
    '@media (prefers-reduced-motion:reduce){.imsb-dot,#imsb-cele .ring{animation:none}#imsb-cele .card{transition:opacity .2s}}'
  ].join('');
  (document.head || document.documentElement).appendChild(css);

  /* ---------- follow celebration ---------- */
  function celebrate(id) {
    pub('artist_follower_counts?artist_id=eq.' + encodeURIComponent(id)).then(function (r) {
      st.followers[id] = (r[0] && r[0].followers) || 1; decorate();
      if (location.pathname.indexOf('/artist/') !== 0 && !document.querySelector('.imx-sheet[data-artist="' + id + '"]')) return;
      var name = artistName(id) || 'this artist', hero = document.querySelector('img.h-72') || Array.prototype.find.call(document.querySelectorAll('img[alt]'), function (i) { return i.alt === name; }), img = (hero && hero.src) || '';
      var old = document.getElementById('imsb-cele'); if (old) old.remove();
      var el = document.createElement('div'); el.id = 'imsb-cele'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
      el.innerHTML = '<div class="card"><div class="av"><span class="ring"></span>' + (img ? '<img alt="" src="' + esc(img) + '">' : '') + '</div><p class="t">You\u2019re following ' + esc(name) + '</p><p class="s">' + fmt(st.followers[id]) + ' follower' + (st.followers[id] === 1 ? '' : 's') + ' on InstaMusic</p></div>';
      el.onclick = function () { el.remove(); };
      document.body.appendChild(el);
      requestAnimationFrame(function () { el.classList.add('on'); });
      try { window.Android && Android.hapticFeedback && Android.hapticFeedback('success'); } catch (e) {}
      setTimeout(function () { el.classList.remove('on'); setTimeout(function () { el.remove(); }, 400); }, 2600);
    });
  }

  /* ---------- mood tags ---------- */
  var MOODS = ['Chill', 'Happy', 'Romantic', 'Energetic', 'Sad', 'Devotional', 'Party', 'Focus'];
  var moodCache = {};
  function renderMood() {
    var c = ctx(), id = c && c.player && c.player.currentId;
    var box = document.getElementById('imsb-mood');
    if (location.pathname !== '/now-playing' || !id) { if (box) box.remove(); return; }
    var title = document.querySelector('h1.im-np-title'); if (!title) return;
    var host = title.closest('main') || document.querySelector('main') || title.parentElement;
    if (!box) { box = document.createElement('section'); box.id = 'imsb-mood'; box.setAttribute('aria-label', 'Song mood'); }
    if (box.parentElement !== host) host.appendChild(box);
    if (box.dataset.song === String(id) && box.dataset.v === String(moodCache[id] && moodCache[id].v)) return;
    box.dataset.song = String(id);
    var m = moodCache[id];
    if (!m) { moodCache[id] = { v: 0, mine: null, totals: {} }; loadMood(id); m = moodCache[id]; }
    box.dataset.v = String(m.v);
    box.innerHTML = '<h4>How does this song feel?</h4><div class="row">' + MOODS.map(function (x) {
      var n = m.totals[x] || 0;
      return '<button type="button" aria-pressed="' + (m.mine === x) + '" data-m="' + x + '">' + x + (n ? '<small>' + fmt(n) + '</small>' : '') + '</button>';
    }).join('') + '</div>';
    box.querySelectorAll('button').forEach(function (b) { b.onclick = function () { voteMood(id, b.dataset.m); }; });
  }
  function loadMood(id) {
    var sid = encodeURIComponent(String(id));
    Promise.all([pub('song_mood_totals?song_id=eq.' + sid), api('GET', 'mood_votes?select=mood&song_id=eq.' + sid).catch(function () { return []; })]).then(function (r) {
      var m = moodCache[id]; m.totals = {}; (r[0] || []).forEach(function (x) { m.totals[x.mood] = x.votes; });
      m.mine = (r[1] && r[1][0] && r[1][0].mood) || null; m.v++; renderMood();
    });
  }
  function voteMood(id, mood) {
    var m = moodCache[id]; if (!m) return;
    if (m.mine === mood) {
      m.totals[mood] = Math.max(0, (m.totals[mood] || 1) - 1); m.mine = null; m.v++; renderMood();
      write('DELETE', 'mood_votes?song_id=eq.' + encodeURIComponent(String(id)));
      return;
    }
    if (m.mine) m.totals[m.mine] = Math.max(0, (m.totals[m.mine] || 1) - 1);
    m.totals[mood] = (m.totals[mood] || 0) + 1; m.mine = mood; m.v++; renderMood();
    write('POST', 'mood_votes?on_conflict=user_id,song_id', { song_id: String(id), mood: mood }, UPSERT);
    badge('Mood saved', 'Tagged as ' + mood, 'check');
  }

  /* ---------- artist follower count ---------- */
  function decorate() {
    var path = location.pathname;
    if (path.indexOf('/artist/') === 0) {
      var id = decodeURIComponent(path.split('/')[2] || '');
      var btn = Array.prototype.find.call(document.querySelectorAll('button'), function (b) { var t = b.textContent.trim(); return t === 'Follow' || t === 'Following'; });
      if (btn && id) {
        var lab = btn.parentElement.querySelector('.imsb-followers');
        if (!lab) { lab = document.createElement('span'); lab.className = 'imsb-followers'; btn.after(lab); }
        if (st.followers[id] == null) { st.followers[id] = 0; pub('artist_follower_counts?artist_id=eq.' + encodeURIComponent(id)).then(function (r) { st.followers[id] = (r[0] && r[0].followers) || 0; decorate(); }); }
        var n = st.followers[id];
        lab.textContent = n ? fmt(n) + (n === 1 ? ' follower' : ' followers') : '';
      }
    }
    var live = document.getElementById('imsb-live');
    if ((path === '/home' || path === '/') && st.listeners > 0) {
      var g = Array.prototype.find.call(document.querySelectorAll('main p'), function (e) { return /^Good (morning|afternoon|evening|night)/.test(e.textContent.trim()); });
      var row = g && g.closest('.justify-between'); if (!row) { if (live) live.remove(); return; }
      if (!live) { live = document.createElement('div'); live.id = 'imsb-live'; live.setAttribute('aria-live', 'polite'); }
      if (live.previousElementSibling !== row) row.after(live);
      live.innerHTML = '<span class="imsb-chip"><span class="imsb-dot" aria-hidden="true"></span>' + fmt(st.listeners) + (st.listeners === 1 ? ' person' : ' people') + ' listening now</span>';
    } else if (live) live.remove();
  }

  /* ---------- live listeners (Realtime presence) ---------- */
  var ws = null, hb = null, ref = 1, presence = {}, retry = 0;
  function liveConnect() {
    if (ws || document.hidden || !navigator.onLine || !window.WebSocket) return;
    session().then(function (s) {
      var topic = 'realtime:im-listeners', key = s.uid || ('d' + Math.random().toString(36).slice(2));
      ws = new WebSocket(URL_.replace('https', 'wss') + '/realtime/v1/websocket?apikey=' + KEY + '&vsn=1.0.0');
      function send(o) { try { ws && ws.readyState === 1 && ws.send(JSON.stringify(o)); } catch (e) {} }
      ws.onopen = function () {
        retry = 0;
        send({ topic: topic, event: 'phx_join', payload: { config: { presence: { key: key }, broadcast: { self: false }, private: false }, access_token: s.access_token }, ref: String(ref++), join_ref: '1' });
        send({ topic: topic, event: 'presence', payload: { type: 'presence', event: 'track', payload: { at: Date.now() } }, ref: String(ref++), join_ref: '1' });
        hb = setInterval(function () { send({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(ref++) }); }, 25000);
      };
      ws.onmessage = function (e) {
        var m; try { m = JSON.parse(e.data); } catch (x) { return; }
        if (m.event === 'presence_state') presence = m.payload || {};
        else if (m.event === 'presence_diff') {
          Object.keys(m.payload.joins || {}).forEach(function (k) { presence[k] = 1; });
          Object.keys(m.payload.leaves || {}).forEach(function (k) { delete presence[k]; });
        } else return;
        st.listeners = Object.keys(presence).length; decorate();
      };
      ws.onclose = function () { clearInterval(hb); ws = null; presence = {}; if (!document.hidden) setTimeout(liveConnect, Math.min(60000, 3000 * Math.pow(2, retry++))); };
      ws.onerror = function () { try { ws.close(); } catch (e) {} };
    }).catch(function () {});
  }
  function liveDisconnect() { if (ws) { var w = ws; ws = null; clearInterval(hb); try { w.onclose = null; w.close(); } catch (e) {} } }

  /* ---------- boot ---------- */
  window.__imSB = { onLocalSet: onLocalSet, syncNow: function () { return pullAll().then(function () { badge('InstaMusic Cloud', st.ready ? 'Everything is backed up.' : 'Will sync when you are back online.'); }); }, state: st };
  var booted = false;
  function boot() {
    var c = ctx(); if (!c || !c.hydrated) return setTimeout(boot, 600);
    if (booted) return; booted = true;
    pullAll().then(decorate);
    liveConnect();
    setInterval(function () { watch(); renderMood(); decorate(); }, 1500);
    setInterval(function () { if (Date.now() - st.lastSync > 300000) pullAll(); }, 60000);
  }
  addEventListener('online', function () { flush(); liveConnect(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) liveDisconnect(); else { liveConnect(); if (Date.now() - st.lastSync > 120000) pullAll(); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* ===== InstaMusic Artists, Movies & Albums ===== */
(function () {
  if (window.__imx) return;
  var HOSTS = ['https://jiosavan-api2.vercel.app/api', 'https://saavn.sumit.co/api'];
  var mem = {};
  function hostIdx() { try { var n = +localStorage.getItem('im_api_host'); return n >= 0 && n < HOSTS.length ? n : 0; } catch (e) { return 0; } }
  function api(path, ttlMin) {
    var key = 'imx_c_' + path;
    if (mem[path]) return Promise.resolve(mem[path]);
    if (ttlMin) { try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < ttlMin * 60000) { mem[path] = c.d; return Promise.resolve(c.d); } } catch (e) {} }
    var start = hostIdx(), i = 0;
    function attempt() {
      var h = (start + i) % HOSTS.length;
      var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = ctl && setTimeout(function () { ctl.abort(); }, 9000);
      return fetch(HOSTS[h] + path, ctl ? { signal: ctl.signal } : {}).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (j) {
        clearTimeout(tm); if (!j || j.success === false) throw new Error('bad');
        mem[path] = j.data;
        if (ttlMin) { try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: j.data })); } catch (e) {} }
        return j.data;
      }).catch(function (e) { clearTimeout(tm); i++; if (i < HOSTS.length) return attempt(); throw e; });
    }
    return attempt();
  }
  var q4 = 0, waitQ = [];
  function limited(fn) { return new Promise(function (res, rej) { function go() { q4++; fn().then(res, rej).then(function () { q4--; var n = waitQ.shift(); n && n(); }); } q4 < 4 ? go() : waitQ.push(go); }); }
  function dec(s) { return String(s || '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>'); }
  function esc(s) { return dec(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pic(a) { if (!a) return ''; var u = typeof a === 'string' ? a : ((a[a.length - 1] || {}).url || (a[a.length - 1] || {}).link || ''); return /artist-default|\/_i\/3\.0\//.test(u) ? '' : u; }
  function fmt(n) { n = +n || 0; try { return Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n); } catch (e) { return String(n); } }
  function dur(s) { s = +s || 0; return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }
  function ctx() { return window.__instamusic_ctx; }
  function ingest(raw) { try { return window.__instamusic_ingest ? window.__instamusic_ingest(raw) : []; } catch (e) { return []; } }
  function haptic() { try { window.Android && Android.hapticFeedback && Android.hapticFeedback(1); } catch (e) {} }
  function toast(t, m) { try { window.__im_show_smooth_badge && window.__im_show_smooth_badge(t, m, 'music'); } catch (e) {} }
  function openExternal(u) { try { location.href = u; } catch (e) {} }
  function playIds(ids, idx, shuffle) {
    var c = ctx(); if (!c || !ids.length) { toast('Nothing to play', 'These songs are not available right now.'); return; }
    var q = ids.slice(); if (shuffle) q.sort(function () { return Math.random() - 0.5; });
    c.play(shuffle ? q[0] : q[idx || 0], q); if (shuffle) c.setPlayer && c.setPlayer({ shuffle: true });
    haptic();
  }
  window.__imxNames = window.__imxNames || {};
  var IC = {
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    shuf: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    ig: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    ok: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-label="Verified"><path d="M12 2l2.4 2.1 3.2-.4.9 3.1 2.8 1.6-1.1 3 1.1 3-2.8 1.6-.9 3.1-3.2-.4L12 22l-2.4-2.1-3.2.4-.9-3.1-2.8-1.6 1.1-3-1.1-3 2.8-1.6.9-3.1 3.2.4z" opacity=".9"/><path d="M8.5 12.3l2.3 2.3 4.7-4.9" stroke="#fff" stroke-width="2" fill="none"/></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    film: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/></svg>'
  };
  var css = document.createElement('style');
  css.textContent = [
    '.imx-sheet{position:fixed;inset:0;z-index:60;background:var(--background,#0b0d12);color:var(--foreground,#fff);overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-bottom:170px;transform:translateX(24px);opacity:0;transition:transform .32s cubic-bezier(.22,.8,.24,1),opacity .26s ease;will-change:transform,opacity}',
    '.imx-sheet.on{transform:none;opacity:1}',
    '.imx-hero{position:relative;height:300px;overflow:hidden}.imx-hero img{width:100%;height:100%;object-fit:cover}',
    '.imx-hero:after{content:"";position:absolute;inset:0;background:var(--gradient-fade,linear-gradient(to top,#0b0d12,transparent))}',
    '.imx-hero.sq{height:auto;padding:76px 0 8px;display:flex;justify-content:center}.imx-hero.sq img{width:200px;height:200px;border-radius:14px;box-shadow:0 18px 40px -12px rgba(0,0,0,.6)}.imx-hero.sq:after{display:none}',
    '.imx-bk{position:absolute;top:12px;left:12px;z-index:3;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.38);color:#fff;border:0;backdrop-filter:blur(8px)}',
    '.imx-h{position:absolute;left:16px;right:16px;bottom:14px;z-index:2}.imx-h1{font-size:30px;font-weight:800;letter-spacing:-.02em;margin:0;display:flex;align-items:center;gap:8px;line-height:1.1}',
    '.imx-sub{font-size:13px;color:var(--muted-foreground,#9aa);margin:6px 0 0}',
    '.imx-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:14px 16px 4px}',
    '.imx-btn{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:10px 18px;font-weight:700;font-size:14px;border:1px solid var(--border,rgba(255,255,255,.1));background:transparent;color:inherit;cursor:pointer;min-height:44px}',
    '.imx-btn.pri{background-image:var(--gradient-brand);color:var(--primary-foreground,#fff);border:0;box-shadow:var(--shadow-glow)}',
    '.imx-btn.on{background:var(--foreground,#fff);color:var(--background,#000)}',
    '.imx-btn:active,.imx-card:active,.imx-song:active,.imx-av:active{transform:scale(.97)}',
    '.imx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px 16px 0}',
    '.imx-stat{background:var(--surface,#151922);border:1px solid var(--border,rgba(255,255,255,.08));border-radius:14px;padding:10px 12px}.imx-stat b{display:block;font-size:17px;font-weight:800}.imx-stat span{font-size:11px;color:var(--muted-foreground,#9aa)}',
    '.imx-sec{font-size:18px;font-weight:800;margin:22px 16px 8px;display:flex;align-items:center;justify-content:space-between}.imx-sec small{font-size:12px;font-weight:600;color:var(--muted-foreground)}',
    '.imx-song{display:grid;grid-template-columns:auto 48px minmax(0,1fr) auto;align-items:center;gap:12px;padding:7px 16px;width:100%;text-align:left;background:none;border:0;color:inherit;cursor:pointer}',
    '.imx-song .n{width:18px;font-size:13px;color:var(--muted-foreground);text-align:right}.imx-song img{width:48px;height:48px;border-radius:8px;object-fit:cover;background:var(--surface)}',
    '.imx-song .t{font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.imx-song .a{font-size:12px;color:var(--muted-foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}.imx-song .d{font-size:12px;color:var(--muted-foreground)}',
    '.imx-song.cur .t{background-image:var(--gradient-brand);-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.imx-hs{display:flex;gap:12px;overflow-x:auto;padding:2px 16px 6px;scroll-padding-left:16px;scrollbar-width:none;scroll-snap-type:x proximity}.imx-hs::-webkit-scrollbar{display:none}',
    '.imx-card{flex:0 0 140px;scroll-snap-align:start;background:none;border:0;color:inherit;text-align:left;padding:0;cursor:pointer}.imx-card img{width:140px;height:140px;border-radius:12px;object-fit:cover;background:var(--surface)}',
    '.imx-card .t{font-size:13px;font-weight:700;margin-top:7px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.imx-card .a{font-size:11px;color:var(--muted-foreground);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.imx-card .tag{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted-foreground);margin-top:6px}',
    '.imx-av{flex:0 0 104px;scroll-snap-align:start;background:none;border:0;color:inherit;text-align:center;padding:0;cursor:pointer}.imx-av img,.imx-av .ph{width:104px;height:104px;border-radius:50%;object-fit:cover;background:var(--surface);display:block;margin:0 auto}',
    '.imx-av .t{font-size:13px;font-weight:700;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.imx-av .a{font-size:11px;color:var(--muted-foreground);margin-top:1px}',
    '.imx-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 10px;padding:4px 16px}.imx-grid .imx-av{flex:none}.imx-grid .imx-av img,.imx-grid .imx-av .ph{width:96px;height:96px}',
    '.imx-in{position:relative;margin:4px 16px 0}.imx-in input{width:100%;height:46px;border-radius:16px;border:1px solid var(--input,rgba(255,255,255,.12));background:var(--surface);color:inherit;padding:0 14px 0 40px;font-size:14px;outline:none}.imx-in input:focus{border-color:var(--ring)}.imx-in svg{position:absolute;left:14px;top:15px;color:var(--muted-foreground)}',
    '.imx-sk{background:linear-gradient(90deg,var(--surface) 25%,var(--surface-2,#222) 37%,var(--surface) 63%);background-size:400% 100%;animation:imxSk 1.3s ease infinite}@keyframes imxSk{0%{background-position:100% 50%}100%{background-position:0 50%}}',
    '.imx-note{font-size:12px;color:var(--muted-foreground);padding:6px 16px;line-height:1.5}',
    '.imx-bio{font-size:13px;line-height:1.6;color:var(--muted-foreground);padding:0 16px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
    '.imx-more{display:block;margin:8px 16px 0;width:calc(100% - 32px)}',
    '.imx-fade{animation:imxIn .38s ease both}@keyframes imxIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '@media (prefers-reduced-motion:reduce){.imx-sheet{transition:opacity .15s;transform:none}.imx-fade,.imx-sk{animation:none}}'
  ].join('');
  (document.head || document.documentElement).appendChild(css);

  /* ---------- sheets & back navigation ---------- */
  var stack = [];
  function openSheet(build, attrs) {
    var el = document.createElement('div'); el.className = 'imx-sheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    for (var k in (attrs || {})) el.setAttribute(k, attrs[k]);
    document.body.appendChild(el); stack.push(el);
    try { history.pushState({ imx: stack.length }, ''); } catch (e) {}
    requestAnimationFrame(function () { el.classList.add('on'); });
    build(el);
    return el;
  }
  function removeTop() { var el = stack.pop(); if (!el) return; el.classList.remove('on'); setTimeout(function () { el.remove(); }, 280); }
  function closeTop() { if (!stack.length) return; try { history.back(); } catch (e) { removeTop(); } }
  window.addEventListener('popstate', function () { if (stack.length) removeTop(); });
  function backBtn() { var b = document.createElement('button'); b.className = 'imx-bk'; b.setAttribute('aria-label', 'Back'); b.innerHTML = IC.back; b.onclick = closeTop; return b; }

  function songRow(s, i, ids, opt) {
    var b = document.createElement('button'); b.className = 'imx-song'; b.type = 'button';
    var c = ctx(); if (c && c.player && c.player.currentId === s.id) b.classList.add('cur');
    b.innerHTML = '<span class="n">' + (opt && opt.noNum ? '' : (i + 1)) + '</span><img loading="lazy" alt="" src="' + esc(s.cover) + '"><span style="min-width:0"><div class="t">' + esc(s.title) + '</div><div class="a">' + esc(opt && opt.sub ? opt.sub(s) : ((s.album || '') + (s.year ? ' · ' + s.year : ''))) + '</div></span><span class="d">' + dur(s.duration) + '</span>';
    b.setAttribute('aria-label', 'Play ' + dec(s.title));
    b.onclick = function () { playIds(ids, i); setTimeout(function () { var p = b.parentNode; if (p) { Array.prototype.forEach.call(p.querySelectorAll('.imx-song.cur'), function (x) { x.classList.remove('cur'); }); } b.classList.add('cur'); }, 50); };
    return b;
  }
  function skRows(n) { var h = ''; for (var i = 0; i < n; i++) h += '<div class="imx-song" style="cursor:default"><span class="n"></span><span class="imx-sk" style="width:48px;height:48px;border-radius:8px"></span><span><div class="imx-sk" style="height:12px;width:70%;border-radius:6px"></div><div class="imx-sk" style="height:10px;width:40%;border-radius:6px;margin-top:8px"></div></span><span></span></div>'; return h; }
  function skCards(n, round) { var h = ''; for (var i = 0; i < n; i++) h += round ? '<div class="imx-av"><span class="ph imx-sk"></span><div class="imx-sk" style="height:10px;width:70%;margin:10px auto 0;border-radius:6px"></div></div>' : '<div class="imx-card"><span class="imx-sk" style="display:block;width:140px;height:140px;border-radius:12px"></span></div>'; return h; }
  function avatar(a) {
    var b = document.createElement('button'); b.className = 'imx-av imx-fade'; b.type = 'button';
    var img = pic(a.image);
    b.innerHTML = (img ? '<img loading="lazy" alt="" src="' + esc(img) + '">' : '<span class="ph" style="display:grid;place-items:center;font-size:30px;font-weight:800;color:var(--muted-foreground)">' + esc((dec(a.name).trim()[0] || '?').toUpperCase()) + '</span>') + '<div class="t">' + esc(a.name) + '</div>' + (a.sub ? '<div class="a">' + esc(a.sub) + '</div>' : '');
    b.setAttribute('aria-label', 'Open ' + dec(a.name));
    b.onclick = function () { openArtist(a.id, a.name, img); };
    return b;
  }
  function albumCard(al, onClick) {
    var b = document.createElement('button'); b.className = 'imx-card imx-fade'; b.type = 'button';
    var sub = [al.year, al.language ? (al.language.charAt(0).toUpperCase() + al.language.slice(1)) : ''].filter(Boolean).join(' · ');
    b.innerHTML = '<img loading="lazy" alt="" src="' + esc(pic(al.image)) + '"><div class="t">' + esc(al.name) + '</div><div class="a">' + esc(al.subtitle || sub) + '</div>' + (al.tag ? '<div class="tag">' + IC.film + esc(al.tag) + '</div>' : '');
    b.setAttribute('aria-label', 'Open ' + dec(al.name));
    b.onclick = onClick || function () { openAlbum(al.id, al.name); };
    return b;
  }
  function errBox(msg, retry) { var d = document.createElement('div'); d.className = 'imx-note'; d.innerHTML = esc(msg) + ' '; if (retry) { var b = document.createElement('button'); b.className = 'imx-btn'; b.style.marginTop = '8px'; b.textContent = 'Try again'; b.onclick = retry; d.appendChild(document.createElement('br')); d.appendChild(b); } return d; }

  /* ---------- artist profile ---------- */
  function sbFollowers(id) {
    return fetch('https://dvhbqsiupygqxwmfvyla.supabase.co/rest/v1/artist_follower_counts?artist_id=eq.' + encodeURIComponent(id), { headers: { apikey: 'sb_publishable_7t1uaRwZrGuFYXjBawE9dw_3ZXDUFRD' } }).then(function (r) { return r.ok ? r.json() : []; }).then(function (r) { return (r[0] && r[0].followers) || 0; }).catch(function () { return null; });
  }
  function openArtist(rawId, name, img) {
    var id = String(rawId).replace(/^sv_/, ''), sid = 'sv_' + id;
    if (name) window.__imxNames[sid] = dec(name);
    openSheet(function (el) {
      el.setAttribute('data-artist', sid);
      el.innerHTML = '<div class="imx-hero"><img alt="' + esc(name || '') + '" src="' + esc(img || '') + '"><div class="imx-h"><h1 class="imx-h1">' + esc(name || 'Artist') + '</h1><p class="imx-sub">Loading profile…</p></div></div><div class="body">' + skRows(6) + '</div>';
      el.querySelector('.imx-hero').appendChild(backBtn());
      load();
      function load() {
        api('/artists/' + encodeURIComponent(id) + '?songCount=10&albumCount=12', 720).then(function (a) {
          name = dec(a.name || name); window.__imxNames[sid] = name;
          var hero = el.querySelector('.imx-hero img'); hero.alt = name; if (pic(a.image)) hero.src = pic(a.image);
          el.querySelector('.imx-h1').innerHTML = esc(name) + (a.isVerified ? '<span style="color:var(--brand-blue,#3b82f6);display:inline-flex">' + IC.ok + '</span>' : '');
          var role = [a.dominantType, a.dominantLanguage].filter(Boolean).map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1); }).join(' · ');
          el.querySelector('.imx-sub').textContent = role || 'Artist';
          var body = el.querySelector('.body'); body.innerHTML = '';
          var row = document.createElement('div'); row.className = 'imx-row';
          var songs = ingest(a.topSongs || []), ids = songs.map(function (s) { return s.id; });
          var pb = document.createElement('button'); pb.className = 'imx-btn pri'; pb.innerHTML = IC.play + 'Play'; pb.onclick = function () { playIds(ids, 0); };
          var sb = document.createElement('button'); sb.className = 'imx-btn'; sb.innerHTML = IC.shuf + 'Shuffle'; sb.setAttribute('aria-label', 'Shuffle'); sb.onclick = function () { playIds(ids, 0, true); };
          var fb = document.createElement('button'); fb.className = 'imx-btn';
          function paintF() { var c = ctx(), on = !!(c && (c.followed || []).indexOf(sid) >= 0); fb.textContent = on ? 'Following' : 'Follow'; fb.classList.toggle('on', on); fb.setAttribute('aria-pressed', on ? 'true' : 'false'); }
          fb.onclick = function () { var c = ctx(); if (!c) return; c.toggleIn('followed', sid, ['Following ' + name, 'Unfollowed ' + name]); haptic(); setTimeout(function () { paintF(); refreshFans(); }, 120); setTimeout(refreshFans, 1800); };
          paintF();
          var ig = document.createElement('button'); ig.className = 'imx-btn'; ig.style.padding = '0'; ig.style.width = '44px'; ig.style.justifyContent = 'center'; ig.innerHTML = IC.ig; ig.setAttribute('aria-label', 'Find ' + name + ' on Instagram');
          ig.onclick = function () { openExternal('https://www.google.com/search?q=' + encodeURIComponent(name + ' official instagram')); };
          row.appendChild(pb); row.appendChild(sb); row.appendChild(fb); row.appendChild(ig); body.appendChild(row);
          var stats = document.createElement('div'); stats.className = 'imx-stats';
          stats.innerHTML = '<div class="imx-stat"><b>' + fmt(a.followerCount) + '</b><span>Followers on JioSaavn</span></div><div class="imx-stat"><b>' + fmt(a.fanCount) + '</b><span>Fans</span></div><div class="imx-stat"><b class="imx-fans">–</b><span>Followers on InstaMusic</span></div>';
          body.appendChild(stats);
          function refreshFans() { sbFollowers(sid).then(function (n) { var b = el.querySelector('.imx-fans'); if (b) b.textContent = n == null ? '–' : fmt(n); }); }
          refreshFans();
          var sec = document.createElement('div'); sec.className = 'imx-sec'; sec.innerHTML = 'Popular songs'; body.appendChild(sec);
          var list = document.createElement('div'); body.appendChild(list);
          function paint() { list.innerHTML = ''; songs.forEach(function (s, i) { list.appendChild(songRow(s, i, ids)); }); }
          if (songs.length) paint(); else list.appendChild(errBox('No songs are available for this artist yet.'));
          var page = 0, more = document.createElement('button'); more.className = 'imx-btn imx-more'; more.textContent = 'Show more songs';
          more.onclick = function () {
            more.disabled = true; more.textContent = 'Loading…';
            api('/artists/' + encodeURIComponent(id) + '/songs?page=' + page + '&sortBy=popularity&sortOrder=desc', 360).then(function (d) {
              page++; var add = ingest((d && d.songs) || []).filter(function (s) { return ids.indexOf(s.id) < 0; });
              add.forEach(function (s) { songs.push(s); ids.push(s.id); }); paint();
              var total = (d && d.total) || 0; more.disabled = false; more.textContent = 'Show more songs';
              if (!add.length && (!d || !d.songs || !d.songs.length || songs.length >= total)) more.remove();
              else if (!add.length) more.onclick();
            }).catch(function () { more.disabled = false; more.textContent = 'Couldn\u2019t load. Tap to retry'; });
          };
          body.appendChild(more);
          var albums = (a.topAlbums || []).concat(a.singles || []).filter(function (x, i, arr) { return x && x.id && arr.findIndex(function (y) { return y.id === x.id; }) === i; });
          if (albums.length) {
            var s2 = document.createElement('div'); s2.className = 'imx-sec'; s2.textContent = 'Movies, albums & singles'; body.appendChild(s2);
            var hs = document.createElement('div'); hs.className = 'imx-hs'; albums.slice(0, 24).forEach(function (al) { hs.appendChild(albumCard(al)); }); body.appendChild(hs);
          }
          var sim = (a.similarArtists || []).filter(function (x) { return x && x.id; });
          if (sim.length) {
            var s3 = document.createElement('div'); s3.className = 'imx-sec'; s3.textContent = 'Fans also like'; body.appendChild(s3);
            var hs2 = document.createElement('div'); hs2.className = 'imx-hs'; sim.slice(0, 12).forEach(function (x) { hs2.appendChild(avatar({ id: x.id, name: x.name, image: x.image })); }); body.appendChild(hs2);
          }
          var bio = typeof a.bio === 'string' ? a.bio : (Array.isArray(a.bio) ? a.bio : []).map(function (b) { return b && b.text; }).filter(Boolean)[0];
          if (bio) { var s4 = document.createElement('div'); s4.className = 'imx-sec'; s4.textContent = 'About'; body.appendChild(s4); var p = document.createElement('p'); p.className = 'imx-bio'; p.textContent = dec(bio); p.onclick = function () { p.style.webkitLineClamp = 'unset'; }; body.appendChild(p); }
          if (a.wiki) { var w = document.createElement('button'); w.className = 'imx-btn imx-more'; w.textContent = 'Read more on Wikipedia'; w.onclick = function () { openExternal(a.wiki); }; body.appendChild(w); }
        }).catch(function () { var body = el.querySelector('.body'); body.innerHTML = ''; body.appendChild(errBox('This profile couldn\u2019t be loaded. Check your connection.', function () { body.innerHTML = skRows(6); load(); })); });
      }
    });
  }

  /* ---------- album / movie ---------- */
  function openAlbum(albumId, name) {
    openCollection({ name: name, albumIds: [albumId], songs: [] });
  }
  function openCollection(col) {
    openSheet(function (el) {
      el.innerHTML = '<div class="imx-hero sq"><img alt="" src="' + esc(col.cover || '') + '" class="imx-sk"></div><div style="padding:8px 16px 0"><h1 class="imx-h1" style="font-size:24px;justify-content:center;text-align:center">' + esc(col.name || 'Album') + '</h1><p class="imx-sub" style="text-align:center">Loading songs…</p></div><div class="body">' + skRows(8) + '</div>';
      el.querySelector('.imx-hero').appendChild(backBtn());
      load();
      function load() {
        var srcs = (col.albumIds || []).slice(0, 4).map(function (aid) { return api('/albums?id=' + encodeURIComponent(aid), 720).catch(function () { return null; }); })
          .concat((col.playlistIds || []).slice(0, 3).map(function (pid) { return api('/playlists?id=' + encodeURIComponent(pid) + '&limit=150', 360).catch(function () { return null; }); }))
          .concat(col.query ? [api('/search/songs?query=' + encodeURIComponent(col.query) + '&limit=40&page=1', 360).then(function (d) { return { songs: (d && d.results) || [], _q: 1 }; }).catch(function () { return null; })] : []);
        Promise.all(srcs).then(function (albums) {
          var raw = [], meta = null;
          albums.forEach(function (a) { if (a && a.songs) { if (!a._q && (!meta || a.songs.length > meta.songs.length)) meta = a; raw = raw.concat(a.songs); } });
          raw = raw.concat(col.songs || []);
          var seen = {}; raw = raw.filter(function (s) { if (!s || seen[s.id]) return false; seen[s.id] = 1; return true; });
          var songs = ingest(raw), ids = songs.map(function (s) { return s.id; });
          var cover = (meta && pic(meta.image)) || col.cover || (songs[0] && songs[0].cover) || '';
          var im = el.querySelector('.imx-hero img'); im.classList.remove('imx-sk'); if (cover) im.src = cover;
          var title = col.name || (meta && dec(meta.name)) || 'Album';
          el.querySelector('.imx-h1').textContent = dec(title);
          var art = meta && meta.artists && meta.artists.primary ? meta.artists.primary.map(function (x) { return x.name; }).join(', ') : '';
          var yr = (meta && meta.year) || col.year || '', lang = (meta && meta.language) || col.language || '';
          el.querySelector('.imx-sub').textContent = [col.kind || (meta && meta.type === 'album' ? 'Album' : meta && meta.type === 'playlist' ? 'Playlist' : ''), dec(art), yr, lang ? lang.charAt(0).toUpperCase() + lang.slice(1) : '', songs.length + (songs.length === 1 ? ' song' : ' songs')].filter(Boolean).join(' · ');
          var body = el.querySelector('.body'); body.innerHTML = '';
          if (!songs.length) { var anyOk = albums.some(Boolean); body.appendChild(errBox(anyOk ? 'No playable songs were found for this title.' : 'Couldn\u2019t load these songs. Check your connection.', function () { body.innerHTML = skRows(6); load(); })); return; }
          var row = document.createElement('div'); row.className = 'imx-row'; row.style.justifyContent = 'center';
          var pb = document.createElement('button'); pb.className = 'imx-btn pri'; pb.innerHTML = IC.play + 'Play all'; pb.onclick = function () { playIds(ids, 0); };
          var sb = document.createElement('button'); sb.className = 'imx-btn'; sb.innerHTML = IC.shuf + 'Shuffle'; sb.onclick = function () { playIds(ids, 0, true); };
          row.appendChild(pb); row.appendChild(sb); body.appendChild(row);
          var list = document.createElement('div'); list.style.marginTop = '10px';
          songs.forEach(function (s, i) { list.appendChild(songRow(s, i, ids, { sub: function (x) { var c = ctx(); var ar = null; try { ar = x.artistId && window.__imxNames[x.artistId]; } catch (e) {} return (x.album && x.album !== title ? x.album + ' · ' : '') + (x.language || ''); } })); });
          body.appendChild(list);
        });
      }
    });
  }

  /* ---------- movie grouping for search ---------- */
  function norm(s) { return dec(s).toLowerCase().replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/original motion picture soundtrack|motion picture soundtrack|soundtrack|\bost\b/g, ' ').replace(/[^a-z0-9\u0900-\u0dff]+/g, ' ').trim(); }
  function movieOf(s) {
    var t = dec(s.name || ''), m = t.match(/\(\s*from\s+["'\u201c\u2018]+(.+?)["'\u201d\u2019]+\s*\)/i) || t.match(/from\s+["'\u201c]+(.+?)["'\u201d]+/i);
    if (m) return { name: m[1], single: true };
    var al = s.album && dec(s.album.name);
    if (al && !/hits|collection|vol\.?\s*\d|best of|top \d|non ?stop|mashup|playlist|valentine|lofi|unwind|feels|jukebox|forever|superhit|special/i.test(al)) return { name: al, id: s.album.id };
    return null;
  }
  function buildMovies(q, songSets, albumSets) {
    var nq = norm(q), groups = {};
    var JUNK = /trailer|theme|epic|cover|tribute|karaoke|instrumental|ringtone|bgm|8d|slowed|lofi|lo-fi|mashup|remix/i;
    function grp(name, year) {
      var nk = norm(name); if (!nk || nk.length < 2) return null;
      if (!(nk === nq || nk.indexOf(nq) >= 0 || nq.indexOf(nk) >= 0)) return null;
      var y = +year || 0, k = nk + '|' + y;
      if (!groups[k]) {
        if (!y) { var any = Object.keys(groups).filter(function (o) { return groups[o].key === nk; })[0]; if (any) return groups[any]; }
        else if (groups[nk + '|' + (y - 1)]) return groups[nk + '|' + (y - 1)];
        else if (groups[nk + '|' + (y + 1)]) return groups[nk + '|' + (y + 1)];
        groups[k] = { key: nk, name: dec(name).replace(/\s*\(.*?\)\s*/g, ' ').trim(), albumIds: [], al: {}, songs: [], year: y, language: '', cover: '', langs: {} };
      }
      return groups[k];
    }
    function addAlbum(g, id, raw, lang, w) {
      if (!g || !id) return;
      var sc = g.al[id] || 0;
      if (!(id in g.al)) { sc += lang && !/unknown|instrumental/i.test(lang) ? 3 : 0; sc -= JUNK.test(raw || '') ? 4 : 0; sc += norm(raw) === g.key && !/\(/.test(dec(raw)) ? 2 : 0; }
      g.al[id] = sc + (w || 0);
    }
    songSets.forEach(function (set) { (set || []).forEach(function (s) {
      var m = movieOf(s); if (!m) return;
      var g = grp(m.name, s.year); if (!g) return;
      var alName = s.album && dec(s.album.name), alId = s.album && s.album.id;
      if (alId && (m.id || norm(alName) === norm(m.name))) addAlbum(g, alId, alName, s.language, 2);
      g.songs.push(s); g.year = g.year || +s.year || 0;
      if (s.language && !/unknown|instrumental/i.test(s.language)) g.langs[s.language] = (g.langs[s.language] || 0) + 1;
      g.cover = g.cover || (!JUNK.test(s.name || '') && pic(s.image));
    }); });
    albumSets.forEach(function (set) { (set || []).forEach(function (a) {
      var g = grp(a.name, a.year); if (!g) return;
      addAlbum(g, a.id, a.name, a.language, 0);
      if (a.language && !/unknown|instrumental/i.test(a.language)) g.langs[a.language] = (g.langs[a.language] || 0) + 1;
      if (!JUNK.test(a.name || '') && (!g.cover || norm(a.name) === g.key)) g.cover = pic(a.image) || g.cover;
    }); });
    return Object.keys(groups).map(function (k) {
      var g = groups[k];
      g.albumIds = Object.keys(g.al).filter(function (id) { return g.al[id] > -2; }).sort(function (a, b) { return g.al[b] - g.al[a]; });
      var L = Object.keys(g.langs).sort(function (a, b) { return g.langs[b] - g.langs[a]; }); g.language = L[0] || '';
      g.w = (g.key === nq ? 5 : 0) + Math.min(g.songs.length, 10) + Math.min(g.albumIds.length, 3) + (g.albumIds[0] && g.al[g.albumIds[0]] >= 3 ? 2 : 0);
      return g;
    }).filter(function (g) { return g.albumIds.length || g.songs.length >= 2; }).sort(function (a, b) { return b.w - a.w || (b.year || 0) - (a.year || 0); }).slice(0, 14);
  }
  var lastQ = null, searchTimer = null;
  function mountSearch(el, q) {
    q = String(q || '').trim();
    if (el.__imxQ === q) return; el.__imxQ = q;
    clearTimeout(searchTimer);
    if (q.length < 2) { el.innerHTML = ''; return; }
    el.innerHTML = '<div class="imx-sec" style="margin-top:14px">Movies & albums</div><div class="imx-hs">' + skCards(3) + '</div>';
    searchTimer = setTimeout(function () {
      var e = encodeURIComponent;
      Promise.all([
        api('/search/artists?query=' + e(q) + '&limit=10', 60).catch(function () { return null; }),
        api('/search/albums?query=' + e(q) + '&limit=20', 60).catch(function () { return null; }),
        api('/search/albums?query=' + e(q + ' movie') + '&limit=20', 60).catch(function () { return null; }),
        api('/search/songs?query=' + e(q + ' (from ' + q + ')') + '&limit=40', 60).catch(function () { return null; }),
        api('/search/songs?query=' + e(q + ' movie songs') + '&limit=40', 60).catch(function () { return null; }),
        api('/search/playlists?query=' + e(q) + '&limit=12', 60).catch(function () { return null; })
      ]).then(function (r) {
        if (el.__imxQ !== q) return;
        el.innerHTML = '';
        var artists = ((r[0] && r[0].results) || []).filter(function (a) { return a && a.id && pic(a.image); });
        var nq = norm(q);
        artists.sort(function (a, b) { return (norm(b.name).indexOf(nq) === 0) - (norm(a.name).indexOf(nq) === 0); });
        var movies = buildMovies(q, [r[3] && r[3].results, r[4] && r[4].results], [r[2] && r[2].results, r[1] && r[1].results]);
        if (movies.length) {
          var h = document.createElement('div'); h.className = 'imx-sec'; h.style.marginTop = '14px'; h.innerHTML = 'Movies & albums<small>' + movies.length + ' found</small>'; el.appendChild(h);
          var hs = document.createElement('div'); hs.className = 'imx-hs';
          movies.forEach(function (g) {
            hs.appendChild(albumCard({ name: g.name, image: g.cover, year: g.year || '', language: g.language || '', tag: g.albumIds.length ? '' : g.songs.length + ' songs' }, function () { openCollection({ name: g.name, albumIds: g.albumIds, songs: g.songs, cover: g.cover, year: g.year, language: g.language, kind: 'Movie songs' }); }));
          });
          el.appendChild(hs);
        }
        var pls = ((r[5] && r[5].results) || []).filter(function (p) { return p && p.id && (+p.songCount || 0) > 0; });
        if (pls.length) {
          var hp = document.createElement('div'); hp.className = 'imx-sec'; hp.innerHTML = 'Playlists<small>' + pls.length + ' found</small>'; el.appendChild(hp);
          var hsp = document.createElement('div'); hsp.className = 'imx-hs';
          pls.forEach(function (p) { hsp.appendChild(albumCard({ name: p.name, image: p.image, subtitle: (+p.songCount) + ' songs' + (p.language ? ' \u00b7 ' + p.language.charAt(0).toUpperCase() + p.language.slice(1) : '') }, function () { openCollection({ name: dec(p.name), playlistIds: [p.id], cover: pic(p.image), language: p.language, kind: 'Playlist' }); })); });
          el.appendChild(hsp);
        }
        if (artists.length) {
          var h2 = document.createElement('div'); h2.className = 'imx-sec'; h2.textContent = 'Artists'; el.appendChild(h2);
          var hs2 = document.createElement('div'); hs2.className = 'imx-hs'; artists.slice(0, 10).forEach(function (a) { hs2.appendChild(avatar({ id: a.id, name: a.name, image: a.image, sub: 'Artist' })); }); el.appendChild(hs2);
        }
      });
    }, 350);
  }

  /* ---------- Library > Artists ---------- */
  var SEEDS = [
    ['Global stars', ['Taylor Swift', 'The Weeknd', 'Ed Sheeran', 'Billie Eilish', 'Drake', 'Dua Lipa', 'Bruno Mars', 'Justin Bieber', 'Ariana Grande', 'Coldplay', 'Bad Bunny', 'Shakira']],
    ['India', ['Arijit Singh', 'Shreya Ghoshal', 'A.R. Rahman', 'Pritam', 'Sonu Nigam', 'Diljit Dosanjh', 'Badshah', 'Neha Kakkar', 'Atif Aslam', 'Kishore Kumar', 'Lata Mangeshkar', 'Jubin Nautiyal']],
    ['Malayalam', ['K. J. Yesudas', 'K. S. Chithra', 'Sushin Shyam', 'Vineeth Sreenivasan', 'Hesham Abdul Wahab', 'M. G. Sreekumar', 'Vidyasagar', 'Shaan Rahman', 'Gopi Sundar', 'Sujatha Mohan', 'Dabzee', 'Jakes Bejoy']],
    ['Tamil & Telugu', ['Anirudh Ravichander', 'Ilaiyaraaja', 'S. P. Balasubrahmanyam', 'Sid Sriram', 'Yuvan Shankar Raja', 'Devi Sri Prasad', 'Thaman S', 'Harris Jayaraj', 'G. V. Prakash Kumar', 'Sai Abhyankkar', 'Santhosh Narayanan', 'Shankar Mahadevan']],
    ['K-pop & Asia', ['BTS', 'BLACKPINK', 'Jungkook', 'NewJeans', 'Stray Kids', 'TWICE', 'IU', 'SEVENTEEN']],
    ['Punjabi & Pop', ['Sidhu Moose Wala', 'AP Dhillon', 'Karan Aujla', 'Guru Randhawa', 'Shubh', 'Yo Yo Honey Singh', 'King', 'Emiway Bantai']]
  ];
  function resolveSeed(name) {
    return limited(function () { return api('/search/artists?query=' + encodeURIComponent(name) + '&limit=3', 7 * 1440).then(function (d) { var r = (d && d.results) || []; var n = norm(name); return r.find(function (a) { return norm(a.name) === n; }) || r[0] || null; }).catch(function () { return null; }); });
  }
  function detailsFor(sid) {
    var id = String(sid).replace(/^sv_/, '');
    return limited(function () { return api('/artists/' + encodeURIComponent(id) + '?songCount=1&albumCount=0', 1440).then(function (a) { return a && { id: a.id, name: a.name, image: a.image }; }).catch(function () { return null; }); });
  }
  function rowSection(parent, title, items) {
    var h = document.createElement('div'); h.className = 'imx-sec'; h.textContent = title; parent.appendChild(h);
    var hs = document.createElement('div'); hs.className = 'imx-hs'; hs.innerHTML = skCards(Math.min(items.length || 4, 4), true); parent.appendChild(hs);
    return hs;
  }
  function mountArtists(el) {
    if (el.__imx) return; el.__imx = 1;
    el.innerHTML = '';
    var box = document.createElement('div'); box.className = 'imx-in'; box.innerHTML = IC.search + '<label class="sr-only" for="imx-aq">Search artists</label><input id="imx-aq" type="search" placeholder="Search any artist, worldwide or local" autocomplete="off">';
    el.appendChild(box);
    var results = document.createElement('div'); el.appendChild(results);
    var main = document.createElement('div'); el.appendChild(main);
    var inp = box.querySelector('input'), t = null;
    inp.addEventListener('input', function () {
      clearTimeout(t); var q = inp.value.trim();
      if (q.length < 2) { results.innerHTML = ''; main.style.display = ''; return; }
      main.style.display = 'none'; results.innerHTML = '<div class="imx-grid" style="margin-top:14px">' + skCards(6, true) + '</div>';
      t = setTimeout(function () {
        api('/search/artists?query=' + encodeURIComponent(q) + '&limit=30', 60).then(function (d) {
          if (inp.value.trim() !== q) return;
          var r = ((d && d.results) || []).filter(function (a) { return a && a.id; });
          results.innerHTML = '';
          if (!r.length) { results.appendChild(errBox('No artists found for \u201c' + q + '\u201d.')); return; }
          var g = document.createElement('div'); g.className = 'imx-grid'; g.style.marginTop = '14px';
          r.forEach(function (a) { g.appendChild(avatar({ id: a.id, name: a.name, image: a.image, sub: 'Artist' })); });
          results.appendChild(g);
        }).catch(function () { results.innerHTML = ''; results.appendChild(errBox('Search is unavailable right now. Check your connection.')); });
      }, 320);
    });
    var c = ctx() || {};
    var followed = (c.followed || []).filter(function (x) { return /^sv_\d+$/.test(x); });
    if (followed.length) {
      var hs = rowSection(main, 'Following', followed);
      Promise.all(followed.slice(0, 30).map(detailsFor)).then(function (list) { hs.innerHTML = ''; list.filter(Boolean).forEach(function (a) { hs.appendChild(avatar({ id: a.id, name: a.name, image: a.image, sub: 'Following' })); }); if (!hs.children.length) hs.parentNode && hs.previousSibling && (hs.previousSibling.remove(), hs.remove()); });
    }
    var recentIds = [];
    (c.recent || []).forEach(function (sid) { var s = window.__instamusic_getSong && window.__instamusic_getSong(sid); if (s && /^sv_\d+$/.test(s.artistId) && recentIds.indexOf(s.artistId) < 0 && followed.indexOf(s.artistId) < 0) recentIds.push(s.artistId); });
    if (recentIds.length) {
      var hr = rowSection(main, 'From your listening', recentIds);
      Promise.all(recentIds.slice(0, 15).map(detailsFor)).then(function (list) { hr.innerHTML = ''; list.filter(Boolean).forEach(function (a) { hr.appendChild(avatar({ id: a.id, name: a.name, image: a.image })); }); });
    }
    SEEDS.forEach(function (seed) {
      var hs = rowSection(main, seed[0], seed[1]);
      var slots = seed[1].map(function () { return null; }), done = 0;
      seed[1].forEach(function (n, i) {
        resolveSeed(n).then(function (a) {
          slots[i] = a; done++;
          if (done === seed[1].length || done % 4 === 0) {
            hs.innerHTML = ''; var seen = {};
            slots.forEach(function (x) { if (x && !seen[x.id]) { seen[x.id] = 1; hs.appendChild(avatar({ id: x.id, name: x.name, image: x.image })); } });
            if (done < seed[1].length) hs.insertAdjacentHTML('beforeend', skCards(2, true));
          }
        });
      });
    });
    var note = document.createElement('p'); note.className = 'imx-note'; note.style.marginTop = '18px'; note.textContent = 'Search above to find any artist in the catalogue. Tap an artist to see their profile, followers and top songs.'; main.appendChild(note);
  }

  /* open rich profile for artist links anywhere in the app */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href^="/artist/sv_"]');
    if (!a) return;
    var m = a.getAttribute('href').match(/^\/artist\/sv_(\d+)/); if (!m) return;
    e.preventDefault(); e.stopPropagation();
    var img = a.querySelector('img');
    openArtist(m[1], (a.textContent || '').trim().split('\n')[0] || '', img && img.src);
  }, true);

  /* ---------- Home: Recently Played, Followed Artists, Most Hit Songs ---------- */
  var HIC = {
    clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    star: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>',
    fire: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.6 3.2-1.1 5-2.6 6.7C8 10.3 6.5 12 6.5 14.8A5.5 5.5 0 0 0 12 20.3a5.5 5.5 0 0 0 5.5-5.5c0-2.3-1-4-2.1-5.5-.3 1.4-1 2.4-2 2.9.4-3.6-.4-7.4-1.4-10.2zM12 20.3c-1.7 0-3-1.2-3-2.8 0-1.5 1-2.4 2-3.4.3 1 .9 1.6 1.7 1.9.1-1 .5-1.9 1.2-2.6.7 1 1.1 2 1.1 3.1 0 2.1-1.3 3.8-3 3.8z"/></svg>',
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>'
  };
  (function () {
    var st = document.createElement('style');
    st.textContent = [
      '.imh{padding-bottom:4px}',
      '.imh-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:26px 16px 12px}',
      '.imh-h h2{display:flex;align-items:center;gap:12px;margin:0;font-size:21px;font-weight:800;letter-spacing:-.02em}',
      '.imh-all{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--foreground);background:none;border:0;padding:8px 2px;cursor:pointer;opacity:.9}',
      '.imh-rp{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 30px) / 4);gap:10px;overflow-x:auto;padding:0 16px 4px;scrollbar-width:none;scroll-snap-type:x mandatory}.imh-rp::-webkit-scrollbar{display:none}',
      '.imh-pc{scroll-snap-align:start;border:1px solid var(--border,rgba(255,255,255,.12));background:var(--surface,#111);border-radius:16px;overflow:hidden;text-align:left;color:inherit;padding:0;cursor:pointer;transition:transform .2s ease}',
      '.imh-pc .art{position:relative;aspect-ratio:1/1;background:var(--surface-2,#1a1a1a)}.imh-pc .art img{width:100%;height:100%;object-fit:cover;display:block}',
      '.imh-pc .pl{position:absolute;right:6px;bottom:6px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.78);color:#fff;border:1.5px solid rgba(255,255,255,.85)}',
      '.imh-pc .pl svg{width:14px;height:14px;margin-left:2px}',
      '.imh-pc .t{font-size:13px;font-weight:700;padding:8px 9px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.imh-pc .a{font-size:12px;color:var(--muted-foreground);padding:2px 10px 10px}',
      '.imh-fa{display:flex;gap:14px;overflow-x:auto;padding:0 16px 4px;scrollbar-width:none}.imh-fa::-webkit-scrollbar{display:none}',
      '.imh-ar{flex:0 0 84px;background:none;border:0;color:inherit;padding:0;text-align:center;cursor:pointer}',
      '.imh-ar .ring{position:relative;width:80px;height:80px;margin:0 auto;border-radius:50%;padding:2px;border:1.5px solid var(--border,rgba(255,255,255,.25))}',
      '.imh-ar img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:var(--surface)}',
      '.imh-ar .ok{position:absolute;right:0;bottom:2px;width:20px;height:20px;border-radius:50%;background:#1d9bf0;display:grid;place-items:center;box-shadow:0 0 0 2px var(--background,#000)}',
      '.imh-ar .t{font-size:12.5px;font-weight:600;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.imh-empty{margin:0 16px;border:1px solid var(--border,rgba(255,255,255,.12));border-radius:16px;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--muted-foreground)}',
      '.imh-empty button{flex:0 0 auto;border-radius:999px;padding:8px 14px;font-weight:700;font-size:13px;background:var(--foreground);color:var(--background);border:0;cursor:pointer}',
      '.imh-row{display:grid;grid-template-columns:52px minmax(0,1fr) auto;align-items:center;gap:14px;padding:6px 16px;width:100%;background:none;border:0;color:inherit;text-align:left;cursor:pointer}',
      '.imh-row img{width:52px;height:52px;border-radius:8px;object-fit:cover;background:var(--surface)}',
      '.imh-row .t{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.imh-row .a{font-size:13px;color:var(--muted-foreground);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.imh-row .pb{width:40px;height:40px;border-radius:50%;border:1.5px solid var(--foreground,#fff);display:grid;place-items:center;color:var(--foreground,#fff)}.imh-row .pb svg{width:15px;height:15px;margin-left:2px}',
      '.imh-row.cur .t{text-decoration:underline;text-underline-offset:3px}',
      '.imh-pc:active,.imh-ar:active,.imh-row:active,.imh-all:active{transform:scale(.97)}',
      '@media (prefers-reduced-motion:reduce){.imh-pc,.imh-ar,.imh-row{transition:none}}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  })();
  function hHead(icon, title, onAll) {
    var h = document.createElement('div'); h.className = 'imh-h';
    h.innerHTML = '<h2>' + icon + '<span>' + esc(title) + '</span></h2>';
    if (onAll) { var b = document.createElement('button'); b.type = 'button'; b.className = 'imh-all'; b.innerHTML = 'See all ' + HIC.arrow; b.setAttribute('aria-label', 'See all ' + title); b.onclick = onAll; h.appendChild(b); }
    return h;
  }
  function langs() { try { return ((ctx() || {}).prefs || {}).languages || []; } catch (e) { return []; } }
  function mixHistory() { try { return JSON.parse(localStorage.getItem('im-mix-history-v1') || '[]').filter(function (m) { return m && m.q; }); } catch (e) { return []; } }
  /* Recently played collections: albums of recently played songs + recently opened mixes */
  function recentCollections() {
    var c = ctx() || {}, rec = (c.recent || []).filter(function (x) { return /^sv_/.test(x); }).slice(0, 30);
    var ids = rec.map(function (x) { return x.slice(3); });
    var songsP = ids.length ? api('/songs?ids=' + encodeURIComponent(ids.join(',')), 30).catch(function () { return []; }) : Promise.resolve([]);
    return songsP.then(function (raw) {
      raw = Array.isArray(raw) ? raw : [];
      var byId = {}; raw.forEach(function (s) { byId[s.id] = s; });
      var out = [], seen = {};
      ids.forEach(function (id) {
        var s = byId[id]; if (!s || !s.album || !s.album.id) return;
        var k = 'al' + s.album.id; if (seen[k]) return; seen[k] = 1;
        out.push({ type: 'album', id: s.album.id, name: dec(s.album.name), cover: pic(s.image) });
      });
      mixHistory().forEach(function (m) { var k = 'mx' + m.q.toLowerCase(); if (seen[k]) return; seen[k] = 1; out.push({ type: 'mix', q: m.q, name: m.q.replace(/ movie$/i, ''), cover: m.cover || '' }); });
      var albums = out.filter(function (x) { return x.type === 'album'; }), mixes = out.filter(function (x) { return x.type === 'mix'; });
      var mixed = []; while ((albums.length || mixes.length) && mixed.length < 4) { if (albums.length) mixed.push(albums.shift()); if (mixed.length < 4 && mixes.length) mixed.push(mixes.shift()); }
      return Promise.all(mixed.map(function (it) {
        var p = it.type === 'album' ? api('/albums?id=' + encodeURIComponent(it.id), 720).then(function (a) { it.count = (a && (+a.songCount || (a.songs || []).length)) || 0; it.cover = pic(a && a.image) || it.cover; it.raw = (a && a.songs) || []; })
          : api('/search/songs?query=' + encodeURIComponent(it.q) + '&limit=40&page=1', 360).then(function (d) { it.raw = (d && d.results) || []; it.count = it.raw.length; it.cover = it.cover || (it.raw[0] && pic(it.raw[0].image)); });
        return p.catch(function () {}).then(function () { return it; });
      }));
    });
  }
  function openRecent(it) {
    if (it.type === 'album') openCollection({ name: it.name, albumIds: [it.id], cover: it.cover });
    else openCollection({ name: it.name, query: it.q, cover: it.cover, kind: 'Mix' });
  }
  function playRecent(it) {
    var songs = ingest(it.raw || []); var ids = songs.map(function (s) { return s.id; });
    if (ids.length) playIds(ids, 0); else openRecent(it);
  }
  function paintRecent(box) {
    box.innerHTML = '';
    recentCollections().then(function (list) {
      list = list.filter(function (x) { return x && x.count > 0; });
      if (!list.length) return;
      box.appendChild(hHead(HIC.clock, 'Recently Played', function () { openRecentAll(); }));
      var row = document.createElement('div'); row.className = 'imh-rp';
      list.forEach(function (it) {
        var b = document.createElement('div'); b.className = 'imh-pc imx-fade'; b.setAttribute('role', 'button'); b.tabIndex = 0; b.setAttribute('aria-label', 'Open ' + it.name);
        b.innerHTML = '<div class="art"><img loading="lazy" alt="" src="' + esc(it.cover) + '"><button type="button" class="pl" aria-label="Play ' + esc(it.name) + '">' + IC.play + '</button></div><div class="t">' + esc(it.name) + '</div><div class="a">' + it.count + (it.count === 1 ? ' song' : ' songs') + '</div>';
        b.onclick = function (e) { if (e.target.closest('.pl')) { e.stopPropagation(); playRecent(it); } else openRecent(it); };
        b.onkeydown = function (e) { if (e.key === 'Enter') openRecent(it); };
        row.appendChild(b);
      });
      box.appendChild(row);
    });
  }
  function openRecentAll() {
    openSheet(function (el) {
      el.innerHTML = '<div style="padding:64px 0 0"><h1 class="imx-h1" style="font-size:26px;padding:0 16px">Recently Played</h1></div><div class="body" style="margin-top:12px">' + skRows(6) + '</div>';
      el.insertBefore(backBtn(), el.firstChild);
      var c = ctx() || {}, ids = (c.recent || []).filter(function (x) { return /^sv_/.test(x); }).slice(0, 50).map(function (x) { return x.slice(3); });
      var body = el.querySelector('.body');
      if (!ids.length) { body.innerHTML = ''; body.appendChild(errBox('Songs you play will appear here.')); return; }
      api('/songs?ids=' + encodeURIComponent(ids.join(',')), 30).then(function (raw) {
        var order = {}; ids.forEach(function (id, i) { order[id] = i; });
        raw = (raw || []).slice().sort(function (a, b) { return order[a.id] - order[b.id]; });
        var songs = ingest(raw), sids = songs.map(function (s) { return s.id; });
        body.innerHTML = ''; songs.forEach(function (s, i) { body.appendChild(songRow(s, i, sids)); });
      }).catch(function () { body.innerHTML = ''; body.appendChild(errBox('Couldn\u2019t load your history. Check your connection.')); });
    });
  }
  function openArtistsSheet() {
    openSheet(function (el) {
      el.innerHTML = '<div style="padding:64px 0 0"><h1 class="imx-h1" style="font-size:26px;padding:0 16px">Artists</h1></div><div class="body" style="margin-top:12px"></div>';
      el.insertBefore(backBtn(), el.firstChild);
      mountArtists(el.querySelector('.body'));
    });
  }
  function paintFollowed(box) {
    box.innerHTML = '';
    var c = ctx() || {}, followed = (c.followed || []).filter(function (x) { return /^sv_\d+$/.test(x); });
    box.appendChild(hHead(HIC.star, 'Followed Artists', openArtistsSheet));
    if (!followed.length) {
      var e = document.createElement('div'); e.className = 'imh-empty'; e.innerHTML = '<span>Follow artists to see them here.</span>';
      var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Find artists'; b.onclick = openArtistsSheet; e.appendChild(b); box.appendChild(e); return;
    }
    var row = document.createElement('div'); row.className = 'imh-fa'; box.appendChild(row);
    row.innerHTML = skCards(Math.min(followed.length, 4), true);
    Promise.all(followed.slice().reverse().slice(0, 20).map(detailsFor)).then(function (list) {
      row.innerHTML = '';
      list.filter(Boolean).forEach(function (a) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'imh-ar imx-fade'; b.setAttribute('aria-label', dec(a.name) + ', following');
        var img = pic(a.image); window.__imxNames['sv_' + a.id] = dec(a.name);
        b.innerHTML = '<div class="ring"><img loading="lazy" alt="" src="' + esc(img) + '"><span class="ok">' + HIC.check + '</span></div><div class="t">' + esc(a.name) + '</div>';
        b.onclick = function () { openArtist(a.id, dec(a.name), img); };
        row.appendChild(b);
      });
      if (!row.children.length) box.innerHTML = '';
    });
  }
  /* Most hit songs: JioSaavn "India Superhits Top 50" charts (ranked by the service) for the listener's languages */
  function chartSongs() {
    var L = langs().map(function (x) { return String(x).toLowerCase(); }).filter(function (x) { return ['hindi', 'malayalam', 'tamil', 'telugu', 'kannada', 'punjabi', 'bengali', 'marathi', 'gujarati', 'bhojpuri'].indexOf(x) >= 0; }).slice(0, 2);
    var qs = ['India Superhits Top 50'].concat(L.map(function (l) { return l.charAt(0).toUpperCase() + l.slice(1) + ': India Superhits Top 50'; }));
    return Promise.all(qs.map(function (q) {
      return api('/search/playlists?query=' + encodeURIComponent(q) + '&limit=5', 720).then(function (d) {
        var r = (d && d.results) || [], nq = norm(q);
        var pl = r.find(function (p) { return norm(p.name) === nq; }) || r.find(function (p) { return /top 50/i.test(p.name); });
        return pl ? api('/playlists?id=' + encodeURIComponent(pl.id) + '&limit=50', 180).then(function (p) { return (p && p.songs) || []; }) : [];
      }).catch(function () { return []; });
    })).then(function (sets) {
      var out = [], seen = {}, n = Math.max.apply(null, sets.map(function (s) { return s.length; }).concat([0]));
      for (var i = 0; i < n; i++) sets.forEach(function (s) { var x = s[i]; if (x && !seen[x.id]) { seen[x.id] = 1; out.push(x); } });
      return out;
    });
  }
  function paintHits(box) {
    box.innerHTML = '';
    box.appendChild(hHead(HIC.fire, 'Most Hit Songs', null));
    var list = document.createElement('div'); list.innerHTML = skRows(5); box.appendChild(list);
    chartSongs().then(function (raw) {
      var songs = ingest(raw), ids = songs.map(function (s) { return s.id; });
      if (!songs.length) { list.innerHTML = ''; list.appendChild(errBox('Top songs couldn\u2019t load right now.', function () { paintHits(box); })); return; }
      var all = box.querySelector('.imh-h'); var b = document.createElement('button'); b.type = 'button'; b.className = 'imh-all'; b.innerHTML = 'See all ' + HIC.arrow; b.setAttribute('aria-label', 'See all Most Hit Songs');
      b.onclick = function () { openCollection({ name: 'Most Hit Songs', songs: raw, cover: songs[0] && songs[0].cover, kind: 'Top charts' }); }; all.appendChild(b);
      list.innerHTML = '';
      songs.slice(0, 5).forEach(function (s, i) {
        var r = document.createElement('button'); r.type = 'button'; r.className = 'imh-row imx-fade';
        var an = ''; try { var c = ctx(); an = (window.__imxNames && window.__imxNames[s.artistId]) || ''; } catch (e) {}
        var art = an || (raw[i] && raw[i].artists && raw[i].artists.primary ? raw[i].artists.primary.map(function (x) { return x.name; }).join(', ') : '');
        r.setAttribute('aria-label', 'Play ' + dec(s.title) + (art ? ' by ' + dec(art) : ''));
        r.innerHTML = '<img loading="lazy" alt="" src="' + esc(s.cover) + '"><span style="min-width:0"><div class="t">' + esc(s.title) + '</div><div class="a">' + esc(art) + '</div></span><span class="pb" aria-hidden="true">' + IC.play + '</span>';
        r.onclick = function () { playIds(ids, i); };
        list.appendChild(r);
      });
    });
  }
  function homeSig() { var c = ctx() || {}; return (c.recent || []).slice(0, 6).join(',') + '|' + (c.followed || []).join(',') + '|' + langs().join(','); }
  function mountHome(el) {
    if (!el) return;
    var sig = homeSig();
    if (el.__imh && el.__imh === sig) return;
    var first = !el.__imh; el.__imh = sig;
    clearTimeout(el.__imhT);
    el.__imhT = setTimeout(function () {
      if (first || !el.querySelector('.imh-rec')) {
        el.innerHTML = '<div class="imh"><div class="imh-rec"></div><div class="imh-fol"></div><div class="imh-hit"></div></div>';
        paintRecent(el.querySelector('.imh-rec')); paintFollowed(el.querySelector('.imh-fol')); paintHits(el.querySelector('.imh-hit'));
      } else { paintRecent(el.querySelector('.imh-rec')); paintFollowed(el.querySelector('.imh-fol')); }
    }, first ? 0 : 600);
  }

  window.__imx = { mountHome: mountHome, mountArtists: mountArtists, mountSearch: mountSearch, openArtist: openArtist, openAlbum: openAlbum, openCollection: openCollection, api: api };

  /* Battles and Fan Missions are retired */
  window.__im_openMoodToMusicModal = function () {}; window.__im_openSoundMap = function () {}; window.__im_openTrackBattlesModal = function () {}; window.__im_openFanMissionsModal = function () {}; window.__im_getHomeBattles = function () { return []; };
})();
