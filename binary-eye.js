(() => {
  const canvas = document.getElementById('binaryEye');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const paragraphs = [...document.querySelectorAll('[data-eye]')];
  const foreground = document.querySelectorAll(
    'main :is(h1,h2,h3,p,blockquote,figcaption), .menu, .story-link, .steps li, .log li, .issue .row, #respectForm, footer'
  );
  const green = getComputedStyle(document.documentElement).getPropertyValue('--green').trim();
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const axes = ['x', 'y', 'irisX', 'irisY'];
  const digitDuration = 4000;
  let width, height, frame = 0, view, target;
  let digitPhase = 0, digitStart = null, lastScroll = 0;

  const findTarget = () => {
    const narrow = innerWidth <= 760;
    const readingLine = innerHeight * .53;
    let closest;
    let distance = Infinity;
    for (const paragraph of paragraphs) {
      const rect = paragraph.getBoundingClientRect();
      const offset = Math.abs(rect.top + rect.height / 2 - readingLine);
      if (offset < distance) {
        closest = rect;
        distance = offset;
      }
    }

    if (motion.matches || !closest) {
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
    const settling = !motion.matches && delta > .5;
    for (const key of axes) {
      view[key] = settling ? view[key] + (target[key] - view[key]) * .17 : target[key];
    }

    if (digitStart !== null && now - digitStart >= digitDuration) {
      digitPhase = (digitPhase + 1) % 16;
      digitStart = now - lastScroll < 180 ? now : null;
    }
    const progress = digitStart === null ? 0 : (now - digitStart) / digitDuration;
    const columns = width < 360 ? 37 : 45;
    const stepX = width / columns;
    const stepY = stepX * 1.38;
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
      const lid = height * .38 * Math.pow(1 - horizontal ** 1.6, .58);
      for (let row = 0; (row + .5) * stepY < height; row++) {
        const y = (row + .5) * stepY;
        const edge = lid - Math.abs(y - height / 2);
        if (edge < -stepY * .22) continue;
        const r = Math.hypot(x - width / 2 - view.irisX, y - height / 2 - view.irisY);
        const seed = Math.imul(col + 1, 912799) ^ Math.imul(row + 1, 6997);
        const shift = (digitPhase + Math.floor((col + row * 2) / 3)) % 16;
        const digit = (seed >>> shift) & 1;
        const nextDigit = (seed >>> ((shift + 1) % 16)) & 1;
        let opacity = .13;
        if (edge < stepY * 1.2) opacity = .9;
        else if (Math.abs(r - irisRadius) < stepX * .8) opacity = .96;
        else if (r < irisRadius * .49) opacity = .74;
        else if (r < irisRadius) opacity = .36;

        // Small groups crossfade at different points in the same four-second cycle.
        const delay = .08 + ((seed >>> 10) & 7) * .09;
        const fade = digit === nextDigit ? 0 : clamp((progress - delay) / .28, 0, 1);
        if (fade < 1) {
          ctx.globalAlpha = opacity * (1 - fade);
          ctx.fillText(String(digit), x, y);
        }
        if (fade > 0) {
          ctx.globalAlpha = opacity * fade;
          ctx.fillText(String(nextDigit), x, y);
        }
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

    if (settling || digitStart !== null) frame = requestAnimationFrame(render);
  };

  const updateTarget = () => {
    target = findTarget();
    if (!frame) frame = requestAnimationFrame(render);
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

  addEventListener('scroll', () => {
    if (!motion.matches) {
      lastScroll = performance.now();
      digitStart ??= lastScroll;
    }
    updateTarget();
  }, {passive: true});
  addEventListener('resize', resize);
  motion.addEventListener('change', () => {
    digitPhase = 0;
    digitStart = null;
    updateTarget();
  });
  document.fonts.ready.then(updateTarget);
  resize();
})();
