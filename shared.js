/* Shared Audio + UI Helpers for JoyfulLaneCo 6-Game TV Party Bundle */
window.PartySFX = (function() {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = 'sine', vol = 0.2, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(vol, c.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => { muted = !muted; return muted; },
    ding: () => { tone(880, 0.16, 'triangle', 0.22, 0); tone(1320, 0.28, 'triangle', 0.22, 0.08); },
    buzz: () => { tone(140, 0.38, 'sawtooth', 0.22, 0); tone(110, 0.38, 'square', 0.16, 0.04); },
    tick: () => { tone(740, 0.05, 'square', 0.08, 0); },
    click: () => { tone(520, 0.04, 'triangle', 0.1, 0); },
    fanfare: () => {
      tone(523.25, 0.14, 'triangle', 0.2, 0);
      tone(659.25, 0.14, 'triangle', 0.2, 0.11);
      tone(783.99, 0.16, 'triangle', 0.22, 0.22);
      tone(1046.5, 0.38, 'triangle', 0.25, 0.34);
    }
  };
})();

window.PartyUI = {
  openModal: function(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  },
  closeModal: function(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  },
  bindMuteButton: function(btnId) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const m = window.PartySFX.toggleMute();
      btn.textContent = m ? '🔇 Muted' : '🔊 Sound';
    });
  },
  toggleFullscreen: function() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }
};
