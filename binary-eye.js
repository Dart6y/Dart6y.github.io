(() => {
  const canvas = document.getElementById('binaryEye');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.getElementById('eyeToggle');
  const dock = document.getElementById('eyeStage');
  const paragraphs = [...document.querySelectorAll('[data-eye]')];
  const foreground = document.querySelectorAll(
    'main :is(h1,h2,h3,p,blockquote,figcaption), .story-link, .steps li, .log li, #respectForm, footer'
  );
  const green = getComputedStyle(document.documentElement).getPropertyValue('--green').trim();
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const axes = ['x', 'y', 'irisX', 'irisY'];
  const digitInterval = 1500;
  const scrambleStep = 55;
  const scrambleSteps = 6;
  const blinkIntervals = [3000, 6000, 2000, 4000, 1000, 6000];
  const blinkDuration = 240;
  let width, height, frame = 0, view, target;
  let digitPhase = 0, digitStart = null, digitTimer, paused = false;
  let blinkIndex = 0, blinkStart = null, blinkTimer;
  let gaze = {r: 1, c: 2};

  const findTarget = () => {
    if (paused && view) {
      return {...view, x: clamp(view.x, 8, innerWidth - width - 8), y: clamp(view.y, 8, innerHeight - height - 8)};
    }
    if (motion.matches) {
      return {x: (innerWidth - width) * .8, y: (innerHeight - height) * .52, irisX: 0, irisY: 0};
    }

    const dockBounds = dock.getBoundingClientRect();
    const dockCenter = dockBounds.top + dockBounds.height / 2;
    if (dockCenter > height / 3 && dockCenter < innerHeight + height / 6) {
      return {
        x: clamp(dockBounds.left + (dockBounds.width - width) / 2, 8, innerWidth - width - 8),
        y: clamp(dockCenter - height / 2, 8, innerHeight - height - 8),
        irisX: (gaze.c - 1.5) * width * .09,
        irisY: (gaze.r - 1.5) * height * .075
      };
    }

    const narrow = innerWidth <= 760;
    const readingLine = innerHeight * .53;
    let closest;
    let distance = Infinity;
    for (const paragraph of paragraphs) {
      const rect = paragraph.getBoundingClientRect();
      if (!rect.height) continue;
      const offset = Math.abs(rect.top + rect.height / 2 - readingLine);
      if (offset < distance) {
        closest = rect;
        distance = offset;
      }
    }

    if (!closest) {
      return {x: (innerWidth - width) * .8, y: (innerHeight - height) * .52, irisX: 0, irisY: 0};
    }

    const textX = closest.left + closest.width / 2;
    const textY = closest.top + closest.height / 2;
    const side = textX < innerWidth / 2 ? 1 : -1;
    const eyeX = narrow ? innerWidth / 2 + side * width * .09 : textX + side * width * .8;
    const eyeY = narrow
      ? clamp(closest.top - height * .78, innerHeight * .18, innerHeight * .76)
      : clamp(textY, innerHeight * .24, innerHeight * .72);
    const x = clamp(eyeX - width / 2, 8, innerWidth - width - 8);
    const y = clamp(eyeY - height / 2, 8, innerHeight - height - 8);
    return {
      x, y,
      irisX: clamp((textX - x - width / 2) * .32, -width * .14, width * .14),
      irisY: clamp((textY - y - height / 2) * .24, -height * .1, height * .1)
    };
  };

  const render = now => {
    frame = 0;
    const delta = Math.max(...axes.map(key => Math.abs(target[key] - view[key])));
    const settling = !paused && !motion.matches && delta > .5;
    for (const key of axes) {
      view[key] = settling ? view[key] + (target[key] - view[key]) * .17 : target[key];
    }

    if (digitStart !== null && now - digitStart >= scrambleStep * scrambleSteps) {
      digitPhase = (digitPhase + 1) % 8;
      digitStart = null;
    }
    const scrambleFrame = digitStart === null ? -1 : Math.floor(Math.max(0, now - digitStart) / scrambleStep);
    const blinkProgress = blinkStart === null ? 1 : clamp((now - blinkStart) / blinkDuration, 0, 1);
    if (blinkProgress === 1) blinkStart = null;
    const closure = Math.min(blinkProgress / .4, (1 - blinkProgress) / .5, 1);
    const aperture = 1 - closure * closure * (3 - 2 * closure);
    const columns = width < 360 ? 37 : 45;
    const stepX = width / columns;
    const stepY = stepX * 1.38;
    const firstRow = height / 2 - Math.floor(height / (2 * stepY)) * stepY;
    const irisRadius = height * .29;
    canvas.style.transform = `translate3d(${view.x}px, ${view.y}px, 0)`;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = green;
    ctx.font = `700 ${stepX * 1.18}px "Space Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let col = 0; col < columns; col++) {
      const x = (col + .5) * stepX;
      const horizontal = Math.abs(x - width / 2) / (width * .49);
      const lid = aperture * height * .38 * Math.pow(1 - horizontal ** 1.6, .58);
      for (let row = 0; firstRow + row * stepY < height; row++) {
        const y = firstRow + row * stepY;
        const edge = lid - Math.abs(y - height / 2);
        if (edge < -stepY * .22) continue;
        const r = Math.hypot(x - width / 2 - view.irisX, y - height / 2 - view.irisY);
        const seed = Math.imul(col + 1, 912799) ^ Math.imul(row + 1, 6997);
        const shift = Math.floor((col + row * 2) / 3);
        const group = (seed >>> 10) & 3;
        const flips = Math.floor((digitPhase + 3 - group) / 4);
        const digit = scrambleFrame >= 0 && group === digitPhase % 4
          ? (seed >>> ((shift + scrambleFrame + 1) % 16)) & 1
          : ((seed >>> (shift % 16)) ^ flips) & 1;
        let opacity = .13;
        if (edge < stepY * 1.2) opacity = .9;
        else if (Math.abs(r - irisRadius) < stepX * .8) opacity = .96;
        else if (r < irisRadius * .49) opacity = .74;
        else if (r < irisRadius) opacity = .36;

        ctx.globalAlpha = opacity;
        ctx.fillText(String(digit), x, y);
      }
    }

    // Keep lettering dim where it passes behind readable page content.
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = .84;
    for (const element of foreground) {
      const rect = element.getBoundingClientRect();
      if (rect.right < view.x || rect.left > view.x + width || rect.bottom < view.y || rect.top > view.y + height) continue;
      ctx.fillRect(rect.left - view.x - 4, rect.top - view.y - 4, rect.width + 8, rect.height + 8);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;

    if (settling || digitStart !== null || blinkStart !== null) frame = requestAnimationFrame(render);
  };

  const scheduleDraw = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  const updateTarget = () => {
    target = findTarget();
    scheduleDraw();
  };

  const scheduleBlink = () => {
    blinkTimer = setTimeout(() => {
      blinkStart = performance.now();
      blinkIndex = (blinkIndex + 1) % blinkIntervals.length;
      scheduleDraw();
      scheduleBlink();
    }, blinkIntervals[blinkIndex]);
  };

  const updatePlayback = () => {
    clearInterval(digitTimer);
    clearTimeout(blinkTimer);
    digitStart = null;
    blinkStart = null;
    toggle.hidden = motion.matches;
    toggle.textContent = paused ? 'Resume eye animation' : 'Pause eye animation';
    if (!paused && !motion.matches && !document.hidden) {
      digitTimer = setInterval(() => {
        digitStart = performance.now();
        scheduleDraw();
      }, digitInterval);
      scheduleBlink();
    }
    updateTarget();
  };

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    view = findTarget();
    updateTarget();
  };

  addEventListener('scroll', updateTarget, {passive: true});
  addEventListener('resize', resize);
  addEventListener('signal:gaze', ({detail}) => {
    gaze = detail;
    if (detail.locked && !motion.matches && !paused && !document.hidden) digitStart = performance.now();
    updateTarget();
  });
  motion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);
  toggle.addEventListener('click', () => {
    paused = !paused;
    updatePlayback();
  });
  document.fonts.ready.then(updateTarget);
  resize();
  updatePlayback();
})();
