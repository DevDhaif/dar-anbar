export const vertexShader =  `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const fragmentShader =  `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uCondense;
  uniform vec2  uResolution;
  uniform vec3  uColor;
  uniform vec2  uMouth;
  uniform float uIntensity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = m * p;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y) * 2.4;

    p.y -= uTime * 0.075;
    p.x += sin(uTime * 0.05 + uv.y * 3.0) * 0.12;

    vec2 warp = vec2(fbm(p + vec2(0.0, uTime * 0.03)), fbm(p + vec2(5.2, 1.3)));
    float n = fbm(p + warp * 1.6);

    float envelope = smoothstep(0.0, 0.5, uv.y) * (1.0 - smoothstep(0.72, 1.05, uv.y));

    float density = pow(clamp(n * envelope, 0.0, 1.0), 1.5);

    float d = distance(uv, uMouth);
    float converge = mix(1.0, smoothstep(0.34, 0.0, d), uCondense);
    float fade = 1.0 - uCondense * 0.88;

    float alpha = density * uIntensity * converge * fade;
    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 1.0));
  }
`;
