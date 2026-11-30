uniform sampler2D uTexture;
uniform float uScrollDepth;
uniform float uMessageIntensity;

varying vec2 vUv;
varying float vScrollIntensity;
varying float vMessageIntensity;

void main() {
    vec2 scrollUv = vec2(vUv.x, vUv.y + uScrollDepth * vScrollIntensity);
    vec4 color = texture2D(uTexture, scrollUv);

    // Bottom strip of the code screen is a fixed vim statusline stored at (0.5, 0.86) in the texture.
    if (vScrollIntensity > 0.5 && vUv.y > 0.3) {
        color = texture2D(uTexture, vec2(vUv.x + 0.5, vUv.y - 0.3 + 0.86));
    }

    vec2 messageUv = vec2(vUv.x, vUv.y + 0.5);
    vec4 messageColor = texture2D(uTexture, messageUv);

    color = mix(color, messageColor, vMessageIntensity * messageColor.a * uMessageIntensity);

    gl_FragColor = vec4(color.rgb, 1.0);
}