// Source for the twelve static category illustrations. Rendered offline to keep WebGL off catalog pages.
import {
  CylinderGeometry,
  TorusGeometry,
  SphereGeometry,
  TubeGeometry,
  CatmullRomCurve3,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { studio } from "../components/toolkit/Emblem";
export { emblem } from "../components/toolkit/Emblem";

type Point = [number, number, number];
export function makeIcon(canvas: HTMLCanvasElement, index: number) {
  const view = studio(canvas, 2.25);
  const [ink, bright] = [
    [0, 0],
    [0x5322d3, 0xb896ff],
    [0xec4103, 0xffb63f],
    [0x00685e, 0x22e0c3],
    [0x1236c4, 0x4595ff],
    [0xd82163, 0xff99bd],
    [0x242556, 0x576fa7],
    [0x9b33e5, 0xf895ff],
    [0xc17a03, 0xffd934],
    [0x16728e, 0x40e1ff],
    [0x039468, 0x6ae681],
    [0xe44839, 0xff8c56],
    [0x2521b6, 0x798fff],
  ][index];
  const white = 0xfdfdff,
    black = 0x142145,
    metal = 0x949bc2;
  function part(geo: Parameters<typeof view.add>[0], p: Point, c = ink) {
    const m = view.add(geo, c, c === ink ? bright : c === metal ? white : c);
    m.position.set(...p);
    return m;
  }
  function box(p: Point, w: number, h: number, d: number, c = ink, r = 0.1) {
    return part(new RoundedBoxGeometry(w, h, d, 6, r), p, c);
  }
  function ring(p: Point, r: number, t: number, c = ink, arc = Math.PI * 2) {
    return part(new TorusGeometry(r, t, 32, 80, arc), p, c);
  }
  function rod(p: Point, r: number, h: number, c = ink, b = r) {
    return part(new CylinderGeometry(r, b, h, 68), p, c);
  }
  function bead(p: Point, r: number, c = ink) {
    return part(new SphereGeometry(r, 32, 20), p, c);
  }
  function stroke(pts: Point[], r: number, c = ink) {
    for (const p of [pts[0], pts[pts.length - 1]]) bead(p, r, c);
    return part(
      new TubeGeometry(
        new CatmullRomCurve3(pts.map((p) => new Vector3(...p))),
        56,
        r,
        18,
        false,
      ),
      [0, 0, 0],
      c,
    );
  }
  switch (index) {
    case 1:
      box([-0.52, -0.69, 0], 0.43, 1.45, 0.54, ink, 0.17).rotation.z = 0.25;
      rod([-0.92, 0.1, 0], 0.54, 0.81, ink).rotation.z = -Math.PI / 2;
      rod([0.19, 0.1, 0], 1.06, 1.55, white, 0.49).rotation.z = -Math.PI / 2;
      rod([0.98, 0.1, 0], 1.04, 0.05, ink).rotation.z = -Math.PI / 2;
      ring([1, 0.1, 0], 1.04, 0.15).rotation.y = Math.PI / 2;
      rod([1.11, 0.1, 0], 0.35, 0.23, white, 0.48).rotation.z = -Math.PI / 2;
      ring([-0.65, 0.1, 0], 0.53, 0.055, bright).rotation.y = Math.PI / 2;
      for (let i = -1; i < 2; i++)
        box([1.67, 0.1 + i * 0.51, 0], 0.39, 0.115, 0.128).rotation.z =
          i * 0.55;
      view.group.rotateZ(0.27);
      break;
    case 2:
      box([0, 0, 0], 2.95, 2.68, 0.55, ink, 0.28);
      box([0, -0.24, 0.14], 2.89, 2.12, 0.48, white, 0.235);
      for (const s of [-1, 1])
        box([s * 0.82, 1.25, 0.26], 0.25, 0.75, 0.29, black, 0.12);
      for (let x = -1; x <= 1; x++)
        for (let y = -1; y <= 1; y++)
          box(
            [x * 0.71, y * 0.51 - 0.25, 0.385],
            0.46,
            0.32,
            0.07,
            x === 1 && y === -1 ? ink : 0xc7d2ee,
            0.066,
          );
      bead([1.12, -0.83, 0.5], 0.69);
      stroke(
        [
          [0.84, -0.82, 1.16],
          [1.03, -1.01, 1.19],
          [1.42, -0.59, 1.16],
        ],
        0.07,
        white,
      );
      view.group.rotateZ(-0.13);
      break;
    case 3:
      rod([-0.37, 0.41, 0], 1, 0.22, 0xbbeeff).rotation.x = Math.PI / 2;
      ring([-0.37, 0.41, 0.1], 0.99, 0.196);
      ring([-0.37, 0.41, 0.18], 0.8, 0.056, white);
      stroke(
        [
          [-0.88, 0.59, 0.24],
          [-0.77, 0.8, 0.24],
          [-0.53, 0.94, 0.24],
        ],
        0.053,
        white,
      );
      box([0.55, -0.51, 0.05], 0.36, 0.52, 0.31, metal, 0.08).rotation.z =
        0.785;
      box([1.08, -1.02, 0.05], 0.62, 1.48, 0.56, ink, 0.25).rotation.z = 0.785;
      break;
    case 4:
      for (let i = 0; i < 3; i++)
        box(
          [-1.13 + i * 1.08, -0.93 + i * 0.295, 0],
          0.76,
          0.98 + i * 0.59,
          0.85,
          [0x91c8ff, 0x508dff, ink][i],
          0.16,
        );
      stroke(
        [
          [-1.52, 0.12, 0],
          [-0.85, 0.71, 0],
          [-0.37, 0.59, 0],
          [0.75, 1.55, 0],
        ],
        0.122,
        ink,
      );
      box([0.72, 1.36, 0.02], 0.238, 0.84, 0.235, ink).rotation.z = 0.13;
      box([0.4, 1.67, 0.02], 0.87, 0.24, 0.24, ink).rotation.z = 0.13;
      break;
    case 5:
      rod([0, 0.19, 0], 0.486, 2.47);
      rod([0, 1.29, 0], 0.5, 0.21, metal);
      rod([0, 1.55, 0], 0.45, 0.32, white);
      rod([0, -1.37, 0], 0.49, 0.68, 0xffcf87, 0.1);
      rod([0, -1.76, 0], 0.18, 0.28, black, 0.02);
      view.group.rotateZ(-0.72);
      break;
    case 6:
      box([0, 0, 0], 3.25, 2.56, 0.48, ink, 0.23);
      box([0, -0.12, 0.23], 2.99, 1.96, 0.14, black);
      for (let i = 0; i < 3; i++)
        bead(
          [-1.18 + i * 0.29, 1.025, 0.26],
          0.081,
          [0xff7056, 0xffc346, 0x45d0a4][i],
        );
      for (const s of [-1, 1])
        stroke(
          [
            [s * 0.77, 0.31, 0.39],
            [s * 1.12, -0.12, 0.39],
            [s * 0.77, -0.55, 0.39],
          ],
          0.096,
          white,
        );
      box([0, -0.15, 0.38], 0.19, 1.26, 0.17, 0x37dffc).rotation.z = -0.31;
      break;
    case 7:
      for (let i = 0; i < 3; i++) {
        const t = (i - 1) * 0.52;
        const m = box(
          [Math.sin(t) * 1.25, Math.cos(t) * 1.39 - 1.18, i * 0.27],
          1.23,
          2.82,
          0.3,
          [0x6551f9, 0xfe729d, ink][i],
          0.16,
        );
        m.rotation.z = -t;
      }
      for (let i = 0; i < 3; i++) {
        box(
          [0.91 - 0.34 * i, 0.49 - 0.585 * i, 0.72],
          0.94,
          0.48,
          0.1,
          [0xff94ef, 0xd688ff, 0xa05afa][i],
        ).rotation.z = -0.52;
      }
      bead([0.045, -1.04, 0.76], 0.13, white);
      break;
    case 8:
      rod([0, 0.2, 0], 1.07, 0.95, black);
      const cap = box([0, 0.74, 0], 2.55, 0.23, 2.55, ink);
      cap.rotation.y = 0.78;
      stroke(
        [
          [0, 0.87, 0],
          [1.1, 0.9, 0.48],
          [1.23, 0.3, 0.56],
          [1.21, -0.68, 0.49],
        ],
        0.068,
        ink,
      );
      rod([1.21, -0.8, 0.49], 0.079, 0.59, ink, 0.199);
      bead([1.21, -0.57, 0.49], 0.13, ink);
      view.group.rotateX(0.23);
      break;
    case 9:
      for (const [x, y, z] of [
        [-0.82, -0.6, 0],
        [0.82, -0.6, 0],
        [0, 0.82, 0],
      ]) {
        box([x, y, z], 1.44, 1.36, 1.25, ink, 0.13);
        box([x, y + 0.41, z + 0.641], 0.33, 0.47, 0.04, white);
        box([x, y + 0.686, z], 0.33, 0.04, 1.22, white);
      }
      break;
    case 10:
      box([0, 0.17, 0], 3, 2.38, 0.85, ink, 0.38);
      box([-0.72, -0.96, 0], 0.79, 0.79, 0.53, ink, 0.18).rotation.z = 0.76;
      for (const x of [-0.77, 0, 0.77]) bead([x, 0.16, 0.42], 0.211, white);
      view.group.rotateZ(0.13);
      break;
    case 11:
      for (let i = 0; i < 5; i++) {
        rod(
          [0, 0, i * 0.09],
          1.61 - 0.32 * i,
          0.19,
          i % 2 ? white : ink,
        ).rotation.x = Math.PI / 2;
      }
      stroke(
        [
          [0, 0, 0.57],
          [1.12, 1.12, 1.36],
        ],
        0.09,
        black,
      );
      box([0.99, 1, 1.38], 0.46, 0.78, 0.29, bright).rotation.z = -0.785;
      break;
    case 12:
      for (let i = 0; i < 3; i++) {
        rod([0, -0.9 + i * 0.9, 0], 1.34, 0.8, ink);
        ring([0, -0.58 + i * 0.9, 0], 1.33, 0.055, white).rotation.x =
          Math.PI / 2;
        bead([0, -0.9 + i * 0.9, 1.34], 0.098, white);
      }
      view.group.rotateX(0.17);
      break;
  }
  const tilt = view.group.quaternion.clone();
  const render = view.resize;
  return {
    dispose: view.dispose,
    resize(size: number) {
      // Preserve the prop's local orientation inside the studio's camera turn.
      const props = view.group.children.slice();
      for (const obj of props) {
        obj.position.applyQuaternion(tilt);
        obj.quaternion.premultiply(tilt);
      }
      render(size);
    },
  };
}
