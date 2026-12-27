#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uMatcap;
uniform sampler2D uMatcapWhite;

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vNormal;
varying vec4 vTint;
varying float vJersey;
varying vec3 vBindPosition;

// Distance to a "3" built from two arcs that are open on its left side.
float numberThree(vec2 p) {
    p.x = -p.x; // the wearer's right is +x, so mirror it for the viewer
    float r = p.y > 0.0 ? 0.085 : 0.1;
    vec2 q = p - vec2(0.0, p.y > 0.0 ? r : -r);
    float angle = atan(p.y > 0.0 ? q.y : -q.y, q.x); // 90deg = outer end, -90deg = where the arcs meet
    if (angle > -1.5708 && angle < 2.6) return abs(length(q) - r);
    vec2 tip = r * vec2(cos(2.6), p.y > 0.0 ? sin(2.6) : -sin(2.6));
    return min(length(q - tip), length(p));
}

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

    // Jersey print: in bind pose the torso front faces -z and is centered on x = 0.42 (the body is slightly turned).
    if (vJersey > 0.5 && vBindPosition.z < 0.45) {
        vec3 white = texture2D(uMatcapWhite, uv).rgb;
        vec2 p = vBindPosition.xy - vec2(0.42, 4.54);
        matcapColor = mix(matcapColor, white, 1.0 - smoothstep(0.022, 0.03, numberThree(p)));

        float badge = length(p - vec2(-0.21, 0.26));
        matcapColor = mix(matcapColor, white, 1.0 - smoothstep(0.056, 0.062, badge));
        matcapColor = mix(matcapColor, white * tint, 1.0 - smoothstep(0.036, 0.042, badge));
        matcapColor = mix(matcapColor, white, 1.0 - smoothstep(0.014, 0.02, badge));
    }

    float progress = getProgress();

    matcapColor = applyAmbient(matcapColor);

    gl_FragColor = vec4(matcapColor, progress);
}