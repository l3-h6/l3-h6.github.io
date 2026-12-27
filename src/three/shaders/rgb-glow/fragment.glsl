varying vec2 vUv;

// Soft light on the wall behind the monitors: blue on the left, through cyan, to teal on the right.
void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float alpha = smoothstep(1.0, 0.0, abs(p.x)) * smoothstep(1.0, 0.0, abs(p.y));
    vec3 blue = vec3(0.3, 0.6, 1.0);
    vec3 cyan = vec3(0.2, 0.82, 0.95);
    vec3 teal = vec3(0.2, 0.85, 0.75);
    vec3 color = mix(mix(blue, cyan, smoothstep(0.1, 0.5, vUv.x)), teal, smoothstep(0.5, 0.9, vUv.x));

    gl_FragColor = vec4(color, alpha * 0.6);
}
