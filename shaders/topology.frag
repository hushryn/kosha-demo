varying vec2 uvPosition;
uniform vec2 resolution;
uniform vec2 pointer;
uniform float time;
uniform float scroll;
uniform float risk;
uniform vec3 paletteTint;
float hash(float n) { return fract(sin(n * 91.7) * 43758.5453); }
void main() {
  vec2 p = uvPosition * resolution;
  float row = floor(p.y / 46.0);
  float phase = hash(row);
  float turn = (0.14 + phase * 0.65) * resolution.x + pointer.x * 35.0;
  float lane = mod(p.y, 46.0) - 23.0;
  float offset = step(turn, p.x) * mix(-9.0, 9.0, step(0.5, phase));
  float rail = 1.0 - smoothstep(0.3, 1.15, abs(lane - offset));
  float joint = (1.0 - smoothstep(0.35, 1.15, abs(p.x - turn))) * step(min(0.0, offset), lane) * step(lane, max(0.0, offset));
  float travel = fract(time * 0.11 + phase + scroll * 0.18);
  float pulse = 1.0 - smoothstep(0.0, 0.09, abs(uvPosition.x - travel));
  float attention = 1.0 - smoothstep(0.0, 0.65, distance(uvPosition, pointer));
  float mask = smoothstep(0.03, 0.7, uvPosition.x) * smoothstep(0.0, 0.22, uvPosition.y) * (1.0 - smoothstep(0.84, 1.0, uvPosition.y));
  float alpha = (rail + joint) * (0.055 + pulse * 0.20 + attention * 0.055) * mask;
  gl_FragColor = vec4(mix(paletteTint, vec3(0.93, 0.70, 0.36), risk), alpha);
}
