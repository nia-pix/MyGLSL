#ifdef GL_ES
precision mediump float;
#endif

uniform vec2  u_resolution;
uniform float u_time;

vec3 hsv2rgb(vec3 c){
    vec3 p = abs(fract(c.xxx + vec3(0., 2./6., 4./6.))*6. - 3.);
    return c.z * mix(vec3(1.), clamp(p-1.,0.,1.), c.y);
}

// 複素関数 f(z) = z^2 + a*z
vec2 f(vec2 z){
    float t = u_time * 0.6;
    vec2 a = vec2(cos(t), sin(t)) * 0.4;
    vec2 z2 = vec2(z.x*z.x - z.y*z.y, 2.0*z.x*z.y);
    vec2 az = vec2(a.x*z.x - a.y*z.y, a.x*z.y + a.y*z.x);
    return z2 + az;
}

void main() {
    // -1..1 へ、アスペクト補正
    vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy)
              / min(u_resolution.x, u_resolution.y);

    vec2 w = f(uv);
    float R = length(w);           // |f|
    float A = atan(w.y, w.x);      // Arg(f)

    float hue = A / (2.0*3.14159265) + 0.5;
    float val = 1.0 - exp(-R*0.8);
    float sat = clamp(0.6 + 0.4*sin(log(1.0+R)*3.0), 0.3, 1.0);

    gl_FragColor = vec4(hsv2rgb(vec3(hue, sat, val)), 1.0);
}
