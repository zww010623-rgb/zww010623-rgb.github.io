(function(){
  const DATA = window.PORTFOLIO_DATA;
  if(!DATA) return;

  const params = new URLSearchParams(location.search);
  const magicGate = document.getElementById('magic-gate');
  const gateCanvas = document.getElementById('gate-canvas');
  const gateCtx = gateCanvas ? gateCanvas.getContext('2d') : null;
  const gateTrigger = document.getElementById('gate-trigger');
  const gateSilentBtn = document.getElementById('btn-gate-silent');
  const gateRippleLayer = document.getElementById('gate-ripple-layer');
  const intro = document.getElementById('intro-layer');
  const skipBtn = document.getElementById('btn-skip');
  const doorSweepWave = document.getElementById('door-sweep-wave');
  const sovereignBridge = document.getElementById('sovereign-bridge');
  const v4DoorStage = document.getElementById('v4-door-stage');
  const closeup = document.getElementById('closeup-layer');
  const rig = document.getElementById('heroine-rig');
  const heartbeatRing = rig ? rig.querySelector('.heartbeat-aura-ring') : null;
  const v4TapRipple = rig ? rig.querySelector('.v4-tap-ripple') : null;
  const heroineSpace = document.getElementById('heroine-space');
  const heroineVideo = document.getElementById('heroine-video');
  const voiceUnlockPill = document.getElementById('voice-unlock-pill');
  const voiceToggleBtn = document.getElementById('btn-voice-toggle');
  const voiceToggleLabel = document.getElementById('voice-toggle-label');
  const toastEl = document.getElementById('toast-pill');

  // V5 精密全息光核开场 × 电影级科技重磅音效精准卡点配置（零偏差对齐 opening-magic-sfx.mp3 2.25s 波形）
  const V4_CUES = {
    impactMs: 1420,           // 1.42s 命中重磅 IMAX Bass Drop：光爆 + 微震 + 精密钛金门立即破封滑开
    doorOpenAtMs: 1450,       // 1.45s 双侧液压泄压声响起：多层钛金光学门 1.15s 疾速阻尼对开
    introClearMs: 1780,       // 1.78s 光爆层收净，露出门后景深渐清的个人简介主舞台
    voiceStartMs: 2220,       // 2.22s 重磅音效 2.25s 干脆收净瞬间，零杂音切入开场真声
    doorSlideDurationMs: 1180,// 精密钛金光门 1.15s 阻尼完全推开收净
    welcomeDurationMs: 4200,  // 零杂音母带开场真声总时长（4.20s）
    ambientCooldownMs: 20000, // 任意两条自动行为彩蛋间隔 ≥ 20 秒，绝不打扰
  };

  let muted = false;
  let timers = [];
  let ambientTimers = [];
  let pendingVoiceKey = null;
  let pendingOnCloseup = false;
  let audioUnlockGen = 0;
  let welcomeActive = false;
  let voiceCueRaf = 0;
  let voiceCueOriginTs = 0;
  let activeVoiceTarget = 'rig';
  let firedCues = new Set();
  let settledAtTs = 0;
  let lastAmbientVoiceTs = 0;
  let heroineTapCount = 0;
  let formSubmittedFlag = false;
  const v4Played = new Set();

  // 严格保持 DOM 刚好 6 个 <audio> 标签（对应 6 条音频槽位，其中 aud-welcome 已替换为 V4 真人母带开场）
  const audios = {
    welcome: document.getElementById('aud-welcome'),
    drama: document.getElementById('aud-drama'),
    brand: document.getElementById('aud-brand'),
    tech: document.getElementById('aud-tech'),
    music: document.getElementById('aud-music'),
    contact: document.getElementById('aud-contact'),
  };

  // V4 精选 8 条真人母带行为感知与隐藏彩蛋原声（通过 new Audio() 加载，绝不增加 DOM <audio> 标签数量）
  const v4VoiceFiles = {
    switch: 'assets/v4/v4-switch.m4a',
    disappoint: 'assets/v4/v4-disappoint.m4a',
    match: 'assets/v4/v4-match.m4a',
    detail: 'assets/v4/v4-detail.m4a',
    collab: 'assets/v4/v4-collab.m4a',
    stay: 'assets/v4/v4-stay.m4a',
    reality: 'assets/v4/v4-reality.m4a',
    idea: 'assets/v4/v4-idea.m4a',
  };
  const v4Voices = {};
  const v4Buffers = {};
  let v4BuffersLoaded = false;
  let activeV4Key = null;
  let activeBufferSource = null;
  Object.entries(v4VoiceFiles).forEach(([k, src]) => {
    const a = new Audio(src);
    a.preload = 'metadata';
    a.muted = true;
    v4Voices[k] = a;
  });

  // V3/V4 电影级音效通过 new Audio() 加载播放（音量精准退让，始终衬托张女士近麦真声）
  const magicSfx = {
    opening: new Audio('assets/v2/opening-magic-sfx.mp3'),
    door: new Audio('assets/v2/door-sweep-sfx.mp3'),
    heartbeat: new Audio('assets/v2/heartbeat-sfx.mp3'),
  };
  magicSfx.opening.preload = 'auto';
  magicSfx.door.preload = 'auto';
  magicSfx.heartbeat.preload = 'auto';
  magicSfx.opening.volume = 0.94;
  magicSfx.door.volume = 0.42;
  magicSfx.heartbeat.volume = 0.68;
  const sfxActive = { opening: false, door: false, heartbeat: false };

  // Web Audio 0.04s 光学水晶微触音（零体积、静音时自动关闭）
  let webAudioCtx = null;
  function ensureAudioContext(){
    try{
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if(!Ctx) return null;
      if(!webAudioCtx) webAudioCtx = new Ctx();
      if(webAudioCtx.state === 'suspended') webAudioCtx.resume().catch(() => {});
      return webAudioCtx;
    }catch{
      return null;
    }
  }

  function playCrystalTick(mode){
    if(muted) return;
    const ctx = ensureAudioContext();
    if(!ctx || ctx.state !== 'running') return;
    try{
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const baseFreq = mode === 'cta' ? 1480 : 1240;
      const endFreq = mode === 'cta' ? 2160 : 1720;
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(baseFreq, now);
      osc1.frequency.exponentialRampToValueAtTime(endFreq, now + 0.036);
      osc2.frequency.setValueAtTime(baseFreq * 2.02, now);
      osc2.frequency.exponentialRampToValueAtTime(endFreq * 1.98, now + 0.036);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(mode === 'cta' ? 0.042 : 0.028, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.045);
      osc2.stop(now + 0.045);
    }catch{}
  }

  function primeMediaInGesture(el, targetVol, isActiveFn, keepMutedUntilPlay){
    if(!el || isActiveFn()) return;
    const gen = audioUnlockGen;
    try{
      el.muted = true;
      el.volume = 0;
      const pr = el.play();
      const finish = () => {
        if(gen !== audioUnlockGen || isActiveFn()) return;
        try{ el.pause(); el.currentTime = 0; }catch{}
        el.muted = Boolean(keepMutedUntilPlay);
        el.volume = targetVol;
      };
      if(pr && typeof pr.then === 'function'){
        pr.then(finish).catch(() => {
          if(gen !== audioUnlockGen || isActiveFn()) return;
          el.muted = Boolean(keepMutedUntilPlay);
          el.volume = targetVol;
        });
      } else {
        finish();
      }
    }catch{
      try{ el.muted = Boolean(keepMutedUntilPlay); el.volume = targetVol; }catch{}
    }
  }

  function duckAudioVolume(el, targetVol, durationMs, stopWhenDone){
    if(!el) return;
    const startVol = typeof el.volume === 'number' ? el.volume : 0.6;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / Math.max(1, durationMs));
      try{ el.volume = Math.max(0, startVol + (targetVol - startVol) * p); }catch{}
      if(p < 1 && !el.paused){
        requestAnimationFrame(step);
      } else if(stopWhenDone && targetVol <= 0.02){
        try{ el.pause(); el.currentTime = 0; }catch{}
      }
    };
    requestAnimationFrame(step);
  }

  function preloadV4AudioBuffers(){
    if(v4BuffersLoaded) return;
    const ctx = ensureAudioContext();
    if(!ctx) return;
    v4BuffersLoaded = true;
    Object.entries(v4VoiceFiles).forEach(([k, src]) => {
      fetch(src)
        .then(r => r.ok ? r.arrayBuffer() : null)
        .then(buf => buf ? ctx.decodeAudioData(buf.slice(0)) : null)
        .then(decoded => { if(decoded) v4Buffers[k] = decoded; })
        .catch(() => {});
    });
  }

  function playMagicSfx(name, vol){
    if(muted) return;
    const a = magicSfx[name];
    if(!a) return;
    sfxActive[name] = true;
    try{
      a.muted = false;
      a.volume = vol;
      a.currentTime = 0;
      a.onended = () => { sfxActive[name] = false; };
      const pr = a.play();
      if(pr && typeof pr.catch === 'function'){
        pr.catch(() => { sfxActive[name] = false; });
      }
    }catch{
      sfxActive[name] = false;
    }
  }

  function stopAllMagicSfx(){
    Object.keys(magicSfx).forEach(k => {
      sfxActive[k] = false;
      const a = magicSfx[k];
      if(!a) return;
      try{ a.pause(); a.currentTime = 0; }catch{}
    });
  }

  function unlockAudioInClickGesture(startOpeningNow){
    audioUnlockGen++;
    ensureAudioContext();
    if(muted) return;
    if(startOpeningNow){
      playMagicSfx('opening', 0.94);
    } else {
      primeMediaInGesture(magicSfx.opening, 0.94, () => sfxActive.opening, false);
    }
    primeMediaInGesture(magicSfx.door, 0.42, () => sfxActive.door, false);
    primeMediaInGesture(magicSfx.heartbeat, 0.68, () => sfxActive.heartbeat, false);
    primeMediaInGesture(audios.welcome, 1, () => welcomeActive, false);
    // 在用户点击手势内预解锁全部 V4 真人彩蛋音轨（保持静音待命，确保 iOS Safari 与微信后续异步播声 100% 穿透）
    Object.entries(v4Voices).forEach(([k, a]) => {
      primeMediaInGesture(a, 1, () => activeV4Key === k, true);
    });
    preloadV4AudioBuffers();
  }

  function updateVoiceToggleUI(){
    if(voiceToggleLabel) voiceToggleLabel.textContent = muted ? '已静音' : '原声开';
  }

  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyText(val, label){
    const shortMsg = val.length > 36 ? `${label}已复制，可直接去微信粘贴发送` : `${label}已复制：${val}`;
    try{
      await navigator.clipboard.writeText(val);
      showToast(shortMsg);
    }catch{
      const ta = document.createElement('textarea');
      ta.value = val;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try{ document.execCommand('copy'); showToast(shortMsg); }
      catch{ showToast(label); }
      ta.remove();
    }
  }

  const musicAudio = new Audio();
  musicAudio.preload = 'none';
  let musicPlaying = false;
  let currentTrackIdx = 0;

  let lastMusicPausedAt = 0;
  let lastMusicDuration = 0;

  function pauseMusic(isUserPause){
    const wasPlaying = Boolean(musicAudio && !musicAudio.paused);
    const playedSec = musicAudio ? (musicAudio.currentTime || 0) : 0;
    const totalSec = musicAudio ? (musicAudio.duration || 0) : 0;
    if(wasPlaying){
      try{ musicAudio.pause(); }catch{}
    }
    musicPlaying = false;
    updateMusicUI();
    if(isUserPause && wasPlaying && playedSec >= 4 && (!totalSec || playedSec / totalSec < 0.85)){
      lastMusicPausedAt = playedSec;
      lastMusicDuration = totalSec;
      scheduleAmbientVoice(() => {
        if(!musicPlaying){
          const key = v4Played.has('switch') ? 'disappoint' : 'switch';
          triggerV4Behavior(key, 'cyan', () => pulseCoolSwitchHint());
        }
      }, 1000);
    }
  }

  function clearAmbientTimers(){
    ambientTimers.forEach(clearTimeout);
    ambientTimers = [];
  }

  function scheduleAmbientVoice(fn, delayMs){
    const id = setTimeout(() => {
      ambientTimers = ambientTimers.filter(t => t !== id);
      fn();
    }, delayMs);
    ambientTimers.push(id);
    return id;
  }

  function setHeroineMood(mood){
    if(!rig) return;
    rig.classList.remove('mood-cyan', 'mood-gold', 'mood-dusk');
    if(mood) rig.classList.add('mood-' + mood);
  }

  function stopV4Voices(){
    activeV4Key = null;
    Object.values(v4Voices).forEach(a => {
      if(!a) return;
      try{ a.pause(); a.currentTime = 0; a.muted = true; }catch{}
    });
    if(activeBufferSource){
      try{ activeBufferSource.stop(); }catch{}
      activeBufferSource = null;
    }
  }

  function isTheaterVideoPlaying(){
    const modal = document.getElementById('modal-theater');
    if(!modal || !modal.classList.contains('open')) return false;
    const v = modal.querySelector('video');
    return Boolean(v && !v.paused && !v.ended);
  }

  function isAnyVoiceOrMediaPlaying(){
    if(musicPlaying || welcomeActive || activeV4Key || activeBufferSource || isTheaterVideoPlaying()) return true;
    const domPlaying = Object.values(audios).some(a => a && !a.paused && !a.ended);
    const v4Playing = Object.values(v4Voices).some(a => a && !a.paused && !a.ended && !a.muted);
    return domPlaying || v4Playing;
  }

  function stopVoiceCueWatcher(){
    if(voiceCueRaf){
      cancelAnimationFrame(voiceCueRaf);
      voiceCueRaf = 0;
    }
  }

  function clearTimers(){
    timers.forEach(clearTimeout);
    timers = [];
    clearAmbientTimers();
    stopVoiceCueWatcher();
  }

  function stopAllAudio(){
    welcomeActive = false;
    stopVoiceCueWatcher();
    clearAmbientTimers();
    Object.values(audios).forEach(a => {
      if(!a) return;
      try{ a.pause(); a.currentTime = 0; }catch{}
    });
    stopV4Voices();
    stopAllMagicSfx();
    rig.classList.remove('speaking');
    setHeroineMood(null);
    closeup.classList.remove('speaking');
  }

  function syncSpeakingClass(isSpeaking){
    if(!isSpeaking){
      closeup.classList.remove('speaking');
      rig.classList.remove('speaking');
      return;
    }
    if(activeVoiceTarget === 'closeup'){
      closeup.classList.add('speaking');
      rig.classList.remove('speaking');
    } else if(activeVoiceTarget === 'both'){
      closeup.classList.add('speaking');
      rig.classList.add('speaking');
    } else {
      closeup.classList.remove('speaking');
      rig.classList.add('speaking');
    }
  }

  // 从大贴脸退回全身时无缝交棒声波光晕，绝不停止或重播 aud-welcome！
  function handoffSpeakingToRig(keepCloseupBriefly){
    const w = audios.welcome;
    const stillPlaying = Boolean(w && !w.paused && !w.ended && !muted);
    activeVoiceTarget = keepCloseupBriefly ? 'both' : 'rig';
    if(stillPlaying || welcomeActive){
      syncSpeakingClass(true);
    } else {
      closeup.classList.remove('speaking');
    }
  }

  function playVoice(key, onCloseup, mood){
    pauseMusic(false);
    // 停止其他语音避免串音，但绝不改变全局 muted 状态
    Object.entries(audios).forEach(([k, a]) => {
      if(!a) return;
      if(k !== key || !a.paused){
        try{ a.pause(); a.currentTime = 0; }catch{}
      }
    });
    stopV4Voices();
    if(key !== 'welcome'){
      welcomeActive = false;
      stopVoiceCueWatcher();
      stopAllMagicSfx();
    }
    rig.classList.remove('speaking');
    closeup.classList.remove('speaking');
    setHeroineMood(null);
    if(muted) return;
    const a = audios[key];
    if(!a) return;
    activeVoiceTarget = onCloseup ? 'closeup' : 'rig';
    if(key === 'welcome') welcomeActive = true;
    a.muted = false;
    a.volume = 1;
    a.onended = () => {
      if(key === 'welcome') welcomeActive = false;
      syncSpeakingClass(false);
      setHeroineMood(null);
    };
    const pr = a.play();
    if(pr && typeof pr.then === 'function'){
      pr.then(() => {
        setHeroineMood(mood || 'cyan');
        syncSpeakingClass(true);
        pendingVoiceKey = null;
        voiceUnlockPill.hidden = true;
      }).catch(() => {
        if(key === 'welcome') welcomeActive = false;
        pendingVoiceKey = key;
        pendingOnCloseup = onCloseup;
        voiceUnlockPill.hidden = false;
      });
    } else {
      setHeroineMood(mood || 'cyan');
      syncSpeakingClass(true);
    }
  }

  // V4 真人母带彩蛋播放器（优先 HTMLAudioElement 穿透 iPhone 静音拨片，异常时自动降级 Web Audio 缓冲）
  function playV4Voice(key, mood, isUserTriggered){
    if(muted) return false;
    const a = v4Voices[key];
    if(!a) return false;
    if(isUserTriggered){
      pauseMusic(false);
      stopAllAudio();
    } else if(isAnyVoiceOrMediaPlaying()){
      return false;
    }

    const onFinish = () => {
      if(activeV4Key === key) activeV4Key = null;
      a.muted = true;
      rig.classList.remove('speaking');
      setHeroineMood(null);
    };

    activeVoiceTarget = 'rig';
    activeV4Key = key;
    a.muted = false;
    a.volume = 1;
    try{ a.currentTime = 0; }catch{}
    a.onended = onFinish;

    const tryWebAudioFallback = () => {
      const ctx = ensureAudioContext();
      const buf = v4Buffers[key];
      if(!ctx || ctx.state !== 'running' || !buf){
        onFinish();
        return;
      }
      try{
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        activeBufferSource = src;
        setHeroineMood(mood || 'cyan');
        syncSpeakingClass(true);
        src.onended = () => {
          if(activeBufferSource === src) activeBufferSource = null;
          onFinish();
        };
        src.start(0);
      }catch{
        onFinish();
      }
    };

    const pr = a.play();
    if(pr && typeof pr.then === 'function'){
      pr.then(() => {
        setHeroineMood(mood || 'cyan');
        syncSpeakingClass(true);
      }).catch(() => {
        tryWebAudioFallback();
      });
    } else {
      setHeroineMood(mood || 'cyan');
      syncSpeakingClass(true);
    }
    return true;
  }

  function triggerV4Behavior(key, mood, visualCb){
    if(muted) return false;
    if(!document.body.classList.contains('stage-settled')) return false;
    if(magicGate && !magicGate.hidden) return false;
    if(settledAtTs && Date.now() - settledAtTs < 3500) return false;
    if(v4Played.has(key)) return false;
    if(lastAmbientVoiceTs && Date.now() - lastAmbientVoiceTs < V4_CUES.ambientCooldownMs) return false;
    if(isAnyVoiceOrMediaPlaying()) return false;

    const ok = playV4Voice(key, mood, false);
    if(ok){
      v4Played.add(key);
      lastAmbientVoiceTs = Date.now();
      if(typeof visualCb === 'function') visualCb();
    }
    return ok;
  }

  function pulseCoolSwitchHint(){
    const targets = [
      document.getElementById('audience-switch'),
      document.getElementById('drama-filter-chips'),
    ].filter(Boolean);
    targets.forEach(el => {
      el.classList.remove('v4-cool-pulse');
      void el.offsetWidth;
      el.classList.add('v4-cool-pulse');
      setTimeout(() => el.classList.remove('v4-cool-pulse'), 1250);
    });
  }

  function pulseGoldContactSheen(){
    const targets = [
      document.getElementById('btn-submit-inquiry'),
      document.getElementById('btn-hero-inquiry'),
      ...Array.from(document.querySelectorAll('#sec-contact [data-copy-wechat]')),
    ].filter(Boolean);
    targets.forEach(el => {
      el.classList.remove('v4-gold-sheen');
      void el.offsetWidth;
      el.classList.add('v4-gold-sheen');
      setTimeout(() => el.classList.remove('v4-gold-sheen'), 1550);
    });
  }

  function unlockPendingVoice(){
    if(pendingVoiceKey && !muted){
      const k = pendingVoiceKey;
      const c = pendingOnCloseup && closeup.classList.contains('show');
      pendingVoiceKey = null;
      voiceUnlockPill.hidden = true;
      playVoice(k, c);
    }
  }
  voiceUnlockPill.addEventListener('click', (e) => {
    e.stopPropagation();
    ensureAudioContext();
    unlockPendingVoice();
  });
  document.addEventListener('pointerdown', unlockPendingVoice, { passive: true });

  heroineVideo.addEventListener('error', () => rig.classList.add('use-poster'));

  // =========================================================
  // 1. 渲染 V5 极简个人简介 + 五大核心展馆直达架构（零硬编码）
  // =========================================================
  document.getElementById('hero-headline').textContent = DATA.owner.heroHeadline;
  document.getElementById('hero-lead').textContent = DATA.owner.heroLead;
  const subLeadEl = document.getElementById('hero-sublead');
  if(subLeadEl && DATA.owner.heroSubLead) subLeadEl.textContent = DATA.owner.heroSubLead;

  const skillsRow = document.getElementById('profile-skills-row');
  if(skillsRow && Array.isArray(DATA.owner.skillTags)){
    DATA.owner.skillTags.forEach(tag => {
      const sp = document.createElement('span');
      sp.textContent = tag;
      skillsRow.appendChild(sp);
    });
  }

  const btnPlayIntro = document.getElementById('btn-play-intro-voice');
  if(btnPlayIntro){
    btnPlayIntro.addEventListener('click', () => {
      playCrystalTick('chip');
      rig.classList.add('reacting');
      playVoice('welcome', false, 'cyan');
      setTimeout(() => rig.classList.remove('reacting'), 950);
    });
  }

  const btnLoraVoice = document.getElementById('btn-lora-voice');
  if(btnLoraVoice){
    btnLoraVoice.addEventListener('click', () => {
      playCrystalTick('chip');
      rig.classList.add('reacting');
      playVoice('tech', false, 'cyan');
      setTimeout(() => rig.classList.remove('reacting'), 950);
    });
  }

  // 顶部极简分馆导航 + 兼容受众视角链接
  const audienceWrap = document.getElementById('audience-switch');
  const bannerEl = document.getElementById('audience-banner');
  const hubTabs = DATA.hubTabs || [];
  const pavilionOrder = ['home', 'compare', 'drama', 'lora', 'cases', 'music'];
  let activePavilion = 'home';

  hubTabs.forEach((tab, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cyber-chip' + (idx === 0 ? ' active' : '');
    b.dataset.pavilion = tab.id;
    if(tab.roleAlias) b.dataset.role = tab.roleAlias;
    b.textContent = tab.navLabel;
    b.addEventListener('click', () => {
      playCrystalTick('chip');
      switchPavilion(tab.id, { speak: tab.id === 'lora' || tab.id === 'cases', scrollTop: true });
    });
    audienceWrap.appendChild(b);
  });

  // 额外提供「全部总览」快捷切换胶囊
  const allChip = document.createElement('button');
  allChip.type = 'button';
  allChip.className = 'cyber-chip';
  allChip.dataset.pavilion = 'all';
  allChip.textContent = '总览';
  allChip.addEventListener('click', () => {
    playCrystalTick('chip');
    switchPavilion('all', { speak: false, scrollTop: true });
  });
  audienceWrap.appendChild(allChip);

  // 首屏五大核心展馆直达卡片
  const hubPortalGrid = document.getElementById('hub-portal-grid');
  if(hubPortalGrid){
    hubTabs.filter(t => t.cardTitle).forEach(tab => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'hub-card';
      card.dataset.goPavilion = tab.id;
      card.innerHTML = `
        <span class="hub-card-code">${tab.cardCode}</span>
        <h3>${tab.cardTitle}</h3>
        <p>${tab.cardDesc}</p>
        <div class="hub-card-foot"><span>${tab.cardCount}</span><em>进入专馆 →</em></div>
      `;
      card.addEventListener('click', () => {
        playCrystalTick('cta');
        switchPavilion(tab.id, { speak: tab.id === 'lora', scrollTop: true });
      });
      hubPortalGrid.appendChild(card);
    });
  }

  const pavilionPager = document.getElementById('pavilion-pager');
  const btnPagerHome = document.getElementById('btn-pager-home');
  const btnPagerNext = document.getElementById('btn-pager-next');
  const btnViewAllMode = document.getElementById('btn-view-all-mode');
  const btnJumpDramaPav = document.getElementById('btn-jump-drama-pavilion');

  function switchPavilion(pavId, opts){
    const o = opts || {};
    const validIds = new Set(['home', 'compare', 'drama', 'lora', 'cases', 'music', 'all']);
    const targetId = validIds.has(pavId) ? pavId : 'home';
    activePavilion = targetId;

    audienceWrap.querySelectorAll('.cyber-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.pavilion === targetId);
    });

    const tabMeta = hubTabs.find(t => t.id === targetId);
    if(bannerEl){
      bannerEl.textContent = targetId === 'all'
        ? '全站全景总览 · 全部作品与系统一人独立完成'
        : (tabMeta ? tabMeta.banner : DATA.audiences[0].banner);
    }

    const sections = document.querySelectorAll('#exhibition-space > .exhibit-section[data-pavilion]');
    const forceShowAll = params.get('stage') === 'main' || targetId === 'all';
    sections.forEach(sec => {
      const p = sec.dataset.pavilion;
      const show = forceShowAll
        ? true
        : (p === targetId || (p === 'contact' && targetId === 'home'));
      sec.classList.toggle('pavilion-hidden', !show);
    });
    if(params.get('stage') === 'main' && targetId !== 'all' && targetId !== 'home'){
      const anchorMap = { compare: 'sec-craft', drama: 'sec-drama', lora: 'sec-lora', cases: 'sec-brand', music: 'sec-music' };
      const anchor = document.getElementById(anchorMap[targetId]);
      if(anchor) anchor.scrollIntoView({ behavior: 'instant', block: 'start' });
    }

    if(pavilionPager){
      const showPager = targetId !== 'home' && targetId !== 'all';
      pavilionPager.hidden = !showPager;
      if(showPager && btnPagerNext){
        const curIdx = pavilionOrder.indexOf(targetId);
        const nextId = pavilionOrder[(curIdx + 1) % pavilionOrder.length] || 'home';
        const nextMeta = hubTabs.find(t => t.id === nextId);
        btnPagerNext.dataset.nextPav = nextId;
        btnPagerNext.textContent = nextId === 'home' ? '回到个人简介 →' : `下一馆：${nextMeta ? nextMeta.navLabel : ''} →`;
      }
    }

    if(targetId === 'compare') nudgeSliderHint();

    if(o.updateHash !== false && history.replaceState){
      try{
        const cleanUrl = location.pathname + location.search + (targetId === 'home' ? '' : '#' + targetId);
        history.replaceState(null, '', cleanUrl);
      }catch{}
    }

    if(o.scrollTop){
      const exTop = innerWidth <= 960
        ? Math.max(0, document.getElementById('exhibition-space').offsetTop - 8)
        : 0;
      scrollTo({ top: exTop, behavior: 'smooth' });
    }

    if(o.speak && tabMeta && tabMeta.voice){
      rig.classList.add('reacting');
      playVoice(tabMeta.voice, false, tabMeta.id === 'cases' ? 'gold' : 'cyan');
      setTimeout(() => rig.classList.remove('reacting'), 950);
    }
  }

  if(btnPagerHome){
    btnPagerHome.addEventListener('click', () => {
      playCrystalTick('chip');
      switchPavilion('home', { speak: false, scrollTop: true });
    });
  }
  if(btnPagerNext){
    btnPagerNext.addEventListener('click', () => {
      playCrystalTick('chip');
      switchPavilion(btnPagerNext.dataset.nextPav || 'home', { speak: false, scrollTop: true });
    });
  }
  if(btnViewAllMode){
    btnViewAllMode.addEventListener('click', () => {
      playCrystalTick('chip');
      switchPavilion('all', { speak: false, scrollTop: false });
    });
  }
  if(btnJumpDramaPav){
    btnJumpDramaPav.addEventListener('click', () => {
      playCrystalTick('chip');
      switchPavilion('drama', { speak: false, scrollTop: true });
    });
  }

  function activateAudience(roleId, shouldSpeak){
    const roleToPav = { all: 'home', drama: 'drama', brand: 'cases', tech: 'lora', compare: 'compare', music: 'music' };
    const pav = roleToPav[roleId] || 'home';
    switchPavilion(pav, { speak: Boolean(shouldSpeak), scrollTop: pav !== 'home' });
  }

  // 4 项真实硬实力信任锚点
  const trustGrid = document.getElementById('trust-grid');
  DATA.trustAnchors.forEach(item => {
    const card = document.createElement('div');
    card.className = 'trust-card';
    card.innerHTML = `<strong>${item.value}</strong><span>${item.label}</span><small>${item.sub}</small>`;
    trustGrid.appendChild(card);
  });

  // V5 分类型「分镜图 & 人物定妆照」逐帧左右对比框 + 4 宫格切图
  const compareGroupTabs = document.getElementById('compare-group-tabs');
  const compareGroupSummary = document.getElementById('compare-group-summary');
  const sliceChipsWrap = document.getElementById('slice-preset-chips');
  const compareQuadGrid = document.getElementById('compare-quad-grid');
  const imgBefore = document.getElementById('img-before');
  const imgAfter = document.getElementById('img-after');
  const badgeLeft = document.getElementById('badge-left');
  const badgeRight = document.getElementById('badge-right');
  const sliderNote = document.getElementById('slider-note');
  const compareGroups = DATA.compareGroups || [];
  let activeCompareGroupIdx = 0;
  let activeCompareItemIdx = 0;

  function applyComparePair(p){
    if(!p) return;
    imgBefore.src = p.beforeImg;
    imgAfter.src = p.afterImg;
    imgBefore.style.objectPosition = p.beforePos || '50% 45%';
    imgAfter.style.objectPosition = p.afterPos || '50% 25%';
    badgeLeft.textContent = p.beforeTag;
    badgeRight.textContent = p.afterTag;
    sliderNote.textContent = p.note;
    const ac = document.getElementById('after-clip');
    const sl = document.getElementById('slider-line');
    const sk = document.getElementById('slider-knob');
    const sp = document.getElementById('slider-pct');
    if(ac) ac.style.clipPath = 'inset(0 0 0 50.0%)';
    if(sl) sl.style.left = '50.0%';
    if(sk) sk.style.left = '50.0%';
    if(sp) sp.textContent = '50%';
  }

  function selectCompareItem(itemIdx){
    const grp = compareGroups[activeCompareGroupIdx];
    if(!grp || !grp.items.length) return;
    const idx = Math.max(0, Math.min(grp.items.length - 1, itemIdx));
    activeCompareItemIdx = idx;
    sliceChipsWrap.querySelectorAll('.cyber-chip').forEach((c, i) => c.classList.toggle('active', i === idx));
    if(compareQuadGrid){
      compareQuadGrid.querySelectorAll('.quad-tile').forEach((t, i) => t.classList.toggle('active', i === idx));
    }
    applyComparePair(grp.items[idx]);
  }

  function selectCompareGroup(groupIdx){
    const idx = Math.max(0, Math.min(compareGroups.length - 1, groupIdx));
    activeCompareGroupIdx = idx;
    const grp = compareGroups[idx];
    if(!grp) return;
    if(compareGroupTabs){
      compareGroupTabs.querySelectorAll('.cyber-chip').forEach((c, i) => c.classList.toggle('active', i === idx));
    }
    if(compareGroupSummary) compareGroupSummary.textContent = grp.summary;

    sliceChipsWrap.innerHTML = '';
    grp.items.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cyber-chip' + (i === 0 ? ' active' : '');
      b.textContent = item.label;
      b.addEventListener('click', () => {
        playCrystalTick('chip');
        selectCompareItem(i);
      });
      sliceChipsWrap.appendChild(b);
    });

    if(compareQuadGrid){
      compareQuadGrid.innerHTML = '';
      grp.items.forEach((item, i) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'quad-tile' + (i === 0 ? ' active' : '');
        tile.innerHTML = `
          <div class="quad-split">
            <img src="${item.beforeImg}" alt="${item.beforeTag}" style="object-position:${item.beforePos || '50% 40%'}">
            <img src="${item.afterImg}" alt="${item.afterTag}" style="object-position:${item.afterPos || '50% 30%'}">
          </div>
          <span class="quad-label">${item.label}</span>
        `;
        tile.addEventListener('click', () => {
          playCrystalTick('chip');
          selectCompareItem(i);
        });
        compareQuadGrid.appendChild(tile);
      });
    }
    selectCompareItem(0);
  }

  function selectSlicePreset(index){
    selectCompareGroup(index);
  }

  if(compareGroupTabs && compareGroups.length){
    compareGroups.forEach((g, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cyber-chip' + (idx === 0 ? ' active' : '');
      b.textContent = g.label;
      b.addEventListener('click', () => {
        playCrystalTick('chip');
        selectCompareGroup(idx);
      });
      compareGroupTabs.appendChild(b);
    });
    selectCompareGroup(0);
  }

  // LoRA 展板
  document.getElementById('lora-summary').textContent = DATA.loraShowcase.summary;
  const loraGrid = document.getElementById('lora-grid');
  DATA.loraShowcase.models.forEach(m => {
    const d = document.createElement('div');
    d.className = 'lora-item';
    d.innerHTML = `<span>${m.tag}</span><strong>${m.name}</strong><small>${m.role}</small>`;
    loraGrid.appendChild(d);
  });

  // 渲染作品卡片通用函数（支持竖屏手机高定展台与自定义焦点位置）
  function renderWorks(containerId, list, defaultService){
    const wrap = document.getElementById(containerId);
    wrap.innerHTML = '';
    list.forEach(work => {
      const card = document.createElement('article');
      card.className = 'work-card';
      const isPhoneStage = work.thumbStyle && work.thumbStyle.includes('phone-stage');
      const posStyle = work.thumbPos ? ` style="object-position:${work.thumbPos}"` : '';
      const thumbInner = isPhoneStage
        ? `<div class="phone-bezel"><img src="${work.poster}" alt="${work.title}" loading="lazy"></div>`
        : `<img src="${work.poster}" alt="${work.title}" loading="lazy"${posStyle}>`;
      card.innerHTML = `
        <div class="work-thumb ${work.thumbStyle || ''}">
          ${thumbInner}
          <span class="work-badge">${work.badge}</span>
          <span class="play-badge">${work.mediaType === 'video' ? '▶' : '⊕'}</span>
        </div>
        <div class="work-body">
          <h3>${work.title}</h3>
          <p>${work.subtitle}</p>
          <div class="work-tags">${work.tags.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
      `;
      card.addEventListener('click', () => openTheater(work, defaultService));
      wrap.appendChild(card);
    });
  }

  // 漫剧分类策展切换（默认精选 6 部，一键切换全部 9 部）
  const dramaFilterWrap = document.getElementById('drama-filter-chips');
  function selectDramaTab(tabId){
    dramaFilterWrap.querySelectorAll('.cyber-chip').forEach(c => c.classList.toggle('active', c.dataset.tab === tabId));
    const filtered = tabId === 'all'
      ? DATA.dramaWorks
      : DATA.dramaWorks.filter(w => Array.isArray(w.categories) && w.categories.includes(tabId));
    renderWorks('drama-grid', filtered, 'AI 漫剧 / 悬疑短剧与原创剧本');
  }
  DATA.dramaTabs.forEach((t, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cyber-chip' + (idx === 0 ? ' active' : '');
    b.dataset.tab = t.id;
    b.textContent = t.label;
    b.addEventListener('click', () => selectDramaTab(t.id));
    dramaFilterWrap.appendChild(b);
  });
  selectDramaTab('featured');

  renderWorks('brand-grid', DATA.brandWorks, '黄金珠宝 / 品牌高奢商业宣传片');
  renderWorks('tech-grid', DATA.techWorks, '24h 云端自动运营 / 爬虫与数据管理台');
  const commissionedDrama = DATA.dramaWorks.filter(w =>
    ['chuyuanhou-ep1-full', 'suspense-trailer-2042', 'cyber-mech-visual'].includes(w.id)
  );
  if(document.getElementById('commissioned-drama-grid')){
    renderWorks('commissioned-drama-grid', commissionedDrama, 'AI 漫剧 / 悬疑短剧与原创剧本');
  }

  // 全栈大模型与工程武器库矩阵（3 栏高定玻璃卡片）
  const arsenalWrap = document.getElementById('model-arsenal');
  if(arsenalWrap && DATA.modelArsenal){
    DATA.modelArsenal.forEach(a => {
      const c = document.createElement('div');
      c.className = 'arsenal-card';
      c.innerHTML = `
        <span class="arsenal-code">${a.code}</span>
        <h4>${a.title}</h4>
        <div class="arsenal-tags">${a.tools.map(t => `<span>${t}</span>`).join('')}</div>
        <p class="arsenal-roi">${a.roi}</p>
      `;
      arsenalWrap.appendChild(c);
    });
  }

  // 24h 云端自动化 × 专业数据台 × 定制 APP 上线 4 大转化支柱（点卡直达意向单）
  const pillarsWrap = document.getElementById('engineering-pillars');
  if(pillarsWrap && DATA.engineeringPillars){
    DATA.engineeringPillars.forEach(p => {
      const c = document.createElement('div');
      c.className = 'pillar-card';
      c.innerHTML = `<span class="pillar-code">${p.code}</span><h4>${p.title}</h4><p>${p.desc}</p><span class="pillar-cta">咨询同款方案 →</span>`;
      c.addEventListener('click', () => jumpToInquiry(p.service || '定制 APP 上线 / 微信小程序'));
      pillarsWrap.appendChild(c);
    });
  }

  // 导演分镜语言 × 本地实操提示词 × 原创剧本双屏室（《守灯人》纯图文，零视频）
  const lab = DATA.directorLab;
  document.getElementById('script-pill').textContent = lab.pill;
  document.getElementById('script-title').textContent = lab.title;
  document.getElementById('script-subtitle').textContent = lab.subtitle;
  const scriptPane = document.getElementById('script-pane-content');
  const sbActiveImg = document.getElementById('sb-active-img');
  const sbActiveCap = document.getElementById('sb-active-cap');
  const sbThumbs = document.getElementById('sb-thumbs');
  const sbFrameBox = document.getElementById('sb-frame-box');
  let activeSbIdx = 0;

  function setStoryboardFrame(idx){
    const f = lab.visualFrames[idx] || lab.visualFrames[0];
    activeSbIdx = idx;
    sbActiveImg.src = f.src;
    sbActiveCap.textContent = f.caption;
    sbThumbs.querySelectorAll('.sb-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
  }

  function setScriptTab(tab){
    document.querySelectorAll('[data-script-tab]').forEach(b => b.classList.toggle('active', b.dataset.scriptTab === tab));
    scriptPane.scrollTop = 0;
    if(tab === 'lens'){
      scriptPane.innerHTML = lab.lensBreakdown.map((item, i) => `
        <div class="lens-card${i === 0 ? ' active' : ''}" data-lens-idx="${i}">
          <span class="lens-code">${item.code}</span>
          <strong>${item.title}</strong>
          <p>${item.language}</p>
          <div class="lens-rule">${item.rule}</div>
        </div>
      `).join('');
      scriptPane.querySelectorAll('.lens-card').forEach(el => {
        el.addEventListener('click', () => {
          const i = Number(el.dataset.lensIdx);
          scriptPane.querySelectorAll('.lens-card').forEach((c, idx) => c.classList.toggle('active', idx === i));
          setStoryboardFrame(i);
        });
      });
      setStoryboardFrame(0);
    } else if(tab === 'prompts'){
      scriptPane.innerHTML =
        `<div class="prompt-formula"><small>工业化导演提示词组装公式（源自本地真实规范）</small><code>${lab.promptFormula}</code></div>` +
        lab.realPrompts.map((p, i) => `
          <div class="prompt-card">
            <div class="prompt-card-head">
              <span>${p.tag}</span>
              <button type="button" class="cyber-btn cyber-btn-ghost cyber-btn-xs" data-copy-prompt="${i}">复制提示词</button>
            </div>
            <p>${p.text}</p>
          </div>
        `).join('');
      scriptPane.querySelectorAll('[data-copy-prompt]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = lab.realPrompts[Number(btn.dataset.copyPrompt)];
          if(p) copyText(p.text, '导演提示词');
        });
      });
    } else if(tab === 'scene'){
      scriptPane.innerHTML = `<div class="script-logline"><strong>${lab.scriptTitle}</strong><br>${lab.logline}</div>` +
        lab.sceneLines.map(l => `<div class="script-line">${l}</div>`).join('');
    } else if(tab === 'echo'){
      scriptPane.innerHTML = `<table class="echo-table"><thead><tr><th>核心物件</th><th>初次埋线</th><th>终局回响</th></tr></thead><tbody>` +
        lab.echoTable.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('') +
        `</tbody></table>`;
    } else {
      scriptPane.innerHTML = lab.archiveList.map(a => `<div class="archive-item"><strong>${a.title}</strong><small>${a.meta}</small></div>`).join('');
    }
  }
  document.querySelectorAll('[data-script-tab]').forEach(btn => {
    btn.addEventListener('click', () => setScriptTab(btn.dataset.scriptTab));
  });

  lab.visualFrames.forEach((f, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sb-thumb' + (idx === 0 ? ' active' : '');
    b.innerHTML = `<img src="${f.src}" alt="${f.caption}">`;
    b.addEventListener('click', () => setStoryboardFrame(idx));
    sbThumbs.appendChild(b);
  });
  setScriptTab('lens');

  // 点击右侧《守灯人》大静帧，打开纯图文高清鉴赏影院（零视频）
  sbFrameBox.addEventListener('click', () => {
    const cur = lab.visualFrames[activeSbIdx] || lab.visualFrames[0];
    openTheater({
      badge: '《守灯人》纯图文静帧档案',
      title: cur.caption,
      poster: cur.src,
      mediaType: 'image',
      mediaSrc: cur.src,
      firstPersonNote: '《守灯人》全部静帧分镜、人物/场景圣经与逐镜提示词均由我一人独立完成（纯图文展示，不含视频）。下方缩略图可自由切换 6 帧高清原图。',
      gallery: lab.visualFrames,
    }, 'AI 漫剧 / 悬疑短剧与原创剧本');
  });

  // 原创歌曲黑胶声波舞台（真实音频在线试听 + 声波同步 + 进度拖拽）
  document.getElementById('music-status').textContent = DATA.musicStage.statusLabel;
  document.getElementById('music-headline').textContent = DATA.musicStage.headline;
  document.getElementById('music-desc').textContent = DATA.musicStage.description;
  const tracksWrap = document.getElementById('music-tracks');
  const mpNow = document.getElementById('mp-now');
  const mpFill = document.getElementById('mp-fill');
  const mpTime = document.getElementById('mp-time');
  const mpSeek = document.getElementById('mp-seek');
  const vinylDisc = document.getElementById('vinyl-disc');
  const vinylToggle = document.getElementById('btn-vinyl-toggle');
  const trackList = DATA.musicStage.tracks || [];

  function fmtSec(sec){
    if(!isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function updateMusicUI(){
    const tr = trackList[currentTrackIdx];
    if(vinylDisc) vinylDisc.classList.toggle('paused', !musicPlaying);
    if(vinylToggle) vinylToggle.textContent = musicPlaying ? '⏸ 暂停试听' : '▶ 播放试听';
    if(mpNow && tr) mpNow.textContent = (musicPlaying ? '正在播放：' : '已就绪：') + tr.title;
    if(tracksWrap){
      tracksWrap.querySelectorAll('.track-row').forEach((row, i) => {
        const active = i === currentTrackIdx && musicPlaying;
        row.classList.toggle('active', active);
        const pill = row.querySelector('.track-pill');
        if(pill) pill.textContent = active ? '⏸ 播放中' : '▶ 试听';
      });
    }
  }

  function playTrack(idx){
    const tr = trackList[idx];
    if(!tr || !musicAudio) return;
    if(currentTrackIdx === idx && musicPlaying){
      pauseMusic(true);
      return;
    }
    stopAllAudio();
    const needLoad = currentTrackIdx !== idx || !musicAudio.src.endsWith(tr.src);
    currentTrackIdx = idx;
    if(needLoad){
      musicAudio.src = tr.src;
      mpFill.style.width = '0%';
      mpTime.textContent = `00:00 / ${tr.duration}`;
    }
    const pr = musicAudio.play();
    musicPlaying = true;
    updateMusicUI();
    if(pr && typeof pr.catch === 'function'){
      pr.catch(() => {
        musicPlaying = false;
        updateMusicUI();
        showToast('请再次轻点曲目开始播放');
      });
    }
  }

  trackList.forEach((tr, idx) => {
    const row = document.createElement('div');
    row.className = 'track-row';
    row.innerHTML = `
      <div><strong>${tr.no} · ${tr.title}</strong><small>${tr.mood}</small></div>
      <div class="track-right">
        <span class="track-dur">${tr.duration}</span>
        <span class="track-pill">▶ 试听</span>
      </div>
    `;
    row.addEventListener('click', () => playTrack(idx));
    tracksWrap.appendChild(row);
  });

  if(vinylToggle){
    vinylToggle.addEventListener('click', () => {
      if(musicPlaying) pauseMusic(true);
      else playTrack(currentTrackIdx);
    });
  }
  if(musicAudio){
    musicAudio.addEventListener('timeupdate', () => {
      const tr = trackList[currentTrackIdx];
      const dur = musicAudio.duration || 0;
      const cur = musicAudio.currentTime || 0;
      if(dur > 0) mpFill.style.width = ((cur / dur) * 100).toFixed(1) + '%';
      mpTime.textContent = `${fmtSec(cur)} / ${dur > 0 ? fmtSec(dur) : (tr ? tr.duration : '00:00')}`;
    });
    musicAudio.addEventListener('ended', () => {
      musicPlaying = false;
      updateMusicUI();
      if(!muted && !v4Played.has('match')){
        scheduleAmbientVoice(() => {
          if(!musicPlaying){
            triggerV4Behavior('match', 'gold');
          }
        }, 800);
      } else {
        const next = (currentTrackIdx + 1) % trackList.length;
        playTrack(next);
      }
    });
  }
  if(mpSeek && musicAudio){
    mpSeek.addEventListener('click', (e) => {
      const rect = mpSeek.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if(musicAudio.duration) musicAudio.currentTime = ratio * musicAudio.duration;
    });
  }
  updateMusicUI();

  document.getElementById('btn-music-voice').addEventListener('click', () => {
    rig.classList.add('reacting');
    playVoice('music', false);
    setTimeout(() => rig.classList.remove('reacting'), 950);
  });

  // 神经链路沙盘节点按钮
  const neuralChips = document.getElementById('neural-chips');
  const neuralDetail = document.getElementById('neural-detail');
  let activeNodeIdx = 0;

  function selectNeuralNode(idx){
    activeNodeIdx = idx;
    const node = DATA.neuralNodes[idx] || DATA.neuralNodes[0];
    neuralChips.querySelectorAll('.cyber-chip').forEach((c, i) => c.classList.toggle('active', i === idx));
    neuralDetail.innerHTML = `<span class="node-code">${node.code}</span><h4>${node.title}</h4><p>${node.body}</p>`;
  }
  DATA.neuralNodes.forEach((n, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cyber-chip' + (idx === 0 ? ' active' : '');
    b.textContent = n.label;
    b.addEventListener('click', () => selectNeuralNode(idx));
    neuralChips.appendChild(b);
  });
  selectNeuralNode(0);

  // 透明 4 步合作流程
  const stepsGrid = document.getElementById('steps-grid');
  DATA.cooperationSteps.forEach(st => {
    const c = document.createElement('div');
    c.className = 'step-card';
    c.innerHTML = `<span class="step-num">STEP ${st.step}</span><h4>${st.title}</h4><p>${st.desc}</p>`;
    stepsGrid.appendChild(c);
  });

  // 30 秒合作方向选择胶囊
  const serviceWrap = document.getElementById('service-chips');
  const serviceInp = document.getElementById('inp-service');
  function setSelectedService(val){
    serviceInp.value = val;
    serviceWrap.querySelectorAll('.cyber-chip').forEach(c => c.classList.toggle('active', c.dataset.service === val));
  }
  DATA.serviceOptions.forEach((opt, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cyber-chip' + (idx === 0 ? ' active' : '');
    b.dataset.service = opt;
    b.textContent = opt;
    b.addEventListener('click', () => setSelectedService(opt));
    serviceWrap.appendChild(b);
  });

  // 手机端：到达底部联系区时自动收起底坞；同时监听合作区 10 秒深度停留触发合作火花彩蛋
  const floatingDock = document.getElementById('floating-dock');
  const secContact = document.getElementById('sec-contact');
  let contactDwellTimer = 0;
  if('IntersectionObserver' in window && secContact){
    const dockObs = new IntersectionObserver((entries) => {
      const visible = entries.some(e => e.isIntersecting);
      if(floatingDock) floatingDock.classList.toggle('dock-hidden', visible);
      if(visible && !formSubmittedFlag && !v4Played.has('collab')){
        clearTimeout(contactDwellTimer);
        contactDwellTimer = setTimeout(() => {
          if(!formSubmittedFlag){
            triggerV4Behavior('collab', 'gold', () => pulseGoldContactSheen());
          }
        }, 10000);
      } else {
        clearTimeout(contactDwellTimer);
        contactDwellTimer = 0;
      }
    }, { threshold: 0.25 });
    dockObs.observe(secContact);
  }

  function jumpToInquiry(serviceName){
    playCrystalTick('cta');
    if(serviceName) setSelectedService(serviceName);
    closeModal('modal-theater');
    closeModal('modal-contact');
    const secC = document.getElementById('sec-contact');
    if(secC && secC.classList.contains('pavilion-hidden')){
      secC.classList.remove('pavilion-hidden');
    }
    secC.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.getElementById('inp-name').focus({ preventScroll: true }), 450);
  }
  document.querySelectorAll('[data-quick-service]').forEach(btn => {
    btn.addEventListener('click', () => jumpToInquiry(btn.dataset.quickService));
  });
  document.getElementById('btn-hero-inquiry').addEventListener('click', () => jumpToInquiry());
  document.getElementById('btn-dock-inquiry').addEventListener('click', () => jumpToInquiry());
  document.getElementById('btn-modal-go-form').addEventListener('click', () => jumpToInquiry());

  // =========================================================
  // 2. 精细切片左右拉杆交互
  // =========================================================
  const sliderStage = document.getElementById('slider-stage');
  const afterClip = document.getElementById('after-clip');
  const sliderLine = document.getElementById('slider-line');
  const sliderKnob = document.getElementById('slider-knob');
  const sliderPct = document.getElementById('slider-pct');
  let dragging = false;
  let sliderUserMoved = false;

  function setSlider(ratio){
    const r = Math.max(0.06, Math.min(0.94, ratio));
    const pct = (r * 100).toFixed(1) + '%';
    afterClip.style.clipPath = `inset(0 0 0 ${pct})`;
    sliderLine.style.left = pct;
    sliderKnob.style.left = pct;
    sliderPct.textContent = Math.round(r * 100) + '%';
  }
  function updateSliderClient(x){
    const rect = sliderStage.getBoundingClientRect();
    setSlider((x - rect.left) / rect.width);
  }
  function finishSliderDrag(){
    if(!dragging) return;
    dragging = false;
    if(sliderUserMoved){
      sliderUserMoved = false;
      scheduleAmbientVoice(() => {
        triggerV4Behavior('detail', 'cyan', () => {
          sliderStage.classList.add('v4-slider-lit');
          setTimeout(() => sliderStage.classList.remove('v4-slider-lit'), 1800);
        });
      }, 1100);
    }
  }
  sliderStage.addEventListener('pointerdown', e => {
    dragging = true;
    sliderUserMoved = true;
    sliderStage.setPointerCapture(e.pointerId);
    updateSliderClient(e.clientX);
  });
  sliderStage.addEventListener('pointermove', e => {
    if(dragging){
      sliderUserMoved = true;
      updateSliderClient(e.clientX);
    }
  });
  sliderStage.addEventListener('pointerup', finishSliderDrag);
  sliderStage.addEventListener('pointercancel', finishSliderDrag);

  function nudgeSliderHint(){
    let t = 0;
    const step = () => {
      if(dragging || t > 1) return;
      t += 0.025;
      setSlider(0.5 + Math.sin(t * Math.PI * 2) * 0.14);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // =========================================================
  // 3. 60fps 全屏深空微尘 + 门禁星尘 + 2.5s 赛博魔法阵 + 黑胶声波 + 神经沙盘
  // =========================================================
  const bgCanvas = document.getElementById('bg-canvas');
  const bgCtx = bgCanvas.getContext('2d');
  const dust = Array.from({length: 72}, () => {
    const roll = Math.random();
    return {
      x: Math.random(), y: Math.random(),
      r: 0.7 + Math.random() * 1.75,
      vx: (Math.random() - .5) * 0.00016,
      vy: -0.00009 - Math.random() * 0.00016,
      c: roll > .48 ? 'rgba(79,242,255,' : (roll > .2 ? 'rgba(157,107,255,' : 'rgba(255,217,138,'),
      a: 0.14 + Math.random() * 0.42
    };
  });
  let exhibitSparkles = [];

  function triggerExhibitionStardust(){
    exhibitSparkles = Array.from({length: 48}, () => ({
      x: 0.34 + Math.random() * 0.64,
      y: 0.18 + Math.random() * 0.82,
      r: 1.0 + Math.random() * 2.1,
      vy: -0.00055 - Math.random() * 0.00085,
      vx: (Math.random() - 0.5) * 0.00022,
      life: 1,
      decay: 0.0042 + Math.random() * 0.0045,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.35,
    }));
  }

  // 方案 A 门禁微光星尘粒子
  let gateRunning = false;
  const gateDust = Array.from({length: 84}, () => {
    const roll = Math.random();
    return {
      x: Math.random(), y: Math.random(),
      r: 0.65 + Math.random() * 1.9,
      vy: -0.00018 - Math.random() * 0.00038,
      vx: (Math.random() - .5) * 0.00014,
      twinkle: Math.random() * Math.PI * 2,
      color: roll > .5 ? '79,242,255' : (roll > .22 ? '157,107,255' : '255,217,138'),
    };
  });

  const warpCanvas = document.getElementById('warp-canvas');
  const wCtx = warpCanvas.getContext('2d');
  let warpRunning = false;
  let warpShowcaseMode = false;
  let warpStart = 0;

  // 2.5s 赛博魔法阵：96 颗上浮荧光星尘 + 14 道极光魔法丝带 + 110 颗星芒棱镜飞溅星屑
  const magicDust = Array.from({length: 96}, () => {
    const roll = Math.random();
    return {
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      r: 0.9 + Math.random() * 2.1,
      speedY: 0.14 + Math.random() * 0.28,
      swirl: (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.8),
      phase: Math.random() * Math.PI * 2,
      rgb: roll > 0.52 ? '79,242,255' : (roll > 0.24 ? '157,107,255' : '255,217,138'),
    };
  });
  const auroraRibbons = Array.from({length: 14}, (_, i) => {
    const palette = ['#4ff2ff', '#9d6bff', '#ffd98a', '#b6fbff'];
    return {
      baseAngle: (i / 14) * Math.PI * 2,
      dir: i % 2 === 0 ? 1 : -1,
      speed: 1.5 + (i % 4) * 0.36,
      width: 1.4 + (i % 3) * 0.9,
      phase: i * 0.48,
      color: palette[i % palette.length],
    };
  });
  const burstShards = Array.from({length: 112}, (_, i) => {
    const roll = Math.random();
    return {
      angle: (i / 112) * Math.PI * 2 + (Math.random() - 0.5) * 0.14,
      speed: 0.45 + Math.random() * 1.45,
      size: 1.2 + Math.random() * 2.8,
      sparkle: Math.random() * Math.PI * 2,
      rgb: roll > 0.5 ? '79,242,255' : (roll > 0.25 ? '255,217,138' : '212,186,255'),
    };
  });

  function resizeCanvases(){
    const dpr = Math.min(devicePixelRatio || 1, 2);
    bgCanvas.width = innerWidth * dpr;
    bgCanvas.height = innerHeight * dpr;
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    warpCanvas.width = innerWidth * dpr;
    warpCanvas.height = innerHeight * dpr;
    wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if(gateCanvas && gateCtx){
      gateCanvas.width = innerWidth * dpr;
      gateCanvas.height = innerHeight * dpr;
      gateCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  resizeCanvases();
  addEventListener('resize', resizeCanvases);

  function drawGateCanvas(ts){
    if(!gateRunning || !gateCtx) return;
    const t = ts * 0.001;
    gateCtx.clearRect(0, 0, innerWidth, innerHeight);
    for(const p of gateDust){
      p.y += p.vy;
      p.x += p.vx + Math.sin(t * 0.7 + p.twinkle) * 0.00008;
      if(p.y < -0.02){ p.y = 1.02; p.x = Math.random(); }
      if(p.x < -0.02) p.x = 1.02;
      if(p.x > 1.02) p.x = -0.02;
      const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.twinkle));
      const px = p.x * innerWidth, py = p.y * innerHeight;
      gateCtx.beginPath();
      gateCtx.arc(px, py, p.r * 2.4, 0, Math.PI * 2);
      gateCtx.fillStyle = `rgba(${p.color},${(alpha * 0.16).toFixed(3)})`;
      gateCtx.fill();
      gateCtx.beginPath();
      gateCtx.arc(px, py, p.r, 0, Math.PI * 2);
      gateCtx.fillStyle = `rgba(${p.color},${alpha.toFixed(3)})`;
      gateCtx.fill();
    }
    requestAnimationFrame(drawGateCanvas);
  }

  function drawBg(){
    bgCtx.clearRect(0, 0, innerWidth, innerHeight);
    for(const p of dust){
      p.x += p.vx; p.y += p.vy;
      if(p.y < -0.02) p.y = 1.02;
      if(p.x < -0.02) p.x = 1.02;
      if(p.x > 1.02) p.x = -0.02;
      bgCtx.beginPath();
      bgCtx.arc(p.x * innerWidth, p.y * innerHeight, p.r, 0, Math.PI * 2);
      bgCtx.fillStyle = p.c + p.a + ')';
      bgCtx.fill();
    }
    if(exhibitSparkles.length){
      for(let i = exhibitSparkles.length - 1; i >= 0; i--){
        const s = exhibitSparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += 0.14;
        s.life -= s.decay;
        if(s.life <= 0){ exhibitSparkles.splice(i, 1); continue; }
        const tw = 0.55 + 0.45 * Math.sin(s.phase);
        const alpha = Math.min(1, s.life * 1.35) * tw;
        const px = s.x * innerWidth, py = s.y * innerHeight;
        bgCtx.beginPath();
        bgCtx.arc(px, py, s.r * 2.6, 0, Math.PI * 2);
        bgCtx.fillStyle = s.gold
          ? `rgba(255,217,138,${(alpha * 0.18).toFixed(3)})`
          : `rgba(79,242,255,${(alpha * 0.18).toFixed(3)})`;
        bgCtx.fill();
        bgCtx.beginPath();
        bgCtx.arc(px, py, s.r, 0, Math.PI * 2);
        bgCtx.fillStyle = s.gold
          ? `rgba(255,232,175,${(alpha * 0.9).toFixed(3)})`
          : `rgba(128,246,255,${(alpha * 0.85).toFixed(3)})`;
        bgCtx.fill();
      }
    }
    requestAnimationFrame(drawBg);
  }
  drawBg();

  function easeOutCubic(x){ return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }
  function easeInOutQuad(x){
    const c = Math.max(0, Math.min(1, x));
    return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
  }

  function drawStarDiamond(ctx, x, y, r, color, alpha){
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.15, -r * 0.15, r, 0);
    ctx.quadraticCurveTo(r * 0.15, r * 0.15, 0, r);
    ctx.quadraticCurveTo(-r * 0.15, r * 0.15, -r, 0);
    ctx.quadraticCurveTo(-r * 0.15, -r * 0.15, 0, -r);
    ctx.fill();
    ctx.restore();
  }

  function drawRegularPolygon(ctx, r, sides, rot){
    ctx.beginPath();
    for(let i = 0; i <= sides; i++){
      const a = rot + (i / sides) * Math.PI * 2;
      const px = Math.cos(a) * r, py = Math.sin(a) * r;
      if(i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  function drawWarp(ts){
    if(!warpRunning) return;
    const rawElapsed = Math.max(0, (ts - warpStart) / 1000);
    // ?stage=opening 验真模式稳定驻留在高能光学机械锁核峰值区间，绝不暗屏
    const elapsed = warpShowcaseMode
      ? 1.08 + Math.sin(rawElapsed * 1.35) * 0.22
      : rawElapsed;

    const w = innerWidth, h = innerHeight;
    const cx = w / 2, cy = h / 2;
    const unit = Math.min(w, h) * 0.42;

    wCtx.globalCompositeOperation = 'source-over';
    wCtx.fillStyle = elapsed > 1.42 ? 'rgba(2,4,11,0.16)' : 'rgba(2,4,11,0.34)';
    wCtx.fillRect(0, 0, w, h);

    // 1) 微米级深空光学矩阵星尘（0.00–1.38s 强涡旋吸入，1.42s 破封迸发）
    const dustFade = elapsed > 1.82 ? Math.max(0, 1 - (elapsed - 1.82) / 0.35) : 1;
    const gather = elapsed > 0.45 ? Math.min(1, (elapsed - 0.45) / 0.93) : 0;
    for(const p of magicDust){
      const lift = ((p.y - elapsed * p.speedY * 0.55 + 3) % 2) - 1;
      const baseX = p.x * w * 0.58;
      const baseY = lift * h * 0.58;
      const pull = 1 - gather * 0.56;
      const ang = p.swirl * elapsed * (0.55 + gather * 1.85);
      const rx = (baseX * Math.cos(ang) - baseY * Math.sin(ang)) * pull;
      const ry = (baseX * Math.sin(ang) + baseY * Math.cos(ang)) * pull;
      const px = cx + rx, py = cy + ry;
      const tw = 0.5 + 0.5 * Math.sin(elapsed * 7.5 + p.phase);
      const alpha = tw * 0.85 * dustFade;
      wCtx.beginPath();
      wCtx.arc(px, py, p.r * 2.1, 0, Math.PI * 2);
      wCtx.fillStyle = `rgba(${p.rgb},${(alpha * 0.2).toFixed(3)})`;
      wCtx.fill();
      wCtx.beginPath();
      wCtx.arc(px, py, p.r, 0, Math.PI * 2);
      wCtx.fillStyle = `rgba(${p.rgb},${alpha.toFixed(3)})`;
      wCtx.fill();
    }

    // 2) 0.00–1.42s：6 层精密 CNC 钛金光学机械锁环 + 6 声机械咔哒精准咬合闪光
    const lockTimes = [0.06, 0.22, 0.38, 0.54, 0.68, 0.80];
    let lockFlash = 0;
    for(const lt of lockTimes){
      const dt = elapsed - lt;
      if(dt >= 0 && dt < 0.14) lockFlash = Math.max(lockFlash, 1 - dt / 0.14);
    }
    const arrayAlpha = elapsed < 1.42
      ? Math.min(1, elapsed / 0.16)
      : Math.max(0, 1 - (elapsed - 1.42) / 0.26);
    if(arrayAlpha > 0.01){
      const unfold = easeOutCubic(elapsed / 0.65);
      const energy = easeInOutQuad((elapsed - 0.48) / 0.90);
      const pinch = (elapsed >= 1.37 && elapsed < 1.42) ? 0.90 : 1.0;
      const spinBoost = 1 + energy * 3.8;
      const scale = (0.38 + unfold * 0.62) * (1 - energy * 0.16) * pinch * (elapsed > 1.42 ? 1 + (elapsed - 1.42) * 2.4 : 1);

      wCtx.save();
      wCtx.translate(cx, cy);
      wCtx.globalCompositeOperation = 'lighter';

      // 外环 1：72 刻度精密经纬标尺环（电光青）
      const r1 = unit * 1.04 * scale;
      wCtx.save();
      wCtx.rotate(elapsed * 0.36 * spinBoost);
      wCtx.strokeStyle = `rgba(79,242,255,${((0.68 + lockFlash * 0.3) * arrayAlpha).toFixed(3)})`;
      wCtx.lineWidth = 1.4;
      wCtx.setLineDash([48, 10, 6, 10]);
      wCtx.beginPath(); wCtx.arc(0, 0, r1, 0, Math.PI * 2); wCtx.stroke();
      wCtx.setLineDash([]);
      wCtx.strokeStyle = `rgba(79,242,255,${(0.34 * arrayAlpha).toFixed(3)})`;
      wCtx.lineWidth = 0.9;
      for(let i = 0; i < 72; i++){
        const a = (i / 72) * Math.PI * 2;
        const inner = i % 6 === 0 ? r1 * 0.90 : (i % 3 === 0 ? r1 * 0.94 : r1 * 0.968);
        wCtx.beginPath();
        wCtx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        wCtx.lineTo(Math.cos(a) * (r1 * 1.015), Math.sin(a) * (r1 * 1.015));
        wCtx.stroke();
      }
      wCtx.restore();

      // 环 2：激光扇区扫描游标
      const scanA = elapsed * 2.8 * spinBoost;
      wCtx.save();
      wCtx.beginPath();
      wCtx.moveTo(0, 0);
      wCtx.arc(0, 0, r1 * 0.92, scanA - 0.55, scanA);
      wCtx.closePath();
      const sg = wCtx.createRadialGradient(0, 0, r1 * 0.12, 0, 0, r1 * 0.92);
      sg.addColorStop(0, `rgba(79,242,255,${(0.05 * arrayAlpha).toFixed(3)})`);
      sg.addColorStop(0.75, `rgba(79,242,255,${((0.18 + lockFlash * 0.14) * arrayAlpha).toFixed(3)})`);
      sg.addColorStop(1, `rgba(255,217,138,${(0.28 * arrayAlpha).toFixed(3)})`);
      wCtx.fillStyle = sg;
      wCtx.fill();
      wCtx.restore();

      // 环 3 & 4：逆向精密六边形钛金准星 + 紫蓝光学齿环
      const r2 = unit * 0.76 * scale;
      wCtx.save();
      wCtx.rotate(-elapsed * 0.78 * spinBoost);
      wCtx.strokeStyle = `rgba(157,107,255,${((0.78 + lockFlash * 0.22) * arrayAlpha).toFixed(3)})`;
      wCtx.lineWidth = 1.7;
      wCtx.setLineDash([30, 8, 4, 8]);
      wCtx.beginPath(); wCtx.arc(0, 0, r2, 0, Math.PI * 2); wCtx.stroke();
      wCtx.setLineDash([]);
      wCtx.strokeStyle = `rgba(79,242,255,${(0.46 * arrayAlpha).toFixed(3)})`;
      wCtx.lineWidth = 1.1;
      drawRegularPolygon(wCtx, r2 * 0.92, 6, 0);
      wCtx.strokeStyle = `rgba(255,217,138,${(0.36 * arrayAlpha).toFixed(3)})`;
      drawRegularPolygon(wCtx, r2 * 0.84, 6, Math.PI / 6);
      for(let i = 0; i < 6; i++){
        const a = (i / 6) * Math.PI * 2;
        const lit = elapsed >= lockTimes[i];
        drawStarDiamond(wCtx, Math.cos(a) * r2 * 0.92, Math.sin(a) * r2 * 0.92, lit ? 7.5 : 4.2, lit ? '#ffd98a' : '#80f4ff', (lit ? 0.96 : 0.45) * arrayAlpha);
      }
      wCtx.restore();

      // 环 5 & 6：内层香槟金高速咬合锁环 + 精密十字光标
      const r3 = unit * 0.46 * scale;
      wCtx.save();
      wCtx.rotate(elapsed * 1.35 * spinBoost);
      wCtx.strokeStyle = `rgba(255,217,138,${((0.92 + lockFlash * 0.08) * arrayAlpha).toFixed(3)})`;
      wCtx.lineWidth = 2.0;
      wCtx.setLineDash([20, 7]);
      wCtx.beginPath(); wCtx.arc(0, 0, r3, 0, Math.PI * 2); wCtx.stroke();
      wCtx.setLineDash([]);
      wCtx.strokeStyle = `rgba(255,244,214,${(0.55 * arrayAlpha).toFixed(3)})`;
      wCtx.lineWidth = 1.1;
      drawRegularPolygon(wCtx, r3 * 0.78, 4, 0);
      drawRegularPolygon(wCtx, r3 * 0.78, 4, Math.PI / 4);
      wCtx.restore();

      wCtx.restore();
    }

    // 3) 0.45–1.42s：高能能量极光丝带涡轮螺旋压缩
    if(elapsed >= 0.42 && elapsed <= 1.56){
      const ribIn = Math.min(1, (elapsed - 0.42) / 0.22);
      const ribOut = elapsed > 1.39 ? Math.max(0, 1 - (elapsed - 1.39) / 0.16) : 1;
      const ribAlpha = ribIn * ribOut;
      const progress = Math.min(1, Math.max(0, (elapsed - 0.45) / 0.93));

      wCtx.save();
      wCtx.globalCompositeOperation = 'lighter';
      for(const rb of auroraRibbons){
        const headR = Math.max(6, unit * (1.78 - progress * 1.66));
        const tailR = headR + unit * (0.76 - progress * 0.22);
        const steps = 20;
        wCtx.beginPath();
        for(let s = 0; s <= steps; s++){
          const f = s / steps;
          const r = tailR + (headR - tailR) * f;
          const swirlAngle = rb.baseAngle + rb.dir * (elapsed * rb.speed * 1.35 + f * 1.85 + (1 - r / (unit * 1.8)) * 2.5);
          const wobble = Math.sin(f * Math.PI * 2 + elapsed * 8 + rb.phase) * (6 + (1 - f) * 8);
          const px = cx + Math.cos(swirlAngle) * (r + wobble);
          const py = cy + Math.sin(swirlAngle) * (r + wobble);
          if(s === 0) wCtx.moveTo(px, py); else wCtx.lineTo(px, py);
        }
        const headAng = rb.baseAngle + rb.dir * (elapsed * rb.speed * 1.35 + 1.85 + (1 - headR / (unit * 1.8)) * 2.5);
        const hx = cx + Math.cos(headAng) * headR, hy = cy + Math.sin(headAng) * headR;
        const grad = wCtx.createRadialGradient(hx, hy, 2, cx, cy, tailR);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.28, rb.color);
        grad.addColorStop(1, 'rgba(79,242,255,0)');
        wCtx.strokeStyle = grad;
        wCtx.globalAlpha = ribAlpha * 0.86;
        wCtx.lineWidth = rb.width * (1 + progress * 1.15);
        wCtx.lineCap = 'round';
        wCtx.stroke();
      }
      wCtx.restore();
    }

    // 4) 中央高能光核（0.00–1.42s 急速聚能压缩）
    const coreGlow = elapsed < 1.42
      ? 0.32 + easeInOutQuad(elapsed / 1.42) * 1.15 + lockFlash * 0.25
      : Math.max(0, 1.45 - (elapsed - 1.42) * 3.1);
    if(coreGlow > 0.02){
      const coreR = unit * (0.20 + coreGlow * 0.36);
      wCtx.save();
      wCtx.globalCompositeOperation = 'lighter';
      const cg = wCtx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
      cg.addColorStop(0, `rgba(255,255,255,${Math.min(1, coreGlow).toFixed(3)})`);
      cg.addColorStop(0.26, `rgba(255,232,175,${(Math.min(1, coreGlow) * 0.82).toFixed(3)})`);
      cg.addColorStop(0.56, `rgba(79,242,255,${(Math.min(1, coreGlow) * 0.48).toFixed(3)})`);
      cg.addColorStop(0.82, `rgba(157,107,255,${(Math.min(1, coreGlow) * 0.22).toFixed(3)})`);
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      wCtx.fillStyle = cg;
      wCtx.beginPath(); wCtx.arc(cx, cy, coreR, 0, Math.PI * 2); wCtx.fill();
      drawStarDiamond(wCtx, cx, cy, 16 + coreGlow * 30, '#ffffff', Math.min(1, coreGlow));
      wCtx.restore();
    }

    // 5) 1.42s–2.05s（精准对齐 IMAX Bass Drop！）：钻石棱镜光爆 + 3 道高频冲击波 + 112 颗星芒碎片高速迸发
    if(elapsed >= 1.41){
      const bt = Math.min(1, (elapsed - 1.41) / 0.56);
      const bEase = easeOutCubic(bt);
      const fadeOut = Math.max(0, 1 - Math.max(0, bt - 0.28) / 0.72);

      wCtx.save();
      wCtx.globalCompositeOperation = 'lighter';

      const rayLen = Math.hypot(cx, cy) * (0.30 + bEase * 0.98);
      for(let i = 0; i < 12; i++){
        const a = (i / 12) * Math.PI * 2 + bt * 0.16;
        const grad = wCtx.createLinearGradient(cx, cy, cx + Math.cos(a) * rayLen, cy + Math.sin(a) * rayLen);
        grad.addColorStop(0, `rgba(255,255,255,${(0.96 * fadeOut).toFixed(3)})`);
        grad.addColorStop(0.32, i % 2 === 0
          ? `rgba(79,242,255,${(0.68 * fadeOut).toFixed(3)})`
          : `rgba(255,217,138,${(0.64 * fadeOut).toFixed(3)})`);
        grad.addColorStop(0.7, `rgba(157,107,255,${(0.28 * fadeOut).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        wCtx.strokeStyle = grad;
        wCtx.lineWidth = i % 2 === 0 ? 4.8 * fadeOut + 1.1 : 2.8 * fadeOut + 0.7;
        wCtx.beginPath();
        wCtx.moveTo(cx, cy);
        wCtx.lineTo(cx + Math.cos(a) * rayLen, cy + Math.sin(a) * rayLen);
        wCtx.stroke();
      }

      const ringSpecs = [
        { delay: 0.0, color: '79,242,255', width: 4.0 },
        { delay: 0.09, color: '255,217,138', width: 3.0 },
        { delay: 0.18, color: '185,150,255', width: 2.4 },
      ];
      for(const rs of ringSpecs){
        const rt = (bt - rs.delay) / (1 - rs.delay);
        if(rt <= 0 || rt >= 1) continue;
        const rr = easeOutCubic(rt) * Math.hypot(cx, cy) * 1.24;
        const ra = Math.max(0, 1 - rt) * 0.96;
        wCtx.beginPath();
        wCtx.arc(cx, cy, rr, 0, Math.PI * 2);
        wCtx.strokeStyle = `rgba(${rs.color},${ra.toFixed(3)})`;
        wCtx.lineWidth = rs.width * (1 - rt * 0.55);
        wCtx.stroke();
      }

      for(const sh of burstShards){
        const dist = easeOutCubic(bt) * sh.speed * Math.hypot(cx, cy) * 0.98;
        const sx = cx + Math.cos(sh.angle) * dist;
        const sy = cy + Math.sin(sh.angle) * dist;
        const sa = fadeOut * (0.6 + 0.4 * Math.sin(bt * 18 + sh.sparkle));
        drawStarDiamond(wCtx, sx, sy, sh.size * (1.38 - bt * 0.42), `rgb(${sh.rgb})`, sa);
      }

      wCtx.restore();
    }

    requestAnimationFrame(drawWarp);
  }

  // 黑胶声波光环（试听播放时高能脉冲跳动，待机时柔和呼吸光环）
  const vinylCanvas = document.getElementById('vinyl-canvas');
  const vCtx = vinylCanvas.getContext('2d');
  let vPhase = 0;

  function drawVinyl(){
    const rect = vinylCanvas.parentElement.getBoundingClientRect();
    if(rect.width > 0 && rect.height > 0){
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const rw = Math.round(rect.width * dpr), rh = Math.round(rect.height * dpr);
      if(vinylCanvas.width !== rw || vinylCanvas.height !== rh){
        vinylCanvas.width = rw; vinylCanvas.height = rh;
      }
      vCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      vCtx.clearRect(0, 0, rect.width, rect.height);
      const cx = rect.width / 2, cy = rect.height / 2, baseR = 70, bars = 72;
      vPhase += musicPlaying ? 0.095 : 0.02;
      for(let i = 0; i < bars; i++){
        const a = (i / bars) * Math.PI * 2;
        const amp = musicPlaying
          ? (10 + Math.abs(Math.sin(a * 5 + vPhase)) * 18 + Math.abs(Math.cos(a * 8 - vPhase * 1.6)) * 12)
          : (5 + Math.abs(Math.sin(a * 3 + vPhase)) * 6);
        vCtx.beginPath();
        vCtx.moveTo(cx + Math.cos(a) * baseR, cy + Math.sin(a) * baseR);
        vCtx.lineTo(cx + Math.cos(a) * (baseR + amp), cy + Math.sin(a) * (baseR + amp));
        vCtx.lineWidth = 2.1;
        vCtx.lineCap = 'round';
        vCtx.strokeStyle = Math.cos(a) >= 0 ? 'rgba(242,202,125,0.85)' : 'rgba(79,242,255,0.85)';
        vCtx.stroke();
      }
    }
    requestAnimationFrame(drawVinyl);
  }
  drawVinyl();

  // 神经链路发光沙盘
  const nCanvas = document.getElementById('neural-canvas');
  const nCtx = nCanvas.getContext('2d');
  let nTime = 0;
  const graphNodes = [
    {x:.12,y:.50,g:0},{x:.34,y:.22,g:0},{x:.34,y:.78,g:1},
    {x:.56,y:.50,g:2},{x:.76,y:.22,g:2},{x:.76,y:.78,g:3},{x:.90,y:.50,g:3}
  ];
  const graphEdges = [[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6],[1,4],[2,5]];

  nCanvas.addEventListener('click', () => selectNeuralNode((activeNodeIdx + 1) % DATA.neuralNodes.length));

  function drawNeural(){
    const rect = nCanvas.parentElement.getBoundingClientRect();
    if(rect.width > 0 && rect.height > 0){
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const rw = Math.round(rect.width * dpr), rh = Math.round(rect.height * dpr);
      if(nCanvas.width !== rw || nCanvas.height !== rh){
        nCanvas.width = rw; nCanvas.height = rh;
      }
      nCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nCtx.clearRect(0, 0, rect.width, rect.height);
      nTime += 0.018;
      const pts = graphNodes.map(n => ({x: n.x * rect.width, y: n.y * rect.height, g: n.g}));
      graphEdges.forEach(([i, j], idx) => {
        const a = pts[i], b = pts[j], hot = a.g === activeNodeIdx || b.g === activeNodeIdx;
        const mx = (a.x + b.x) / 2;
        nCtx.beginPath();
        nCtx.moveTo(a.x, a.y);
        nCtx.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
        nCtx.lineWidth = hot ? 2.2 : 1.1;
        nCtx.strokeStyle = hot
          ? (activeNodeIdx >= 2 ? 'rgba(255,75,115,0.72)' : 'rgba(79,242,255,0.76)')
          : 'rgba(130,175,230,0.22)';
        nCtx.stroke();
        const t = (nTime * (hot ? 1.1 : 0.55) + idx * 0.17) % 1;
        const inv = 1 - t;
        const px = inv*inv*inv*a.x + 3*inv*inv*t*mx + 3*inv*t*t*mx + t*t*t*b.x;
        const py = inv*inv*inv*a.y + 3*inv*inv*t*a.y + 3*inv*t*t*b.y + t*t*t*b.y;
        nCtx.beginPath();
        nCtx.arc(px, py, hot ? 3.2 : 1.9, 0, Math.PI * 2);
        nCtx.fillStyle = hot ? '#ffffff' : 'rgba(79,242,255,0.65)';
        nCtx.fill();
      });
      pts.forEach(p => {
        const hot = p.g === activeNodeIdx;
        const r = hot ? 8.5 + Math.sin(nTime * 4) * 1.4 : 6;
        nCtx.beginPath();
        nCtx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
        nCtx.fillStyle = hot ? 'rgba(79,242,255,0.22)' : 'rgba(79,242,255,0.08)';
        nCtx.fill();
        nCtx.beginPath();
        nCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
        nCtx.fillStyle = p.g === 3 ? '#ff4f76' : '#5ef3ff';
        nCtx.fill();
      });
    }
    requestAnimationFrame(drawNeural);
  }
  drawNeural();

  // =========================================================
  // 4. V4 导演定剪版：方案 A 星光门禁 → 1.75s 唤醒 → 双开暗黑磨砂琉璃巨门声画推开
  // =========================================================
  function hideV4Doors(){
    if(v4DoorStage){
      v4DoorStage.classList.remove('active', 'ready', 'opening');
    }
    document.body.classList.remove('v4-doors-closed');
  }

  function showMagicGate(){
    clearTimers();
    stopAllAudio();
    warpRunning = false;
    warpShowcaseMode = false;
    intro.classList.remove('active', 'phase-warp', 'phase-burst');
    closeup.classList.remove('show', 'pullback', 'speaking');
    hideV4Doors();
    skipBtn.classList.remove('show');
    if(magicGate){
      magicGate.hidden = false;
      magicGate.classList.remove('awakening', 'dissolving');
      magicGate.classList.add('active');
      gateRunning = true;
      requestAnimationFrame(drawGateCanvas);
    }
  }

  function hideMagicGateImmediate(){
    gateRunning = false;
    if(magicGate){
      magicGate.classList.remove('active', 'awakening', 'dissolving');
      magicGate.hidden = true;
    }
  }

  function spawnGateRipple(x, y){
    if(!gateRippleLayer) return;
    gateRippleLayer.innerHTML = '';
    const r1 = document.createElement('span');
    r1.className = 'gate-ripple-ring';
    r1.style.left = x + 'px';
    r1.style.top = y + 'px';
    const r2 = document.createElement('span');
    r2.className = 'gate-ripple-ring ring-secondary';
    r2.style.left = x + 'px';
    r2.style.top = y + 'px';
    gateRippleLayer.appendChild(r1);
    gateRippleLayer.appendChild(r2);
    setTimeout(() => { if(gateRippleLayer) gateRippleLayer.innerHTML = ''; }, 820);
  }

  function triggerV4DoorOpen(){
    // 精准卡点（1.45s 同步电影重磅 Bass Drop + 液压破封）：多层精密钛金门疾速阻尼对开 + 展厅景深渐清
    if(v4DoorStage){
      v4DoorStage.classList.add('active', 'ready');
      requestAnimationFrame(() => v4DoorStage.classList.add('opening'));
    }
    if(doorSweepWave){
      doorSweepWave.classList.remove('sweeping');
      void doorSweepWave.offsetWidth;
      doorSweepWave.classList.add('sweeping');
      timers.push(setTimeout(() => doorSweepWave.classList.remove('sweeping'), 1200));
    }
    document.body.classList.remove('v4-doors-closed');
    document.body.classList.add('v4-doors-open', 'stage-pullback');
    try{ heroineVideo.play(); }catch{}
    triggerExhibitionStardust();

    const headline = document.getElementById('hero-headline');
    if(headline){
      timers.push(setTimeout(() => {
        headline.classList.remove('hero-magic-sheen');
        void headline.offsetWidth;
        headline.classList.add('hero-magic-sheen');
        timers.push(setTimeout(() => headline.classList.remove('hero-magic-sheen'), 1350));
      }, 360));
    }

    timers.push(setTimeout(() => {
      hideV4Doors();
      skipBtn.classList.remove('show');
      document.body.classList.add('stage-settled');
      settledAtTs = Date.now();
      const role = params.get('role');
      if(role && role !== 'all') activateAudience(role, false);
    }, V4_CUES.doorSlideDurationMs));
  }

  function runCinemaSequence(opts){
    const options = opts || {};
    clearTimers();
    if(!options.sfxAlreadyStarted){
      stopAllAudio();
    } else {
      welcomeActive = false;
      Object.values(audios).forEach(a => {
        if(!a) return;
        try{ a.pause(); a.currentTime = 0; }catch{}
      });
      stopV4Voices();
      ['door', 'heartbeat'].forEach(k => {
        sfxActive[k] = false;
        try{ magicSfx[k].pause(); magicSfx[k].currentTime = 0; }catch{}
      });
      rig.classList.remove('speaking');
      setHeroineMood(null);
      closeup.classList.remove('speaking');
    }
    if(!options.keepGateDissolving){
      hideMagicGateImmediate();
    }

    document.body.classList.remove('stage-pullback', 'stage-settled', 'instant-settled', 'v4-doors-open');
    document.body.classList.add('v4-doors-closed');
    closeup.classList.remove('show', 'pullback', 'speaking');
    rig.classList.remove('sovereign-active');
    if(v4DoorStage) v4DoorStage.classList.remove('active', 'ready', 'opening');
    if(doorSweepWave) doorSweepWave.classList.remove('sweeping');
    if(sovereignBridge) sovereignBridge.classList.remove('radiating');
    intro.classList.remove('phase-warp', 'phase-burst', 'phase-impact');
    intro.classList.add('active');
    skipBtn.classList.add('show');

    wCtx.clearRect(0, 0, innerWidth, innerHeight);
    warpShowcaseMode = false;
    warpRunning = true;
    warpStart = performance.now();
    requestAnimationFrame(drawWarp);
    requestAnimationFrame(() => intro.classList.add('phase-warp'));

    if(!options.sfxAlreadyStarted){
      playMagicSfx('opening', 0.94);
    }

    // 0.85s：双开精密钛金门在光核后就位并扫过激光扫描线
    timers.push(setTimeout(() => {
      if(v4DoorStage){
        v4DoorStage.classList.add('active');
        requestAnimationFrame(() => v4DoorStage.classList.add('ready'));
      }
    }, 850));

    // 1.42s：精准卡点电影重磅 Bass Drop！光爆 + 极短微震
    timers.push(setTimeout(() => {
      intro.classList.add('phase-burst', 'phase-impact');
    }, V4_CUES.impactMs));

    // 1.45s：精密多层钛金光门随液压破封声疾速对开
    timers.push(setTimeout(() => {
      triggerV4DoorOpen();
    }, V4_CUES.doorOpenAtMs));

    // 1.78s：光爆画布优雅收净，门后个人简介与动态人物清晰定格
    timers.push(setTimeout(() => {
      warpRunning = false;
      intro.classList.remove('active', 'phase-impact');
    }, V4_CUES.introClearMs));

    // 2.22s：重磅开场音效干脆收净后，零杂音切入开场真声！
    timers.push(setTimeout(() => {
      playVoice('welcome', false, 'cyan');
    }, V4_CUES.voiceStartMs));
  }

  function awakenFromGate(ev){
    if(!magicGate || !magicGate.classList.contains('active') || magicGate.classList.contains('dissolving')) return;
    const x = (ev && typeof ev.clientX === 'number' && ev.clientX > 0) ? ev.clientX : innerWidth / 2;
    const y = (ev && typeof ev.clientY === 'number' && ev.clientY > 0) ? ev.clientY : innerHeight / 2;

    // 关键：同步在 click 事件内解锁 AudioContext + 预解锁 3 支魔法音效 + aud-welcome，并零延迟拉响 opening-magic-sfx.mp3！
    muted = false;
    updateVoiceToggleUI();
    unlockAudioInClickGesture(true);

    spawnGateRipple(x, y);
    magicGate.classList.add('awakening');
    requestAnimationFrame(() => magicGate.classList.add('dissolving'));

    runCinemaSequence({ fromGate: true, sfxAlreadyStarted: true, keepGateDissolving: true });
    setTimeout(() => {
      hideMagicGateImmediate();
    }, 230);
  }

  if(gateTrigger){
    gateTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      awakenFromGate(e);
    });
  }
  if(magicGate){
    magicGate.addEventListener('click', (e) => {
      if(e.target === gateSilentBtn || (gateSilentBtn && gateSilentBtn.contains(e.target))) return;
      awakenFromGate(e);
    });
  }
  if(gateSilentBtn){
    gateSilentBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      muted = true;
      updateVoiceToggleUI();
      magicGate.classList.add('dissolving');
      setTimeout(() => {
        hideMagicGateImmediate();
        jumpToSettled(false);
      }, 220);
    });
  }

  function jumpToSettled(instant){
    clearTimers();
    hideMagicGateImmediate();
    hideV4Doors();
    warpRunning = false;
    warpShowcaseMode = false;
    sfxActive.opening = false;
    try{ magicSfx.opening.pause(); magicSfx.opening.currentTime = 0; }catch{}
    intro.classList.remove('active', 'phase-warp', 'phase-burst');
    closeup.classList.remove('show', 'pullback', 'speaking');
    skipBtn.classList.remove('show');
    document.body.classList.add('instant-settled', 'v4-doors-open', 'stage-pullback', 'stage-settled');
    settledAtTs = Date.now();
    if(!instant){
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.body.classList.remove('instant-settled');
      }));
    }
    handoffSpeakingToRig(false);
    try{ heroineVideo.play(); }catch{}
  }

  skipBtn.addEventListener('click', () => {
    playCrystalTick('chip');
    jumpToSettled(false);
  });
  document.getElementById('btn-replay').addEventListener('click', () => {
    playCrystalTick('cta');
    scrollTo({ top: 0, behavior: 'instant' });
    unlockAudioInClickGesture(true);
    runCinemaSequence({ fromGate: false, sfxAlreadyStarted: true });
  });
  // 隐藏彩蛋：主动轻点动态人物，轮播两段未在自动流程播出的自然真声 + 三色微涟漪
  heroineSpace.addEventListener('click', () => {
    ensureAudioContext();
    if(v4TapRipple){
      v4TapRipple.classList.remove('pulsing');
      void v4TapRipple.offsetWidth;
      v4TapRipple.classList.add('pulsing');
    }
    rig.classList.add('reacting');
    const tapKey = heroineTapCount % 2 === 0 ? 'reality' : 'idea';
    heroineTapCount++;
    playV4Voice(tapKey, 'gold', true);
    setTimeout(() => rig.classList.remove('reacting'), 950);
  });
  voiceToggleBtn.addEventListener('click', () => {
    muted = !muted;
    updateVoiceToggleUI();
    if(muted){
      stopAllAudio();
      voiceUnlockPill.hidden = true;
    } else {
      ensureAudioContext();
      playCrystalTick('chip');
      playVoice('welcome', false, 'cyan');
    }
  });

  // 临别回眸彩蛋（「真的不再看看了吗？」）：桌面鼠标上移近关闭栏 / 手机逛完深区上滑回返 / 切回页面
  function maybeTriggerStayVoice(){
    if(!settledAtTs || Date.now() - settledAtTs < 12000) return;
    triggerV4Behavior('stay', 'dusk');
  }
  document.addEventListener('mouseout', (e) => {
    if(innerWidth <= 960) return;
    if(!e.relatedTarget && e.clientY <= 12){
      maybeTriggerStayVoice();
    }
  });
  let maxScrollRatio = 0;
  let lastScrollY = 0;
  let scrollUpAccum = 0;
  addEventListener('scroll', () => {
    if(!document.body.classList.contains('stage-settled')) return;
    const docH = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const y = window.scrollY || 0;
    const ratio = y / docH;
    if(ratio > maxScrollRatio) maxScrollRatio = ratio;
    const dy = y - lastScrollY;
    lastScrollY = y;
    if(dy < 0 && maxScrollRatio >= 0.62){
      scrollUpAccum += (-dy);
      if(scrollUpAccum >= 180 && !v4Played.has('stay')){
        scrollUpAccum = 0;
        maybeTriggerStayVoice();
      }
    } else if(dy > 20){
      scrollUpAccum = 0;
    }
  }, { passive: true });
  let hiddenSinceTs = 0;
  document.addEventListener('visibilitychange', () => {
    if(document.hidden){
      hiddenSinceTs = Date.now();
    } else if(hiddenSinceTs && Date.now() - hiddenSinceTs >= 5000){
      hiddenSinceTs = 0;
      scheduleAmbientVoice(() => maybeTriggerStayVoice(), 600);
    }
  });

  // 鼠标视线微跟随（桌面端无框活人感）
  addEventListener('mousemove', e => {
    if(innerWidth <= 960 || !document.body.classList.contains('stage-settled')) return;
    const nx = (e.clientX / innerWidth - 0.5) * 2;
    const ny = (e.clientY / innerHeight - 0.5) * 2;
    rig.style.transform = `translate3d(${nx * 8}px, ${ny * 5}px, 0) perspective(1000px) rotateY(${nx * 3.8}deg) rotateX(${-ny * 2.2}deg)`;
  });

  // =========================================================
  // 5. 高清作品影院与联系弹层（含 V4 视频看完/中途关闭行为感知）
  // =========================================================
  let theaterWatch = null;

  function openModal(id){
    const el = document.getElementById(id);
    if(el){ el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); }
  }
  function closeModal(id){
    const el = document.getElementById(id);
    if(!el) return;
    const wasOpen = el.classList.contains('open');
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if(id === 'modal-theater'){
      const v = el.querySelector('video');
      if(v){
        if(theaterWatch){
          theaterWatch.watchedMax = Math.max(theaterWatch.watchedMax, v.currentTime || 0);
          if(isFinite(v.duration) && v.duration > 0) theaterWatch.duration = v.duration;
        }
        try{ v.pause(); }catch{}
      }
      if(wasOpen && theaterWatch){
        const st = theaterWatch;
        theaterWatch = null;
        const completed = st.ended || (st.duration > 0 && st.watchedMax / st.duration >= 0.85);
        if(completed && !st.matchedFired){
          scheduleAmbientVoice(() => triggerV4Behavior('match', 'gold'), 800);
        } else if(!completed && st.watchedMax >= 4 && (!st.duration || st.watchedMax / st.duration < 0.85)){
          scheduleAmbientVoice(() => {
            const key = v4Played.has('switch') ? 'disappoint' : 'switch';
            triggerV4Behavior(key, 'cyan', () => pulseCoolSwitchHint());
          }, 950);
        }
      }
    }
  }

  const thStage = document.getElementById('th-stage');
  const thGallery = document.getElementById('th-gallery');
  const thBadge = document.getElementById('th-badge');
  const thTitle = document.getElementById('th-title');
  const thNote = document.getElementById('th-note');
  const thCta = document.getElementById('th-cta');

  function openTheater(work, serviceName){
    pauseMusic(false);
    stopAllAudio();
    theaterWatch = null;
    thBadge.textContent = work.badge;
    thTitle.textContent = work.title;
    thNote.textContent = work.firstPersonNote;
    thCta.onclick = () => jumpToInquiry(serviceName);

    const renderMedia = (type, src, alt) => {
      if(type === 'video'){
        thStage.innerHTML = `<video src="${src}" poster="${work.poster}" controls autoplay playsinline></video>`;
        const vid = thStage.querySelector('video');
        theaterWatch = { watchedMax: 0, duration: 0, ended: false, matchedFired: false };
        if(vid){
          vid.addEventListener('timeupdate', () => {
            if(!theaterWatch) return;
            theaterWatch.watchedMax = Math.max(theaterWatch.watchedMax, vid.currentTime || 0);
            if(isFinite(vid.duration) && vid.duration > 0) theaterWatch.duration = vid.duration;
          });
          vid.addEventListener('ended', () => {
            if(!theaterWatch) return;
            theaterWatch.ended = true;
            scheduleAmbientVoice(() => {
              if(theaterWatch && theaterWatch.ended && !theaterWatch.matchedFired){
                theaterWatch.matchedFired = true;
                triggerV4Behavior('match', 'gold');
              }
            }, 800);
          });
        }
      } else {
        theaterWatch = null;
        thStage.innerHTML = `<img src="${src}" alt="${alt || work.title}">`;
      }
    };
    renderMedia(work.mediaType, work.mediaSrc, work.title);

    if(work.gallery && work.gallery.length){
      thGallery.hidden = false;
      thGallery.innerHTML = '';
      if(work.mediaType === 'video'){
        const vb = document.createElement('button');
        vb.type = 'button';
        vb.className = 'active';
        vb.title = '回到视频播放';
        vb.innerHTML = `<img src="${work.poster}" alt="主视频">`;
        vb.addEventListener('click', () => {
          thGallery.querySelectorAll('button').forEach(b => b.classList.remove('active'));
          vb.classList.add('active');
          renderMedia('video', work.mediaSrc, work.title);
        });
        thGallery.appendChild(vb);
      }
      work.gallery.forEach((g, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        if(work.mediaType !== 'video' && idx === 0) b.classList.add('active');
        b.title = g.caption;
        b.innerHTML = `<img src="${g.src}" alt="${g.caption}">`;
        b.addEventListener('click', () => {
          thGallery.querySelectorAll('button').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          renderMedia('image', g.src, g.caption);
        });
        thGallery.appendChild(b);
      });
    } else {
      thGallery.hidden = true;
      thGallery.innerHTML = '';
    }
    openModal('modal-theater');
  }

  document.getElementById('btn-top-contact').addEventListener('click', () => {
    playCrystalTick('cta');
    openModal('modal-contact');
    playV4Voice('collab', 'gold', true);
  });
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.close)));
  document.querySelectorAll('.modal-backdrop').forEach(m => {
    m.addEventListener('click', e => { if(e.target === m) closeModal(m.id); });
  });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ closeModal('modal-theater'); closeModal('modal-contact'); }
  });

  document.querySelectorAll('[data-copy-wechat]').forEach(b => {
    b.addEventListener('click', () => copyText(DATA.owner.wechat, '张女士微信号'));
  });
  document.querySelectorAll('[data-copy]').forEach(b => {
    b.addEventListener('click', () => copyText(b.dataset.copy, '联系方式'));
  });

  // =========================================================
  // 6. 三保险永不丢单合作留言表单（零服务器/零休眠数据库）
  // =========================================================
  const form = document.getElementById('inquiry-form');
  const receiptCard = document.getElementById('receipt-card');
  const receiptStatus = document.getElementById('receipt-status');
  const receiptText = document.getElementById('receipt-text');
  const receiptMailto = document.getElementById('btn-receipt-mailto');
  const submitBtn = document.getElementById('btn-submit-inquiry');

  function buildOrderSummary(){
    const service = document.getElementById('inp-service').value.trim();
    const name = document.getElementById('inp-name').value.trim() || '未填称呼';
    const contact = document.getElementById('inp-contact').value.trim();
    const budget = document.getElementById('inp-budget').value;
    const timeline = document.getElementById('inp-timeline').value;
    const message = document.getElementById('inp-message').value.trim() || '希望详聊具体方案与样片。';
    const text = [
      `【张女士个人作品集 · 新合作意向单】`,
      `· 合作方向：${service}`,
      `· 客户称呼：${name}`,
      `· 联系方式：${contact || '未填'}`,
      `· 预算区间：${budget}`,
      `· 期望时间：${timeline}`,
      `· 项目说明：${message}`,
    ].join('\n');
    return { service, name, contact, budget, timeline, message, text };
  }

  function showReceipt(statusMsg, order){
    receiptCard.hidden = false;
    receiptStatus.textContent = statusMsg;
    receiptText.textContent = order.text;
    const subj = encodeURIComponent(`【作品集新商机】${order.service} - ${order.name}`);
    const body = encodeURIComponent(order.text);
    receiptMailto.href = `mailto:${DATA.owner.email}?subject=${subj}&body=${body}`;
  }

  document.getElementById('btn-copy-brief').addEventListener('click', () => {
    const order = buildOrderSummary();
    showReceipt('已为您生成标准化合作需求单，点下方按钮直接复制粘贴发给张女士微信（ZWW010623）：', order);
    copyText(order.text, '合作需求单');
  });

  document.getElementById('btn-receipt-copy').addEventListener('click', () => {
    copyText(receiptText.textContent, '合作需求单（请去微信粘贴发送给 ZWW010623）');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formSubmittedFlag = true;
    clearTimeout(contactDwellTimer);
    const order = buildOrderSummary();
    if(!order.contact){
      showToast('请先填写您的微信号或手机号，方便张女士及时联系您');
      document.getElementById('inp-contact').focus();
      return;
    }

    submitBtn.disabled = true;
    const oldHtml = submitBtn.innerHTML;
    submitBtn.textContent = '正在直投张女士邮箱…';

    try{
      const res = await fetch(`https://formsubmit.co/ajax/${DATA.owner.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `【作品集新商机】${order.service} - ${order.name}`,
          _template: 'table',
          _captcha: 'false',
          合作方向: order.service,
          客户称呼: order.name,
          联系方式: order.contact,
          预算区间: order.budget,
          期望时间: order.timeline,
          项目说明: order.message,
        }),
      });
      if(res.ok){
        showReceipt('✅ 已成功直投张女士商务邮箱（1137382076@qq.com）！您也可以顺手复制下方需求单加微信 ZWW010623 加速对接：', order);
        showToast('留言已发出，张女士会尽快联系您！');
      } else {
        throw new Error('HTTP ' + res.status);
      }
    }catch{
      showReceipt('📋 已生成您的合作需求单！请点击下方一键复制发微信 ZWW010623，或直接点「用本机邮箱发送」，确保 100% 送达张女士：', order);
      showToast('已生成需求单，点一下即可复制发微信');
    }finally{
      submitBtn.disabled = false;
      submitBtn.innerHTML = oldHtml;
    }
  });

  // =========================================================
  // 7. 启动模式（正常访客进入方案 A 星光门禁 → 聚焦「个人简介」首页；自动化验真支持 ?stage=main 全景模式）
  // =========================================================
  updateVoiceToggleUI();
  const stage = params.get('stage');
  const hashPav = (location.hash || '').replace(/^#/, '');
  const initialPav = stage === 'main'
    ? 'all'
    : (['home', 'compare', 'drama', 'lora', 'cases', 'music', 'all'].includes(hashPav) ? hashPav : 'home');
  switchPavilion(initialPav, { speak: false, scrollTop: false, updateHash: false });

  if(stage === 'gate'){
    showMagicGate();
  } else if(stage === 'opening'){
    hideMagicGateImmediate();
    intro.classList.add('active', 'phase-warp');
    warpShowcaseMode = true;
    warpRunning = true;
    warpStart = performance.now();
    requestAnimationFrame(drawWarp);
  } else if(stage === 'doors'){
    hideMagicGateImmediate();
    document.body.classList.add('v4-doors-closed');
    if(v4DoorStage) v4DoorStage.classList.add('active', 'ready');
    if(params.get('open') === '1'){
      document.body.classList.remove('v4-doors-closed');
      document.body.classList.add('v4-doors-open', 'stage-pullback');
      if(v4DoorStage) v4DoorStage.classList.add('opening');
    }
  } else if(stage === 'closeup'){
    hideMagicGateImmediate();
    closeup.classList.add('show', 'speaking');
  } else if(stage === 'main'){
    hideMagicGateImmediate();
    jumpToSettled(true);
    const role = params.get('role');
    if(role && role !== 'all') activateAudience(role, false);
  } else {
    showMagicGate();
  }
})();
