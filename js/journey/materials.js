(()=>{"use strict";const x=window.SpaceComputeJourney=window.SpaceComputeJourney||{};function w(e){const r=document.createElement("canvas");r.width=512,r.height=256;const t=r.getContext("2d"),o=t.createLinearGradient(0,0,512,256);o.addColorStop(0,"#071B2C"),o.addColorStop(.5,"#0D2E48"),o.addColorStop(1,"#061624"),t.fillStyle=o,t.fillRect(0,0,512,256),t.strokeStyle="rgba(56, 189, 248, 0.55)",t.lineWidth=2;const a=8,i=4,n=512/a,l=256/i;for(let s=0;s<i;s++)for(let d=0;d<a;d++){const v=d*n+3,m=s*l+3;t.strokeRect(v,m,n-6,l-6),t.strokeStyle="rgba(180, 225, 255, 0.16)",t.lineWidth=1;for(let u=1;u<4;u++)t.beginPath(),t.moveTo(v+2,m+(l-6)*(u/4)),t.lineTo(v+n-8,m+(l-6)*(u/4)),t.stroke();t.strokeStyle="rgba(56, 189, 248, 0.55)",t.lineWidth=2}t.fillStyle="rgba(220, 240, 255, 0.45)";for(let s=1;s<i;s++)t.fillRect(0,s*l-1.5,512,3);const c=new e.CanvasTexture(r);return c.wrapS=e.RepeatWrapping,c.wrapT=e.RepeatWrapping,c.needsUpdate=!0,c}function y(e){const r=document.createElement("canvas");r.width=512,r.height=512;const t=r.getContext("2d");t.fillStyle="#0A1010",t.fillRect(0,0,512,512),t.strokeStyle="rgba(56, 189, 248, 0.06)",t.lineWidth=1;for(let a=0;a<=512;a+=32)t.beginPath(),t.moveTo(a,0),t.lineTo(a,512),t.stroke(),t.beginPath(),t.moveTo(0,a),t.lineTo(512,a),t.stroke();for(let a=0;a<18;a++){const i=22+a*27,n=110+a*53%240,l=(a%2===0?1:-1)*26;t.strokeStyle=a%3===0?"rgba(198, 241, 53, 0.24)":"rgba(56, 189, 248, 0.22)",t.lineWidth=a%4===0?2.6:1.6,t.beginPath(),t.moveTo(0,i),t.lineTo(n,i),t.lineTo(n+Math.abs(l),i+l),t.lineTo(512,i+l),t.stroke(),t.fillStyle="#D4A039",t.beginPath(),t.arc(n,i,3.2,0,Math.PI*2),t.fill(),t.fillStyle="#050606",t.beginPath(),t.arc(n,i,1.4,0,Math.PI*2),t.fill()}const o=new e.CanvasTexture(r);return o.wrapS=e.RepeatWrapping,o.wrapT=e.RepeatWrapping,o.needsUpdate=!0,o}function C(e){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),o=t.createRadialGradient(64,64,4,64,64,62);o.addColorStop(0,"rgba(255, 250, 236, 0.92)"),o.addColorStop(.32,"rgba(220, 232, 242, 0.48)"),o.addColorStop(.68,"rgba(120, 148, 168, 0.14)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=o,t.fillRect(0,0,128,128);const a=new e.CanvasTexture(r);return a.needsUpdate=!0,a}function S(e){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),o=t.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255, 255, 255, 1.0)"),o.addColorStop(.22,"rgba(255, 255, 255, 0.65)"),o.addColorStop(.55,"rgba(255, 255, 255, 0.15)"),o.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=o,t.fillRect(0,0,128,128);const a=new e.CanvasTexture(r);return a.needsUpdate=!0,a}function p(e,r,t){const o=document.createElement("canvas");o.width=96,o.height=96;const a=o.getContext("2d");a.clearRect(0,0,96,96),a.fillStyle="rgba(7, 10, 11, 0.85)",a.strokeStyle=t,a.lineWidth=3,a.beginPath(),a.roundRect(10,10,76,76,12),a.fill(),a.stroke(),a.font='700 54px "JetBrains Mono", Consolas, monospace',a.textAlign="center",a.textBaseline="middle",a.fillStyle=t,a.fillText(r,48,50);const i=new e.CanvasTexture(o);return i.needsUpdate=!0,i}function M(e){return new e.ShaderMaterial({uniforms:{uColorInner:{value:new e.Color(3718648)},uColorOuter:{value:new e.Color(13037877)},uIntensity:{value:1.35},uOpacity:{value:1}},vertexShader:`
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform vec3 uColorInner;
        uniform vec3 uColorOuter;
        uniform float uIntensity;
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 V = normalize(vViewPos);
          float ndv = clamp(abs(dot(normalize(vNormal), V)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndv, 3.2);
          float rimBand = smoothstep(0.05, 0.95, fresnel);
          vec3 col = mix(uColorInner, uColorOuter, pow(fresnel, 3.5) * 0.25);
          gl_FragColor = vec4(col * uIntensity, rimBand * 0.88 * uOpacity);
        }
      `,transparent:!0,blending:e.AdditiveBlending,side:e.FrontSide,depthWrite:!1})}function f(e,r=!1){return new e.ShaderMaterial({uniforms:{uTime:{value:0},uPower:{value:1},uIsCore:{value:r?1:0}},vertexShader:`
        uniform float uTime;
        uniform float uIsCore;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec3 p = position;
          // Subtle supersonic acoustic flutter along outer shear mantle (0 at nozzle throat, gentle down tail)
          float tailDist = clamp(vUv.y, 0.0, 1.0);
          float flutter = (1.0 - uIsCore * 0.65) * tailDist * 0.045;
          p.x += sin(p.y * 6.5 - uTime * 42.0 + p.z * 4.0) * flutter;
          p.z += cos(p.y * 5.8 - uTime * 39.0 + p.x * 4.0) * flutter;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uPower;
        uniform float uIsCore;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
          float s = 0.0;
          float a = 0.52;
          for (int i = 0; i < 3; i++) {
            s += a * vnoise(p);
            p *= 2.08;
            a *= 0.48;
          }
          return s;
        }

        void main() {
          // On inverted ConeGeometry: vUv.y = 0 at nozzle exit -> 1 at far tail
          float dist = clamp(vUv.y, 0.0, 1.0);
          float axial = 1.0 - dist;
          float ndv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
          float edgeSoft = pow(ndv, mix(1.45, 0.95, uIsCore));

          // High-speed supersonic shear turbulence scrolling rapidly away from nozzles
          float flow = fbm(vec2(vUv.x * 6.0, dist * 7.5 - uTime * 19.0));
          float fine = vnoise(vec2(vUv.x * 14.0, dist * 16.0 - uTime * 34.0));
          float turb = mix(0.76, 1.18, flow * 0.72 + fine * 0.28);

          // Crisp repeating Mach Shock Diamonds concentrated along core near upper plume
          float diamondWave = pow(max(0.0, sin(dist * 34.0 - uTime * 24.0) * 0.5 + 0.5), 4.0);
          float shockMask = smoothstep(0.04, 0.14, dist) * (1.0 - smoothstep(0.45, 0.85, dist));
          float shockDiamond = diamondWave * shockMask * mix(0.38, 1.05, uIsCore);

          // Physical Methalox color temperature ramp: blue-white throat -> incandescent gold -> warm amber-orange tail
          vec3 colThroat = vec3(0.88, 0.95, 1.00);
          vec3 colGold   = vec3(1.00, 0.84, 0.48);
          vec3 colAmber  = vec3(0.96, 0.50, 0.12);
          vec3 colTail   = vec3(0.75, 0.22, 0.04);

          vec3 col = mix(colTail, colAmber, smoothstep(0.08, 0.48, axial));
          col = mix(col, colGold, smoothstep(0.42, 0.82, axial + shockDiamond * 0.32));
          col = mix(col, colThroat, smoothstep(0.76, 0.99, axial + shockDiamond * 0.42 + uIsCore * 0.18));

          float throatRamp = smoothstep(0.0, 0.04, dist);
          float tailFade = pow(smoothstep(0.0, 0.94, axial), mix(1.22, 0.95, uIsCore));
          float flicker = 0.94 + 0.06 * sin(uTime * 68.0 + dist * 18.0);
          float density = throatRamp * tailFade * (0.22 + 0.78 * edgeSoft) * turb * flicker * (1.0 + shockDiamond * 0.95);

          float intensity = mix(1.78, 2.45, uIsCore) * clamp(uPower, 0.0, 1.35);
          gl_FragColor = vec4(col * intensity, clamp(density * clamp(uPower, 0.0, 1.3), 0.0, 0.98));
        }
      `,transparent:!0,blending:e.AdditiveBlending,side:e.DoubleSide,depthWrite:!1})}function b(e){return new e.ShaderMaterial({uniforms:{uTime:{value:0},uPower:{value:1}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uPower;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          // LatheGeometry vacuum chalice: vUv.y = 0 at nozzle throat -> 1 at wide expanded end
          float dist = clamp(vUv.y, 0.0, 1.0);
          float axial = 1.0 - dist;
          float ndv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
          // Vacuum plumes show delicate limb brightening + silky radial falloff
          float coreGlow = pow(ndv, 1.35);
          float shearRim = pow(1.0 - ndv, 2.2) * ndv * 2.1;
          float ripple = 0.88 + 0.12 * sin(dist * 26.0 - uTime * 28.0);
          float micro = 0.92 + 0.08 * sin(vUv.x * 18.0 + dist * 12.0 - uTime * 16.0);

          vec3 colCore  = vec3(0.94, 0.98, 1.00);
          vec3 colBlue  = vec3(0.32, 0.78, 1.00);
          vec3 colViolet = vec3(0.42, 0.46, 0.95);

          vec3 col = mix(colViolet, colBlue, smoothstep(0.10, 0.65, axial));
          col = mix(col, colCore, smoothstep(0.62, 0.99, axial) * (0.45 + 0.55 * coreGlow));

          float fade = smoothstep(0.0, 0.05, dist) * pow(smoothstep(0.0, 0.96, axial), 1.65);
          float alpha = fade * (coreGlow * 0.72 + shearRim * 0.34) * ripple * micro * clamp(uPower, 0.0, 1.25);
          gl_FragColor = vec4(col * 1.55, clamp(alpha, 0.0, 0.86));
        }
      `,transparent:!0,blending:e.AdditiveBlending,side:e.DoubleSide,depthWrite:!1})}function P(e){const r=w(e),t=y(e),o=C(e),a=S(e),i={textures:{solarPanelTex:r,pcbTraceTex:t,cloudTex:o,glowTex:a,bit0Lime:p(e,"0","#C6F135"),bit1Lime:p(e,"1","#C6F135"),bit0Cyan:p(e,"0","#38BDF8"),bit1Cyan:p(e,"1","#38BDF8")},hullSteel:new e.MeshStandardMaterial({color:5398635,roughness:.26,metalness:.8}),hullBright:new e.MeshStandardMaterial({color:8294301,roughness:.22,metalness:.84}),heatshield:new e.MeshStandardMaterial({color:1382942,roughness:.72,metalness:.28}),towerSteel:new e.MeshStandardMaterial({color:2370610,roughness:.48,metalness:.62}),padConcrete:new e.MeshStandardMaterial({color:1448734,roughness:.85,metalness:.14}),goldFoil:new e.MeshStandardMaterial({color:14526528,roughness:.26,metalness:.86}),solarPanel:new e.MeshStandardMaterial({map:r,color:13167359,roughness:.22,metalness:.52,emissive:new e.Color(931928),emissiveIntensity:.68}),chassisDark:new e.MeshStandardMaterial({color:1580835,roughness:.4,metalness:.56}),chassisMid:new e.MeshStandardMaterial({color:2700348,roughness:.34,metalness:.68}),heatsinkAlum:new e.MeshStandardMaterial({color:5530478,roughness:.26,metalness:.84}),copper:new e.MeshStandardMaterial({color:13009730,roughness:.32,metalness:.86}),pcbSubstrate:new e.MeshStandardMaterial({map:t,color:14215396,roughness:.52,metalness:.28,emissive:new e.Color(398872),emissiveIntensity:.45}),siliconDie:new e.MeshStandardMaterial({color:1319469,roughness:.18,metalness:.78,emissive:new e.Color(664114),emissiveIntensity:.4}),glassVault:new e.MeshPhysicalMaterial({color:858658,roughness:.18,metalness:.15,transparent:!0,opacity:.74}),earthDark:new e.MeshStandardMaterial({color:529182,roughness:.82,metalness:.18,emissive:new e.Color(266784),emissiveIntensity:.6,transparent:!0,opacity:1}),edgeInk:new e.LineBasicMaterial({color:15987952,transparent:!0,opacity:.48}),edgeDim:new e.LineBasicMaterial({color:15987952,transparent:!0,opacity:.2}),edgeCyan:new e.LineBasicMaterial({color:3718648,transparent:!0,opacity:.76}),edgeCyanDim:new e.LineBasicMaterial({color:3718648,transparent:!0,opacity:.3}),edgeLime:new e.LineBasicMaterial({color:13037877,transparent:!0,opacity:.84}),edgeAmber:new e.LineBasicMaterial({color:16096779,transparent:!0,opacity:.86}),glowLime:new e.MeshBasicMaterial({color:13037877}),glowCyan:new e.MeshBasicMaterial({color:3718648}),glowAmber:new e.MeshBasicMaterial({color:16096779}),glowWhite:new e.MeshBasicMaterial({color:16317180}),atmosphereShader:M(e),boosterPlumeShader:f(e,!1),boosterCoreShader:f(e,!0),vacuumPlumeShader:b(e)};return i.addEdges=(n,l,c,s=22)=>{const d=new e.LineSegments(new e.EdgesGeometry(l,s),c);return n.add(d),d},i.makeBox=(n,l,c,s,d,v,m,u=22)=>{const g=new e.BoxGeometry(l,c,s),h=new e.Mesh(g,d);return m&&h.position.set(m[0],m[1],m[2]),v&&i.addEdges(h,g,v,u),n&&n.add(h),h},i}x.createMaterials=P})();
