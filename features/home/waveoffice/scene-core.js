/* eslint-disable */
// Procedural WaveOffice scene ported from the owner's approved homepage design
// (TaskWavePH AI-powered website - Homepage.html, 2026-12-21). Kept close to the
// original so the scene stays faithful; the typed boundary lives in ./scene.ts.
// Updated for current three.js: colour spaces and physical light units.

const LOGO_BAND = 1448 / 5 / 1086;

function label(T, text, bg, fg, sx) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const x = c.getContext("2d");
  let fs = 50;
  x.font = "600 50px Poppins, Arial, sans-serif";
  while (x.measureText(text).width > 430 && fs > 20) {
    fs -= 2;
    x.font = "600 " + fs + "px Poppins, Arial, sans-serif";
  }
  const w = Math.min(500, x.measureText(text).width + 60),
    l = (512 - w) / 2;
  x.fillStyle = bg;
  x.beginPath();
  x.moveTo(l + 50, 14);
  x.lineTo(l + w - 50, 14);
  x.arc(l + w - 50, 64, 50, -Math.PI / 2, Math.PI / 2);
  x.lineTo(l + 50, 114);
  x.arc(l + 50, 64, 50, Math.PI / 2, Math.PI * 1.5);
  x.fill();
  x.fillStyle = fg;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(text, 256, 66);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(
    new T.SpriteMaterial({
      map: t,
      depthTest: false,
      transparent: true,
      toneMapped: false,
    }),
  );
  s.scale.set(sx || 3.2, (sx || 3.2) / 4, 1);
  s.renderOrder = 10;
  return s;
}

function decal(T, text, w) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 160;
  const x = c.getContext("2d");
  x.font = "700 92px Poppins, Arial, sans-serif";
  x.fillStyle = "rgba(255,255,255,.75)";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(text, 512, 84);
  const m = new T.Mesh(
    new T.PlaneGeometry(w, w * 0.156),
    new T.MeshBasicMaterial({
      map: (() => {
        const t = new T.CanvasTexture(c);
        t.colorSpace = T.SRGBColorSpace;
        return t;
      })(),
      transparent: true,
      toneMapped: false,
    }),
  );
  m.rotation.x = -Math.PI / 2;
  return m;
}

/**
 * @param {typeof import("three")} T
 * @param {HTMLCanvasElement} canvas
 * @param {{ reducedShadows: boolean, logoSrc: string, getBubble: () => HTMLElement | null, onSelect: (id: string | null) => void, onActivity: (id: string) => void }} opts
 */
export function buildWaveOffice(T, canvas, opts) {
  let bub = null;
  const setBub = (id) => {
    bub = id;
    opts.onSelect(id);
  };
  const setAct = (c, text) => {
    c.act = text;
    if (bub === c.id) opts.onActivity(c.id);
  };

  // The caller owns the renderer so it can release it if this build throws.
  const r = opts.renderer;
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  r.shadowMap.enabled = !opts.reducedShadows;
  r.shadowMap.type = T.PCFSoftShadowMap;
  r.outputColorSpace = T.SRGBColorSpace;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.1;
  const scene = new T.Scene();
  scene.fog = new T.Fog(0x0b1730, 80, 140);
  const cam = new T.PerspectiveCamera(38, 1, 0.1, 300);
  scene.add(new T.HemisphereLight(0xeaf2ff, 0x2a2238, 0.7 * Math.PI));
  const sun = new T.DirectionalLight(0xfff1dc, 1.15 * Math.PI);
  sun.position.set(14, 34, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, {
    left: -28,
    right: 28,
    top: 22,
    bottom: -22,
    far: 90,
  });
  scene.add(sun);
  const mats = {};
  const M = (c, o) => {
    const k = c + JSON.stringify(o || {});
    return (
      mats[k] ||
      (mats[k] = new T.MeshStandardMaterial(
        Object.assign({ color: c, roughness: 0.75 }, o || {}),
      ))
    );
  };
  const add = (m, parent) => {
    m.castShadow = true;
    m.receiveShadow = true;
    (parent || scene).add(m);
    return m;
  };
  const box = (w, h, d, c, x, y, z, parent, o) => {
    const m = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      c && c.isMaterial ? c : M(c, o),
    );
    m.position.set(x, y, z);
    return add(m, parent);
  };
  const cyl = (rt, rb, h, c, x, y, z, o, seg) => {
    const m = new T.Mesh(
      new T.CylinderGeometry(rt, rb, h, seg || 24),
      c && c.isMaterial ? c : M(c, o),
    );
    m.position.set(x, y, z);
    return add(m);
  };
  const ball = (rad, c, x, y, z, o) => {
    const m = new T.Mesh(new T.SphereGeometry(rad, 24, 16), M(c, o));
    m.position.set(x, y, z);
    return add(m);
  };
  const glow = (c, i) => ({ emissive: c, emissiveIntensity: i || 1 });
  const tex = (w, h, draw, rx, ry) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(rx || 1, ry || 1);
    t.anisotropy = 4;
    return t;
  };
  const rnd = (a) => {
    let s = a;
    return () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  };
  const wood = (base, rx, ry) =>
    tex(
      512,
      512,
      (x, w, h) => {
        const R = rnd(7);
        x.fillStyle = base;
        x.fillRect(0, 0, w, h);
        for (let row = 0; row < 8; row++) {
          let off = R() * 512;
          for (let k = -1; k < 3; k++) {
            const px = off + k * 256 - 256,
              l = 0.82 + R() * 0.3;
            x.fillStyle =
              "rgba(" +
              (l > 1 ? "255,240,220," + (l - 1) : "40,20,0," + (1 - l)) +
              ")";
            x.fillRect(px, row * 64, 256, 64);
            x.strokeStyle = "rgba(30,15,0,.35)";
            x.lineWidth = 2;
            x.strokeRect(px, row * 64, 256, 64);
            x.strokeStyle = "rgba(60,30,0,.08)";
            for (let g = 0; g < 6; g++) {
              x.beginPath();
              x.moveTo(px, row * 64 + 8 + g * 9 + R() * 4);
              x.bezierCurveTo(
                px + 80,
                row * 64 + R() * 64,
                px + 170,
                row * 64 + R() * 64,
                px + 256,
                row * 64 + 8 + g * 9,
              );
              x.stroke();
            }
          }
        }
      },
      rx,
      ry,
    );
  const tiles = (a, b, rx, ry) =>
    tex(
      256,
      256,
      (x) => {
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 4; j++) {
            x.fillStyle = (i + j) % 2 ? a : b;
            x.fillRect(i * 64, j * 64, 64, 64);
          }
        x.strokeStyle = "rgba(0,0,0,.12)";
        x.lineWidth = 2;
        for (let i = 0; i <= 4; i++) {
          x.beginPath();
          x.moveTo(i * 64, 0);
          x.lineTo(i * 64, 256);
          x.moveTo(0, i * 64);
          x.lineTo(256, i * 64);
          x.stroke();
        }
      },
      rx,
      ry,
    );
  const speck = (base, dot, n, rx, ry) =>
    tex(
      256,
      256,
      (x, w, h) => {
        const R = rnd(3);
        x.fillStyle = base;
        x.fillRect(0, 0, w, h);
        x.fillStyle = dot;
        for (let i = 0; i < n; i++) x.fillRect(R() * w, R() * h, 2, 2);
      },
      rx,
      ry,
    );
  const sky = tex(1024, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#5FB2FF");
    g.addColorStop(0.7, "#CDEBFF");
    g.addColorStop(1, "#FFE7C2");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    const R = rnd(11);
    for (let i = 0; i < 26; i++) {
      const bw = 30 + R() * 60,
        bh = 50 + R() * 140,
        bx = i * 40 + R() * 20;
      x.fillStyle = "rgba(70,110,160," + (0.35 + R() * 0.3) + ")";
      x.fillRect(bx, h - bh, bw, bh);
      x.fillStyle = "rgba(255,240,200,.55)";
      for (let k = 0; k < 10; k++)
        x.fillRect(
          bx + 4 + R() * (bw - 10),
          h - bh + 6 + R() * (bh - 12),
          4,
          6,
        );
    }
  });
  const mat = (o) =>
    new T.MeshStandardMaterial(Object.assign({ roughness: 0.7 }, o));
  const glass = new T.MeshStandardMaterial({
    color: 0xcfefff,
    transparent: true,
    opacity: 0.16,
    roughness: 0.05,
    metalness: 0.2,
    depthWrite: false,
  });
  const frameC = 0x1e293b,
    wallC = 0xf4efe7,
    navyW = 0x14284a,
    oak = 0xc89463,
    white = 0xf8fafc;

  // base, terrace edge, hallway
  box(47, 0.9, 33, 0x0f1c33, 0, -0.45, 0);
  box(
    46,
    0.1,
    32,
    mat({ map: speck("#2B3445", "#3A4558", 900, 6, 4) }),
    0,
    0.02,
    0,
  );
  box(
    42,
    0.04,
    2.4,
    mat({
      map: speck("#C9CED6", "#B5BCC6", 1400, 8, 1),
      roughness: 0.25,
      metalness: 0.1,
    }),
    0,
    0.09,
    0,
  );
  box(42, 0.05, 0.08, 0x00c2ff, 0, 0.12, -1.12, null, glow(0x00c2ff, 2));
  box(42, 0.05, 0.08, 0x00c2ff, 0, 0.12, 1.12, null, glow(0x00c2ff, 2));

  const rooms = [
    {
      id: "ops",
      name: "OPERATIONS DESK",
      x0: -21,
      x1: -7,
      z0: -14,
      z1: -1.2,
      top: true,
      fl: mat({ map: wood("#B98B5E", 3, 3) }),
    },
    {
      id: "studio",
      name: "CONTENT STUDIO",
      x0: -7,
      x1: 8,
      z0: -14,
      z1: -1.2,
      top: true,
      fl: mat({ map: wood("#9C6B45", 3, 3) }),
    },
    {
      id: "growth",
      name: "GROWTH ROOM",
      x0: 8,
      x1: 21,
      z0: -14,
      z1: -1.2,
      top: true,
      fl: mat({ map: wood("#C9A27A", 3, 3) }),
    },
    {
      id: "pantry",
      name: "PANTRY",
      x0: -21,
      x1: -12,
      z0: 1.2,
      z1: 14,
      fl: mat({ map: tiles("#F3EDE3", "#E3D9C9", 5, 7), roughness: 0.35 }),
    },
    {
      id: "lounge",
      name: "LOUNGE",
      x0: -12,
      x1: 2,
      z0: 1.2,
      z1: 14,
      fl: mat({ map: wood("#A8794F", 3, 3) }),
    },
    {
      id: "gym",
      name: "GYM",
      x0: 2,
      x1: 9,
      z0: 1.2,
      z1: 14,
      fl: mat({
        map: speck("#23262E", "#3B4150", 1600, 3, 5),
        roughness: 0.95,
      }),
    },
    {
      id: "nap",
      name: "SPACE NAP ROOM",
      x0: 9,
      x1: 21,
      z0: 1.2,
      z1: 14,
      fl: mat({ map: speck("#141038", "#FDE68A", 260, 3, 3), roughness: 1 }),
    },
  ];
  const pane = (w, h, x, y, z, rotY) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY || 0;
    scene.add(g);
    const p = new T.Mesh(new T.BoxGeometry(w, h, 0.06), glass);
    p.renderOrder = 2;
    g.add(p);
    box(w, 0.08, 0.12, frameC, 0, h / 2, 0, g);
    box(w, 0.08, 0.12, frameC, 0, -h / 2, 0, g);
    for (let i = 0; i <= Math.max(1, Math.round(w / 2.2)); i++)
      box(
        0.07,
        h,
        0.12,
        frameC,
        -w / 2 + (i * w) / Math.max(1, Math.round(w / 2.2)),
        0,
        0,
        g,
      );
  };
  rooms.forEach((rm) => {
    const w = rm.x1 - rm.x0,
      d = rm.z1 - rm.z0,
      cx = (rm.x0 + rm.x1) / 2,
      cz = (rm.z0 + rm.z1) / 2;
    rm.cx = cx;
    rm.door = rm.top ? -2.2 : 2.2;
    rm.fl.map.repeat.set(w / 5, d / 5);
    box(w - 0.1, 0.12, d - 0.1, rm.fl, cx, 0.1, cz);
    const front = rm.top ? rm.z1 : rm.z0,
      seg = (w - 3.2) / 2,
      gh = rm.top ? 2.6 : 2;
    pane(seg, gh, rm.x0 + seg / 2, gh / 2 + 0.15, front);
    pane(seg, gh, rm.x1 - seg / 2, gh / 2 + 0.15, front);
    box(3.2, 0.12, 0.14, frameC, cx, gh + 0.15, front);
    if (rm.top) {
      box(w, 3.4, 0.3, wallC, cx, 1.85, rm.z0);
      if (rm.x0 === -21) box(0.25, 3.4, d, wallC, rm.x0 + 0.12, 1.85, cz);
      else pane(d - 0.4, 2.6, rm.x0, 1.45, cz - 0.2, Math.PI / 2);
      if (rm.x1 === 21) box(0.25, 3.4, d, wallC, rm.x1 - 0.12, 1.85, cz);
      box(w, 0.18, 0.34, oak, cx, 0.24, rm.z0 + 0.02);
    } else {
      pane(d, 2, rm.x0 + 0.05, 1.15, cz, Math.PI / 2);
      if (rm.x1 === 21) pane(d, 2, rm.x1 - 0.05, 1.15, cz, Math.PI / 2);
      box(w, 0.5, 0.3, navyW, cx, 0.4, rm.z1);
      for (let px = rm.x0 + 1; px < rm.x1 - 0.5; px += 2.2) {
        cyl(0.32, 0.26, 0.45, 0xe8e2d8, px, 0.85, rm.z1);
        ball(0.42, 0x3f9a5a, px, 1.25, rm.z1);
      }
    }
    const dl = decal(T, rm.name, Math.min(6.5, w - 2));
    dl.position.set(cx, 0.17, rm.top ? -3.2 : 3.2);
    scene.add(dl);
  });
  const roomAt = (x, z) =>
    rooms.find((rm) => x >= rm.x0 && x <= rm.x1 && z >= rm.z0 && z <= rm.z1) ||
    null;

  // furniture kit
  const plant = (x, z, s, pot) => {
    s = s || 1;
    cyl(0.34 * s, 0.26 * s, 0.6 * s, pot || 0xe8e2d8, x, 0.4 * s + 0.1, z);
    const R = rnd(Math.round(x * 13 + z * 7) + 99);
    for (let i = 0; i < 7; i++) {
      const l = new T.Mesh(
        new T.SphereGeometry(0.32 * s, 12, 8),
        M(i % 2 ? 0x2f8a4e : 0x3fae63),
      );
      l.scale.set(0.6, 1.6, 0.25);
      const a = (i / 7) * Math.PI * 2;
      l.position.set(
        x + Math.cos(a) * 0.28 * s,
        (1 + R() * 0.7) * s,
        z + Math.sin(a) * 0.28 * s,
      );
      l.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6);
      add(l);
    }
  };
  const pendant = (x, z, c, light) => {
    cyl(0.015, 0.015, 1.1, 0x111827, x, 3.55, z);
    cyl(0.08, 0.42, 0.34, c || 0x111827, x, 2.85, z, {
      metalness: 0.5,
      roughness: 0.4,
    });
    ball(0.12, 0xfff3d6, x, 2.7, z, glow(0xffe2a8, 2.5));
    if (light) {
      const pl = new T.PointLight(0xffd9a0, 0.7 * Math.PI, 9, 2);
      pl.position.set(x, 2.5, z);
      scene.add(pl);
    }
  };
  const chair = (x, z, c, rot) => {
    const g = new T.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rot || 0;
    scene.add(g);
    box(0.7, 0.12, 0.66, c, 0, 0.58, 0, g);
    box(0.66, 0.8, 0.1, c, 0, 1.05, 0.32, g);
    box(0.07, 0.45, 0.07, 0x94a3b8, 0, 0.32, 0, g);
    box(0.7, 0.05, 0.08, 0x1f2937, 0, 0.1, 0, g);
    box(0.08, 0.05, 0.7, 0x1f2937, 0, 0.1, 0, g);
  };
  const desk = (x, z, scr, chairC) => {
    box(2.5, 0.08, 1.25, white, x, 0.94, z, null, { roughness: 0.4 });
    box(0.08, 0.9, 1.1, oak, x - 1.15, 0.48, z);
    box(0.08, 0.9, 1.1, oak, x + 1.15, 0.48, z);
    [-0.5, 0.5].forEach((o, k) => {
      const g = new T.Group();
      g.position.set(x + o, 0, z - 0.32);
      g.rotation.y = k ? -0.18 : 0.18;
      scene.add(g);
      box(0.9, 0.55, 0.05, 0x0b1220, 0, 1.43, 0, g);
      box(0.84, 0.49, 0.01, scr, 0, 1.43, 0.03, g, glow(scr, 0.9));
      box(0.06, 0.3, 0.06, 0x334155, 0, 1.1, -0.04, g);
    });
    box(0.8, 0.03, 0.26, 0xe2e8f0, x, 1, z + 0.18);
    cyl(0.07, 0.06, 0.16, 0xffb23e, x + 0.95, 1.06, z + 0.25);
    cyl(0.09, 0.07, 0.14, 0xffffff, x - 0.95, 1.05, z + 0.1);
    ball(0.12, 0x3fae63, x - 0.95, 1.2, z + 0.1);
    chair(x, z + 1.05, chairC || 0x0d6efd);
  };
  const shelf = (x, z, w, rot) => {
    const g = new T.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rot || 0;
    scene.add(g);
    box(w, 2.6, 0.45, oak, 0, 1.4, 0, g, { color: 0x8b5e3c });
    const R = rnd(Math.round(x * 31 + z * 3) + 5),
      cols = [
        0x0d6efd, 0xffb23e, 0x00c2ff, 0xe11d48, 0x16a34a, 0xf8fafc, 0x7c3aed,
      ];
    for (let s = 0; s < 4; s++) {
      box(w - 0.1, 0.05, 0.42, 0x6b4428, 0, 0.35 + s * 0.6, 0.02, g);
      let bx = -w / 2 + 0.15;
      while (bx < w / 2 - 0.3) {
        const bw = 0.08 + R() * 0.1,
          bh = 0.32 + R() * 0.18;
        if (R() > 0.15)
          box(
            bw,
            bh,
            0.3,
            cols[Math.floor(R() * cols.length)],
            bx,
            0.38 + s * 0.6 + bh / 2,
            0.05,
            g,
          );
        bx += bw + 0.02;
      }
    }
  };
  const rug = (x, z, rad, c1, c2) => {
    cyl(rad, rad, 0.03, c1, x, 0.18, z, { roughness: 1 }, 48);
    cyl(rad * 0.7, rad * 0.7, 0.032, c2, x, 0.185, z, { roughness: 1 }, 48);
  };
  const frameArt = (x, y, z, w, h, c1, c2) => {
    box(w, h, 0.06, 0x111827, x, y, z);
    box(w - 0.14, h - 0.14, 0.02, c1, x, y, z + 0.04);
    ball(Math.min(w, h) * 0.22, c2, x + w * 0.12, y + h * 0.05, z + 0.05);
  };
  const neon = (text, x, y, z, w, col) => {
    const t = tex(512, 128, (c) => {
      c.font = "800 88px Poppins, Arial, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.shadowColor = col;
      c.shadowBlur = 24;
      c.fillStyle = col;
      c.fillText(text, 256, 68);
      c.fillStyle = "#ffffff";
      c.shadowBlur = 0;
      c.globalAlpha = 0.6;
      c.fillText(text, 256, 68);
    });
    const m = new T.Mesh(
      new T.PlaneGeometry(w, w / 4),
      new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false }),
    );
    m.position.set(x, y, z);
    scene.add(m);
  };

  // OPERATIONS DESK
  box(4.4, 2.4, 0.06, navyW, -14, 2.05, -13.8);
  for (let i = 0; i < 14; i++)
    box(0.12, 3, 0.1, oak, -20.2 + i * 0.22, 1.85, -13.78);
  new T.TextureLoader().load(opts.logoSrc, (tx) => {
    if (opts.isDisposed()) return tx.dispose();
    tx.colorSpace = T.SRGBColorSpace;
    tx.repeat.set(1, LOGO_BAND);
    tx.offset.set(0, (1 - LOGO_BAND) / 2);
    const s = new T.Mesh(
      new T.PlaneGeometry(3.9, 3.9 / 5),
      new T.MeshBasicMaterial({
        map: tx,
        transparent: true,
        toneMapped: false,
      }),
    );
    s.position.set(-14, 2.25, -13.74);
    scene.add(s);
  });
  box(4.4, 0.04, 0.04, 0x00c2ff, -14, 0.88, -13.74, null, glow(0x00c2ff, 2.5));
  box(
    4,
    2,
    0.05,
    mat({
      map: sky,
      emissive: 0xffffff,
      emissiveMap: sky,
      emissiveIntensity: 0.55,
    }),
    -9.4,
    2.1,
    -13.82,
  );
  box(4.1, 0.1, 0.1, frameC, -9.4, 1.07, -13.78);
  box(0.08, 2, 0.1, frameC, -9.4, 2.1, -13.78);
  [
    [-17.5, 0x5fd3ff],
    [-14, 0x7db7ff],
    [-10.5, 0xffc56e],
  ].forEach((d) => {
    desk(d[0], -8.5, d[1], d[1] === 0xffc56e ? 0xffb23e : 0x0d6efd);
    pendant(d[0], -8.5, 0x0a1d3b, true);
  });
  shelf(-20.55, -9, 4, Math.PI / 2);
  plant(-20.2, -2.5, 1.2);
  plant(-7.8, -12.9, 1.1, 0x0a1d3b);
  box(2.6, 0.5, 1, 0x334155, -17.5, 0.42, -12.6);
  box(2.6, 0.18, 1, 0xffb23e, -17.5, 0.76, -12.6);

  // CONTENT STUDIO
  box(
    5,
    2,
    0.05,
    mat({
      map: sky,
      emissive: 0xffffff,
      emissiveMap: sky,
      emissiveIntensity: 0.55,
    }),
    -3.6,
    2.1,
    -13.82,
  );
  box(5.1, 0.1, 0.1, frameC, -3.6, 1.07, -13.78);
  box(0.08, 2, 0.1, frameC, -3.6, 2.1, -13.78);
  box(4.2, 2, 0.1, 0xf8fafc, 2.4, 1.9, -13.75);
  [
    [0.7, 2.5, 0xfde68a],
    [1.6, 2.2, 0xf9a8d4],
    [2.5, 2.5, 0x93c5fd],
    [3.4, 2.1, 0x86efac],
    [4, 1.5, 0xfdba74],
    [1.1, 1.5, 0xc4b5fd],
    [2.2, 1.4, 0xfde68a],
  ].forEach((s) => box(0.6, 0.5, 0.03, s[2], s[0], s[1], -13.68));
  neon("CREATE", 6.3, 2.75, -13.7, 2.2, "#F472B6");
  [
    [-3.5, 0xc084fc],
    [0.5, 0xf472b6],
    [4.5, 0xfb923c],
  ].forEach((d) => {
    desk(d[0], -8.5, d[1], 0x7c3aed);
    pendant(d[0], -8.5, 0xf8fafc, d[0] === 0.5);
  });
  cyl(0.03, 0.03, 1.8, 0x111827, 6.6, 1, -11.6);
  const ringL = new T.Mesh(
    new T.TorusGeometry(0.42, 0.06, 12, 40),
    M(0xffffff, glow(0xffffff, 2)),
  );
  ringL.position.set(6.6, 2, -11.6);
  scene.add(ringL);
  box(0.5, 0.35, 0.3, 0x111827, 5.4, 1.55, -11.2);
  cyl(0.02, 0.02, 1.4, 0x111827, 5.4, 0.75, -11.2);
  plant(-6.4, -2.6, 1.3);
  rug(0.5, -4.6, 2.2, 0x7c3aed, 0xc4b5fd);

  // GROWTH ROOM
  box(5, 2.3, 0.12, 0x0a1d3b, 14.5, 2, -13.75);
  [0.5, 0.75, 0.65, 1, 1.25, 1.55].forEach((h, i) =>
    box(
      0.45,
      h,
      0.04,
      0x00c2ff,
      12.7 + i * 0.72,
      0.98 + h / 2,
      -13.66,
      null,
      glow(0x00c2ff, 1.4),
    ),
  );
  box(
    3,
    2,
    0.05,
    mat({
      map: sky,
      emissive: 0xffffff,
      emissiveMap: sky,
      emissiveIntensity: 0.55,
    }),
    18.9,
    2.1,
    -13.82,
  );
  [
    [11.5, 0x4ade80],
    [16, 0x2dd4bf],
  ].forEach((d) => {
    desk(d[0], -8.5, d[1], 0x0d9488);
    pendant(d[0], -8.5, 0x0d9488, d[0] === 16);
  });
  box(0.06, 1.6, 3, 0xffffff, 20.75, 1.9, -6.5);
  box(0.02, 0.06, 1.4, 0x0d6efd, 20.7, 2.3, -6.8);
  box(0.02, 0.06, 1, 0xffb23e, 20.7, 2, -6.2);
  cyl(0.6, 0.6, 0.06, white, 18.6, 1.15, -4.2);
  cyl(0.05, 0.05, 1.1, 0x111827, 18.6, 0.6, -4.2);
  plant(9, -12.9, 1.2);
  plant(20.3, -2.5, 1);
  rug(13.8, -4.6, 2, 0x0d9488, 0x99f6e4);

  // PANTRY
  box(0.8, 1, 9, 0xf8fafc, -20.4, 0.6, 7.8);
  box(0.9, 0.08, 9.1, 0xe7e5e4, -20.4, 1.12, 7.8, null, { roughness: 0.2 });
  box(1.2, 2.4, 1.1, 0xcbd5e1, -20.2, 1.3, 13, null, {
    metalness: 0.6,
    roughness: 0.3,
  });
  box(4.4, 1.05, 1.1, 0x0a1d3b, -16, 0.62, 12.8);
  box(4.6, 0.09, 1.25, 0xf5f5f4, -16, 1.18, 12.8, null, { roughness: 0.15 });
  box(0.5, 0.55, 0.45, 0x1f2937, -17.3, 1.5, 12.8, null, { metalness: 0.5 });
  ball(0.06, 0xff4d4d, -17.15, 1.6, 12.56, glow(0xff4d4d, 2));
  cyl(0.32, 0.22, 0.15, 0xffffff, -15, 1.3, 12.7);
  [
    [-15.1, 0xf97316],
    [-14.9, 0xfacc15],
    [-15, 0xef4444],
  ].forEach((f, i) =>
    ball(0.08, f[1], f[0], 1.42 + (i === 2 ? 0.05 : 0), 12.7 + (i - 1) * 0.08),
  );
  cyl(1.15, 1.15, 0.08, oak, -17.6, 1.05, 6.6);
  cyl(0.1, 0.25, 1, 0x111827, -17.6, 0.55, 6.6);
  [0, 2.1, 4.2].forEach((a) => {
    const sx = -17.6 + Math.cos(a) * 1.5,
      sz = 6.6 + Math.sin(a) * 1.5;
    cyl(0.32, 0.32, 0.08, 0xffb23e, sx, 0.78, sz);
    cyl(0.04, 0.04, 0.7, 0x111827, sx, 0.4, sz);
  });
  [-0.6, 0, 0.6].forEach((o) => pendant(-17.6 + o, 6.6, 0xffb23e, o === 0));
  plant(-12.7, 2.2, 1.1);

  // LOUNGE
  rug(-7.6, 9.2, 3.1, 0xe9dcc6, 0xd1bfa0);
  box(5.2, 0.5, 1.4, 0x1d3a6b, -7.8, 0.45, 12.3);
  box(5.2, 0.9, 0.4, 0x1d3a6b, -7.8, 0.85, 12.95);
  box(1.4, 0.5, 3.6, 0x1d3a6b, -10.9, 0.45, 10.4);
  box(0.4, 0.9, 3.6, 0x1d3a6b, -11.5, 0.85, 10.4);
  [
    [-9.6, 0xffb23e],
    [-8, 0x00c2ff],
    [-6.4, 0xf8fafc],
  ].forEach((cc) =>
    box(0.6, 0.5, 0.2, cc[1], cc[0], 0.95, 12.6, null, { roughness: 1 }),
  );
  cyl(0.85, 0.85, 0.08, oak, -7.8, 0.62, 9.6);
  cyl(0.12, 0.3, 0.45, 0x111827, -7.8, 0.35, 9.6);
  cyl(0.1, 0.1, 0.2, 0xffffff, -7.6, 0.76, 9.5);
  cyl(0.05, 0.05, 2.4, 0x111827, -11.4, 1.3, 13.3);
  const arc = new T.Mesh(
    new T.TorusGeometry(0.9, 0.04, 8, 30, Math.PI / 1.4),
    M(0x111827),
  );
  arc.position.set(-10.9, 2.5, 13.3);
  arc.rotation.z = Math.PI * 0.1;
  scene.add(arc);
  ball(0.25, 0xfff3d6, -10.2, 2.25, 13.2, glow(0xffe2a8, 2.5));
  const fl = new T.PointLight(0xffd9a0, 0.6 * Math.PI, 8, 2);
  fl.position.set(-10, 2, 12.5);
  scene.add(fl);
  box(2.6, 0.08, 1.5, 0x166534, -1.6, 0.95, 6.2, null, { roughness: 0.6 });
  box(0.04, 0.16, 1.5, 0xffffff, -1.6, 1.06, 6.2);
  box(2.55, 0.02, 0.03, 0xffffff, -1.6, 1.0, 6.2);
  [
    [-2.7, 5.6],
    [-0.5, 5.6],
    [-2.7, 6.8],
    [-0.5, 6.8],
  ].forEach((p) => box(0.08, 0.9, 0.08, 0x111827, p[0], 0.5, p[1]));
  [
    [-0.9, 11.4, 0x00c2ff],
    [0.7, 10, 0xffb23e],
  ].forEach((b) => {
    const bb = ball(0.75, b[2], b[0], 0.6, b[1], { roughness: 1 });
    bb.scale.set(1, 0.7, 1);
  });
  plant(-11.4, 2.4, 1.4);
  plant(1.4, 13.2, 1.2);
  plant(1.4, 2.4, 1);

  // GYM
  [3.8, 7.2].forEach((x) => {
    box(1.1, 0.22, 2.4, 0x111827, x, 0.28, 10.8);
    box(0.95, 0.04, 2.2, 0x374151, x, 0.41, 10.8);
    box(0.08, 1.3, 0.08, 0x9ca3af, x - 0.5, 1, 9.75);
    box(0.08, 1.3, 0.08, 0x9ca3af, x + 0.5, 1, 9.75);
    box(1.1, 0.35, 0.12, 0x0d6efd, x, 1.65, 9.75, null, glow(0x0d6efd, 0.6));
  });
  box(0.5, 0.9, 2.8, 0x111827, 8.4, 0.55, 5.5);
  [4.4, 5, 5.6, 6.2, 6.8].forEach((z) => {
    cyl(0.12, 0.12, 0.08, 0x6b7280, 8.4, 1.05, z, { metalness: 0.6 });
  });
  box(0.7, 0.35, 1.8, 0x1f2937, 6.6, 0.45, 7.2);
  box(0.6, 0.1, 1.7, 0xffb23e, 6.6, 0.67, 7.2);
  cyl(0.02, 0.02, 1, 0x9ca3af, 2.9, 2.8, 4.2);
  cyl(0.3, 0.3, 1.2, 0xb91c1c, 2.9, 1.7, 4.2, { roughness: 0.6 });
  [
    [3.2, 13.1, 0x00c2ff],
    [4.6, 13.1, 0xf472b6],
  ].forEach((y) => box(1.1, 0.03, 0.8, y[2], y[0], 0.2, y[1]));
  box(0.04, 1.8, 3.6, 0xdde7f3, 8.9, 1.2, 9, null, {
    metalness: 0.9,
    roughness: 0.05,
  });

  // SPACE NAP ROOM
  [
    [12.3, 6.2],
    [17.6, 6.2],
    [12.3, 11],
    [17.6, 11],
  ].forEach((p) => {
    const pod = new T.Mesh(
      new T.CapsuleGeometry(0.95, 2.3, 8, 20),
      M(0x312e81, { roughness: 0.35 }),
    );
    pod.rotation.z = Math.PI / 2;
    pod.position.set(p[0], 1, p[1]);
    add(pod);
    box(2.7, 0.06, 1.25, 0xe0e7ff, p[0], 1.6, p[1], null, { roughness: 1 });
    box(0.6, 0.18, 0.9, 0xf8fafc, p[0] - 1.05, 1.72, p[1]);
    const rim = new T.Mesh(
      new T.TorusGeometry(0.98, 0.04, 8, 40),
      M(0x00c2ff, glow(0x00c2ff, 2)),
    );
    rim.position.set(p[0] + 1.6, 1, p[1]);
    rim.rotation.y = Math.PI / 2;
    scene.add(rim);
  });
  const R = rnd(5);
  for (let i = 0; i < 70; i++) {
    const st = new T.Mesh(
      new T.SphereGeometry(0.04 + R() * 0.05, 8, 6),
      M(0xfde68a, glow(0xfde68a, 3)),
    );
    st.position.set(9.8 + R() * 10.4, 2.6 + R() * 2.2, 1.8 + R() * 11.6);
    scene.add(st);
  }
  ball(0.75, 0xfef3c7, 19.6, 4.3, 2.8, glow(0xfef3c7, 1.6));
  ball(0.5, 0xf97316, 11, 3.6, 3.5, glow(0xf97316, 0.5));
  const sat = ball(0.55, 0xfbbf24, 15.5, 4.1, 9, glow(0xfbbf24, 0.4));
  const sr = new T.Mesh(
    new T.TorusGeometry(0.95, 0.07, 8, 40),
    M(0xfde68a, glow(0xfde68a, 0.8)),
  );
  sr.position.copy(sat.position);
  sr.rotation.x = 1.2;
  scene.add(sr);
  const np = new T.PointLight(0x818cf8, 1 * Math.PI, 12, 2);
  np.position.set(15, 3, 8);
  scene.add(np);
  const nl = label(
    T,
    "Agents never sleep. This is for the humans.",
    "rgba(10,29,59,.85)",
    "#FDE68A",
    7,
  );
  nl.position.set(15, 3.3, 12.6);
  scene.add(nl);

  // characters
  const S = {
    ops1: [-17.5, -7.2],
    ops2: [-14, -7.2],
    ops3: [-10.5, -7.2],
    st1: [-3.5, -7.2],
    st2: [0.5, -7.2],
    st3: [4.5, -7.2],
    wall: [0.5, -12.4],
    gr1: [11.5, -7.2],
    gr2: [16, -7.2],
    screen: [14.5, -12.3],
    coffee: [-15, 11.6],
    table: [-15.4, 7.6],
    sofa: [-6, 10.4],
    gym: [3.8, 10.8],
    nap: [15, 4],
    check: [0.5, -5.6],
  };
  const defs = [
    {
      id: "franzh",
      name: "Franzh",
      role: "Operations Agent",
      color: 0x0d6efd,
      plan: [
        [S.ops1, "Sorting the inbox and flagging what needs a reply", 9],
        [[0.5, -6.2], "Handing today’s report to Article Writer", 4],
        [S.ops1, "Updating the client tracker", 9],
      ],
    },
    {
      id: "cassy",
      name: "Cassy",
      role: "Client Support Agent",
      color: 0x0891b2,
      plan: [
        [S.ops2, "Replying to new support tickets", 10],
        [[-11.4, -6.3], "Passing a tricky ticket to Mikkie", 4],
        [S.ops2, "Updating the FAQ with a new answer", 9],
      ],
    },
    {
      id: "mikkie",
      name: "Mikkie",
      role: "Support Representative",
      color: 0xf97316,
      human: true,
      plan: [
        [S.ops3, "Reviewing tickets Cassy escalated", 12],
        [S.coffee, "Coffee break. The agents keep going.", 7],
        [S.ops3, "Calling a client back about billing", 10],
      ],
    },
    {
      id: "video",
      name: "Video Director",
      role: "Video Agent",
      color: 0x7c3aed,
      plan: [
        [S.st1, "Writing next week’s video script", 10],
        [[13.4, -11.6], "Sharing the video plan with Community Growth", 5],
        [[-0.8, -12.3], "Pinning shot ideas on the content wall", 5],
      ],
    },
    {
      id: "writer",
      name: "Article Writer",
      role: "Writing Agent",
      color: 0xdb2777,
      plan: [
        [S.st2, "Fact-checking an article draft", 11],
        [[-16.6, -6.3], "Delivering a finished draft to Franzh", 4],
      ],
    },
    {
      id: "veditor",
      name: "Video Editor",
      role: "AI Video Agent",
      color: 0xf7941d,
      plan: [
        [[5.9, -10.3], "Rendering 128 short video versions", 10],
        [[-3.5, -6.3], "Sending the best cuts to Video Director", 4],
        [[13.6, -6.3], "Handing the posting schedule to Community Growth", 4],
        [[5.9, -10.3], "Running brand and compliance checks on new videos", 8],
      ],
    },
    {
      id: "brand",
      name: "Brand Strategist",
      role: "Strategy Agent",
      color: 0xea580c,
      plan: [
        [[1.8, -12.3], "Reviewing the content wall for tone", 7],
        [S.st3, "Writing two new content angles", 10],
      ],
    },
    {
      id: "engager",
      name: "Community Engager",
      role: "Engagement Agent",
      color: 0x16a34a,
      plan: [
        [S.gr1, "Replying to comments on today’s post", 11],
        [[15, -6.3], "Syncing with Community Growth", 4],
      ],
    },
    {
      id: "growth",
      name: "Community Growth",
      role: "Growth Agent",
      color: 0x0d9488,
      plan: [
        [S.gr2, "Finding new communities to join", 11],
        [[15.6, -12.3], "Checking this week’s growth chart", 6],
      ],
    },
    {
      id: "mabel",
      name: "Mabel",
      role: "Quality Lead",
      color: 0xffb23e,
      human: true,
      plan: [
        [S.check, "Reviewing agent work before it goes to the client", 9],
        [[-6.2, 10.6], "Planning the week with the AI team in the lounge", 7],
        [[-15.8, 11.7], "Grabbing a coffee. The agents keep going.", 6],
        [S.gym, "Quick run on the treadmill. The agents are still working.", 7],
        [S.check, "Approving today\u2019s deliverables", 8],
      ],
    },
  ];
  const pick = [];
  const chars = {};
  defs.forEach((d, i) => {
    const g = new T.Group(),
      skin = [0xf1c9a5, 0xd9a47a, 0xc68b5e][i % 3];
    const legs = [-0.15, 0.15].map((x) => {
      const p = new T.Group();
      p.position.set(x, 0.62, 0);
      box(0.24, 0.62, 0.26, 0x1e293b, 0, -0.31, 0, p);
      g.add(p);
      return p;
    });
    const arms = [-0.43, 0.43].map((x) => {
      const p = new T.Group();
      p.position.set(x, 1.25, 0);
      box(0.18, 0.6, 0.2, d.color, 0, -0.3, 0, p);
      g.add(p);
      return p;
    });
    const body = new T.Group();
    g.add(body);
    box(0.66, 0.72, 0.4, d.color, 0, 0.98, 0, body);
    box(0.52, 0.5, 0.48, skin, 0, 1.62, 0, body);
    box(0.56, 0.16, 0.52, d.human ? 0x2b1d14 : 0x0a1d3b, 0, 1.92, -0.02, body);
    box(0.08, 0.08, 0.02, 0x0a1d3b, -0.12, 1.66, 0.245, body);
    box(0.08, 0.08, 0.02, 0x0a1d3b, 0.12, 1.66, 0.245, body);
    if (d.human) {
      box(0.62, 0.08, 0.1, 0xffb23e, 0, 1.78, 0, body);
      box(0.16, 0.16, 0.06, 0xffffff, 0.18, 1.12, 0.22, body);
    } else {
      box(0.04, 0.3, 0.04, 0xcbd5e1, 0, 2.14, 0, body);
      const tip = new T.Mesh(
        new T.SphereGeometry(0.1, 12, 10),
        M(0x2fd0ff, { emissive: 0x2fd0ff, emissiveIntensity: 1.2 }),
      );
      tip.position.set(0, 2.32, 0);
      body.add(tip);
    }
    const lb = label(
      T,
      d.name,
      d.human ? "#FFB23E" : "rgba(10,29,59,.85)",
      d.human ? "#0A1D3B" : "#FFFFFF",
    );
    lb.position.set(0, 3, 0);
    g.add(lb);
    g.traverse((o) => {
      o.userData.cid = d.id;
      if (o.isMesh) pick.push(o);
    });
    const st = d.plan[0][0];
    g.position.set(st[0] + (i % 2 ? 0.6 : -0.6), 0.12, st[1] + 3);
    scene.add(g);
    chars[d.id] = Object.assign({}, d, {
      g,
      legs,
      arms,
      body,
      step: -1,
      path: [],
      wait: 0,
      act: "Getting settled in",
      phase: Math.random() * 6,
    });
  });
  const ring = new T.Mesh(
    new T.RingGeometry(0.55, 0.75, 32),
    new T.MeshBasicMaterial({
      color: 0x2fd0ff,
      transparent: true,
      opacity: 0.9,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.visible = false;
  scene.add(ring);

  const deskX = [-17.5, -14, -10.5, -3.5, 0.5, 4.5, 11.5, 16];
  const leg = (a, b) => {
    if (a[1] < -1.5 && b[1] < -1.5 && a[1] > -9.6 !== b[1] > -9.6) {
      const rm = roomAt(a[0], a[1]) || roomAt(b[0], b[1]);
      const cands = deskX
        .flatMap((x) => [x - 1.75, x + 1.75])
        .filter((x) => rm && x > rm.x0 + 0.7 && x < rm.x1 - 0.7);
      const ax = cands.sort(
        (m, n) => Math.abs(m - a[0]) - Math.abs(n - a[0]),
      )[0];
      if (ax !== undefined)
        return [
          [ax, a[1] > -9.6 ? -6.3 : -10.7],
          [ax, b[1] > -9.6 ? -6.3 : -10.7],
          b,
        ];
    }
    return [b];
  };
  const route = (c, to) => {
    const p = c.g.position,
      a = roomAt(p.x, p.z),
      b = roomAt(to[0], to[1]);
    const pts = [];
    if (!(a && b && a === b)) {
      if (a) pts.push([a.cx, a.door]);
      pts.push([a ? a.cx : p.x, 0]);
      if (b) {
        pts.push([b.cx, 0]);
        pts.push([b.cx, b.door]);
      }
    }
    pts.push(to);
    const out = [];
    let prev = [p.x, p.z];
    pts.forEach((q) => {
      leg(prev, q).forEach((x) => out.push(x));
      prev = q;
    });
    return out;
  };
  const next = (c) => {
    c.step = (c.step + 1) % c.plan.length;
    const s = c.plan[c.step];
    c.path = route(c, s[0]);
    c.target = s;
    c.walking = true;
    const rm = roomAt(s[0][0], s[0][1]);
    setAct(
      c,
      "On the way to the " +
        (rm
          ? rm.name.toLowerCase().replace(/\b\w/g, (m) => m.toUpperCase())
          : "hallway") +
        ": " +
        s[1].charAt(0).toLowerCase() +
        s[1].slice(1),
    );
  };
  Object.values(chars).forEach((c) => next(c));

  const view = { th: 0.32, ph: 0.92, rad: 47, auto: true };
  const place = () => {
    view.ph = Math.min(1.25, Math.max(0.35, view.ph));
    view.rad = Math.min(75, Math.max(14, view.rad));
    cam.position.set(
      view.rad * Math.sin(view.ph) * Math.sin(view.th),
      view.rad * Math.cos(view.ph),
      view.rad * Math.sin(view.ph) * Math.cos(view.th),
    );
    cam.lookAt(0, 0, 0.5);
  };
  const resize = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    cam.aspect = w / h;
    cam.fov = w < 640 ? 55 : 38;
    cam.updateProjectionMatrix();
  };
  const ptrs = new Map();
  let drag = null,
    pinch = 0;
  const off = [];
  const on = (el, ev, f, o) => {
    el.addEventListener(ev, f, o);
    off.push(() => el.removeEventListener(ev, f, o));
  };
  on(canvas, "pointerdown", (e) => {
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 1) drag = { x: e.clientX, y: e.clientY, moved: false };
    if (ptrs.size === 2) {
      const v = [...ptrs.values()];
      pinch = Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]);
    }
    canvas.style.cursor = "grabbing";
  });
  on(canvas, "pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 2) {
      const v = [...ptrs.values()],
        dd = Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]);
      if (pinch) view.rad *= pinch / dd;
      pinch = dd;
      view.auto = false;
      if (drag) drag.moved = true;
      place();
      return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    if (drag.moved) {
      view.th -= dx * 0.006;
      view.ph -= dy * 0.005;
      view.auto = false;
      drag.x = e.clientX;
      drag.y = e.clientY;
      place();
    }
  });
  const end = (e) => {
    const was = ptrs.has(e.pointerId);
    ptrs.delete(e.pointerId);
    pinch = 0;
    canvas.style.cursor = "grab";
    if (!was || !drag) return;
    const moved = drag.moved;
    drag = null;
    if (moved || e.type !== "pointerup") return;
    const rc = canvas.getBoundingClientRect();
    const ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rc.left) / rc.width) * 2 - 1,
        -((e.clientY - rc.top) / rc.height) * 2 + 1,
      ),
      cam,
    );
    const hit = ray.intersectObjects(pick, false)[0];
    const id = hit ? hit.object.userData.cid : null;
    setBub(id && id !== bub ? id : null);
  };
  on(canvas, "pointerup", end);
  on(canvas, "pointercancel", end);
  on(canvas, "pointerleave", end);
  on(
    canvas,
    "wheel",
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      view.rad *= e.deltaY > 0 ? 1.08 : 0.92;
      view.auto = false;
      place();
    },
    { passive: false },
  );

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  let visible = true;
  const io = new IntersectionObserver((en) => {
    visible = en[0].isIntersecting;
  });
  io.observe(canvas);
  const timer = new T.Timer(),
    tmp = new T.Vector3();
  const g = { r, ro, io, off, view, place, chars, raf: 0 };
  resize();
  place();
  const loop = () => {
    g.raf = requestAnimationFrame(loop);
    timer.update();
    const dt = Math.min(0.05, timer.getDelta());
    if (!visible) return;
    const t = timer.getElapsed();
    if (view.auto) {
      view.th += dt * 0.05;
      place();
    }
    Object.values(chars).forEach((c) => {
      const p = c.g.position;
      if (c.walking) {
        const w = c.path[0],
          dx = w[0] - p.x,
          dz = w[1] - p.z,
          dist = Math.hypot(dx, dz),
          sp = 2.1 * dt;
        if (dist <= sp) {
          p.x = w[0];
          p.z = w[1];
          c.path.shift();
        } else {
          p.x += (dx / dist) * sp;
          p.z += (dz / dist) * sp;
          c.g.rotation.y = Math.atan2(dx, dz);
        }
        if (!c.path.length) {
          c.walking = false;
          c.wait = c.target[2];
          c.g.rotation.y = Math.PI;
          setAct(c, c.target[1]);
        }
        const sw = Math.sin(t * 9 + c.phase) * 0.6;
        c.legs[0].rotation.x = sw;
        c.legs[1].rotation.x = -sw;
        c.arms[0].rotation.x = -sw * 0.8;
        c.arms[1].rotation.x = sw * 0.8;
        c.body.position.y = Math.abs(Math.sin(t * 9 + c.phase)) * 0.06;
      } else {
        c.wait -= dt;
        c.legs[0].rotation.x = c.legs[1].rotation.x = 0;
        const ty = Math.sin(t * 14 + c.phase) * 0.15;
        c.arms[0].rotation.x = -0.9 + ty;
        c.arms[1].rotation.x = -0.9 - ty;
        c.body.position.y = Math.sin(t * 2 + c.phase) * 0.02;
        if (c.wait <= 0) next(c);
      }
    });
    const sel = bub && chars[bub];
    ring.visible = !!sel;
    if (sel) {
      ring.position.set(sel.g.position.x, 0.16, sel.g.position.z);
      ring.scale.setScalar(1 + Math.sin(t * 4) * 0.08);
    }
    const bubEl = opts.getBubble();
    if (bubEl) {
      if (sel) {
        tmp.set(sel.g.position.x, 3.2, sel.g.position.z).project(cam);
        const x = (tmp.x * 0.5 + 0.5) * canvas.clientWidth,
          y = (-tmp.y * 0.5 + 0.5) * canvas.clientHeight;
        bubEl.style.transform =
          "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
        bubEl.style.visibility = tmp.z < 1 ? "visible" : "hidden";
      } else bubEl.style.visibility = "hidden";
    }
    r.render(scene, cam);
  };
  loop();
  return { g, scene, chars, getBub: () => bub, setBub };
}
