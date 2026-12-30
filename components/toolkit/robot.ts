import {
  Group,
  Mesh,
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  ShaderMaterial,
  Vector3,
  SphereGeometry,
  CatmullRomCurve3,
  TubeGeometry,
  BufferGeometry,
} from "three";

// Studio lighting in view space keeps the visor reflections legible as the head turns.
const fragmentShader = `
varying vec3 n;
varying vec3 p;
uniform vec3 color;
uniform int surface;
float shine(vec3 norm, vec3 dir, float power) {
  return pow(max(dot(norm,normalize(dir)),0.),power);
}
void main(){
  vec3 N=normalize(n);
  float key=dot(N,normalize(vec3(-.45,.8,.65)));
  float rim=pow(1.-max(0.,N.z),3.);
  float top=shine(N,vec3(-.55,.68,.64),16.);
  float edge=shine(N,vec3(.9,.5,.25),10.);
  vec3 c=color*(.73+.33*key)+vec3(.018,.05,.13)*(1.-key);
  c+=vec3(.14,.16,.22)*rim+vec3(.25)*top+vec3(.45)*edge;
  c+=.21*shine(N,vec3(-.91,-.32,.12),10.);
  if(surface==1){
    c=color*(.76+.42*key)+vec3(.06,.12,.24)*(1.-key)*.44;
    c+=vec3(.36,.46,.65)*rim+vec3(.42)*top+vec3(.52)*edge;
    c+=vec3(.5,.55,.7)*shine(N,vec3(-.5,.69,.65),85.);
    c+=vec3(.12,.22,.35)*shine(N,vec3(-.8,-.32,.2),15.);
  }
  if(surface==2){
    c=vec3(.017,.04,.102)+vec3(.11,.16,.25)*rim;
    c+=vec3(.22,.26,.34)*top+vec3(.23,.33,.48)*edge;
    c+=vec3(.055,.068,.096)*smoothstep(.88,.92,p.y+.16*p.x);
    c+=vec3(.09,.16,.25)*shine(N,vec3(-.86,-.52,.12),10.);
    c+=vec3(.02,.25,.5)*exp(-7.*length(vec2(abs(p.x)-.43,p.y-.60)));
  }
  if(surface==3) c=color+vec3(.4,.3,.18)*max(0.,N.y);
  if(surface==4) c*=.45+.55*smoothstep(-.23,.38,-p.y-.64);
  gl_FragColor=vec4(c,1.);
}`;
const signed = (n: number, k: number) =>
  Math.sign(n) * Math.pow(Math.abs(n), k);
type Triple = [number, number, number];
export function robot(canvas: HTMLCanvasElement, variant = 0) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new Scene();
  const camera = new OrthographicCamera(-2.25, 2.25, 2.25, -2.25, 0.1, 30);
  camera.position.z = 10;
  const shell = new Group(),
    head = new Group(),
    body = new Group();
  scene.add(shell);
  shell.add(head, body);
  const accent = [
    0x084fff, 0x7244ee, 0xff6e17, 0x008e86, 0x125bed, 0xde3375, 0x273150,
  ][variant];
  const white = 0xfbfaff,
    steel = 0x50608c,
    ink = 0x141d3c;
  const materials = new Map<string, ShaderMaterial>();
  const geometries = new Set<BufferGeometry>();
  function mesh(
    parent: Group,
    geo: BufferGeometry,
    at: Triple,
    tint: number,
    surface = 0,
  ) {
    const key = tint + "-" + surface;
    if (!materials.has(key))
      materials.set(
        key,
        new ShaderMaterial({
          uniforms: {
            color: {
              value: new Vector3(
                tint >> 16,
                (tint >> 8) & 255,
                tint & 255,
              ).divideScalar(255),
            },
            surface: { value: surface },
          },
          vertexShader: `varying vec3 n;varying vec3 p;void main(){n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader,
        }),
      );
    geometries.add(geo);
    const part = new Mesh(geo, materials.get(key));
    part.position.set(...at);
    parent.add(part);
    return part;
  }
  function pod(
    parent: Group,
    at: Triple,
    size: Triple,
    k: number,
    tint: number,
    surface = 0,
    taper = 0,
  ) {
    const geo = new SphereGeometry(
        1,
        size[0] > 1 ? 128 : 40,
        size[0] > 1 ? 80 : 28,
      ),
      v = geo.attributes.position;
    for (let i = 0; i < v.count; i++) {
      const y = signed(v.getY(i), k);
      v.setXYZ(
        i,
        signed(v.getX(i), k) * size[0] * (1 + taper * y),
        y * size[1],
        signed(v.getZ(i), k) * size[2],
      );
    }
    geo.translate(...at);
    geo.computeVertexNormals();
    return mesh(parent, geo, [0, 0, 0], tint, surface);
  }
  function line(
    parent: Group,
    points: Triple[],
    r: number,
    color: number,
    surface = 1,
  ) {
    const path = new CatmullRomCurve3(points.map((pt) => new Vector3(...pt)));
    mesh(
      parent,
      new TubeGeometry(path, 32, r, 12, false),
      [0, 0, 0],
      color,
      surface,
    );
    for (const pt of [points[0], points[points.length - 1]])
      pod(parent, pt, [r, r, r], 1, color, surface);
  }
  pod(head, [0, 0.55, 0], [1.39, 1.04, 1.04], 0.71, white);
  pod(head, [0, 0.53, 0.62], [1.25, 0.871, 0.527], 0.72, 0x62749a);
  pod(head, [0, 0.53, 0.65], [1.221, 0.832, 0.526], 0.72, ink, 1);
  pod(head, [0, 0.53, 0.68], [1.166, 0.78, 0.515], 0.72, ink, 2);
  for (const s of [-1, 1]) {
    pod(head, [1.33 * s, 0.5, -0.03], [0.205, 0.512, 0.498], 0.7, steel);
    pod(head, [1.427 * s, 0.5, -0.03], [0.213, 0.495, 0.49], 0.75, accent, 1);
    pod(head, [1.59 * s, 0.5, -0.03], [0.058, 0.345, 0.34], 0.88, 0x82caff, 1);
    pod(head, [1.61 * s, 0.5, -0.03], [0.072, 0.315, 0.311], 0.9, accent, 1);
  }
  const eyes = [-1, 1].map((s) => {
    const eye = new Group();
    head.add(eye);
    eye.position.set(0.435 * s, 0.57, 1.186);
    pod(eye, [0, 0, 0], [0.109, 0.218, 0.049], 0.75, 0x40dfff, 3);
    return eye;
  });
  line(
    head,
    [
      [-0.15, 0.291, 1.18],
      [0, 0.22, 1.184],
      [0.15, 0.291, 1.18],
    ],
    0.031,
    0x62ddff,
    3,
  );
  line(
    head,
    [
      [0.71, 1.386, -0.06],
      [0.89, 1.84, -0.08],
    ],
    0.043,
    steel,
  );
  pod(head, [0.89, 1.84, -0.08], [0.136, 0.136, 0.136], 1, accent, 1);
  pod(body, [0, -0.46, 0], [0.485, 0.24, 0.46], 0.64, ink);
  pod(body, [0, -1.04, 0], [0.818, 0.831, 0.72], 0.84, white, 4, 0.17);
  pod(body, [0, -1.722, 0], [0.438, 0.168, 0.43], 0.72, accent, 1);
  // Inlaid N badge
  for (const s of [-1, 1])
    line(
      body,
      [
        [s * 0.157, -0.9, 0.724],
        [s * 0.157, -1.237, 0.715],
      ],
      0.054,
      accent,
    );
  line(
    body,
    [
      [-0.154, -0.9, 0.728],
      [0.154, -1.237, 0.72],
    ],
    0.054,
    accent,
  );
  const arms = [-1, 1].map((s) => {
    const arm = new Group();
    body.add(arm);
    arm.position.set(s * 1.07, -0.99, 0.03);
    arm.rotation.z = s * 0.43;
    pod(arm, [0, 0, 0], [0.245, 0.52, 0.31], 0.97, white, 0, 0.13);
    pod(arm, [0, 0.371, 0], [0.208, 0.133, 0.246], 0.94, accent, 1);
    return arm;
  });
  if (variant) {
    // Headsets, reading glasses and visors distinguish specialists.
    if (variant === 1 || variant === 4) {
      line(
        head,
        [
          [1.53, 0.36, 0.15],
          [1.52, 0.06, 0.79],
          [1.22, -0.13, 1.02],
          [0.86, -0.14, 1.14],
        ],
        0.037,
        ink,
      );
      pod(head, [0.81, -0.14, 1.14], [0.174, 0.094, 0.082], 0.72, accent, 1);
    } else if (variant === 3 || variant === 6) {
      for (const s of [-1, 1]) {
        const ring: Triple[] = Array.from({ length: 33 }, (_, i) => [
          s * (0.49 + 0.42 * Math.cos((i * Math.PI) / 16)),
          0.57 + 0.387 * Math.sin((i * Math.PI) / 16),
          1.236,
        ]);
        line(head, ring, 0.043, accent);
      }
      line(
        head,
        [
          [-0.07, 0.57, 1.24],
          [0, 0.61, 1.24],
          [0.07, 0.57, 1.24],
        ],
        0.042,
        accent,
      );
    } else {
      pod(head, [0, 1.335, -0.11], [1.23, 0.49, 1.02], 0.84, accent, 1);
      pod(head, [0, 1.33, 0.78], [1.24, 0.087, 0.71], 0.73, accent, 1);
    }
  }
  function draw(time = 0, x = 0, y = 0) {
    shell.position.y = 0.06 * Math.sin(time * 1.55);
    head.rotation.set(
      0.084 + y * 0.13,
      -0.32 + x * 0.31 + 0.038 * Math.sin(time),
      0.105 + 0.024 * Math.sin(time * 1.42),
    );
    body.rotation.set(-0.04, -0.26 + x * 0.15, 0.085);
    arms[1].rotation.z = 0.53 + 0.1 * Math.sin(time * 1.55);
    arms[0].rotation.z = -0.43 - 0.09 * Math.sin(time * 1.55);
    for (const eye of eyes)
      eye.scale.y =
        1 - 0.93 * Math.pow(Math.max(0, Math.cos(time * 1.42 + 2)), 180);
    if (variant) {
      head.rotation.y = variant % 2 ? -0.37 : 0.32;
      head.rotation.z = variant % 2 ? 0.09 : -0.08;
      body.rotation.y = head.rotation.y;
    }
    renderer.render(scene, camera);
  }
  return {
    draw,
    resize(size: number) {
      renderer.setSize(size, size, false);
      draw();
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
