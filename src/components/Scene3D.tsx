"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/* ─── Custom "Sentient Glass" Shader ─── */
const vertexShader = `
  uniform float uTime;
  uniform vec3 uMouse;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPosition;
  varying float vDisplacement;

  // Simplex-style noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0);
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3  ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vec3 pos = position;
    
    // Organic noise-based morphing
    float noise1 = snoise(pos * 1.2 + uTime * 0.3) * 0.25;
    float noise2 = snoise(pos * 2.4 + uTime * 0.5) * 0.1;
    float totalNoise = noise1 + noise2;
    
    // Magnetic pull towards mouse
    vec3 worldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
    float dist = distance(worldPos, uMouse);
    float pull = smoothstep(4.0, 0.0, dist) * 0.6;
    vec3 pullDir = normalize(uMouse - worldPos);
    
    // Apply displacement along normal + pull direction
    vec3 displaced = pos + normal * totalNoise + pullDir * pull;
    
    vDisplacement = totalNoise + pull;
    vNormal = normalize(normalMatrix * normal);
    vPosition = displaced;
    vWorldPosition = (modelMatrix * vec4(displaced, 1.0)).xyz;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uMouse;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPosition;
  varying float vDisplacement;

  void main() {
    // Fresnel effect for glass-like rim lighting
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 3.0);
    
    // Base color: deep dark with orange/red accent
    vec3 baseColor = vec3(0.02, 0.02, 0.03);
    vec3 rimColor = vec3(1.0, 0.3, 0.0); // Orange accent
    vec3 highlightColor = vec3(1.0, 0.6, 0.2); // Warm highlight
    
    // Chromatic iridescence based on view angle
    float iri = dot(vNormal, vec3(0.0, 1.0, 0.0)) * 0.5 + 0.5;
    vec3 iriColor = mix(vec3(1.0, 0.2, 0.0), vec3(0.3, 0.1, 1.0), iri);
    
    // Combine: glass body + fresnel rim + iridescence
    vec3 color = baseColor;
    color = mix(color, rimColor, fresnel * 0.8);
    color += iriColor * fresnel * 0.3;
    color += highlightColor * pow(fresnel, 5.0) * 0.5;
    
    // Displacement-based glow (areas being pulled glow more)
    color += vec3(1.0, 0.4, 0.0) * smoothstep(0.0, 0.5, vDisplacement) * 0.4;
    
    // Specular highlights
    vec3 lightDir = normalize(vec3(5.0, 5.0, 5.0));
    float spec = pow(max(dot(reflect(-lightDir, vNormal), viewDir), 0.0), 64.0);
    color += vec3(1.0) * spec * 0.6;
    
    // Alpha: glass-like transparency with solid edges
    float alpha = mix(0.3, 0.95, fresnel);
    alpha = max(alpha, 0.15 + vDisplacement * 0.3);
    
    gl_FragColor = vec4(color, alpha);
  }
`;

function SentientBlob({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const { viewport } = useThree();

    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector3(0, 0, 0) },
    }), []);

    useFrame((state) => {
        uniforms.uTime.value = state.clock.getElapsedTime();

        // Map mouse to world coordinates
        const x = (mouse.current.x * viewport.width) / 2;
        const y = (mouse.current.y * viewport.height) / 2;
        uniforms.uMouse.value.set(x, y, 1.0);

        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
            meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.4}>
            <mesh ref={meshRef} scale={2}>
                <icosahedronGeometry args={[1, 48]} />
                <shaderMaterial
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    uniforms={uniforms}
                    transparent
                    side={THREE.DoubleSide}
                    depthWrite={false}
                />
            </mesh>
        </Float>
    );
}

function FloatingParticles() {
    const count = 80;
    const pointsRef = useRef<THREE.Points>(null);

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count * 3; i += 3) {
            pos[i] = (Math.random() - 0.5) * 16;
            pos[i + 1] = (Math.random() - 0.5) * 16;
            pos[i + 2] = (Math.random() - 0.5) * 10;
        }
        return pos;
    }, []);

    useFrame((state) => {
        if (!pointsRef.current) return;
        pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.015;
        pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.008) * 0.05;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                color="#ff4d00"
                size={0.025}
                transparent
                opacity={0.4}
                sizeAttenuation
            />
        </points>
    );
}

export default function Scene3D() {
    const mouseRef = useRef({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent) => {
        mouseRef.current = {
            x: (e.clientX / window.innerWidth) * 2 - 1,
            y: -(e.clientY / window.innerHeight) * 2 + 1,
        };
    };

    return (
        <div
            className="absolute inset-0 z-0"
            onMouseMove={handleMouseMove}
        >
            <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
            >
                <ambientLight intensity={0.3} />
                <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ff4d00" />
                <directionalLight position={[-5, -3, 2]} intensity={0.6} color="#ff8f00" />
                <pointLight position={[0, 0, 4]} intensity={0.8} color="#ffffff" />
                <SentientBlob mouse={mouseRef} />
                <FloatingParticles />
            </Canvas>
        </div>
    );
}
