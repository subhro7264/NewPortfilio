import * as THREE from 'three';

export function createHoloBannerTexture(title, subtitle) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 240;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  ctx.strokeStyle = 'rgba(99, 102, 241, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(24, 20, 976, 200, 32);
  ctx.stroke();

  ctx.fillStyle = 'rgba(9, 9, 11, 0.82)';
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FAFAFA';
  ctx.font = '800 66px system-ui, -apple-system, sans-serif';
  ctx.fillText(title, 512, 112);

  ctx.fillStyle = '#A78BFA';
  ctx.font = '600 26px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(subtitle, 512, 170);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createMonolithTexture(project, index) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, '#18181B');
  grad.addColorStop(0.55, '#09090B');
  grad.addColorStop(1, '#050507');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  ctx.strokeStyle = `${project.accentColor}22`;
  ctx.lineWidth = 1.5;
  for (let x = 0; x < 512; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 680);
    ctx.stroke();
  }
  for (let y = 0; y < 680; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  ctx.strokeStyle = project.accentColor;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(14, 14, 484, 652, 30);
  ctx.stroke();

  ctx.fillStyle = project.accentColor;
  ctx.font = 'bold 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(`0${index + 1} // ${project.category.toUpperCase()}`, 40, 74);

  ctx.fillStyle = 'rgba(24, 24, 27, 0.9)';
  ctx.strokeStyle = `${project.accentColor}66`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(40, 108, 432, 200, 18);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = `${project.accentColor}aa`;
  ctx.beginPath();
  ctx.roundRect(64, 134, 110, 14, 7);
  ctx.fill();
  ctx.fillStyle = 'rgba(161, 161, 170, 0.35)';
  ctx.beginPath();
  ctx.roundRect(64, 166, 300, 10, 5);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(64, 188, 220, 10, 5);
  ctx.fill();
  ctx.fillStyle = `${project.accentColor}40`;
  ctx.beginPath();
  ctx.roundRect(64, 220, 116, 62, 10);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(194, 220, 116, 62, 10);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(324, 220, 120, 62, 10);
  ctx.fill();

  ctx.fillStyle = '#FAFAFA';
  ctx.font = '800 38px system-ui, -apple-system, sans-serif';
  ctx.fillText(project.title, 40, 384);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '400 22px system-ui, -apple-system, sans-serif';
  const words = project.tagline.split(' ');
  let line = '';
  let y = 434;
  for (const w of words) {
    const test = `${line}${w} `;
    if (ctx.measureText(test).width > 420) {
      ctx.fillText(line, 40, y);
      line = `${w} `;
      y += 30;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, 40, y);

  let px = 40;
  const py = 528;
  ctx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  project.techStack.slice(0, 3).forEach((tech) => {
    const tw = ctx.measureText(tech).width + 26;
    if (px + tw > 470) return;
    ctx.fillStyle = `${project.accentColor}20`;
    ctx.strokeStyle = `${project.accentColor}88`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(px, py, tw, 36, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E4E4E7';
    ctx.fillText(tech, px + 13, py + 24);
    px += tw + 10;
  });

  ctx.fillStyle = project.accentColor;
  ctx.font = '700 21px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('[ CLICK TO INSPECT → ]', 40, 628);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createSkillLabel(text, color) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(9, 9, 11, 0.85)';
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(10, 8, 236, 48, 24);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FAFAFA';
  ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 33);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(1.85, 0.46, 1);
  return sprite;
}
