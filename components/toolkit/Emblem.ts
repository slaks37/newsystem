import {
  Group,
  Mesh,
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  ShaderMaterial,
  Shape,
  ExtrudeGeometry,
  Vector3,
  BufferGeometry,
} from "three";

// Rounded freeform facets share the same studio lighting on the live mark and the posters.
export function studio(canvas: HTMLCanvasElement, extent = 2.53) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new Scene(),
    group = new Group();
  scene.add(group);
  const camera = new OrthographicCamera(
    -extent,
    extent,
    extent,
    -extent,
    0.1,
    30,
  );
  camera.position.z = 10;
  const materials = new Map<string, ShaderMaterial>();
  const geometries = new Set<BufferGeometry>();
  const rgb = (n: number) =>
    new Vector3(n >> 16, (n >> 8) & 255, n & 255).divideScalar(255);
  function add(geometry: BufferGeometry, base: number, light = base, mode = 0) {
    const key = [base, light, mode].join("-");
    if (!materials.has(key))
      materials.set(
        key,
        new ShaderMaterial({
          uniforms: {
            base: { value: rgb(base) },
            light: { value: rgb(light) },
            mode: { value: mode },
          },
          vertexShader: `varying vec3 n; varying vec3 world;
       void main(){n=normalMatrix*normal;world=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `varying vec3 n;varying vec3 world;uniform vec3 base,light;uniform float mode;
     float spot(vec3 n,vec3 d,float k){return pow(max(0.,dot(n,normalize(d))),k);}
     void main(){
       vec3 N=normalize(n);
       float h=world.y*.28-world.x*.10+.46;
       float rim=pow(1.-abs(N.z),2.8);
       float key=dot(N,normalize(vec3(-.46,.78,.72)));
       float band=world.y+.43*world.x+.18*world.z;
       float sky=smoothstep(.32,.82,h);
       vec3 tint=mix(base,light,clamp(h,0.,1.));
       vec3 color=tint*(.67+.43*key)+vec3(.012,.027,.077)*(1.-key);
       if(mode>0.){
         color=tint*(.56+.45*key+.18*sky)+vec3(.008,.014,.06);
         color+=vec3(.02,.08,.16)*smoothstep(.38,.46,band);
         color+=vec3(.015,.04,.15)*exp(-4.*abs(band+1.2));
         if(mode==2.)color*=.57+.43*smoothstep(.12,.96,abs(world.x+world.y*.84));
         color+=vec3(.08,.27,.52)*pow(abs(N.x),5.)*(.7+.3*cos(band*5.));
         color+=vec3(.04,.09,.23)*pow(abs(N.y),6.);
         color+=vec3(.17,.29,.55)*pow(max(0.,1.-abs(N.z-.88)*12.),3.);
       }
       color+=vec3(.28,.36,.53)*rim;
       color+=vec3(.42,.48,.60)*spot(N,vec3(-.36,.8,.63),14.);
       color+=vec3(.84,.87,.99)*spot(N,vec3(-.43,.79,.63),96.);
       color+=vec3(.25,.44,.62)*spot(N,vec3(.78,.36,.4),16.);
       color+=vec3(.23,.29,.52)*spot(N,vec3(.32,-.92,.23),12.);
       color+=vec3(.22,.41,.57)*spot(N,vec3(-.82,-.4,.24),16.);
       color+=vec3(.62,.82,1.)*exp(-80.*abs(N.z-.48))*smoothstep(-.45,.34,N.y);
       gl_FragColor=vec4(color,1.);
     }`,
        }),
      );
    geometries.add(geometry);
    const obj = new Mesh(geometry, materials.get(key));
    group.add(obj);
    return obj;
  }
  function draw(t = 0, x = 0, y = 0) {
    group.rotation.set(
      0.22 + y * 0.17 + Math.sin(t * 0.7) * 0.042,
      -0.42 + x * 0.23 + Math.sin(t * 0.55) * 0.085,
      -0.055 + Math.sin(t * 0.56) * 0.035,
    );
    group.position.y = 0.058 * Math.sin(t * 1.1);
    renderer.render(scene, camera);
  }
  return {
    draw,
    group,
    add,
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

export function emblem(canvas: HTMLCanvasElement) {
  const view = studio(canvas);
  // Two upright glass rails and a diagonal fold, each with a silver inner seam.
  function ribbon(
    x: number,
    y: number,
    X: number,
    Y: number,
    r: number,
    depth: number,
    at: number,
    diag: boolean,
  ) {
    const a = Math.atan2(Y - y, X - x),
      shape = new Shape();
    shape.absarc(x, y, r, a + Math.PI / 2, a + 1.5 * Math.PI, false);
    shape.absarc(X, Y, r, a - Math.PI / 2, a + Math.PI / 2, false);
    shape.closePath();
    const bevel = Math.min(0.105, depth * 0.42);
    const geo = new ExtrudeGeometry(shape, {
      depth: depth - 2 * bevel,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 14,
      curveSegments: 44,
    });
    geo.translate(0, 0, at + bevel);
    const back = at < -0.32;
    view.add(
      geo,
      back ? 0x00126d : diag ? 0x2314d9 : 0x0015af,
      back ? 0x168cff : diag ? 0x00aaff : 0x006bfa,
      diag ? 1 : 2,
    );
  }
  for (const sign of [-1, 1]) {
    const x = 1.19 * sign;
    ribbon(x, -1.29, x, 1.29, 0.419, 0.36, -0.6, false);
    ribbon(x, -1.29, x, 1.29, 0.413, 0.48, -0.218, false);
  }
  ribbon(-1.19, 1.29, 1.19, -1.29, 0.414, 0.59, 0.03, true);
  return view;
}
