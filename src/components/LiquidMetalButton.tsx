import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

export type LiquidMetalButtonVariant = 'primary' | 'secondary';

export interface LiquidMetalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LiquidMetalButtonVariant;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onPointerDown?: (event: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerEnter?: (event: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerLeave?: (event: React.PointerEvent<HTMLButtonElement>) => void;
  onPointerMove?: (event: React.PointerEvent<HTMLButtonElement>) => void;
  onMouseEnter?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseLeave?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLButtonElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

interface RippleSlot {
  x: number;
  y: number;
  startTime: number;
  strength: number;
}

interface FboTarget {
  fbo: WebGLFramebuffer;
  tex: WebGLTexture;
  width: number;
  height: number;
}

const MAX_RIPPLES = 3;
const RIPPLE_DURATION_SEC = 1.15;
const BLOOM_PAD_PX = 28; // matches p-7 (1.75rem = 28px)
const BLOOM_RADII = [1.0, 2.3, 5.2, 9.0] as const;

const VERT_TRI = `#version 300 es
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const GLSL_COMMON = `
const float PI = 3.14159265359;
const float TAU = 6.28318530718;

float sdPill(vec2 p, vec2 size) {
  float r = size.y * 0.5;
  float hx = max(size.x * 0.5 - r, 0.0);
  vec2 pa = p - vec2(clamp(p.x, -hx, hx), 0.0);
  return length(pa) - r;
}

float pillPerimeterCoord(vec2 p, vec2 size, out float totalPerim) {
  float r = max(size.y * 0.5, 1.0);
  float hx = max(size.x * 0.5 - r, 0.0);
  float L = 2.0 * hx;
  totalPerim = max(2.0 * L + TAU * r, 1.0);

  if (p.x >= hx) {
    float a = clamp(atan(p.x - hx, p.y), 0.0, PI);
    return (L + r * a) / totalPerim;
  }
  if (p.x <= -hx) {
    float a = clamp(atan(-hx - p.x, -p.y), 0.0, PI);
    return (2.0 * L + PI * r + r * a) / totalPerim;
  }
  if (p.y >= 0.0) {
    return (p.x + hx) / totalPerim;
  }
  return (L + PI * r + (hx - p.x)) / totalPerim;
}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    v += a * valueNoise(p);
    p = rot * p * 2.04 + vec2(7.13, 3.71);
    a *= 0.5;
  }
  return v;
}
`;

// Pass 1: Signed-distance pill mask, FBM-warped laminar valleys + self-refraction,
// 21-tap Cauchy spectral dispersion, trailing pointer lens warp, and 3 faceted ripples.
const FRAG_SCENE = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform vec2 uPill;
uniform float uTime;
uniform float uHover;
uniform float uPress;
uniform float uVariant; // 1.0 primary, 0.0 secondary
uniform vec2 uPointer;
uniform vec2 uPointerVel;
uniform vec4 uRipples[3]; // xy: local px, z: age sec (<0 inactive), w: strength

${GLSL_COMMON}

float laminarField(vec2 q, float timeVal) {
  float w1 = fbm2(q * 1.15 + vec2(timeVal * 0.16, -timeVal * 0.11));
  float w2 = fbm2(q * 2.35 - vec2(timeVal * 0.12, timeVal * 0.09));
  float valleyCoord = q.x * 0.68 + q.y * 1.08 + (w1 - 0.5) * 1.55 + (w2 - 0.5) * 0.42;
  float s = sin(valleyCoord * 5.6 - timeVal * 0.52);
  // Flat bright plateaus separated by crisp liquid valleys
  float plateau = smoothstep(-0.35, 0.82, s);
  float ridge = pow(max(0.0, 1.0 - abs(s)), 2.8);
  return mix(plateau, ridge, 0.35);
}

vec3 neyzaSpectrum(float t) {
  // Subtle Neyza dispersion: warm coral (#FF5D3A) -> crisp cool silver -> electric blue (#3047FF)
  vec3 coral = vec3(1.00, 0.365, 0.227);
  vec3 warmSilver = vec3(0.95, 0.88, 0.90);
  vec3 pureSilver = vec3(0.92, 0.95, 1.00);
  vec3 electricBlue = vec3(0.188, 0.278, 1.00);
  vec3 cyanEdge = vec3(0.220, 0.851, 1.00);

  if (t < 0.32) {
    return mix(coral, warmSilver, t / 0.32);
  } else if (t < 0.62) {
    return mix(warmSilver, pureSilver, (t - 0.32) / 0.30);
  } else if (t < 0.88) {
    return mix(pureSilver, electricBlue, (t - 0.62) / 0.26);
  }
  return mix(electricBlue, cyanEdge, (t - 0.88) / 0.12);
}

void main() {
  vec2 p = (vUv - 0.5) * uRes;
  float d = sdPill(p, uPill);

  // Soft interior bevel + AA pill mask
  float pillMask = smoothstep(1.25, -1.25, d);
  if (pillMask <= 0.001) {
    fragColor = vec4(0.0);
    return;
  }

  float scaleRef = max(uPill.y, 1.0);

  // Cursor-trailing lens warp scaled by smooth cursor velocity
  vec2 dp = p - uPointer;
  float pDist = length(dp);
  float speed = min(length(uPointerVel), 1.4);
  float lensRadius = scaleRef * (0.95 + speed * 0.45);
  float lensFalloff = exp(-(pDist * pDist) / max(lensRadius * lensRadius, 1.0));
  vec2 lensDir = dp / max(pDist, 1.0);
  float hoverBoost = pow(clamp(uHover, 0.0, 1.0), 0.65);
  float warpAmp = (6.0 + 18.0 * speed) * hoverBoost;
  vec2 pWarped = p - lensDir * (lensFalloff * warpAmp) + uPointerVel * (lensFalloff * 14.0);

  // Overlapping faceted, cusp-shaped expanding ripples (up to 3)
  vec2 rippleWarp = vec2(0.0);
  float rippleBoost = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 rp = uRipples[i];
    if (rp.z >= 0.0 && rp.z < 1.15) {
      float age = rp.z;
      vec2 rVec = p - rp.xy;
      float rDist = length(rVec);
      float rad = age * 235.0;
      float dr = rDist - rad;
      float ang = atan(rVec.y, rVec.x);
      float facets = 0.72 + 0.28 * abs(sin(ang * 5.0 + age * 2.2));
      float cusp = exp(-abs(dr) * (0.115 / max(facets, 0.35)));
      float fade = (1.0 - smoothstep(0.55, 1.15, age)) * rp.w;
      float wave = cusp * fade;
      vec2 rDir = rVec / max(rDist, 1.0);
      rippleWarp += rDir * (sin(dr * 0.19) * wave * 13.0);
      rippleBoost += wave * facets;
    }
  }

  vec2 q = (pWarped + rippleWarp) / scaleRef;

  // Base laminar field + self-refraction via screen-space derivatives
  float h0 = laminarField(q, uTime);
  vec2 grad = vec2(dFdx(h0), dFdy(h0));
  vec2 qRefract = q - grad * 2.6;

  // 21-tap Cauchy-skewed spectral dispersion across plateau edges
  float baseEdge = abs(grad.x) + abs(grad.y);
  float dispersionSpread = 0.055 + 0.095 * clamp(baseEdge * 22.0, 0.0, 1.0) + hoverBoost * 0.08 + rippleBoost * 0.06;

  vec3 specAccum = vec3(0.0);
  float wAccum = 0.0;

  for (int i = 0; i < 21; i++) {
    float t = float(i) / 20.0;
    // Cauchy refractive skew: 1/lambda^2 distribution
    float cauchy = (1.0 / pow(1.0 + t * 0.52, 2.0)) - 0.64;
    vec2 tapOffset = vec2(cauchy * dispersionSpread, cauchy * dispersionSpread * 0.45);
    float sampleVal = laminarField(qRefract + tapOffset, uTime);
    float edgeHighlight = pow(sampleVal, 1.45);
    vec3 tint = neyzaSpectrum(t);
    specAccum += tint * edgeHighlight;
    wAccum += 1.0;
  }

  vec3 metalRgb = specAccum / max(wAccum, 1.0);

  // Subtle metallic bevel weighting toward edges while remaining liquid across body
  float edgeBand = exp(d * 0.075);
  float interiorBody = mix(0.38, 1.0, edgeBand);

  float restingSheen = mix(0.0, 0.24, uVariant);
  float hoverSurge = mix(hoverBoost * 0.88, mix(0.24, 0.92, smoothstep(0.32, 0.92, uHover)), uVariant);
  float excitation = clamp(
    max(restingSheen, hoverSurge) + uPress * 0.35 + rippleBoost * 0.62 + lensFalloff * 0.28 * hoverBoost,
    0.0,
    1.35
  );
  float intensity = excitation * 0.72 * interiorBody;

  float hoverEdgeBoost = mix(hoverBoost, smoothstep(0.32, 0.92, uHover), uVariant);
  vec3 hoverSpectrum = mix(neyzaSpectrum(0.86), neyzaSpectrum(0.14), smoothstep(-0.35, 0.45, q.x) * 0.42);
  vec3 outRgb = metalRgb * intensity
    + hoverSpectrum * (edgeBand * hoverEdgeBoost * 0.16)
    + neyzaSpectrum(0.84) * (rippleBoost * 0.26 + edgeBand * restingSheen * 0.14);
  float outAlpha = clamp(pillMask * (intensity * 0.74 + rippleBoost * 0.40), 0.0, 0.92);

  fragColor = vec4(outRgb * pillMask, outAlpha);
}
`;

// Pass 2: Travelling Rim with true arc-length perimeter (3 staggered lobes, constant speed)
const FRAG_RIM = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform vec2 uPill;
uniform float uTime;
uniform float uHover;
uniform float uPress;
uniform float uVariant;
uniform vec2 uPointer;
uniform vec4 uRipples[3];

${GLSL_COMMON}

float rimLobes(float uPerim, float timeVal) {
  float sum = 0.0;
  // 3 staggered highlight lobes moving smoothly at constant arc-length speed
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float center = fract(timeVal * 0.14 + fk * 0.333333 + sin(fk * 1.7) * 0.05);
    float delta = fract(uPerim - center + 0.5) - 0.5;
    float lobe = exp(-(delta * delta) * (64.0 + fk * 18.0));
    sum += lobe * mix(1.0, 0.72, fk * 0.35);
  }
  return clamp(sum, 0.0, 1.25);
}

void main() {
  vec2 p = (vUv - 0.5) * uRes;
  float d = sdPill(p, uPill);

  // Narrow rim + soft outer edge falloff for bloom feed
  if (abs(d) > 12.0) {
    fragColor = vec4(0.0);
    return;
  }

  float perim = 1.0;
  float uPerim = pillPerimeterCoord(p, uPill, perim);

  // Chromatic offset both across distance (d) and along arc length (uPerim)
  float dOff = 0.90;
  float sOff = 3.0 / perim;

  float coreR = exp(-abs(d - dOff) * 0.85) + 0.42 * exp(-abs(d - dOff) * 0.30);
  float coreG = exp(-abs(d) * 0.92) + 0.45 * exp(-abs(d) * 0.32);
  float coreB = exp(-abs(d + dOff) * 0.85) + 0.48 * exp(-abs(d + dOff) * 0.28);

  float lobeR = rimLobes(uPerim - sOff, uTime);
  float lobeG = rimLobes(uPerim, uTime);
  float lobeB = rimLobes(uPerim + sOff, uTime);

  // Cursor proximity highlight along border
  float hoverCurve = pow(clamp(uHover, 0.0, 1.0), 0.6);
  float pDist = length(p - uPointer);
  float pointerProx = exp(-(pDist * pDist) / 3400.0) * hoverCurve;

  // Ripple crossing rim lift
  float rippleLift = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 rp = uRipples[i];
    if (rp.z >= 0.0 && rp.z < 1.15) {
      float rad = rp.z * 235.0;
      float rDist = length(p - rp.xy);
      float ring = exp(-abs(rDist - rad) * 0.12);
      rippleLift += ring * (1.0 - smoothstep(0.6, 1.15, rp.z)) * rp.w;
    }
  }

  float restingRim = mix(0.0, 0.26, uVariant);
  float hoverRim = mix(hoverCurve * 1.15, mix(0.26, 1.22, smoothstep(0.32, 0.92, uHover)), uVariant);
  float activeGain = clamp(max(restingRim, hoverRim) + uPress * 0.42 + pointerProx * 0.58 + rippleLift * 0.78, 0.0, 1.6);

  // Subtle electric blue & warm coral rim dispersion anchored around crisp silver white
  vec3 warmTone = vec3(1.00, 0.42, 0.28);   // coral-shifted edge
  vec3 whiteTone = vec3(0.95, 0.97, 1.00);  // neutral highlight core
  vec3 blueTone = vec3(0.24, 0.44, 1.00);   // electric-blue shifted edge

  vec3 rimRgb =
    warmTone * (coreR * (0.28 + lobeR * 0.88)) * 0.42 +
    whiteTone * (coreG * (0.38 + lobeG * 0.98)) * 0.68 +
    blueTone * (coreB * (0.40 + lobeB * 1.06)) * 0.78;

  rimRgb *= activeGain;
  float rimAlpha = clamp(max(rimRgb.r, max(rimRgb.g, rimRgb.b)) * 0.78, 0.0, 0.95);

  fragColor = vec4(rimRgb, rimAlpha);
}
`;

// Pass 3a & 4a: Downsample / combine shader
const FRAG_DOWN = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform vec2 uTexelSize;
uniform float uMixB;

void main() {
  vec2 o = uTexelSize * 0.5;
  vec4 a =
    texture(uTexA, vUv + vec2(-o.x, -o.y)) +
    texture(uTexA, vUv + vec2( o.x, -o.y)) +
    texture(uTexA, vUv + vec2(-o.x,  o.y)) +
    texture(uTexA, vUv + vec2( o.x,  o.y));
  a *= 0.25;

  if (uMixB > 0.001) {
    vec4 b =
      texture(uTexB, vUv + vec2(-o.x, -o.y)) +
      texture(uTexB, vUv + vec2( o.x, -o.y)) +
      texture(uTexB, vUv + vec2(-o.x,  o.y)) +
      texture(uTexB, vUv + vec2( o.x,  o.y));
    b *= 0.25;
    a += b * uMixB;
  }

  fragColor = a;
}
`;

// Pass 3b & 4b: Separable 9-tap Gaussian blur shader (supports multi-radii bloom & accumulation)
const FRAG_BLUR = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTex;
uniform vec2 uDir; // texelSize * axis * radius

void main() {
  vec4 sum = texture(uTex, vUv) * 0.2270270270;
  sum += texture(uTex, vUv + uDir * 1.3846153846) * 0.3162162162;
  sum += texture(uTex, vUv - uDir * 1.3846153846) * 0.3162162162;
  sum += texture(uTex, vUv + uDir * 3.2307692308) * 0.0702702703;
  sum += texture(uTex, vUv - uDir * 3.2307692308) * 0.0702702703;
  fragColor = sum;
}
`;

// Pass 5: Composite softened metal + contrast punch + center dimming + crisp rim + faceted ripple crest + occluded outer bloom
const FRAG_COMP = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uMetalTex;
uniform sampler2D uRimTex;
uniform sampler2D uBloomTex;
uniform vec2 uRes;
uniform vec2 uPill;
uniform float uPunch;
uniform float uDim;
uniform float uHover;
uniform float uPress;
uniform float uVariant;
uniform vec4 uRipples[3];

${GLSL_COMMON}

void main() {
  vec2 p = (vUv - 0.5) * uRes;
  float d = sdPill(p, uPill);

  vec4 m = texture(uMetalTex, vUv);
  vec4 rim = texture(uRimTex, vUv);
  vec4 bloom = texture(uBloomTex, vUv) * 0.34;

  // Normalize softened metal by alpha and apply contrast curve
  vec3 metalRgb = m.rgb / max(m.a, 1e-3);
  metalRgb = pow(max(metalRgb, 0.0), vec3(uPunch)) * m.a;

  // Dim center strip behind label text so white foreground typography remains sharp
  float labelHalfW = max(uPill.x * 0.5 - uPill.y * 0.42, 12.0);
  float labelHalfH = max(uPill.y * 0.28, 8.0);
  float maskX = 1.0 - smoothstep(labelHalfW * 0.65, labelHalfW * 1.08, abs(p.x));
  float maskY = 1.0 - smoothstep(labelHalfH * 0.45, labelHalfH * 1.2, abs(p.y));
  float centerTextMask = maskX * maskY;
  metalRgb *= mix(1.0, uDim, centerTextMask);

  // Faceted ripple crest specular inside pill
  float crestLight = 0.0;
  float pillInterior = smoothstep(0.75, -1.25, d);
  for (int i = 0; i < 3; i++) {
    vec4 rp = uRipples[i];
    if (rp.z >= 0.0 && rp.z < 1.15) {
      vec2 rv = p - rp.xy;
      float rDist = length(rv);
      float rad = rp.z * 235.0;
      float dr = rDist - rad;
      float ang = atan(rv.y, rv.x);
      float facets = 0.55 + 0.45 * pow(abs(sin(ang * 5.0 + rp.z * 2.2)), 1.6);
      float crest = exp(-abs(dr) * 0.24) * facets * (1.0 - smoothstep(0.45, 1.15, rp.z)) * rp.w;
      crestLight += crest;
    }
  }
  vec3 crestRgb = mix(vec3(0.42, 0.62, 1.0), vec3(1.0, 0.62, 0.48), 0.25) * crestLight * 0.58 * pillInterior;

  // Shadow-occluded outer bloom combining 4-scale bloom texture + restrained hover aura
  float outsideMask = smoothstep(-2.0, 2.5, d);
  float edgeFade = smoothstep(28.0, 12.0, max(d, 0.0));
  float bottomShadowOcclusion = 1.0 - 0.26 * smoothstep(2.0, 18.0, -p.y - uPill.y * 0.5) * smoothstep(0.0, 22.0, d);

  float hoverGlowCurve = mix(
    pow(clamp(uHover, 0.0, 1.0), 0.55),
    smoothstep(0.32, 0.92, uHover),
    uVariant
  );
  float restGlow = mix(0.0, 0.12, uVariant);
  float bloomStrength = max(restGlow, hoverGlowCurve * 1.08) + uPress * 0.30;

  float sdfAura = exp(-max(d, 0.0) * 0.125) * outsideMask * edgeFade;
  vec3 auraTint = mix(vec3(0.24, 0.40, 1.0), vec3(1.0, 0.44, 0.28), smoothstep(-0.35, 0.55, p.x / max(uPill.x * 0.5, 1.0)) * 0.42);

  vec3 outerBloomRgb = (bloom.rgb * 0.84 * outsideMask * edgeFade + auraTint * sdfAura * 0.34) * bottomShadowOcclusion * bloomStrength;

  // Soft interior bezel bloom & controlled hover emission
  vec3 innerBloomRgb = bloom.rgb * (1.0 - outsideMask) * mix(0.18, 0.28, hoverGlowCurve) * mix(1.0, uDim, centerTextMask);
  float metalEmissionBoost = mix(0.95, 1.14, hoverGlowCurve);

  vec3 totalRgb = (metalRgb * metalEmissionBoost + innerBloomRgb + crestRgb) * pillInterior + rim.rgb + outerBloomRgb;
  float lum = max(totalRgb.r, max(totalRgb.g, totalRgb.b));
  float totalAlpha = clamp(lum * 0.82, 0.0, 1.0);

  // Premultiplied alpha output matching canvas { premultipliedAlpha: true }
  fragColor = vec4(clamp(totalRgb, 0.0, 1.0), totalAlpha);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

function createFbo(
  gl: WebGL2RenderingContext,
  width: number,
  height: number,
  useHalfFloat: boolean
): FboTarget | null {
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const tex = gl.createTexture();
  const fbo = gl.createFramebuffer();
  if (!tex || !fbo) {
    if (tex) gl.deleteTexture(tex);
    if (fbo) gl.deleteFramebuffer(fbo);
    return null;
  }

  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const internalFormat = useHalfFloat ? gl.RGBA16F : gl.RGBA8;
  const type = useHalfFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, gl.RGBA, type, null);

  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);

  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.bindTexture(gl.TEXTURE_2D, null);

  if (status !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteTexture(tex);
    gl.deleteFramebuffer(fbo);
    return null;
  }

  return { fbo, tex, width: w, height: h };
}

function destroyFbo(gl: WebGL2RenderingContext, target: FboTarget | null) {
  if (!target) return;
  gl.deleteFramebuffer(target.fbo);
  gl.deleteTexture(target.tex);
}

export function LiquidMetalButton({
  variant = 'primary',
  icon,
  children,
  className = '',
  type = 'button',
  disabled = false,
  onClick,
  onPointerDown,
  onPointerEnter,
  onPointerLeave,
  onPointerMove,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onKeyDown,
  ...rest
}: LiquidMetalButtonProps) {
  const pillRef = useRef<HTMLButtonElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedVisible, setIsFocusedVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const animStateRef = useRef({
    restingHover: variant === 'primary' ? 0.32 : 0.0,
    hoverCurrent: variant === 'primary' ? 0.32 : 0.0,
    hoverTarget: variant === 'primary' ? 0.32 : 0.0,
    pressCurrent: 0.0,
    pressTarget: 0.0,
    hovered: false,
    focusedVisible: false,
    pressed: false,
    reducedMotion: false,
    pointerTarget: { x: 0, y: 0 },
    pointerSmooth: { x: 0, y: 0 },
    pointerVel: { x: 0, y: 0 },
    ripples: [] as RippleSlot[],
    pillWidth: 200,
    pillHeight: 52,
    shaderTime: 0,
    dirtyStaticFrame: true,
  });

  useEffect(() => {
    const rest = variant === 'primary' ? 0.32 : 0.0;
    const st = animStateRef.current;
    st.restingHover = rest;
    if (!st.hovered && !st.focusedVisible && !st.pressed) {
      st.hoverTarget = rest;
    }
    st.dirtyStaticFrame = true;
  }, [variant]);

  const spawnRipple = (localX: number, localY: number, strength = 1.0) => {
    if (disabled) return;
    const st = animStateRef.current;
    const nowSec = performance.now() * 0.001;
    st.ripples.push({
      x: localX,
      y: localY,
      startTime: nowSec,
      strength,
    });
    if (st.ripples.length > MAX_RIPPLES) {
      st.ripples.shift();
    }
    st.dirtyStaticFrame = true;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const pill = pillRef.current;
    if (!canvas || !pill) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    animStateRef.current.reducedMotion = mq.matches;
    setPrefersReducedMotion(mq.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      animStateRef.current.reducedMotion = e.matches;
      animStateRef.current.dirtyStaticFrame = true;
      setPrefersReducedMotion(e.matches);
    };
    mq.addEventListener('change', handleMotionChange);

    const handleWindowPointerUp = () => {
      if (animStateRef.current.pressed) {
        animStateRef.current.pressed = false;
        animStateRef.current.pressTarget = 0.0;
        animStateRef.current.dirtyStaticFrame = true;
        setIsPressed(false);
      }
    };
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);

    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      setWebglAvailable(false);
      return () => {
        mq.removeEventListener('change', handleMotionChange);
        window.removeEventListener('pointerup', handleWindowPointerUp);
        window.removeEventListener('pointercancel', handleWindowPointerUp);
      };
    }

    const halfFloatExt =
      gl.getExtension('EXT_color_buffer_half_float') ||
      gl.getExtension('EXT_color_buffer_float');
    let useHalfFloat = Boolean(halfFloatExt);

    const progScene = createProgram(gl, VERT_TRI, FRAG_SCENE);
    const progRim = createProgram(gl, VERT_TRI, FRAG_RIM);
    const progDown = createProgram(gl, VERT_TRI, FRAG_DOWN);
    const progBlur = createProgram(gl, VERT_TRI, FRAG_BLUR);
    const progComp = createProgram(gl, VERT_TRI, FRAG_COMP);

    if (!progScene || !progRim || !progDown || !progBlur || !progComp) {
      if (progScene) gl.deleteProgram(progScene);
      if (progRim) gl.deleteProgram(progRim);
      if (progDown) gl.deleteProgram(progDown);
      if (progBlur) gl.deleteProgram(progBlur);
      if (progComp) gl.deleteProgram(progComp);
      setWebglAvailable(false);
      return () => {
        mq.removeEventListener('change', handleMotionChange);
        window.removeEventListener('pointerup', handleWindowPointerUp);
        window.removeEventListener('pointercancel', handleWindowPointerUp);
      };
    }

    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);

    // Uniform locations cache
    const uScene = {
      res: gl.getUniformLocation(progScene, 'uRes'),
      pill: gl.getUniformLocation(progScene, 'uPill'),
      time: gl.getUniformLocation(progScene, 'uTime'),
      hover: gl.getUniformLocation(progScene, 'uHover'),
      press: gl.getUniformLocation(progScene, 'uPress'),
      variant: gl.getUniformLocation(progScene, 'uVariant'),
      pointer: gl.getUniformLocation(progScene, 'uPointer'),
      pointerVel: gl.getUniformLocation(progScene, 'uPointerVel'),
      ripples: gl.getUniformLocation(progScene, 'uRipples'),
    };
    const uRim = {
      res: gl.getUniformLocation(progRim, 'uRes'),
      pill: gl.getUniformLocation(progRim, 'uPill'),
      time: gl.getUniformLocation(progRim, 'uTime'),
      hover: gl.getUniformLocation(progRim, 'uHover'),
      press: gl.getUniformLocation(progRim, 'uPress'),
      variant: gl.getUniformLocation(progRim, 'uVariant'),
      pointer: gl.getUniformLocation(progRim, 'uPointer'),
      ripples: gl.getUniformLocation(progRim, 'uRipples'),
    };
    const uDown = {
      texA: gl.getUniformLocation(progDown, 'uTexA'),
      texB: gl.getUniformLocation(progDown, 'uTexB'),
      texelSize: gl.getUniformLocation(progDown, 'uTexelSize'),
      mixB: gl.getUniformLocation(progDown, 'uMixB'),
    };
    const uBlur = {
      tex: gl.getUniformLocation(progBlur, 'uTex'),
      dir: gl.getUniformLocation(progBlur, 'uDir'),
    };
    const uComp = {
      metalTex: gl.getUniformLocation(progComp, 'uMetalTex'),
      rimTex: gl.getUniformLocation(progComp, 'uRimTex'),
      bloomTex: gl.getUniformLocation(progComp, 'uBloomTex'),
      res: gl.getUniformLocation(progComp, 'uRes'),
      pill: gl.getUniformLocation(progComp, 'uPill'),
      punch: gl.getUniformLocation(progComp, 'uPunch'),
      dim: gl.getUniformLocation(progComp, 'uDim'),
      hover: gl.getUniformLocation(progComp, 'uHover'),
      press: gl.getUniformLocation(progComp, 'uPress'),
      variant: gl.getUniformLocation(progComp, 'uVariant'),
      ripples: gl.getUniformLocation(progComp, 'uRipples'),
    };

    let fboScene: FboTarget | null = null;
    let fboRim: FboTarget | null = null;
    let fboMetalA: FboTarget | null = null;
    let fboMetalB: FboTarget | null = null;
    let fboBloomA: FboTarget | null = null;
    let fboBloomB: FboTarget | null = null;
    let fboBloomAccum: FboTarget | null = null;

    let canvasCssW = 256;
    let canvasCssH = 108;
    let canvasPxW = 256;
    let canvasPxH = 108;

    const releaseAllFbos = () => {
      if (!gl) return;
      destroyFbo(gl, fboScene);
      destroyFbo(gl, fboRim);
      destroyFbo(gl, fboMetalA);
      destroyFbo(gl, fboMetalB);
      destroyFbo(gl, fboBloomA);
      destroyFbo(gl, fboBloomB);
      destroyFbo(gl, fboBloomAccum);
      fboScene = null;
      fboRim = null;
      fboMetalA = null;
      fboMetalB = null;
      fboBloomA = null;
      fboBloomB = null;
      fboBloomAccum = null;
    };

    const allocateFbos = () => {
      if (!gl) return;
      releaseAllFbos();

      const pillW = Math.max(1, Math.round(pill.offsetWidth || 200));
      const pillH = Math.max(1, Math.round(pill.offsetHeight || 52));
      animStateRef.current.pillWidth = pillW;
      animStateRef.current.pillHeight = pillH;

      const wrapW = canvas.parentElement?.clientWidth || pillW + BLOOM_PAD_PX * 2;
      const wrapH = canvas.parentElement?.clientHeight || pillH + BLOOM_PAD_PX * 2;
      canvasCssW = Math.max(pillW, Math.round(wrapW));
      canvasCssH = Math.max(pillH, Math.round(wrapH));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasPxW = Math.max(1, Math.round(canvasCssW * dpr));
      canvasPxH = Math.max(1, Math.round(canvasCssH * dpr));

      canvas.width = canvasPxW;
      canvas.height = canvasPxH;

      const halfW = Math.max(1, Math.floor(canvasPxW * 0.5));
      const halfH = Math.max(1, Math.floor(canvasPxH * 0.5));

      const bloomH = 129;
      const bloomW = Math.max(1, Math.round((bloomH * canvasPxW) / Math.max(1, canvasPxH)));

      let candidateScene = createFbo(gl, canvasPxW, canvasPxH, useHalfFloat);
      if (!candidateScene && useHalfFloat) {
        useHalfFloat = false;
        candidateScene = createFbo(gl, canvasPxW, canvasPxH, false);
      }

      fboScene = candidateScene;
      fboRim = createFbo(gl, canvasPxW, canvasPxH, useHalfFloat);
      fboMetalA = createFbo(gl, halfW, halfH, useHalfFloat);
      fboMetalB = createFbo(gl, halfW, halfH, useHalfFloat);
      fboBloomA = createFbo(gl, bloomW, bloomH, useHalfFloat);
      fboBloomB = createFbo(gl, bloomW, bloomH, useHalfFloat);
      fboBloomAccum = createFbo(gl, bloomW, bloomH, useHalfFloat);

      if (
        !fboScene ||
        !fboRim ||
        !fboMetalA ||
        !fboMetalB ||
        !fboBloomA ||
        !fboBloomB ||
        !fboBloomAccum
      ) {
        releaseAllFbos();
        setWebglAvailable(false);
        return;
      }

      animStateRef.current.dirtyStaticFrame = true;
    };

    allocateFbos();

    const resizeObserver = new ResizeObserver(() => {
      allocateFbos();
    });
    resizeObserver.observe(pill);

    let rafId = 0;
    let lastTickMs = performance.now();
    let lastRenderMs = 0;
    let disposed = false;

    const rippleUniformData = new Float32Array(MAX_RIPPLES * 4);

    const drawQuadTo = (target: FboTarget | null, w: number, h: number) => {
      if (!gl) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fbo : null);
      gl.viewport(0, 0, w, h);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const renderFrame = (nowMs: number) => {
      if (disposed || !gl) return;
      rafId = window.requestAnimationFrame(renderFrame);

      if (!fboScene || !fboRim || !fboMetalA || !fboMetalB || !fboBloomA || !fboBloomB || !fboBloomAccum) {
        return;
      }

      const st = animStateRef.current;
      const nowSec = nowMs * 0.001;

      // Prune expired ripples
      st.ripples = st.ripples.filter((r) => nowSec - r.startTime < RIPPLE_DURATION_SEC);

      const isActive =
        st.hovered ||
        st.focusedVisible ||
        st.pressed ||
        st.ripples.length > 0 ||
        Math.abs(st.hoverCurrent - st.hoverTarget) > 0.004 ||
        Math.abs(st.pressCurrent - st.pressTarget) > 0.004 ||
        Math.hypot(st.pointerVel.x, st.pointerVel.y) > 0.015;

      if (st.reducedMotion) {
        if (!st.dirtyStaticFrame && st.ripples.length === 0) {
          lastTickMs = nowMs;
          return;
        }
        st.dirtyStaticFrame = false;
      } else if (!isActive) {
        // Throttle idle frames to 30 Hz when untouched
        if (nowMs - lastRenderMs < 1000 / 30) {
          return;
        }
      }

      const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTickMs) * 0.001));
      lastTickMs = nowMs;
      lastRenderMs = nowMs;

      if (!st.reducedMotion) {
        st.shaderTime += dt;
      }

      // Smooth state easing with rapid entry attack
      const hoverRate = st.hoverTarget > st.hoverCurrent ? 24.0 : 8.5;
      const easeHover = st.reducedMotion ? 1.0 : 1.0 - Math.exp(-dt * hoverRate);
      const easePress = st.reducedMotion ? 1.0 : 1.0 - Math.exp(-dt * 18.0);
      const easePtr = st.reducedMotion ? 1.0 : 1.0 - Math.exp(-dt * 14.0);

      st.hoverCurrent += (st.hoverTarget - st.hoverCurrent) * easeHover;
      st.pressCurrent += (st.pressTarget - st.pressCurrent) * easePress;

      const prevPtrX = st.pointerSmooth.x;
      const prevPtrY = st.pointerSmooth.y;
      st.pointerSmooth.x += (st.pointerTarget.x - st.pointerSmooth.x) * easePtr;
      st.pointerSmooth.y += (st.pointerTarget.y - st.pointerSmooth.y) * easePtr;

      const instantVx = (st.pointerSmooth.x - prevPtrX) / Math.max(dt * 120.0, 0.25);
      const instantVy = (st.pointerSmooth.y - prevPtrY) / Math.max(dt * 120.0, 0.25);
      st.pointerVel.x += (instantVx - st.pointerVel.x) * easePtr;
      st.pointerVel.y += (instantVy - st.pointerVel.y) * easePtr;

      // Prepare ripples uniform array in canvas-centered CSS pixels (flipped Y for GL)
      for (let i = 0; i < MAX_RIPPLES; i++) {
        const slot = st.ripples[i];
        const base = i * 4;
        if (slot) {
          rippleUniformData[base] = slot.x;
          rippleUniformData[base + 1] = -slot.y;
          rippleUniformData[base + 2] = st.reducedMotion ? 0.25 : nowSec - slot.startTime;
          rippleUniformData[base + 3] = slot.strength;
        } else {
          rippleUniformData[base] = 0;
          rippleUniformData[base + 1] = 0;
          rippleUniformData[base + 2] = -1;
          rippleUniformData[base + 3] = 0;
        }
      }

      const variantFlag = variant === 'primary' ? 1.0 : 0.0;
      const ptrX = st.pointerSmooth.x;
      const ptrY = -st.pointerSmooth.y;

      gl.bindVertexArray(vao);
      gl.disable(gl.BLEND);

      // PASS 1: Scene (dispersion + laminar curves + lens warp + ripples)
      gl.useProgram(progScene);
      gl.uniform2f(uScene.res, canvasCssW, canvasCssH);
      gl.uniform2f(uScene.pill, st.pillWidth, st.pillHeight);
      gl.uniform1f(uScene.time, st.shaderTime);
      gl.uniform1f(uScene.hover, st.hoverCurrent);
      gl.uniform1f(uScene.press, st.pressCurrent);
      gl.uniform1f(uScene.variant, variantFlag);
      gl.uniform2f(uScene.pointer, ptrX, ptrY);
      gl.uniform2f(uScene.pointerVel, st.pointerVel.x, -st.pointerVel.y);
      gl.uniform4fv(uScene.ripples, rippleUniformData);
      drawQuadTo(fboScene, fboScene.width, fboScene.height);

      // PASS 2: Travelling Rim
      gl.useProgram(progRim);
      gl.uniform2f(uRim.res, canvasCssW, canvasCssH);
      gl.uniform2f(uRim.pill, st.pillWidth, st.pillHeight);
      gl.uniform1f(uRim.time, st.shaderTime);
      gl.uniform1f(uRim.hover, st.hoverCurrent);
      gl.uniform1f(uRim.press, st.pressCurrent);
      gl.uniform1f(uRim.variant, variantFlag);
      gl.uniform2f(uRim.pointer, ptrX, ptrY);
      gl.uniform4fv(uRim.ripples, rippleUniformData);
      drawQuadTo(fboRim, fboRim.width, fboRim.height);

      // PASS 3: Metal Softening (downsample to half-res + 2x separable Gaussian blur)
      gl.useProgram(progDown);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboScene.tex);
      gl.uniform1i(uDown.texA, 0);
      gl.uniform1i(uDown.texB, 1);
      gl.uniform2f(uDown.texelSize, 1.0 / fboScene.width, 1.0 / fboScene.height);
      gl.uniform1f(uDown.mixB, 0.0);
      drawQuadTo(fboMetalA, fboMetalA.width, fboMetalA.height);

      gl.useProgram(progBlur);
      for (let pass = 0; pass < 2; pass++) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboMetalA.tex);
        gl.uniform1i(uBlur.tex, 0);
        gl.uniform2f(uBlur.dir, 1.4 / fboMetalA.width, 0.0);
        drawQuadTo(fboMetalB, fboMetalB.width, fboMetalB.height);

        gl.bindTexture(gl.TEXTURE_2D, fboMetalB.tex);
        gl.uniform2f(uBlur.dir, 0.0, 1.4 / fboMetalB.height);
        drawQuadTo(fboMetalA, fboMetalA.width, fboMetalA.height);
      }

      // PASS 4: Outer Bloom (combine softened metal + rim into ~129px bloom buffer + 4 progressive blur radii)
      gl.useProgram(progDown);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboMetalA.tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fboRim.tex);
      gl.uniform1i(uDown.texA, 0);
      gl.uniform1i(uDown.texB, 1);
      gl.uniform2f(uDown.texelSize, 1.0 / fboMetalA.width, 1.0 / fboMetalA.height);
      gl.uniform1f(uDown.mixB, 1.05);
      drawQuadTo(fboBloomA, fboBloomA.width, fboBloomA.height);

      // Clear accumulator FBO
      gl.bindFramebuffer(gl.FRAMEBUFFER, fboBloomAccum.fbo);
      gl.viewport(0, 0, fboBloomAccum.width, fboBloomAccum.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // Accumulate 4 progressive Gaussian blur radii (1.0, 2.3, 5.2, 9.0)
      gl.useProgram(progBlur);
      const bloomTexelX = 1.0 / fboBloomA.width;
      const bloomTexelY = 1.0 / fboBloomA.height;

      for (let rIdx = 0; rIdx < BLOOM_RADII.length; rIdx++) {
        const radius = BLOOM_RADII[rIdx];
        gl.disable(gl.BLEND);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboBloomA.tex);
        gl.uniform1i(uBlur.tex, 0);
        gl.uniform2f(uBlur.dir, bloomTexelX * radius, 0.0);
        drawQuadTo(fboBloomB, fboBloomB.width, fboBloomB.height);

        gl.bindTexture(gl.TEXTURE_2D, fboBloomB.tex);
        gl.uniform2f(uBlur.dir, 0.0, bloomTexelY * radius);
        drawQuadTo(fboBloomA, fboBloomA.width, fboBloomA.height);

        // Additively accumulate each progressive scale into fboBloomAccum
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.bindTexture(gl.TEXTURE_2D, fboBloomA.tex);
        gl.uniform2f(uBlur.dir, 0.0, 0.0);
        drawQuadTo(fboBloomAccum, fboBloomAccum.width, fboBloomAccum.height);
      }

      // PASS 5: Final composite onto screen canvas
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvasPxW, canvasPxH);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(progComp);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboMetalA.tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fboRim.tex);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, fboBloomAccum.tex);

      gl.uniform1i(uComp.metalTex, 0);
      gl.uniform1i(uComp.rimTex, 1);
      gl.uniform1i(uComp.bloomTex, 2);
      gl.uniform2f(uComp.res, canvasCssW, canvasCssH);
      gl.uniform2f(uComp.pill, st.pillWidth, st.pillHeight);
      gl.uniform1f(uComp.punch, 1.18);
      gl.uniform1f(uComp.dim, 0.24);
      gl.uniform1f(uComp.hover, st.hoverCurrent);
      gl.uniform1f(uComp.press, st.pressCurrent);
      gl.uniform1f(uComp.variant, variantFlag);
      gl.uniform4fv(uComp.ripples, rippleUniformData);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      mq.removeEventListener('change', handleMotionChange);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);

      if (gl) {
        releaseAllFbos();
        gl.deleteProgram(progScene);
        gl.deleteProgram(progRim);
        gl.deleteProgram(progDown);
        gl.deleteProgram(progBlur);
        gl.deleteProgram(progComp);
        gl.deleteBuffer(vbo);
        gl.deleteVertexArray(vao);
      }
    };
  }, [variant]);

  const toLocalCoords = (clientX: number, clientY: number) => {
    const pill = pillRef.current;
    if (!pill) return { x: 0, y: 0 };
    const rect = pill.getBoundingClientRect();
    return {
      x: clientX - (rect.left + rect.width * 0.5),
      y: clientY - (rect.top + rect.height * 0.5),
    };
  };

  const engageHover = (local?: { x: number; y: number }) => {
    if (disabled) return;
    const st = animStateRef.current;
    const wasHovered = st.hovered;
    st.hovered = true;
    st.hoverTarget = 1.0;
    st.hoverCurrent = Math.max(st.hoverCurrent, 0.8);
    if (local) {
      st.pointerTarget = local;
      if (!wasHovered) {
        st.pointerSmooth = { ...local };
      }
    }
    st.dirtyStaticFrame = true;
    setIsHovered(true);
  };

  const disengageHover = () => {
    const st = animStateRef.current;
    st.hovered = false;
    if (!st.focusedVisible && !st.pressed) {
      st.hoverTarget = st.restingHover;
    }
    st.dirtyStaticFrame = true;
    setIsHovered(false);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    engageHover(toLocalCoords(e.clientX, e.clientY));
    onPointerEnter?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    disengageHover();
    onPointerLeave?.(e);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    engageHover(toLocalCoords(e.clientX, e.clientY));
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    disengageHover();
    onMouseLeave?.(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const st = animStateRef.current;
    st.pointerTarget = toLocalCoords(e.clientX, e.clientY);
    onPointerMove?.(e);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const st = animStateRef.current;
    st.pressed = true;
    st.pressTarget = 1.0;
    setIsPressed(true);
    const local = toLocalCoords(e.clientX, e.clientY);
    st.pointerTarget = local;
    spawnRipple(local.x, local.y, 1.0);
    onPointerDown?.(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const st = animStateRef.current;
    try {
      st.focusedVisible = e.currentTarget.matches(':focus-visible');
    } catch {
      st.focusedVisible = true;
    }
    if (st.focusedVisible) {
      st.hoverTarget = 1.0;
      st.hoverCurrent = Math.max(st.hoverCurrent, 0.8);
      st.dirtyStaticFrame = true;
      setIsFocusedVisible(true);
    }
    onFocus?.(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
    const st = animStateRef.current;
    st.focusedVisible = false;
    setIsFocusedVisible(false);
    if (!st.hovered && !st.pressed) {
      st.hoverTarget = st.restingHover;
    }
    st.dirtyStaticFrame = true;
    onBlur?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      animStateRef.current.pressTarget = 1.0;
      setIsPressed(true);
      spawnRipple(0, 0, 1.0);
      window.setTimeout(() => {
        if (!animStateRef.current.pressed) {
          animStateRef.current.pressTarget = 0.0;
          animStateRef.current.dirtyStaticFrame = true;
          setIsPressed(false);
        }
      }, 150);
    }
    onKeyDown?.(e);
  };

  const glowActive = !disabled && (isHovered || isFocusedVisible);

  const basePlateClasses =
    variant === 'primary'
      ? [
          'bg-[rgba(20,24,46,0.72)]',
          '[background-image:linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(48,71,255,0.22)_55%,rgba(11,11,15,0.68)_100%)]',
          isPressed
            ? 'border border-[#869CFF]/55 shadow-[0_3px_10px_rgba(4,6,18,0.74),0_0_14px_rgba(48,71,255,0.32),inset_0_2px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.24)]'
            : glowActive
              ? 'border border-[#869CFF]/55 shadow-[0_14px_34px_rgba(4,6,18,0.72),0_0_22px_rgba(48,71,255,0.40),0_4px_18px_rgba(255,93,58,0.14),inset_0_0_12px_rgba(104,132,255,0.18),inset_0_1px_0_rgba(255,255,255,0.30)]'
              : 'border border-white/[0.18] shadow-[0_8px_22px_rgba(4,6,18,0.55),0_10px_28px_rgba(48,71,255,0.16),inset_0_1px_0_rgba(255,255,255,0.14)]',
        ].join(' ')
      : [
          'bg-[rgba(16,16,24,0.72)]',
          '[background-image:linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.01)_55%,transparent_100%)]',
          isPressed
            ? 'border border-white/40 shadow-[0_3px_10px_rgba(0,0,0,0.70),0_0_12px_rgba(128,154,255,0.22),inset_0_2px_8px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.20)]'
            : glowActive
              ? 'border border-white/40 shadow-[0_14px_32px_rgba(0,0,0,0.70),0_0_18px_rgba(128,154,255,0.28),0_0_32px_rgba(48,71,255,0.18),inset_0_0_10px_rgba(255,255,255,0.10),inset_0_1px_0_rgba(255,255,255,0.26)]'
              : 'border border-white/[0.18] shadow-[0_8px_22px_rgba(0,0,0,0.52),0_2px_6px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.10)]',
        ].join(' ');

  return (
    <motion.div
      className="liquid-metal-button relative inline-flex p-7 -m-7 pointer-events-none will-change-transform"
      initial={false}
      animate={
        disabled
          ? { scale: 1, y: 0 }
          : isPressed
            ? { scale: 0.97, y: 1.5 }
            : glowActive
              ? { scale: 1.03, y: -3 }
              : { scale: 1, y: 0 }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: 'spring', stiffness: 460, damping: 24, mass: 0.7 }
      }
    >
      {/* Subtle hover & focus-visible aura behind base plate */}
      <span
        aria-hidden="true"
        className={`absolute inset-6 rounded-full blur-xl pointer-events-none z-0 transition-opacity duration-200 ease-out ${
          isPressed ? 'opacity-45' : glowActive ? 'opacity-80' : 'opacity-0'
        } ${
          variant === 'primary'
            ? 'bg-[radial-gradient(ellipse_at_center,rgba(48,71,255,0.28)_0%,rgba(255,93,58,0.10)_55%,transparent_80%)]'
            : 'bg-[radial-gradient(ellipse_at_center,rgba(140,164,255,0.20)_0%,rgba(48,71,255,0.12)_55%,transparent_80%)]'
        }`}
      />

      {/* Layer 1: CSS Frosted Glass Base Plate underneath */}
      <span
        aria-hidden="true"
        className={`absolute inset-7 rounded-full backdrop-blur-md pointer-events-none z-0 transition-[box-shadow,border-color] duration-200 ease-out ${basePlateClasses}`}
      />

      {/* Layer 2: Unclipped WebGL2 liquid-metal dispersion & outer bloom canvas */}
      {webglAvailable && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />
      )}

      {/* Layer 3: Foreground Accessible Button */}
      <button
        ref={pillRef}
        type={type}
        disabled={disabled}
        onClick={onClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`group relative z-20 pointer-events-auto inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-full text-[15px] font-medium leading-none tracking-[-0.01em] text-[#F7F7FA] whitespace-nowrap shrink-0 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3047FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0F] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
        {...rest}
      >
        <span>{children}</span>
        {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
      </button>
    </motion.div>
  );
}

export interface HeroCtaGroupProps {
  onStartProject?: () => void;
  onExploreWork?: () => void;
  className?: string;
}

function OrbitGlowButton({
  variant = 'primary',
  delaySec = 0,
  onClick,
  icon,
  children,
}: {
  variant?: 'primary' | 'secondary';
  delaySec?: number;
  onClick?: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      setSize((prev) =>
        prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pad = 6;
  const svgW = size.w + pad * 2;
  const svgH = size.h + pad * 2;
  const rectW = Math.max(0, size.w - 1);
  const rectH = Math.max(0, size.h - 1);
  const rx = rectH / 2;

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      style={{ '--orbit-delay': `${delaySec}s` } as React.CSSProperties}
      className={`neyza-orbit-btn ${
        variant === 'primary'
          ? 'neyza-orbit-btn--primary'
          : 'neyza-orbit-btn--secondary'
      } group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#73B3FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709]`}
    >
      {size.w > 0 && size.h > 0 && (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="neyza-orbit-svg"
        >
          <rect
            x={pad + 0.5}
            y={pad + 0.5}
            width={rectW}
            height={rectH}
            rx={rx}
            ry={rx}
            className="neyza-orbit-track"
          />
          <rect
            x={pad + 0.5}
            y={pad + 0.5}
            width={rectW}
            height={rectH}
            rx={rx}
            ry={rx}
            pathLength={100}
            className="neyza-orbit-stroke neyza-orbit-stroke--halo"
          />
          <rect
            x={pad + 0.5}
            y={pad + 0.5}
            width={rectW}
            height={rectH}
            rx={rx}
            ry={rx}
            pathLength={100}
            className="neyza-orbit-stroke neyza-orbit-stroke--mid"
          />
          <rect
            x={pad + 0.5}
            y={pad + 0.5}
            width={rectW}
            height={rectH}
            rx={rx}
            ry={rx}
            pathLength={100}
            className="neyza-orbit-stroke neyza-orbit-stroke--core"
          />
          <rect
            x={pad + 0.5}
            y={pad + 0.5}
            width={rectW}
            height={rectH}
            rx={rx}
            ry={rx}
            pathLength={100}
            className="neyza-orbit-stroke neyza-orbit-stroke--tip"
          />
        </svg>
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        <span>{children}</span>
        {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
      </span>
    </button>
  );
}

export function HeroCtaGroup({
  onStartProject,
  onExploreWork,
  className = '',
}: HeroCtaGroupProps) {
  const { scrollToTarget } = useSmoothScroll();
  const navigate = useNavigate();

  const handleStart = () => {
    if (onStartProject) {
      onStartProject();
    } else {
      scrollToTarget('#cta-section');
    }
  };

  const handleExplore = () => {
    if (onExploreWork) {
      onExploreWork();
    } else {
      navigate('/work');
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-4 pt-1 ${className}`}>
      <OrbitGlowButton
        variant="primary"
        delaySec={0}
        onClick={handleStart}
        icon={
          <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        }
      >
        Start a project
      </OrbitGlowButton>

      <button
        type="button"
        onClick={handleExplore}
        className="neyza-hero-secondary-btn group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709]"
      >
        <span>See our work</span>
        <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
}

export default LiquidMetalButton;
