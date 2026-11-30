#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uMatcap;
uniform sampler2D uMatcapWhite;

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vNormal;
varying vec4 vTint;
varying float vOpen;
varying vec3 vBindPosition;

void main() {
    vec3 viewDir = normalize(vViewPosition);

    vec3 x = normalize(vec3(viewDir.z, 0.0, -viewDir.x));
    vec3 y = cross(viewDir, x);
    vec2 uv = vec2(dot(x, vNormal), dot(y, vNormal)) * 0.495 + 0.5;

    vec3 matcapColor = texture2D(uMatcap, uv).rgb;
    // Outfit: tinted vertices use the white matcap multiplied by their clothing color.
    // Hard edge between garments: undo the interpolation fade so colors don't smear across triangles.
    vec3 tint = vTint.rgb / max(vTint.a, 0.001);
    matcapColor = mix(matcapColor, texture2D(uMatcapWhite, uv).rgb * tint, step(0.5, vTint.a));

    // Unzipped jacket: in bind pose the torso front faces -z and is centered on x = 0.47.
    // The opening widens toward the hem; each edge carries a strip of zipper teeth.
    if (vOpen > 0.01 && vBindPosition.z < 0.45) { // > 0.01 so the opening reaches the neck triangles
        float side = vBindPosition.x - 0.47;
        float halfOpening = 0.1 + (5.05 - vBindPosition.y) * 0.05;
        float d = abs(side);
        vec3 white = texture2D(uMatcapWhite, uv).rgb;
        if (d < halfOpening) {
            matcapColor = white; // sweater
        } else if (d < halfOpening + 0.025) {
            float teeth = step(0.5, fract(vBindPosition.y * 45.0 + (side > 0.0 ? 0.5 : 0.0)));
            matcapColor = white * mix(0.32, 0.78, teeth);
        }
    }

    float progress = getProgress();

    matcapColor = applyAmbient(matcapColor);

    gl_FragColor = vec4(matcapColor, progress);
}