// Kit per modellare un mobile nel suo riferimento, in cm, visto da chi gli sta davanti:
//   x = da sinistra a destra (0 = centro), y = altezza, z = dal muro verso la stanza.
// Il gruppo viene poi appoggiato al muro giusto e girato (vedi place in mobili.js).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { cm, box, worldUV } from './util.js';

const V = (p) => new THREE.Vector3(cm(p[0]), cm(p[1]), cm(p[2]));

export class Kit {
  constructor(group = new THREE.Group()) {
    this.g = group;
  }
  add(geo, mat, x = 0, y = 0, z = 0, cast = true) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(cm(x), cm(y), cm(z));
    m.castShadow = cast;
    m.receiveShadow = true;
    this.g.add(m);
    return m;
  }
  // sotto-gruppo con posizione, rotazione attorno a y e inclinazione
  sub(x = 0, z = 0, ry = 0, y = 0, rx = 0, rz = 0) {
    const g = new THREE.Group();
    g.position.set(cm(x), cm(y), cm(z));
    g.rotation.set(rx, ry, rz, 'YXZ');
    this.g.add(g);
    return new Kit(g);
  }
  // scatola con spigoli smussati (pannelli, corpi dei mobili)
  b(x0, z0, x1, z1, y0, y1, mat, cast = true) {
    const m = box(cm(x0), cm(z0), cm(x1), cm(z1), cm(y0), cm(y1), mat, cast);
    this.g.add(m);
    return m;
  }
  // scatola semplice, per i dettagli piccoli
  p(x0, z0, x1, z1, y0, y1, mat, cast = false) {
    const g = new THREE.BoxGeometry(cm(x1 - x0), cm(y1 - y0), cm(z1 - z0));
    worldUV(g, cm((x0 + x1) / 2), cm((y0 + y1) / 2), cm((z0 + z1) / 2));
    return this.add(g, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, cast);
  }
  // imbottito: scatola molto arrotondata
  soft(x0, z0, x1, z1, y0, y1, r, mat) {
    const w = cm(x1 - x0), h = cm(y1 - y0), d = cm(z1 - z0);
    const g = new RoundedBoxGeometry(w, h, d, 5, Math.min(cm(r), Math.min(w, h, d) * 0.49));
    worldUV(g, cm((x0 + x1) / 2), cm((y0 + y1) / 2), cm((z0 + z1) / 2));
    return this.add(g, mat, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  }
  // cilindro verticale
  c(x, z, r0, r1, y0, y1, mat, seg = 20, cast = true) {
    return this.add(new THREE.CylinderGeometry(cm(r1), cm(r0), cm(y1 - y0), seg), mat, x, (y0 + y1) / 2, z, cast);
  }
  // disco/bottone rivolto verso la stanza (asse z)
  disc(x, y, z, r, t, mat, seg = 20) {
    const g = new THREE.CylinderGeometry(cm(r), cm(r), cm(t), seg);
    g.rotateX(Math.PI / 2);
    return this.add(g, mat, x, y, z + t / 2, false);
  }
  // ellissoide
  e(x, y, z, rx, ry, rz, mat, seg = 16) {
    const g = new THREE.SphereGeometry(1, seg, Math.max(8, Math.round(seg * 0.7)));
    g.scale(cm(rx), cm(ry), cm(rz));
    g.computeVertexNormals();
    return this.add(g, mat, x, y, z);
  }
  // tubo lungo una serie di punti (dritto o curvo)
  tube(pts, r, mat, curved = true, seg = 24, rs = 8) {
    const v = pts.map(V);
    let path;
    if (curved) path = new THREE.CatmullRomCurve3(v, false, 'centripetal');
    else {
      path = new THREE.CurvePath();
      for (let i = 1; i < v.length; i++) path.add(new THREE.LineCurve3(v[i - 1], v[i]));
    }
    return this.add(new THREE.TubeGeometry(path, seg, cm(r), rs, false), mat);
  }
  // corno: tubo curvo che si assottiglia da r0 a r1
  horn(pts, r0, r1, mat, seg = 24, rs = 14) {
    const path = new THREE.CatmullRomCurve3(pts.map(V));
    const g = new THREE.TubeGeometry(path, seg, 1, rs, false);
    const p = g.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i <= seg; i++) {
      path.getPointAt(i / seg, c);
      const r = cm(r0 + (r1 - r0) * Math.pow(i / seg, 1.4));
      for (let j = 0; j <= rs; j++) {
        const k = i * (rs + 1) + j;
        v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c);
        p.setXYZ(k, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    return this.add(g, mat);
  }
  // barra dritta a sezione tonda
  rod(a, b, r, mat, seg = 10) {
    const A = V(a), B = V(b);
    const m = this.add(new THREE.CylinderGeometry(cm(r), cm(r), A.distanceTo(B), seg), mat);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize());
    return m;
  }
  // sagoma vista dall'alto, estrusa in altezza
  plan(pts, y0, y1, mat, bevel = 0) {
    const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(cm(x), -cm(z))));
    const h = cm(y1 - y0), bv = cm(bevel);
    const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bv, bevelEnabled: bevel > 0, bevelSize: bv, bevelThickness: bv, bevelOffset: -bv, bevelSegments: 3, curveSegments: 12 });
    g.translate(0, 0, bv);
    g.rotateX(-Math.PI / 2);
    worldUV(g);
    return this.add(g, mat, 0, y0, 0);
  }
  // sagoma vista di fronte, estrusa in profondità
  front(pts, z0, z1, mat, bevel = 0) {
    const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(cm(x), cm(y))));
    const h = cm(z1 - z0), bv = cm(bevel);
    const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bv, bevelEnabled: bevel > 0, bevelSize: bv, bevelThickness: bv, bevelOffset: -bv, bevelSegments: 3, curveSegments: 12 });
    g.translate(0, 0, bv);
    worldUV(g);
    return this.add(g, mat, 0, 0, z0);
  }
  // superficie libera: fn(u, v) -> [x, y, z] in cm; su, sv = misura reale del telo (per la trama)
  sheet(fn, nu, nv, su, sv, mat, closeU = false) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= nv; j++)
      for (let i = 0; i <= nu; i++) {
        const [x, y, z] = fn(i / nu, j / nv);
        pos.push(cm(x), cm(y), cm(z));
        uv.push(cm((i / nu) * su), cm((j / nv) * sv));
      }
    const w = nu + 1;
    for (let j = 0; j < nv; j++)
      for (let i = 0; i < nu; i++) {
        const a = j * w + i;
        idx.push(a, a + w, a + 1, a + 1, a + w, a + w + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    if (closeU) {
      // giunta della superficie chiusa: stessa normale ai due capi
      const n = g.attributes.normal;
      for (let j = 0; j <= nv; j++) {
        const a = j * w, b = j * w + nu;
        const v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize();
        n.setXYZ(a, v.x, v.y, v.z);
        n.setXYZ(b, v.x, v.y, v.z);
      }
    }
    g.userData.wuv = true;
    return this.add(g, mat);
  }
  // pelle tesa fra sezioni orizzontali: outline(t) -> [x, z], sezioni [y, scalaX, scalaZ, centroZ]
  loft(outline, sections, mat, seg = 40) {
    return this.sheet((u, v) => {
      const s = sections[Math.round(v * (sections.length - 1))];
      const [x, z] = outline(1 - u); // verso orario: normali verso l'esterno
      return [x * s[1], s[0], s[3] + (z - s[3]) * s[2]];
    }, seg, sections.length - 1, 100, 60, mat, true);
  }
  // guanciale: due facce bombate con gli angoli a punta
  pillow(x, y, z, w, d, h, mat, ry = 0, rx = 0, rz = 0) {
    const k = this.sub(x, z, ry, y, rx, rz);
    const f = (a) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(a), 3)), 0.55);
    for (const s of [1, -1]) {
      k.sheet((u, v) => {
        const a = (s > 0 ? v : 1 - v) * 2 - 1, b = u * 2 - 1;
        const pin = 1 - 0.05 * (1 - a * a), pin2 = 1 - 0.05 * (1 - b * b);
        return [(b * w * pin) / 2, (s * h * f(a) * f(b)) / 2, (a * d * pin2) / 2];
      }, 14, 12, w, d, mat);
    }
  }
  // maniglia a ponte: barra con due attacchi, sul fronte z
  pull(x, y, z, len, mat, vert = false, out = 3, r = 0.55) {
    const h = len / 2;
    const P = (t, o) => (vert ? [x, y + t, z + o] : [x + t, y, z + o]);
    this.rod(P(-h, 0), P(-h, out), r, mat, 8);
    this.rod(P(h, 0), P(h, out), r, mat, 8);
    this.rod(P(-h - r, out), P(h + r, out), r, mat, 8);
  }
}
