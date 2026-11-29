(function() {
  if (window.__im_bridge_initialized) return;
  window.__im_bridge_initialized = true;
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


  // =========================================================================
  // INSTAMUSIC DUAL UI SYSTEM & LIQUID GLASS ENGINE
  // =========================================================================
  var __IM_WALLPAPER_PRESETS = [
    {
      id: "midnight_aurora",
      name: "Midnight Aurora",
      desc: "Deep indigo, cosmic violet & cyan glow",
      css: "radial-gradient(circle at 20% 20%, #4338ca 0%, transparent 40%), radial-gradient(circle at 80% 30%, #06b6d4 0%, transparent 45%), radial-gradient(circle at 50% 80%, #7c3aed 0%, transparent 50%), linear-gradient(135deg, #0b0f19 0%, #1e1b4b 50%, #030712 100%)",
      tint: "rgba(9, 13, 22, 0.55)",
      accent: "#06b6d4"
    },
    {
      id: "cosmic_nebula",
      name: "Cosmic Nebula",
      desc: "Apple Cosmic Nebula with magenta & deep space",
      css: "radial-gradient(circle at 75% 25%, #ec4899 0%, transparent 50%), radial-gradient(circle at 20% 75%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 50% 50%, #8b5cf6 0%, transparent 55%), linear-gradient(180deg, #09090b 0%, #18181b 100%)",
      tint: "rgba(10, 10, 16, 0.58)",
      accent: "#ec4899"
    },
    {
      id: "emerald_abyss",
      name: "Emerald Abyss",
      desc: "Deep ocean teal & emerald waves",
      css: "radial-gradient(circle at 30% 20%, #059669 0%, transparent 45%), radial-gradient(circle at 70% 70%, #0284c7 0%, transparent 50%), radial-gradient(circle at 50% 90%, #10b981 0%, transparent 40%), linear-gradient(160deg, #022c22 0%, #064e3b 50%, #020617 100%)",
      tint: "rgba(4, 20, 16, 0.60)",
      accent: "#10b981"
    },
    {
      id: "sunset_horizon",
      name: "Sunset Horizon",
      desc: "Warm amber, crimson & royal twilight",
      css: "radial-gradient(circle at 85% 15%, #f97316 0%, transparent 40%), radial-gradient(circle at 20% 40%, #e11d48 0%, transparent 45%), radial-gradient(circle at 50% 85%, #8b5cf6 0%, transparent 50%), linear-gradient(135deg, #180512 0%, #2e1065 60%, #0c0a09 100%)",
      tint: "rgba(20, 8, 16, 0.55)",
      accent: "#f97316"
    },
    {
      id: "liquid_obsidian",
      name: "Frosted Obsidian",
      desc: "Monochrome slate & fluid titanium glass",
      css: "radial-gradient(circle at 50% 20%, #334155 0%, transparent 55%), radial-gradient(circle at 20% 80%, #1e293b 0%, transparent 50%), linear-gradient(180deg, #020617 0%, #0f172a 50%, #020617 100%)",
      tint: "rgba(8, 12, 18, 0.62)",
      accent: "#94a3b8"
    },
    {
      id: "cyberpunk_neon",
      name: "Cyberpunk Neon",
      desc: "Electric cyan, neon violet & deep blue mesh",
      css: "radial-gradient(circle at 15% 25%, #06b6d4 0%, transparent 45%), radial-gradient(circle at 85% 75%, #d946ef 0%, transparent 50%), radial-gradient(circle at 50% 30%, #3b82f6 0%, transparent 40%), linear-gradient(145deg, #030712 0%, #172554 50%, #0f172a 100%)",
      tint: "rgba(7, 11, 24, 0.58)",
      accent: "#d946ef"
    }
  ];

  window.__IM_WALLPAPERS = __IM_WALLPAPER_PRESETS;

  window.__im_getUiMode = function() {
    try {
      return localStorage.getItem("im_ui_mode") || "classic";
    } catch(e) {
      return "classic";
    }
  };

  window.__im_setUiMode = function(mode) {
    try {
      var next = (mode === "liquid_glass") ? "liquid_glass" : "classic";
      localStorage.setItem("im_ui_mode", next);
      var root = document.documentElement;
      if (next === "liquid_glass") {
        root.classList.add("ui-liquid-glass");
        __im_updateWallpaperLayer();
        __im_ensureStudioButton(true);
      } else {
        root.classList.remove("ui-liquid-glass");
        __im_ensureStudioButton(false);
      }
      window.dispatchEvent(new CustomEvent("im-ui-mode-changed", { detail: { mode: next } }));
      var b = window.MediaBridge || window.Android;
      if (b && typeof b.vibrate === "function") b.vibrate(30);
      else if (navigator.vibrate) navigator.vibrate(30);
      return next;
    } catch(e) {
      return "classic";
    }
  };

  window.__im_getWallpaper = function() {
    try {
      var id = localStorage.getItem("im_ui_wallpaper") || "midnight_aurora";
      var custom = localStorage.getItem("im_ui_custom_wallpaper_data");
      var blur = parseFloat(localStorage.getItem("im_ui_wallpaper_blur") || "10");
      var tint = parseFloat(localStorage.getItem("im_ui_wallpaper_tint") || "0.58");
      return { id: id, customData: custom, blur: blur, tint: tint };
    } catch(e) {
      return { id: "midnight_aurora", customData: null, blur: 10, tint: 0.58 };
    }
  };

  window.__im_setWallpaper = function(presetId, customDataUrl) {
    try {
      if (presetId === "custom" && customDataUrl) {
        localStorage.setItem("im_ui_wallpaper", "custom");
        localStorage.setItem("im_ui_custom_wallpaper_data", customDataUrl);
      } else {
        localStorage.setItem("im_ui_wallpaper", presetId || "midnight_aurora");
      }
      __im_updateWallpaperLayer();
      window.dispatchEvent(new CustomEvent("im-wallpaper-changed"));
    } catch(e) {}
  };

  window.__im_setWallpaperEffects = function(blur, tint) {
    try {
      if (typeof blur === "number") localStorage.setItem("im_ui_wallpaper_blur", String(blur));
      if (typeof tint === "number") localStorage.setItem("im_ui_wallpaper_tint", String(tint));
      __im_updateWallpaperLayer();
      window.dispatchEvent(new CustomEvent("im-wallpaper-changed"));
    } catch(e) {}
  };

  function __im_updateWallpaperLayer() {
    try {
      var wp = window.__im_getWallpaper();
      var root = document.documentElement;
      var cssVal = "";
      var tintVal = "rgba(9, 13, 22, " + wp.tint + ")";

      if (wp.id === "custom" && wp.customData) {
        cssVal = "url(" + wp.customData + ")";
      } else {
        var found = null;
        for (var i = 0; i < __IM_WALLPAPER_PRESETS.length; i++) {
          if (__IM_WALLPAPER_PRESETS[i].id === wp.id) {
            found = __IM_WALLPAPER_PRESETS[i];
            break;
          }
        }
        if (!found) found = __IM_WALLPAPER_PRESETS[0];
        cssVal = found.css;
      }

      root.style.setProperty("--im-glass-wallpaper", cssVal);
      root.style.setProperty("--im-glass-wallpaper-blur", wp.blur + "px");
      root.style.setProperty("--im-glass-tint", tintVal);

      var layer = document.getElementById("im-glass-wallpaper-layer");
      if (layer) {
        layer.style.backgroundImage = cssVal;
      }
      var overlay = document.getElementById("im-glass-overlay-tint");
      if (overlay) {
        overlay.style.backgroundColor = tintVal;
        overlay.style.backdropFilter = "blur(" + wp.blur + "px)";
        overlay.style.webkitBackdropFilter = "blur(" + wp.blur + "px)";
      }
    } catch(e) {}
  }

  function __im_ensureWallpaperDom() {
    try {
      if (!document.getElementById("im-glass-wallpaper-layer")) {
        var layer = document.createElement("div");
        layer.id = "im-glass-wallpaper-layer";
        document.body.prepend(layer);
      }
      if (!document.getElementById("im-glass-overlay-tint")) {
        var overlay = document.createElement("div");
        overlay.id = "im-glass-overlay-tint";
        document.body.prepend(overlay);
      }
    } catch(e) {}
  }

  function __im_ensureStudioButton(show) {
    try {
      var btn = document.getElementById("im-glass-studio-btn");
      if (!show) {
        if (btn) btn.style.display = "none";
        return;
      }
      if (!btn) {
        btn = document.createElement("button");
        btn.id = "im-glass-studio-btn";
        btn.className = "im-glass-studio-trigger";
        btn.setAttribute("aria-label", "Open Liquid Glass Wallpaper Studio");
        btn.innerHTML = '<span>✨</span><span>Glass Studio</span>';
        btn.onclick = function() {
          window.__im_openGlassStudio();
        };
        document.body.appendChild(btn);
      }
      btn.style.display = "flex";
    } catch(e) {}
  }

  window.__im_openGlassStudio = function() {
    try {
      var existing = document.getElementById("im-glass-studio-modal");
      if (existing) {
        existing.remove();
      }

      var modal = document.createElement("div");
      modal.id = "im-glass-studio-modal";
      modal.className = "im-glass-modal-backdrop";
      modal.onclick = function(e) {
        if (e.target === modal) modal.remove();
      };

      var panel = document.createElement("div");
      panel.className = "im-glass-modal-panel";
      panel.onclick = function(e) { e.stopPropagation(); };

      var currentMode = window.__im_getUiMode();
      var wp = window.__im_getWallpaper();

      var html = '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
        '<span style="font-size:20px;">✨</span>' +
        '<h3 style="font-size:18px;font-weight:800;letter-spacing:-0.02em;margin:0;">Liquid Glass Studio</h3>' +
        '</div>' +
        '<button id="im-glass-modal-close" style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);color:#fff;border-radius:9999px;width:32px;height:32px;display:grid;place-items:center;cursor:pointer;">✕</button>' +
        '</div>';

      // UI Mode selector
      html += '<p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:rgba(255,255,255,0.7);margin-bottom:8px;">Interface Mode</p>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:20px;">' +
        '<button id="im-mode-classic" style="padding:12px;border-radius:18px;border:1px solid ' + (currentMode === "classic" ? "#f97316" : "rgba(255,255,255,0.15)") + ';background:' + (currentMode === "classic" ? "rgba(249,115,22,0.2)" : "rgba(255,255,255,0.06)") + ';color:#fff;text-align:left;cursor:pointer;">' +
        '<div style="font-size:13px;font-weight:700;">Classic UI</div>' +
        '<div style="font-size:10px;color:rgba(255,255,255,0.6);margin-top:2px;">Familiar, solid & clean</div>' +
        '</button>' +
        '<button id="im-mode-glass" style="padding:12px;border-radius:18px;border:1px solid ' + (currentMode === "liquid_glass" ? "#06b6d4" : "rgba(255,255,255,0.15)") + ';background:' + (currentMode === "liquid_glass" ? "rgba(6,182,212,0.25)" : "rgba(255,255,255,0.06)") + ';color:#fff;text-align:left;cursor:pointer;">' +
        '<div style="font-size:13px;font-weight:700;">Liquid Glass ✨</div>' +
        '<div style="font-size:10px;color:rgba(255,255,255,0.6);margin-top:2px;">Apple translucent glass</div>' +
        '</button>' +
        '</div>';

      // Wallpaper selector
      html += '<p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:rgba(255,255,255,0.7);margin-bottom:8px;">Built-in Wallpapers</p>' +
        '<div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:8px;margin-bottom:16px;">';

      for (var i = 0; i < __IM_WALLPAPER_PRESETS.length; i++) {
        var p = __IM_WALLPAPER_PRESETS[i];
        var isSel = (wp.id === p.id);
        html += '<button data-wpid="' + p.id + '" class="im-wp-choice" style="border-radius:16px;height:64px;background:' + p.css + ';border:2px solid ' + (isSel ? "#ffffff" : "rgba(255,255,255,0.2)") + ';box-shadow:' + (isSel ? "0 0 16px " + p.accent : "none") + ';position:relative;overflow:hidden;cursor:pointer;padding:4px;display:flex;align-items:flex-end;">' +
          '<span style="font-size:9px;font-weight:700;background:rgba(0,0,0,0.6);backdrop-filter:blur(4px);padding:2px 6px;border-radius:6px;color:#fff;">' + p.name + '</span>' +
          '</button>';
      }
      html += '</div>';

      // Custom Upload button
      html += '<div style="margin-bottom:16px;">' +
        '<input type="file" id="im-wp-file-input" accept="image/*" style="display:none;" />' +
        '<button id="im-wp-upload-btn" style="width:100%;padding:10px;border-radius:16px;border:1px dashed rgba(255,255,255,0.3);background:rgba(255,255,255,0.08);color:#fff;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;">' +
        '<span>📁</span><span>Upload Wallpaper from Gallery</span>' +
        '</button>' +
        '</div>';

      // Sliders for Blur and Tint
      html += '<div style="margin-bottom:14px;">' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:rgba(255,255,255,0.8);margin-bottom:4px;">' +
        '<span>Glass Blur Intensity</span><span id="im-blur-val">' + wp.blur + 'px</span>' +
        '</div>' +
        '<input type="range" id="im-blur-range" min="0" max="30" step="1" value="' + wp.blur + '" style="width:100%;accent-color:#06b6d4;cursor:pointer;" />' +
        '</div>';

      html += '<div style="margin-bottom:20px;">' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:rgba(255,255,255,0.8);margin-bottom:4px;">' +
        '<span>Dark Glass Dimming</span><span id="im-tint-val">' + Math.round(wp.tint * 100) + '%</span>' +
        '</div>' +
        '<input type="range" id="im-tint-range" min="20" max="80" step="2" value="' + Math.round(wp.tint * 100) + '" style="width:100%;accent-color:#06b6d4;cursor:pointer;" />' +
        '</div>';

      // Reset button
      html += '<button id="im-wp-reset-btn" style="width:100%;padding:10px;border-radius:16px;border:1px solid rgba(255,255,255,0.15);background:rgba(255,255,255,0.06);color:rgba(255,255,255,0.7);font-size:11px;font-weight:600;cursor:pointer;">' +
        'Reset to Default Wallpaper & Effects' +
        '</button>';

      panel.innerHTML = html;
      modal.appendChild(panel);
      document.body.appendChild(modal);

      // Event handlers
      document.getElementById("im-glass-modal-close").onclick = function() {
        modal.remove();
      };

      document.getElementById("im-mode-classic").onclick = function() {
        window.__im_setUiMode("classic");
        modal.remove();
      };

      document.getElementById("im-mode-glass").onclick = function() {
        window.__im_setUiMode("liquid_glass");
        window.__im_openGlassStudio();
      };

      var wpButtons = panel.querySelectorAll(".im-wp-choice");
      wpButtons.forEach(function(b) {
        b.onclick = function() {
          var id = b.getAttribute("data-wpid");
          window.__im_setWallpaper(id);
          window.__im_openGlassStudio();
        };
      });

      var fileInput = document.getElementById("im-wp-file-input");
      document.getElementById("im-wp-upload-btn").onclick = function() {
        fileInput.click();
      };
      fileInput.onchange = function(e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function(evt) {
          var img = new Image();
          img.onload = function() {
            var canvas = document.createElement("canvas");
            var maxDim = 1200;
            var w = img.width;
            var h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w > h) {
                h = Math.round(h * (maxDim / w));
                w = maxDim;
              } else {
                w = Math.round(w * (maxDim / h));
                h = maxDim;
              }
            }
            canvas.width = w;
            canvas.height = h;
            var ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, w, h);
            var compressedUrl = canvas.toDataURL("image/jpeg", 0.85);
            window.__im_setWallpaper("custom", compressedUrl);
            window.__im_openGlassStudio();
          };
          img.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      };

      var blurRange = document.getElementById("im-blur-range");
      blurRange.oninput = function(e) {
        var val = parseFloat(e.target.value) || 0;
        document.getElementById("im-blur-val").textContent = val + "px";
        window.__im_setWallpaperEffects(val, null);
      };

      var tintRange = document.getElementById("im-tint-range");
      tintRange.oninput = function(e) {
        var val = parseFloat(e.target.value) || 50;
        document.getElementById("im-tint-val").textContent = val + "%";
        window.__im_setWallpaperEffects(null, val / 100);
      };

      document.getElementById("im-wp-reset-btn").onclick = function() {
        window.__im_setWallpaper("midnight_aurora");
        window.__im_setWallpaperEffects(10, 0.58);
        window.__im_openGlassStudio();
      };
    } catch(e) {
      console.warn("Glass Studio error:", e);
    }
  };

  function __im_initDualUi() {
    try {
      __im_ensureWallpaperDom();
      var mode = window.__im_getUiMode();
      if (mode === "liquid_glass") {
        document.documentElement.classList.add("ui-liquid-glass");
        __im_updateWallpaperLayer();
        __im_ensureStudioButton(true);
      } else {
        document.documentElement.classList.remove("ui-liquid-glass");
        __im_ensureStudioButton(false);
      }
    } catch(e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", __im_initDualUi);
  } else {
    __im_initDualUi();
  }

})();
