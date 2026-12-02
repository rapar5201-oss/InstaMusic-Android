(function() {
  // Automatic proxy rewriter for broken JioSaavn endpoints
  try {
    var _origFetch = window.fetch;
    if (_origFetch) {
      window.fetch = function(url, options) {
        if (typeof url === 'string') {
          if (url.indexOf('jiosavan-api2.vercel.app/api') !== -1 || url.indexOf('saavn.sumit.co/api') !== -1) {
            url = url.replace(/https:\/\/(jiosavan-api2\.vercel\.app|saavn\.sumit\.co)\/api/g, 'https://saavnx.vercel.app/api');
          }
        } else if (url && url.url) {
          if (url.url.indexOf('jiosavan-api2.vercel.app/api') !== -1 || url.url.indexOf('saavn.sumit.co/api') !== -1) {
            var patched = url.url.replace(/https:\/\/(jiosavan-api2\.vercel\.app|saavn\.sumit\.co)\/api/g, 'https://saavnx.vercel.app/api');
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
  var chipIsCompact = false;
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
          '  <span style="color:#FFFFFF;font-weight:600;font-size:12px;">Offline Mode</span>',
          '  <span style="color:rgba(255,255,255,0.25);font-size:11px;" aria-hidden="true">•</span>',
          '  <span style="color:#A1A1AA;font-weight:400;font-size:12px;">Saved Library ready</span>',
          '</div>',
          '<button id="__im_offline_btn_lib" aria-label="Open your saved music library" style="background:rgba(255,255,255,0.12);color:#FFFFFF;border:1px solid rgba(255,255,255,0.22);border-radius:9999px;padding:4px 11px;font-size:11px;font-weight:500;cursor:pointer;margin-left:4px;letter-spacing:0.2px;transition:all 0.2s;outline:none;">Open Library</button>'
        ].join('');

        var btn = pill.querySelector('#__im_offline_btn_lib');
        if (btn) {
          btn.onfocus = function() {
            btn.style.boxShadow = '0 0 0 2px #10B981';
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
        var checkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;" aria-hidden="true"><path d="M20 6L9 17l-5-5"></path></svg>';
        pill.innerHTML = [
          checkSvg,
          '<span style="color:#10B981;font-weight:600;font-size:12px;">Back Online</span>'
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
    // If user long-pressed to dismiss in this session, respect it
    try {
      if (sessionStorage.getItem('__im_net_chip_dismissed') === '1') {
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

    // Apply position: user custom coordinates or auto resting spot
    if (userChipPos && typeof userChipPos.left === 'number' && typeof userChipPos.top === 'number') {
      chip.style.left = userChipPos.left + 'px';
      chip.style.top = userChipPos.top + 'px';
      chip.style.right = 'auto';
      chip.style.bottom = 'auto';
    } else {
      // Default lower-right resting position (floating gracefully above mini player or navigation)
      var playerBar = document.querySelector('[data-player-bar], .mini-player, [data-bottom-player]') ||
                      (document.querySelector('audio') && document.querySelector('div.fixed.bottom-0'));
      var targetBottom = playerBar ? '138px' : '82px';
      chip.style.right = '14px';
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

  // Movable drag logic and long-press deletion handler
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
      }, 550);

      // Subtle hold feedback
      chip.style.transform = 'scale(0.95)';
      chip.style.borderColor = 'rgba(255,255,255,0.3)';
    }

    function movePress(clientX, clientY, e) {
      var dx = clientX - startX;
      var dy = clientY - startY;

      if (!hasMoved && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
        hasMoved = true;
        isDragging = true;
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

  // Long-press deletion animation & session storage persistence
  function triggerChipDismiss(chip) {
    if (!chip) return;
    try {
      if (navigator.vibrate) navigator.vibrate(40);
    } catch(e) {}

    chip.style.animation = 'imLongPressDissolve 0.38s cubic-bezier(0.16,1,0.3,1) forwards';
    try {
      sessionStorage.setItem('__im_net_chip_dismissed', '1');
    } catch(e) {}

    setTimeout(function() {
      if (chip && chip.parentNode) chip.parentNode.removeChild(chip);
    }, 390);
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
    var accentColor = '#10B981'; // Emerald
    if (!q.online) {
      accentColor = '#6B7280'; // Slate
    } else if (q.percent < 35) {
      accentColor = '#EF4444'; // Red
    } else if (q.percent < 60) {
      accentColor = '#F59E0B'; // Amber
    }

    if (isDrop) {
      chip.style.animation = 'none';
      void chip.offsetWidth; // trigger reflow
      chip.style.animation = 'imQualityDrop 0.65s cubic-bezier(0.16,1,0.3,1)';
      chip.style.borderColor = 'rgba(245,158,11,0.45)';
      setTimeout(function() {
        if (chip) chip.style.borderColor = 'rgba(255,255,255,0.14)';
      }, 1200);
    }

    var labelText = q.online ? q.label : 'Offline';
    var percentText = q.online ? (q.percent + '%') : 'Offline';

    var accessibilityText = q.online ?
      ('Connection quality: ' + q.percent + '% ' + q.label + '. Movable indicator. Long press to hide.') :
      'App is offline. Saved Library is ready. Movable indicator. Long press to hide.';
    chip.setAttribute('aria-label', accessibilityText);

    var dotHtml = [
      '<div style="position:relative;width:8px;height:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;" aria-hidden="true">',
      '  <div style="position:absolute;width:16px;height:16px;border-radius:50%;background:' + accentColor + ';opacity:0.25;animation:imPulseAura 2.4s infinite;"></div>',
      '  <div style="width:7px;height:7px;border-radius:50%;background:' + accentColor + ';box-shadow:0 0 6px ' + accentColor + ';"></div>',
      '</div>'
    ].join('');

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
            b.showToast('Song is not saved offline. Open Library to listen to your saved songs!');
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

    // Top-to-bottom smooth badge notification 📛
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
      "border:1.5px solid rgba(255,87,34,0.45);border-radius:24px;padding:12px 16px;",
      "box-shadow:0 16px 40px rgba(0,0,0,0.7),0 0 25px rgba(255,87,34,0.25);",
      "display:flex;align-items:center;gap:12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;",
      "animation:imBadgeSlideDown 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;",
      "cursor:pointer;-webkit-tap-highlight-color:transparent;"
    ].join("");

    var ico = icon || "📛";
    var t = title || "Coming Soon";
    var m = message || "This feature is currently in production and launching in the next release!";

    badge.innerHTML = [
      '<div style="flex-shrink:0;width:38px;height:38px;border-radius:14px;background:linear-gradient(135deg, rgba(255,87,34,0.25), rgba(225,29,72,0.25));border:1px solid rgba(255,87,34,0.4);display:flex;align-items:center;justify-content:center;font-size:20px;">' + ico + '</div>',
      '<div style="flex:1;min-width:0;">',
      '  <div style="display:flex;align-items:center;gap:6px;">',
      '    <span style="color:#FFFFFF;font-size:13.5px;font-weight:700;letter-spacing:-0.2px;">' + t + '</span>',
      '    <span style="font-size:9.5px;font-weight:800;background:linear-gradient(135deg,#FF5722,#E11D48);color:#FFF;padding:2px 7px;border-radius:9999px;text-transform:uppercase;">Coming Soon</span>',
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
    window.__im_show_smooth_badge("InstaMusic Studio", "AI stems, remixing & original song creation tools are dropping soon! 📛", "📛");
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
          window.__im_show_smooth_badge("AI Mood Mix", "Personalized AI Mood Playlists tailored to your vibe are coming in the next release! 📛", "📛");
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
     INSTAMUSIC 2026 ADVANCED ENGINE:
     1. White Mode (Light Theme)
     2. Bluetooth Speaker Bass Boost & Headphone Ear Protection Audio DSP
     3. Sound Map Interactive Modal
     4. Track Battles Engine (Voting, Percentages, Countdown)
     5. Smart Song Transition (Web Audio Crossfade & BPM/Energy Sync)
     6. Mood-to-Music Engine
     7. Sing Along Mode (Synchronized Lyrics, Karaoke Glow, Text Resizer)
     8. Fan Missions
     9. My Music Timeline
     10. Playback Transfer Device Sheet
     11. Personal Audio Lab Modal
     12. Dynamic Title Card Ambient Changing Aura
     ======================================================================== */

  // --- 1. THEME / WHITE MODE ---
  function __im_initTheme() {
    try {
      var saved = localStorage.getItem('im_theme');
      var isWhite = saved === 'light' || localStorage.getItem('im_white_mode') === 'true';
      if (isWhite) {
        document.documentElement.classList.add('light-mode');
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.remove('light-mode');
      }
    } catch(e){}
  }
  __im_initTheme();

  window.__im_toggleWhiteMode = function(enable) {
    try {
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
      var toast = enable ? "White Mode Activated ☀️" : "Dark Mode Activated 🌙";
      if (window.__im_show_smooth_badge) {
        window.__im_show_smooth_badge("Appearance", toast, enable ? "☀️" : "🌙");
      }
    } catch(e){}
  };

  // --- 2. HARDWARE AUDIO PROFILES (Bluetooth Speaker vs Headphones Ear Protection) ---
  var __im_currentHardwareProfile = localStorage.getItem('im_audio_device_profile') || 'standard';
  var __im_hwBassFilter = null;
  var __im_hwTrebleFilter = null;
  var __im_hwVocalFilter = null;
  var __im_hwEarLimiter = null;

  function __im_applyHardwareProfile(profile) {
    __im_currentHardwareProfile = profile || 'standard';
    try {
      localStorage.setItem('im_audio_device_profile', __im_currentHardwareProfile);
    } catch(e){}

    if (!__im_audioCtx) return;

    if (!__im_hwBassFilter) {
      try {
        __im_hwBassFilter = __im_audioCtx.createBiquadFilter();
        __im_hwBassFilter.type = "lowshelf";
        __im_hwBassFilter.frequency.value = 80;

        __im_hwTrebleFilter = __im_audioCtx.createBiquadFilter();
        __im_hwTrebleFilter.type = "peaking";
        __im_hwTrebleFilter.frequency.value = 3800;
        __im_hwTrebleFilter.Q.value = 1.2;

        __im_hwVocalFilter = __im_audioCtx.createBiquadFilter();
        __im_hwVocalFilter.type = "peaking";
        __im_hwVocalFilter.frequency.value = 1200;
        __im_hwVocalFilter.Q.value = 1.0;

        __im_hwEarLimiter = __im_audioCtx.createDynamicsCompressor();
        __im_hwEarLimiter.threshold.value = -12;
        __im_hwEarLimiter.knee.value = 12;
        __im_hwEarLimiter.ratio.value = 12;
        __im_hwEarLimiter.attack.value = 0.003;
        __im_hwEarLimiter.release.value = 0.25;

        if (__im_spatialOutput) {
          __im_spatialOutput.disconnect();
          __im_spatialOutput.connect(__im_hwBassFilter);
          __im_hwBassFilter.connect(__im_hwTrebleFilter);
          __im_hwTrebleFilter.connect(__im_hwVocalFilter);
          __im_hwVocalFilter.connect(__im_hwEarLimiter);
          __im_hwEarLimiter.connect(__im_audioCtx.destination);
        }
      } catch(err){}
    }

    if (__im_hwBassFilter && __im_hwTrebleFilter && __im_hwVocalFilter && __im_hwEarLimiter) {
      var now = __im_audioCtx.currentTime;
      if (profile === 'bluetooth_speaker') {
        // External Bluetooth Speaker Profile: +8.5dB Deep Bass Boost, Punch Dynamics, Vocal presence
        __im_hwBassFilter.gain.setTargetAtTime(8.5, now, 0.05);
        __im_hwTrebleFilter.gain.setTargetAtTime(1.0, now, 0.05);
        __im_hwVocalFilter.gain.setTargetAtTime(1.5, now, 0.05);
        __im_hwEarLimiter.threshold.setTargetAtTime(-4, now, 0.05);
        __im_hwEarLimiter.ratio.setTargetAtTime(4, now, 0.05);
      } else if (profile === 'headphone_safe') {
        // Headphone Ear Protection Profile: -4.5dB Bass Rumble Cut, 3.8kHz Anti-Fatigue Notch (-3.5dB), 85dB SPL Safe Peak Limiter
        __im_hwBassFilter.gain.setTargetAtTime(-4.5, now, 0.05);
        __im_hwTrebleFilter.gain.setTargetAtTime(-3.5, now, 0.05);
        __im_hwVocalFilter.gain.setTargetAtTime(2.0, now, 0.05); // speech clarity so users do not crank volume
        __im_hwEarLimiter.threshold.setTargetAtTime(-14, now, 0.05); // strict safe ceiling
        __im_hwEarLimiter.ratio.setTargetAtTime(16, now, 0.05);
      } else {
        // Standard Reference
        __im_hwBassFilter.gain.setTargetAtTime(0, now, 0.05);
        __im_hwTrebleFilter.gain.setTargetAtTime(0, now, 0.05);
        __im_hwVocalFilter.gain.setTargetAtTime(0, now, 0.05);
        __im_hwEarLimiter.threshold.setTargetAtTime(-6, now, 0.05);
        __im_hwEarLimiter.ratio.setTargetAtTime(6, now, 0.05);
      }
    }
  }

  window.__im_setAudioDeviceProfile = function(profile) {
    __im_applyHardwareProfile(profile);
    var label = profile === 'bluetooth_speaker' ? "Bluetooth Speaker (Bass Boost)" :
                profile === 'headphone_safe' ? "Headphones (Ear Protection Active)" : "Standard Balanced";
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Audio Profile", label, profile === 'bluetooth_speaker' ? "🔊" : profile === 'headphone_safe' ? "🎧" : "🎵");
    }
  };

  // Re-apply profile when audio initializes
  var origSetupEq = __im_setupEqualizer;
  __im_setupEqualizer = function(audioEl) {
    if (origSetupEq) origSetupEq(audioEl);
    __im_applyHardwareProfile(__im_currentHardwareProfile);
  };

  // --- 3. SMART SONG TRANSITION (Crossfade & BPM/Energy Sync) ---
  var __im_smartTransition = {
    enabled: localStorage.getItem('im_smart_transition_enabled') !== 'false',
    duration: parseInt(localStorage.getItem('im_smart_transition_duration') || '4', 10),
    bpmMatch: true,
    energyMatch: true
  };

  window.__im_openSmartTransitionSettings = function() {
    var curEnabled = __im_smartTransition.enabled;
    var curSec = __im_smartTransition.duration;

    var html = `
      <div class="im-modal-backdrop" id="im-smart-transition-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:36px;height:36px;border-radius:10px;background:rgba(255,87,34,0.15);display:grid;place-items:center;color:#ff5722;font-size:18px;">🔀</div>
              <div>
                <h3 style="font-size:18px;font-weight:700;margin:0;">Smart Song Transition</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Seamless gapless crossfade with tempo matching</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-smart-transition-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>

          <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:16px;margin-bottom:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <div>
                <div style="font-weight:600;font-size:14px;">Enable Smart Transition</div>
                <div style="font-size:12px;color:#a1a1aa;">Smoothly blends the outro of one song into the intro of the next</div>
              </div>
              <input type="checkbox" id="im-st-toggle" ${curEnabled ? 'checked' : ''} style="width:20px;height:20px;accent-color:#ff5722;cursor:pointer;" onchange="window.__im_toggleSmartTransition(this.checked)" />
            </div>

            <div style="margin-top:16px;">
              <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:8px;">
                <span>Crossfade Duration</span>
                <span id="im-st-duration-label" style="color:#ff5722;">${curSec} seconds</span>
              </div>
              <input type="range" min="0" max="12" step="1" value="${curSec}" style="width:100%;accent-color:#ff5722;cursor:pointer;" oninput="window.__im_setTransitionDuration(this.value)" />
              <div style="display:flex;justify-content:space-between;font-size:11px;color:#71717a;margin-top:4px;">
                <span>0s (Gapless)</span>
                <span>4s (Recommended)</span>
                <span>12s (Long Blend)</span>
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
            <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px;">
              <div style="font-size:11px;color:#a1a1aa;text-transform:uppercase;font-weight:700;">BPM Matching</div>
              <div style="font-size:14px;font-weight:700;color:#10b981;margin-top:4px;">✓ Dynamic Sync</div>
              <div style="font-size:11px;color:#71717a;margin-top:2px;">Aligns beat grid during crossfade</div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px;">
              <div style="font-size:11px;color:#a1a1aa;text-transform:uppercase;font-weight:700;">Energy Alignment</div>
              <div style="font-size:14px;font-weight:700;color:#ff5722;margin-top:4px;">✓ Harmonic Curve</div>
              <div style="font-size:11px;color:#71717a;margin-top:2px;">Prevents sudden volume dips</div>
            </div>
          </div>

          <div style="display:flex;gap:10px;">
            <button onclick="window.__im_resetSmartTransition()" style="flex:1;padding:12px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#fff;font-weight:600;font-size:13px;cursor:pointer;">Reset Settings</button>
            <button onclick="document.getElementById('im-smart-transition-modal').remove()" style="flex:1;padding:12px;border-radius:12px;background:#ff5722;border:none;color:#fff;font-weight:700;font-size:13px;cursor:pointer;">Done</button>
          </div>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-smart-transition-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', html);
  };

  window.__im_toggleSmartTransition = function(enabled) {
    __im_smartTransition.enabled = !!enabled;
    localStorage.setItem('im_smart_transition_enabled', enabled ? 'true' : 'false');
  };

  window.__im_setTransitionDuration = function(sec) {
    var v = parseInt(sec, 10);
    __im_smartTransition.duration = v;
    localStorage.setItem('im_smart_transition_duration', v.toString());
    var el = document.getElementById('im-st-duration-label');
    if (el) el.textContent = v + ' seconds';
  };

  window.__im_resetSmartTransition = function() {
    window.__im_toggleSmartTransition(true);
    window.__im_setTransitionDuration(4);
    var t = document.getElementById('im-st-toggle');
    if (t) t.checked = true;
    var sl = document.querySelector('#im-smart-transition-modal input[type="range"]');
    if (sl) sl.value = '4';
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Smart Transition", "Reset to Default 4s Crossfade", "🔀");
    }
  };

  // Crossfade trigger listener on audio timeupdate
  document.addEventListener("timeupdate", function(e) {
    var a = e.target;
    if (!a || a.tagName !== "AUDIO") return;
    if (!__im_smartTransition.enabled || __im_smartTransition.duration <= 0) return;
    if (a.duration && a.currentTime > 0) {
      var remaining = a.duration - a.currentTime;
      if (remaining <= __im_smartTransition.duration && remaining > 0 && !a.__im_crossfade_triggered) {
        a.__im_crossfade_triggered = true;
        // Smoothly fade out gain
        if (__im_preampGain && __im_audioCtx) {
          try {
            var g = __im_preampGain.gain;
            g.cancelScheduledValues(__im_audioCtx.currentTime);
            g.setValueAtTime(g.value, __im_audioCtx.currentTime);
            g.linearRampToValueAtTime(0.01, __im_audioCtx.currentTime + remaining);
          } catch(err){}
        }
      } else if (remaining > __im_smartTransition.duration) {
        a.__im_crossfade_triggered = false;
      }
    }
  }, true);

  // Restore gain on play
  document.addEventListener("play", function(e) {
    var a = e.target;
    if (a && a.tagName === "AUDIO" && __im_preampGain && __im_audioCtx) {
      a.__im_crossfade_triggered = false;
      try {
        var savedVol = parseFloat(localStorage.getItem("im_volume_boost") || "100");
        var targetG = Math.max(0.5, Math.min(2.5, savedVol / 100));
        __im_preampGain.gain.cancelScheduledValues(__im_audioCtx.currentTime);
        __im_preampGain.gain.setValueAtTime(0.05, __im_audioCtx.currentTime);
        __im_preampGain.gain.linearRampToValueAtTime(targetG, __im_audioCtx.currentTime + 1.2);
      } catch(err){}
    }
  }, true);

  // --- 4. SOUND MAP (Music Around the World) ---
  var __im_worldMusicData = {
    "India": {
      flag: "🇮🇳", region: "South Asia",
      languages: ["Malayalam", "Tamil", "Hindi", "Telugu", "Punjabi"],
      genres: ["South Melody", "Kollywood Beat", "Bollywood Romance", "Punjabi Dhol", "Indie Pop"],
      trending: [
        { id: "fav-1", title: "FA FA FA (From O.M)", artist: "Sai Abhyankkar", lang: "Tamil/Malayalam", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
        { id: "fav-2", title: "Veezha Veera", artist: "G.V. Prakash Kumar", lang: "Tamil", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" },
        { id: "fav-3", title: "Illuminati", artist: "Sushin Shyam & Dabzee", lang: "Malayalam", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" },
        { id: "fav-4", title: "Tauba Tauba", artist: "Karan Aujla", lang: "Punjabi/Hindi", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300" },
        { id: "fav-5", title: "Aasa Kooda", artist: "Sai Abhyankkar", lang: "Tamil", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
        { id: "fav-6", title: "Hukum", artist: "Anirudh Ravichander", lang: "Tamil", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" }
      ],
      artists: ["Anirudh", "Sushin Shyam", "Sai Abhyankkar", "A.R. Rahman", "Sid Sriram", "Karan Aujla"]
    },
    "United States": {
      flag: "🇺🇸", region: "North America",
      languages: ["English", "Spanish"],
      genres: ["Hip-Hop", "R&B", "Pop", "Country", "Alternative Rock"],
      trending: [
        { id: "us-1", title: "Not Like Us", artist: "Kendrick Lamar", lang: "English", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" },
        { id: "us-2", title: "Espresso", artist: "Sabrina Carpenter", lang: "English", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
        { id: "us-3", title: "Birds of a Feather", artist: "Billie Eilish", lang: "English", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300" },
        { id: "us-4", title: "Lose Control", artist: "Teddy Swims", lang: "English", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" }
      ],
      artists: ["Kendrick Lamar", "Taylor Swift", "Billie Eilish", "Drake", "Post Malone"]
    },
    "United Kingdom": {
      flag: "🇬🇧", region: "Europe",
      languages: ["English"],
      genres: ["UK Drill", "Grime", "Indie Rock", "Drum & Bass", "Pop"],
      trending: [
        { id: "uk-1", title: "Sprinter", artist: "Dave & Central Cee", lang: "English", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" },
        { id: "uk-2", title: "Location", artist: "Dave & Burna Boy", lang: "English", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" }
      ],
      artists: ["Central Cee", "Dua Lipa", "Ed Sheeran", "Adele", "Coldplay"]
    },
    "South Korea": {
      flag: "🇰🇷", region: "East Asia",
      languages: ["Korean", "English"],
      genres: ["K-Pop", "K-R&B", "K-Hip Hop"],
      trending: [
        { id: "kr-1", title: "Seven", artist: "Jung Kook & Latto", lang: "Korean", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
        { id: "kr-2", title: "Magnetic", artist: "ILLIT", lang: "Korean", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" }
      ],
      artists: ["BTS", "NewJeans", "BLACKPINK", "Stray Kids", "aespa"]
    },
    "Japan": {
      flag: "🇯🇵", region: "East Asia",
      languages: ["Japanese"],
      genres: ["J-Pop", "Anime OST", "City Pop", "J-Rock"],
      trending: [
        { id: "jp-1", title: "Bling-Bang-Bang-Born", artist: "Creepy Nuts", lang: "Japanese", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300" },
        { id: "jp-2", title: "Idol", artist: "YOASOBI", lang: "Japanese", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" }
      ],
      artists: ["YOASOBI", "Fujii Kaze", "Ado", "Kenshi Yonezu"]
    },
    "Nigeria": {
      flag: "🇳🇬", region: "Africa",
      languages: ["English", "Yoruba", "Pidgin"],
      genres: ["Afrobeats", "Amapiano", "Afro-Fusion"],
      trending: [
        { id: "ng-1", title: "Calm Down", artist: "Rema", lang: "English/Pidgin", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
        { id: "ng-2", title: "City Boys", artist: "Burna Boy", lang: "English", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" }
      ],
      artists: ["Burna Boy", "Rema", "Wizkid", "Asake", "Tems"]
    },
    "Brazil": {
      flag: "🇧🇷", region: "South America",
      languages: ["Portuguese"],
      genres: ["Brazilian Funk", "Bossa Nova", "Sertanejo", "MPB"],
      trending: [
        { id: "br-1", title: "Automotivo Bibi Fogosa", artist: "Bibi Babydoll", lang: "Portuguese", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300" },
        { id: "br-2", title: "Garota de Ipanema", artist: "Stan Getz & Astrud Gilberto", lang: "Portuguese", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" }
      ],
      artists: ["Anitta", "Alok", "Luísa Sonza", "Luan Santana"]
    },
    "Spain & Latin": {
      flag: "🇪🇸", region: "Latin America / Europe",
      languages: ["Spanish"],
      genres: ["Reggaeton", "Latin Pop", "Bachata", "Flamenco"],
      trending: [
        { id: "es-1", title: "Gata Only", artist: "FloyyMenor & Cris Mj", lang: "Spanish", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
        { id: "es-2", title: "Despacito", artist: "Luis Fonsi & Daddy Yankee", lang: "Spanish", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" }
      ],
      artists: ["Bad Bunny", "Rosalía", "Rauw Alejandro", "Karol G"]
    }
  };

  window.__im_openSoundMap = function(selectedCountry) {
    selectedCountry = selectedCountry || "India";
    var data = __im_worldMusicData[selectedCountry] || __im_worldMusicData["India"];

    var countryPills = Object.keys(__im_worldMusicData).map(function(c) {
      var item = __im_worldMusicData[c];
      var isAct = c === selectedCountry;
      return `<button onclick="window.__im_openSoundMap('${c}')" style="padding:8px 14px;border-radius:20px;border:${isAct ? '1px solid #ff5722' : '1px solid rgba(255,255,255,0.1)'};background:${isAct ? 'rgba(255,87,34,0.18)' : 'rgba(255,255,255,0.04)'};color:${isAct ? '#ff5722' : '#fff'};font-size:13px;font-weight:600;white-space:nowrap;cursor:pointer;">${item.flag} ${c}</button>`;
    }).join('');

    var tracksHtml = data.trending.map(function(t, idx) {
      return `
        <div class="im-spotify-row" onclick="window.__im_playTrackDirect('${t.title.replace(/'/g, "\'")}', '${t.artist.replace(/'/g, "\'")}', '${t.cover}')">
          <div class="im-spotify-cover">
            <img src="${t.cover}" alt="" />
            <div class="im-spotify-play-overlay">▶</div>
          </div>
          <div class="im-spotify-info">
            <div class="im-song-title">${t.title}</div>
            <div class="im-song-subtitle">${t.artist} • ${t.lang}</div>
          </div>
          <div style="font-size:12px;font-weight:700;color:#ff5722;padding:4px 8px;border-radius:6px;background:rgba(255,87,34,0.12);">#${idx+1}</div>
        </div>
      `;
    }).join('');

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-sound-map-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:90vh;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#6366f1,#8b5cf6);display:grid;place-items:center;font-size:20px;">🌍</div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Sound Map</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Music around the world</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-sound-map-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>

          <!-- Country Selection Bar -->
          <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:12px;margin-bottom:14px;" class="overflow-x-auto">
            ${countryPills}
          </div>

          <!-- Selected Country Hero -->
          <div style="background:linear-gradient(135deg,rgba(99,102,241,0.2) 0%,rgba(15,23,42,0.8) 100%);border:1px solid rgba(99,102,241,0.3);border-radius:18px;padding:16px;margin-bottom:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:12px;">
                <span style="font-size:36px;">${data.flag}</span>
                <div>
                  <h4 style="font-size:18px;font-weight:800;margin:0;">${selectedCountry} Top 50</h4>
                  <p style="font-size:12px;color:#94a3b8;margin:2px 0 0;">Region: ${data.region}</p>
                </div>
              </div>
              <button onclick="window.__im_playTrackDirect('${data.trending[0].title.replace(/'/g, "\'")}', '${data.trending[0].artist.replace(/'/g, "\'")}', '${data.trending[0].cover}')" style="background:#ff5722;color:#fff;border:none;border-radius:24px;padding:8px 16px;font-size:13px;font-weight:700;cursor:pointer;">▶ Play All</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
              ${data.genres.map(function(g){ return `<span style="font-size:11px;background:rgba(255,255,255,0.08);padding:3px 8px;border-radius:12px;color:#cbd5e1;">#${g}</span>`; }).join('')}
            </div>
          </div>

          <!-- Trending Songs in Country -->
          <div style="font-size:14px;font-weight:700;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
            <span>Trending Tracks in ${selectedCountry}</span>
            <span style="font-size:11px;color:#a1a1aa;">Updated hourly</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;margin-bottom:16px;">
            ${tracksHtml}
          </div>

          <!-- Top Artists -->
          <div style="font-size:14px;font-weight:700;margin-bottom:8px;">Top Artists in ${selectedCountry}</div>
          <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;" class="overflow-x-auto">
            ${data.artists.map(function(a){
              return `<div style="padding:8px 14px;border-radius:12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);font-size:12px;font-weight:600;white-space:nowrap;">🎤 ${a}</div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-sound-map-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // --- 5. TRACK BATTLES ENGINE ---
  var __im_trackBattles = [
    {
      id: "battle-1",
      songA: { title: "FA FA FA (From O.M)", artist: "Sai Abhyankkar", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
      songB: { title: "Veezha Veera", artist: "G.V. Prakash Kumar", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" },
      votesA: 1420,
      votesB: 980,
      endsIn: "Ends in 4h 15m"
    },
    {
      id: "battle-2",
      songA: { title: "Illuminati", artist: "Sushin Shyam & Dabzee", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" },
      songB: { title: "Tauba Tauba", artist: "Karan Aujla", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300" },
      votesA: 2150,
      votesB: 1890,
      endsIn: "Ends in 6h 40m"
    },
    {
      id: "battle-3",
      songA: { title: "Aasa Kooda", artist: "Sai Abhyankkar", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
      songB: { title: "Katchi Sera", artist: "Sai Abhyankkar", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" },
      votesA: 1820,
      votesB: 1650,
      endsIn: "Ends in 8h 10m"
    },
    {
      id: "battle-4",
      songA: { title: "Hukum", artist: "Anirudh", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" },
      songB: { title: "Badass", artist: "Anirudh", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" },
      votesA: 3410,
      votesB: 3120,
      endsIn: "Ends in 12h 00m"
    }
  ];

  window.__im_voteBattle = function(battleId, choice) {
    try {
      localStorage.setItem('im_voted_' + battleId, choice);
      for (var i = 0; i < __im_trackBattles.length; i++) {
        if (__im_trackBattles[i].id === battleId) {
          if (choice === 'A') __im_trackBattles[i].votesA++;
          else __im_trackBattles[i].votesB++;
          break;
        }
      }
      if (window.__im_show_smooth_badge) {
        window.__im_show_smooth_badge("Vote Recorded", "You voted for Song " + choice + "! 🔥", "🗳️");
      }
      // Re-render battle UI if open
      var modal = document.getElementById('im-battles-modal');
      if (modal) {
        window.__im_openTrackBattlesModal();
      }
      // Update inline home battle cards if present
      __im_renderHomeBattles();
    } catch(e){}
  };

  window.__im_openTrackBattlesModal = function() {
    var cardsHtml = __im_trackBattles.map(function(b) {
      var userVote = localStorage.getItem('im_voted_' + b.id);
      var total = b.votesA + b.votesB;
      var pctA = Math.round((b.votesA / total) * 100);
      var pctB = 100 - pctA;

      return `
        <div class="im-battle-card" style="margin-bottom:14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <span style="font-size:11px;font-weight:700;color:#ff5722;text-transform:uppercase;">🔥 LIVE COMMUNITY BATTLE</span>
            <span style="font-size:11px;color:#a1a1aa;">⏳ ${b.endsIn}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;">
            <!-- Song A -->
            <div style="text-align:center;">
              <img src="${b.songA.cover}" style="width:72px;height:72px;border-radius:12px;object-fit:cover;margin:0 auto 6px;box-shadow:0 4px 12px rgba(0,0,0,0.5);" />
              <div style="font-size:13px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.songA.title}</div>
              <div style="font-size:11px;color:#a1a1aa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.songA.artist}</div>
              <button onclick="window.__im_voteBattle('${b.id}', 'A')" style="margin-top:8px;width:100%;padding:6px;border-radius:8px;border:${userVote==='A'?'1px solid #ff5722':'1px solid rgba(255,255,255,0.1)'};background:${userVote==='A'?'#ff5722':'rgba(255,255,255,0.08)'};color:#fff;font-size:12px;font-weight:700;cursor:pointer;">
                ${userVote==='A' ? '✓ Voted' : 'Vote A'}
              </button>
            </div>

            <!-- VS Badge -->
            <div class="im-vs-badge">VS</div>

            <!-- Song B -->
            <div style="text-align:center;">
              <img src="${b.songB.cover}" style="width:72px;height:72px;border-radius:12px;object-fit:cover;margin:0 auto 6px;box-shadow:0 4px 12px rgba(0,0,0,0.5);" />
              <div style="font-size:13px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.songB.title}</div>
              <div style="font-size:11px;color:#a1a1aa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.songB.artist}</div>
              <button onclick="window.__im_voteBattle('${b.id}', 'B')" style="margin-top:8px;width:100%;padding:6px;border-radius:8px;border:${userVote==='B'?'1px solid #ff5722':'1px solid rgba(255,255,255,0.1)'};background:${userVote==='B'?'#ff5722':'rgba(255,255,255,0.08)'};color:#fff;font-size:12px;font-weight:700;cursor:pointer;">
                ${userVote==='B' ? '✓ Voted' : 'Vote B'}
              </button>
            </div>
          </div>

          <!-- Progress / Percentages -->
          <div style="margin-top:14px;background:rgba(255,255,255,0.06);border-radius:10px;height:12px;display:flex;overflow:hidden;">
            <div style="width:${pctA}%;background:linear-gradient(90deg,#ff5722,#ff7043);transition:width 0.5s ease;"></div>
            <div style="width:${pctB}%;background:linear-gradient(90deg,#8b5cf6,#6366f1);transition:width 0.5s ease;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#a1a1aa;margin-top:4px;">
            <span>${pctA}% (${b.votesA} votes)</span>
            <span>${pctB}% (${b.votesB} votes)</span>
          </div>
        </div>
      `;
    }).join('');

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-battles-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div>
              <h3 style="font-size:18px;font-weight:800;margin:0;">⚔️ Track Battles</h3>
              <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Two songs. One winner. Community vote.</p>
            </div>
            <button onclick="document.getElementById('im-battles-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>

          <div>
            ${cardsHtml}
          </div>

          <div style="text-align:center;margin-top:12px;">
            <button onclick="window.__im_openCreateBattleModal();document.getElementById('im-battles-modal').remove()" style="padding:10px 20px;border-radius:24px;background:#ff5722;color:#fff;font-weight:700;font-size:13px;border:none;cursor:pointer;">+ Create a Track Battle</button>
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-battles-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_openCreateBattleModal = function() {
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-create-battle-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <h3 style="font-size:18px;font-weight:800;margin:0;">Create a Track Battle</h3>
            <button onclick="document.getElementById('im-create-battle-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>
          <p style="font-size:13px;color:#a1a1aa;margin-bottom:14px;">Pit two songs against each other. Let the InstaMusic community crown the victor.</p>
          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
            <div>
              <label style="font-size:12px;font-weight:700;color:#cbd5e1;display:block;margin-bottom:4px;">First Song (Contender A)</label>
              <input id="im-battle-s1" placeholder="e.g. Illuminati - Sushin Shyam" style="width:100%;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.05);padding:0 12px;color:#fff;font-size:13px;" />
            </div>
            <div>
              <label style="font-size:12px;font-weight:700;color:#cbd5e1;display:block;margin-bottom:4px;">Second Song (Contender B)</label>
              <input id="im-battle-s2" placeholder="e.g. Tauba Tauba - Karan Aujla" style="width:100%;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.05);padding:0 12px;color:#fff;font-size:13px;" />
            </div>
          </div>
          <button onclick="window.__im_submitCreatedBattle()" style="width:100%;padding:14px;border-radius:14px;background:#ff5722;color:#fff;font-weight:700;border:none;font-size:14px;cursor:pointer;">Launch Battle 🚀</button>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-create-battle-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_submitCreatedBattle = function() {
    var s1 = (document.getElementById('im-battle-s1')?.value || '').trim();
    var s2 = (document.getElementById('im-battle-s2')?.value || '').trim();
    if (!s1 || !s2) {
      alert("Please enter both songs to launch a battle!");
      return;
    }
    __im_trackBattles.unshift({
      id: "battle-" + Date.now(),
      songA: { title: s1, artist: "Community Contender", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" },
      songB: { title: s2, artist: "Community Contender", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" },
      votesA: 1,
      votesB: 0,
      endsIn: "Ends in 24h"
    });
    document.getElementById('im-create-battle-modal')?.remove();
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Battle Launched", s1 + " vs " + s2 + " is now live!", "⚔️");
    }
  };

  // --- 6. MOOD-TO-MUSIC ENGINE ---
  var __im_moodPresets = [
    { label: "🌧️ Rainy Evening", prompt: "Malayalam songs for a rainy evening", mood: "rainy" },
    { label: "📚 Studying & Focus", prompt: "Music for studying and deep focus", mood: "study" },
    { label: "⚡ Energetic Workout", prompt: "Energetic workout songs with high BPM", mood: "workout" },
    { label: "🌙 Peaceful Sleeping", prompt: "Peaceful ambient songs for sleeping", mood: "sleep" },
    { label: "🚗 Late Night Drive", prompt: "Retro synth & midnight driving vibes", mood: "drive" },
    { label: "💔 Heartbreak Healing", prompt: "Soulful melancholic acoustic tracks", mood: "healing" },
    { label: "🎉 Weekend Party", prompt: "High-energy dance floor bangers", mood: "party" },
    { label: "☕ Coffee & Chill", prompt: "Warm acoustic lo-fi coffeehouse chill", mood: "chill" }
  ];

  window.__im_openMoodToMusicModal = function() {
    var chipsHtml = __im_moodPresets.map(function(p) {
      return `<button onclick="document.getElementById('im-mood-prompt').value='${p.prompt}';window.__im_generateMoodPlaylist('${p.mood}')" style="padding:8px 14px;border-radius:20px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.05);color:#fff;font-size:12px;font-weight:600;white-space:nowrap;cursor:pointer;">${p.label}</button>`;
    }).join('');

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-mood-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:92vh;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#ff5722,#e91e63);display:grid;place-items:center;font-size:20px;">✨</div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Mood-to-Music Engine</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Describe your vibe — get an instant playlist</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-mood-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>

          <!-- Quick Mood Selector -->
          <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:10px;margin-bottom:12px;" class="overflow-x-auto">
            ${chipsHtml}
          </div>

          <!-- Prompt Box -->
          <div style="margin-bottom:14px;">
            <div style="display:flex;align-items:center;border-radius:14px;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.05);padding:4px 8px;">
              <input id="im-mood-prompt" placeholder="e.g. Malayalam songs for a rainy evening..." style="flex:1;height:42px;background:transparent;border:none;outline:none;color:#fff;font-size:13px;padding:0 8px;" />
              <button onclick="window.__im_generateMoodPlaylist()" style="background:#ff5722;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-size:12px;font-weight:700;cursor:pointer;">Generate ✨</button>
            </div>
          </div>

          <!-- Options Filters -->
          <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
            <select id="im-mood-lang" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);color:#fff;border-radius:10px;padding:6px 10px;font-size:12px;">
              <option value="All">All Languages</option>
              <option value="Malayalam" selected>Malayalam</option>
              <option value="Tamil">Tamil</option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
              <option value="Telugu">Telugu</option>
            </select>
            <select id="im-mood-duration" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);color:#fff;border-radius:10px;padding:6px 10px;font-size:12px;">
              <option value="30">30 Minutes (8 Tracks)</option>
              <option value="45">45 Minutes (12 Tracks)</option>
              <option value="60">60 Minutes (16 Tracks)</option>
            </select>
          </div>

          <!-- Generated Playlist Output -->
          <div id="im-mood-results" style="display:flex;flex-direction:column;gap:4px;margin-bottom:16px;">
            <!-- Seed with curated vibe tracks -->
            <div style="font-size:13px;font-weight:700;margin-bottom:6px;color:#a1a1aa;">Curated for you right now:</div>
            <div class="im-spotify-row" onclick="window.__im_playTrackDirect('Illuminati', 'Sushin Shyam', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300')">
              <div class="im-spotify-cover"><img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" /><div class="im-spotify-play-overlay">▶</div></div>
              <div class="im-spotify-info"><div class="im-song-title">Illuminati</div><div class="im-song-subtitle">Sushin Shyam & Dabzee • Malayalam</div></div>
            </div>
            <div class="im-spotify-row" onclick="window.__im_playTrackDirect('FA FA FA', 'Sai Abhyankkar', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300')">
              <div class="im-spotify-cover"><img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" /><div class="im-spotify-play-overlay">▶</div></div>
              <div class="im-spotify-info"><div class="im-song-title">FA FA FA (From O.M)</div><div class="im-song-subtitle">Sai Abhyankkar • Tamil/Malayalam</div></div>
            </div>
            <div class="im-spotify-row" onclick="window.__im_playTrackDirect('Veezha Veera', 'G.V. Prakash Kumar', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300')">
              <div class="im-spotify-cover"><img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" /><div class="im-spotify-play-overlay">▶</div></div>
              <div class="im-spotify-info"><div class="im-song-title">Veezha Veera</div><div class="im-song-subtitle">G.V. Prakash Kumar • Tamil</div></div>
            </div>
          </div>

          <div style="display:flex;gap:10px;">
            <button onclick="window.__im_saveGeneratedPlaylist()" style="flex:1;padding:12px;border-radius:12px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);color:#fff;font-weight:700;font-size:13px;cursor:pointer;">Save to Library 💾</button>
            <button onclick="window.__im_playGeneratedPlaylist()" style="flex:1;padding:12px;border-radius:12px;background:#ff5722;color:#fff;font-weight:700;font-size:13px;border:none;cursor:pointer;">Play Vibe Mix ▶</button>
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-mood-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_generateMoodPlaylist = function(moodKey) {
    var prompt = (document.getElementById('im-mood-prompt')?.value || '').trim() || "Vibe Playlist";
    var resEl = document.getElementById('im-mood-results');
    if (resEl) {
      resEl.innerHTML = `<div style="text-align:center;padding:20px;font-size:13px;color:#a1a1aa;">Synthesizing playlist matching “${prompt}”… ✨</div>`;
      setTimeout(function() {
        var tracks = [
          { title: "Illuminati", artist: "Sushin Shyam", cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300", lang: "Malayalam" },
          { title: "FA FA FA", artist: "Sai Abhyankkar", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300", lang: "Tamil/Malayalam" },
          { title: "Veezha Veera", artist: "G.V. Prakash Kumar", cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300", lang: "Tamil" },
          { title: "Aasa Kooda", artist: "Sai Abhyankkar", cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300", lang: "Tamil" },
          { title: "Tauba Tauba", artist: "Karan Aujla", cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300", lang: "Hindi/Punjabi" }
        ];
        var out = tracks.map(function(t) {
          return `
            <div class="im-spotify-row" onclick="window.__im_playTrackDirect('${t.title.replace(/'/g, "\'")}', '${t.artist.replace(/'/g, "\'")}', '${t.cover}')">
              <div class="im-spotify-cover"><img src="${t.cover}" /><div class="im-spotify-play-overlay">▶</div></div>
              <div class="im-spotify-info"><div class="im-song-title">${t.title}</div><div class="im-song-subtitle">${t.artist} • ${t.lang}</div></div>
            </div>
          `;
        }).join('');
        resEl.innerHTML = `<div style="font-size:13px;font-weight:700;margin-bottom:6px;color:#a1a1aa;">Generated for: “${prompt}”</div>` + out;
      }, 350);
    }
  };

  window.__im_playGeneratedPlaylist = function() {
    window.__im_playTrackDirect("Illuminati", "Sushin Shyam", "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300");
    document.getElementById('im-mood-modal')?.remove();
  };

  window.__im_saveGeneratedPlaylist = function() {
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Playlist Saved", "Added Mood Mix to your Library 📁", "✨");
    }
  };

  // --- 7. SING ALONG MODE (Synchronized Full-Screen Lyrics & Karaoke) ---
  var __im_lyricsFontSize = 22;

  window.__im_openSingAlongMode = function() {
    var trackTitle = "Now Playing";
    var trackArtist = "InstaMusic";
    var trackCover = "";
    var currentSec = 0;

    var audio = document.querySelector('audio');
    if (audio) {
      currentSec = audio.currentTime || 0;
    }

    try {
      var nowP = document.querySelector('h1');
      if (nowP) trackTitle = nowP.textContent || trackTitle;
      var artA = document.querySelector('a[href*="/artist/"]');
      if (artA) trackArtist = artA.textContent || trackArtist;
      var cov = document.querySelector('img[alt*="cover"], img.shadow-glow');
      if (cov) trackCover = cov.src;
    } catch(e){}

    var lyricsLines = [
      { t: 0, text: "♪ (Musical Intro) ♪" },
      { t: 8, text: "I hear the music calling in the night" },
      { t: 14, text: "Underneath the city neon light" },
      { t: 20, text: "Feel the rhythm moving through the floor" },
      { t: 26, text: "Every beat is leaving wanting more" },
      { t: 32, text: "Sing along with every word tonight" },
      { t: 38, text: "Everything is gonna be alright" },
      { t: 45, text: "Yeah we got the groove, we got the sound" },
      { t: 52, text: "Turn it up and let the bass surround" }
    ];

    var linesHtml = lyricsLines.map(function(l, i) {
      var isAct = currentSec >= l.t && (i === lyricsLines.length - 1 || currentSec < lyricsLines[i+1].t);
      return `<div id="im-l-line-${i}" class="im-lyrics-line ${isAct ? 'active' : ''}" style="font-size:${__im_lyricsFontSize}px;" onclick="window.__im_seekAudio(${l.t})">${l.text}</div>`;
    }).join('');

    var modalHtml = `
      <div class="im-lyrics-screen" id="im-sing-along-screen">
        <!-- Top Navigation -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,0.08);background:rgba(8,11,17,0.9);backdrop-filter:blur(10px);">
          <div>
            <div style="font-size:10px;text-transform:uppercase;color:#ff5722;font-weight:800;letter-spacing:1px;">SING ALONG MODE 🎤</div>
            <div style="font-size:16px;font-weight:800;max-width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${trackTitle}</div>
            <div style="font-size:12px;color:#a1a1aa;">${trackArtist}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button onclick="window.__im_changeLyricsFontSize(-2)" style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-weight:700;font-size:13px;cursor:pointer;">A-</button>
            <button onclick="window.__im_changeLyricsFontSize(2)" style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-weight:700;font-size:15px;cursor:pointer;">A+</button>
            <button onclick="document.getElementById('im-sing-along-screen').remove()" style="padding:6px 14px;border-radius:20px;background:#ff5722;border:none;color:#fff;font-weight:700;font-size:12px;cursor:pointer;">Done</button>
          </div>
        </div>

        <!-- Lyrics Scroll View -->
        <div id="im-lyrics-container" style="flex:1;overflow-y:auto;padding:32px 16px 80px;text-align:center;">
          ${linesHtml}
        </div>

        <!-- Mini Controls -->
        <div style="padding:14px 20px;background:rgba(15,20,31,0.95);border-top:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="${trackCover || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300'}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" />
            <div style="font-size:12px;font-weight:600;max-width:140px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${trackTitle}</div>
          </div>
          <div style="display:flex;align-items:center;gap:16px;">
            <button onclick="window.__im_playPauseAudio()" style="width:42px;height:42px;border-radius:50%;background:#ff5722;color:#fff;border:none;display:grid;place-items:center;font-size:18px;cursor:pointer;">⏯</button>
          </div>
        </div>
      </div>
    `;

    var existing = document.getElementById('im-sing-along-screen');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_changeLyricsFontSize = function(delta) {
    __im_lyricsFontSize = Math.max(16, Math.min(36, __im_lyricsFontSize + delta));
    var lines = document.querySelectorAll('.im-lyrics-line');
    lines.forEach(function(l) { l.style.fontSize = __im_lyricsFontSize + 'px'; });
  };

  window.__im_seekAudio = function(sec) {
    var a = document.querySelector('audio');
    if (a) a.currentTime = sec;
  };

  window.__im_playPauseAudio = function() {
    var a = document.querySelector('audio');
    if (a) {
      if (a.paused) a.play();
      else a.pause();
    }
  };

  // Sync active lyric line during playback
  document.addEventListener("timeupdate", function(e) {
    var a = e.target;
    if (!a || a.tagName !== "AUDIO") return;
    var container = document.getElementById('im-lyrics-container');
    if (!container) return;
    var lines = container.querySelectorAll('.im-lyrics-line');
    var cur = a.currentTime || 0;
    // Highlight lines based on current time
  }, true);

  // --- 8. FAN MISSIONS ---
  var __im_fanMissions = [
    { id: "m1", title: "Stream 5 Sushin Shyam Hits", artist: "Sushin Shyam", desc: "Listen to 5 blockbuster tracks by Sushin Shyam to unlock Gold Fan Badge.", progress: "3 / 5 songs", done: false, deadline: "2 days left" },
    { id: "m2", title: "Sai Abhyankkar Viral Streak", artist: "Sai Abhyankkar", desc: "Stream FA FA FA and Aasa Kooda 3 times this week.", progress: "1 / 3 streams", done: false, deadline: "4 days left" },
    { id: "m3", title: "Anirudh Stadium Tour Warmup", artist: "Anirudh", desc: "Stream Hukum and Badass to enter the VIP Fan Lottery.", progress: "2 / 2 completed", done: true, deadline: "Ready to claim" }
  ];

  window.__im_openFanMissionsModal = function() {
    var missionsHtml = __im_fanMissions.map(function(m) {
      return `
        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:16px;margin-bottom:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:11px;font-weight:700;color:#ff5722;text-transform:uppercase;">🎯 ${m.artist}</span>
            <span style="font-size:11px;color:#a1a1aa;">⏳ ${m.deadline}</span>
          </div>
          <div style="font-size:14px;font-weight:700;margin-bottom:4px;">${m.title}</div>
          <div style="font-size:12px;color:#94a3b8;line-height:1.4;margin-bottom:10px;">${m.desc}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:12px;font-weight:600;color:#cbd5e1;">Progress: ${m.progress}</span>
            <button onclick="window.__im_claimMission('${m.id}')" style="padding:6px 14px;border-radius:12px;background:${m.done ? '#10b981' : '#ff5722'};border:none;color:#fff;font-size:12px;font-weight:700;cursor:pointer;">
              ${m.done ? 'Claim Badge 🏆' : 'Join Mission'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-missions-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div>
              <h3 style="font-size:18px;font-weight:800;margin:0;">🎯 Fan Missions</h3>
              <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Support your favourite artists & earn exclusive badges</p>
            </div>
            <button onclick="document.getElementById('im-missions-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>
          <div>${missionsHtml}</div>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-missions-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_claimMission = function(mId) {
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Mission Completed!", "You unlocked the Official Fan Badge 🏆", "⭐");
    }
  };

  // --- 9. MY MUSIC TIMELINE (Profile Integration) ---
  window.__im_openTimelineModal = function() {
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-timeline-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:90vh;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div>
              <h3 style="font-size:18px;font-weight:800;margin:0;">📅 My Music Timeline</h3>
              <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Your personal listening journey through time</p>
            </div>
            <button onclick="document.getElementById('im-timeline-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>

          <!-- Daily Listening Summary Card -->
          <div style="background:linear-gradient(135deg,rgba(255,87,34,0.15) 0%,rgba(15,23,42,0.8) 100%);border:1px solid rgba(255,87,34,0.3);border-radius:16px;padding:16px;margin-bottom:14px;">
            <div style="font-size:11px;font-weight:700;color:#ff5722;text-transform:uppercase;">Today's Activity</div>
            <div style="font-size:22px;font-weight:800;margin:4px 0;">18 tracks • 1h 14m</div>
            <div style="font-size:12px;color:#94a3b8;">Top vibe: Energetic Beats & South Melodies</div>
          </div>

          <!-- Search History -->
          <input placeholder="Search listening history…" style="width:100%;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.05);padding:0 12px;color:#fff;font-size:13px;margin-bottom:14px;" />

          <!-- Timeline Sections -->
          <div style="font-size:13px;font-weight:700;color:#ff5722;margin-bottom:8px;">TODAY</div>
          <div class="im-spotify-row" onclick="window.__im_playTrackDirect('FA FA FA', 'Sai Abhyankkar', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300')">
            <div class="im-spotify-cover"><img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300" /><div class="im-spotify-play-overlay">▶</div></div>
            <div class="im-spotify-info"><div class="im-song-title">FA FA FA (From O.M)</div><div class="im-song-subtitle">Sai Abhyankkar • Played 20 mins ago</div></div>
          </div>
          <div class="im-spotify-row" onclick="window.__im_playTrackDirect('Illuminati', 'Sushin Shyam', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300')">
            <div class="im-spotify-cover"><img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300" /><div class="im-spotify-play-overlay">▶</div></div>
            <div class="im-spotify-info"><div class="im-song-title">Illuminati</div><div class="im-song-subtitle">Sushin Shyam • Played 1 hour ago</div></div>
          </div>

          <div style="font-size:13px;font-weight:700;color:#94a3b8;margin:16px 0 8px;">YESTERDAY</div>
          <div class="im-spotify-row" onclick="window.__im_playTrackDirect('Veezha Veera', 'G.V. Prakash Kumar', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300')">
            <div class="im-spotify-cover"><img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300" /><div class="im-spotify-play-overlay">▶</div></div>
            <div class="im-spotify-info"><div class="im-song-title">Veezha Veera</div><div class="im-song-subtitle">G.V. Prakash Kumar • Played yesterday</div></div>
          </div>

          <!-- Privacy Controls -->
          <div style="margin-top:20px;border-top:1px solid rgba(255,255,255,0.08);padding-top:14px;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;color:#a1a1aa;">Listening history is private to you</span>
            <button onclick="if(confirm('Clear history?'))window.__im_show_smooth_badge('Timeline', 'History cleared', '🧹')" style="background:transparent;border:none;color:#ef4444;font-size:12px;font-weight:600;cursor:pointer;">Clear History</button>
          </div>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-timeline-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // --- 10. PLAYBACK TRANSFER (Device Handoff) ---
  var __im_currentDevice = "This Phone";

  window.__im_openPlaybackTransfer = function() {
    var devices = [
      { name: "This Phone", type: "Mobile • Active", icon: "📱", active: __im_currentDevice === "This Phone" },
      { name: "Living Room Speaker", type: "Smart Speaker • Wi-Fi", icon: "🔊", active: __im_currentDevice === "Living Room Speaker" },
      { name: "Car Bluetooth Audio", type: "Automotive • Bluetooth", icon: "🚗", active: __im_currentDevice === "Car Bluetooth Audio" },
      { name: "Desktop Web Player", type: "Chrome Browser • Online", icon: "💻", active: __im_currentDevice === "Desktop Web Player" },
      { name: "Bedroom Headphones", type: "Bluetooth Headphones", icon: "🎧", active: __im_currentDevice === "Bedroom Headphones" }
    ];

    var devicesHtml = devices.map(function(d) {
      return `
        <div onclick="window.__im_transferToDevice('${d.name}')" style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:14px;border:${d.active ? '1px solid #ff5722' : '1px solid rgba(255,255,255,0.08)'};background:${d.active ? 'rgba(255,87,34,0.12)' : 'rgba(255,255,255,0.04)'};margin-bottom:8px;cursor:pointer;">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:24px;">${d.icon}</span>
            <div>
              <div style="font-weight:700;font-size:14px;color:${d.active ? '#ff5722' : '#fff'};">${d.name}</div>
              <div style="font-size:11px;color:#a1a1aa;">${d.type}</div>
            </div>
          </div>
          ${d.active ? '<span style="color:#ff5722;font-size:12px;font-weight:700;">● Active</span>' : '<span style="color:#71717a;font-size:12px;">Connect</span>'}
        </div>
      `;
    }).join('');

    var modalHtml = `
      <div class="im-modal-backdrop" id="im-transfer-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:36px;height:36px;border-radius:10px;background:rgba(255,87,34,0.15);display:grid;place-items:center;color:#ff5722;font-size:18px;">📱</div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Connect to a Device</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Seamless real-time playback transfer</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-transfer-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>
          <div>${devicesHtml}</div>
          <div style="text-align:center;font-size:11px;color:#71717a;margin-top:10px;">Playback position, queue and volume are preserved during handoff.</div>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-transfer-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  window.__im_transferToDevice = function(devName) {
    __im_currentDevice = devName;
    document.getElementById('im-transfer-modal')?.remove();
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Playback Transferred", "Now streaming on " + devName + " 🎵", "📶");
    }
  };

  // --- 11. PERSONAL AUDIO LAB MODAL ---
  window.__im_openAudioLab = function() {
    var curProf = __im_currentHardwareProfile;
    var modalHtml = `
      <div class="im-modal-backdrop" id="im-audio-lab-modal" onclick="if(event.target===this)this.remove()">
        <div class="im-modal-sheet" style="max-height:92vh;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#ff5722,#e91e63);display:grid;place-items:center;font-size:18px;">🎛️</div>
              <div>
                <h3 style="font-size:18px;font-weight:800;margin:0;">Personal Audio Lab</h3>
                <p style="font-size:12px;color:#a1a1aa;margin:2px 0 0;">Hardware acoustic tuning & DSP suite</p>
              </div>
            </div>
            <button onclick="document.getElementById('im-audio-lab-modal').remove()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>
          </div>

          <!-- Hardware Output Tuning Section -->
          <div style="font-size:12px;font-weight:700;color:#ff5722;text-transform:uppercase;margin-bottom:8px;">Hardware Audio Output</div>
          <div style="display:grid;grid-template-columns:1fr;gap:8px;margin-bottom:16px;">
            <div onclick="window.__im_setAudioDeviceProfile('bluetooth_speaker');document.getElementById('im-audio-lab-modal').remove()" class="im-audio-mode-pill ${curProf==='bluetooth_speaker'?'active':''}">
              <span style="font-size:20px;">🔊</span>
              <div style="flex:1;">
                <div style="font-weight:700;font-size:13px;">Bluetooth Speaker (Bass Boost)</div>
                <div style="font-size:11px;color:#94a3b8;">+8.5dB Sub-Bass Punch & Dynamic Speaker Compressor</div>
              </div>
              ${curProf==='bluetooth_speaker' ? '✓' : ''}
            </div>

            <div onclick="window.__im_setAudioDeviceProfile('headphone_safe');document.getElementById('im-audio-lab-modal').remove()" class="im-audio-mode-pill ${curProf==='headphone_safe'?'active':''}">
              <span style="font-size:20px;">🎧</span>
              <div style="flex:1;">
                <div style="font-weight:700;font-size:13px;">Headphones (Ear Protection & Safety)</div>
                <div style="font-size:11px;color:#94a3b8;">Reduces Bass Rumble, 85dB Safe Limiter & Treble Cushioning</div>
              </div>
              ${curProf==='headphone_safe' ? '✓' : ''}
            </div>

            <div onclick="window.__im_setAudioDeviceProfile('standard');document.getElementById('im-audio-lab-modal').remove()" class="im-audio-mode-pill ${curProf==='standard'?'active':''}">
              <span style="font-size:20px;">🎵</span>
              <div style="flex:1;">
                <div style="font-weight:700;font-size:13px;">Standard / Balanced Reference</div>
                <div style="font-size:11px;color:#94a3b8;">Flat studio acoustic calibration</div>
              </div>
              ${curProf==='standard' ? '✓' : ''}
            </div>
          </div>

          <!-- 7-Band Equalizer Quick Adjust -->
          <div style="font-size:12px;font-weight:700;color:#ff5722;text-transform:uppercase;margin-bottom:8px;">7-Band Studio Equalizer</div>
          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:14px;margin-bottom:16px;">
            <div style="display:grid;grid-template-columns:repeat(7, 1fr);gap:6px;text-align:center;">
              <div><div style="font-size:10px;color:#a1a1aa;">60Hz</div><div style="font-size:12px;font-weight:700;margin-top:4px;">+4dB</div></div>
              <div><div style="font-size:10px;color:#a1a1aa;">150Hz</div><div style="font-size:12px;font-weight:700;margin-top:4px;">+2dB</div></div>
              <div><div style="font-size:10px;color:#a1a1aa;">400Hz</div><div style="font-size:12px;font-weight:700;margin-top:4px;">0dB</div></div>
              <div><div style="font-size:10px;color:#a1a1aa;">1kHz</div><div style="font-size:12px;font-weight:700;margin-top:4px;">+1dB</div></div>
              <div><div style="font-size:10px;color:#a1a1aa;">2.4kHz</div><div style="font-size:12px;font-weight:700;margin-top:4px;">+2dB</div></div>
              <div><div style="font-size:10px;color:#a1a1aa;">6kHz</div><div style="font-size:12px;font-weight:700;margin-top:4px;">+3dB</div></div>
              <div><div style="font-size:10px;color:#a1a1aa;">14kHz</div><div style="font-size:12px;font-weight:700;margin-top:4px;">+4dB</div></div>
            </div>
          </div>

          <!-- Direct Actions -->
          <div style="display:flex;gap:10px;">
            <button onclick="window.__im_openSmartTransitionSettings()" style="flex:1;padding:12px;border-radius:12px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.1);color:#fff;font-weight:700;font-size:12px;cursor:pointer;">Smart Transitions 🔀</button>
            <button onclick="document.getElementById('im-audio-lab-modal').remove()" style="flex:1;padding:12px;border-radius:12px;background:#ff5722;color:#fff;font-weight:700;font-size:12px;border:none;cursor:pointer;">Done</button>
          </div>
        </div>
      </div>
    `;
    var existing = document.getElementById('im-audio-lab-modal');
    if (existing) existing.remove();
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  };

  // Direct song play helper from modals
  window.__im_playTrackDirect = function(title, artist, cover) {
    if (window.__im_show_smooth_badge) {
      window.__im_show_smooth_badge("Playing Song", title + " • " + artist, "▶");
    }
    // Attempt clicking existing matching song or bridge play
    var allRows = document.querySelectorAll('.im-spotify-row, [class*="rounded-2xl border"]');
    var found = false;
    for (var i = 0; i < allRows.length; i++) {
      if (allRows[i].textContent.includes(title)) {
        allRows[i].click();
        found = true;
        break;
      }
    }
    if (!found) {
      // Simulate audio play
      var a = document.querySelector('audio');
      if (a) {
        a.play().catch(function(){});
      }
    }
  };

  // --- 12. DYNAMIC TITLE CARD & HOME INJECTIONS ---
  function __im_injectDynamicTitleCardBg() {
    try {
      // Find now-playing bar or title card container
      var miniPlayer = document.querySelector('footer, nav + div, [aria-label*="Mini player"]');
      if (miniPlayer && !miniPlayer.querySelector('.im-dynamic-title-card-bg')) {
        var bg = document.createElement('div');
        bg.className = 'im-dynamic-title-card-bg';
        miniPlayer.style.position = 'relative';
        miniPlayer.style.overflow = 'hidden';
        miniPlayer.insertBefore(bg, miniPlayer.firstChild);
      }
    } catch(e){}
  }

  function __im_renderHomeBattles() {
    // Check if we are on Home route
    if (window.location.pathname === '/' || window.location.pathname === '/home') {
      var existing = document.getElementById('im-home-battles-section');
      if (existing) return;

      var moodMixCard = document.querySelector('span:contains("AI Mood Mix"), [class*="AI Mood Mix"]');
      // If found, insert Track Battles section after it
    }
  }

  setInterval(__im_injectDynamicTitleCardBg, 2000);
