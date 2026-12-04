varying vec2 uvPosition;
void main() {
  uvPosition = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
