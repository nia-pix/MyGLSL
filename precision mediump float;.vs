precision mediump float;

uniform vec2 u_resolutions;
uniform vec2 u_mouse;
uniform float u_time;

void main(){
    vec2 st = (gl_Fragcoord.xy * 2. - u_resolutions.xy) /
                        min(u_resolutions.x, u_resolutions.y);

    gl_Fragcoord = vec4(vec3(st.x, st.y, 0.),1.0);                    
}