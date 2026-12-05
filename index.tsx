// DeepSeek 30 秒品牌片 —— 单文件版（手机贴 GitHub 用）
// 1920×1080 / 30fps / 900 帧 / 30 秒 / 产品向

import React from 'react';
import {registerRoot} from 'remotion';
import {
  AbsoluteFill,
  Composition,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadSans} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

/* ---------- 常量：所有可调参数集中在这里 ---------- */

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;
const DURATION = 900; // 30s
const BEAT = 15; // 120 BPM = 15 帧/拍
const SAFE = 96; // 5% 安全距

const SEG = {
  open: {from: 0, dur: 225},
  deep: {from: 225, dur: 225},
  line: {from: 450, dur: 225},
  close: {from: 675, dur: 225},
};

const COLOR = {
  paper: '#F1EFE6',
  ink: '#141414',
  sea: '#0C1420',
  seaDeep: '#080E18',
  accent: '#4D6BFE', // 品牌蓝：只做色块，不做文字色
  cream: '#E9E2CE',
  hairline: '#C9C5B8',
  watermark: '#E6E3D8',
  whale: '#1B2740',
  card: '#FFFFFF',
};

const FONT = {
  serif: '"Instrument Serif", "Noto Serif CJK SC", "Noto Serif SC", serif',
  sans: '"Inter", "Noto Sans CJK SC", "Noto Sans SC", sans-serif',
  mono: '"JetBrains Mono", "Noto Sans CJK SC", monospace',
};

const SIZE = {display: 300, title: 56, body: 34, meta: 22};

const EASE_ENTER: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_EXIT: [number, number, number, number] = [0.4, 0, 1, 1];

loadSerif('normal', {weights: ['400'], subsets: ['latin']});
loadSans('normal', {weights: ['400', '700'], subsets: ['latin']});
loadMono('normal', {weights: ['400'], subsets: ['latin']});

const easeEnter = Easing.bezier(...EASE_ENTER);
const easeExit = Easing.bezier(...EASE_EXIT);

const ramp = (f: number, a: number, b: number, from = 0, to = 1, easing = easeEnter) =>
  interpolate(f, [a, b], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

/* ---------- 共享元件 ---------- */

const Grain: React.FC<{opacity?: number}> = ({opacity = 0.05}) => (
  <svg width={WIDTH} height={HEIGHT} style={{position: 'absolute', inset: 0}}>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)" opacity={opacity} />
  </svg>
);

const Meta: React.FC<{left: string; right: string; color: string}> = ({left, right, color}) => {
  const base: React.CSSProperties = {
    position: 'absolute',
    top: SAFE,
    fontFamily: FONT.mono,
    fontSize: SIZE.meta,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color,
  };
  return (
    <>
      <div style={{...base, left: SAFE}}>{left}</div>
      <div style={{...base, right: SAFE}}>{right}</div>
    </>
  );
};

const TORN_PATH =
  'M0,60 L120,34 L260,58 L400,22 L560,50 L720,18 L880,46 L1040,14 L1200,44 ' +
  'L1360,20 L1520,48 L1680,16 L1840,40 L1920,26 L1920,1300 L0,1300 Z';

const Torn: React.FC<{y: number; fill: string}> = ({y, fill}) => (
  <svg width={WIDTH} height={1300} viewBox="0 0 1920 1300" style={{position: 'absolute', left: 0, top: y}}>
    <path d={TORN_PATH} fill={fill} />
  </svg>
);

const Highlighter: React.FC<{
  progress: number;
  top: number;
  left: number;
  width: number;
  height: number;
}> = ({progress, top, left, width, height}) => (
  <div style={{position: 'absolute', top, left, width: width * progress, height, background: COLOR.accent}} />
);

/* ---------- 01 撕纸：deep → 露出深海 ---------- */

const Open: React.FC = () => {
  const f = useCurrentFrame();
  const word = ramp(f, 0, BEAT);
  const rise = ramp(f, 2 * BEAT, 8 * BEAT, HEIGHT, 520);
  return (
    <AbsoluteFill style={{background: COLOR.paper}}>
      <div
        style={{
          position: 'absolute',
          left: -34,
          top: 170,
          fontFamily: FONT.serif,
          fontSize: SIZE.display,
          lineHeight: 1,
          color: COLOR.ink,
          opacity: word,
          transform: `translateY(${(1 - word) * 40}px)`,
        }}
      >
        deep
      </div>
      <Torn y={rise} fill={COLOR.sea} />
      <Meta left="DeepSeek / 深度求索" right="01 / 04" color={COLOR.ink} />
      <Grain />
    </AbsoluteFill>
  );
};

/* ---------- 02 深海：鲸影 + seek ---------- */

const Deep: React.FC = () => {
  const f = useCurrentFrame();
  const word = ramp(f, 0, 2 * BEAT);
  const bar = ramp(f, 2 * BEAT, 3 * BEAT);
  const drift = interpolate(f, [0, SEG.deep.dur], [-280, 300]);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${COLOR.sea} 0%, ${COLOR.seaDeep} 100%)`}}>
      <div
        style={{
          position: 'absolute',
          left: 380 + drift,
          top: 600,
          width: 820,
          height: 230,
          borderRadius: '50%',
          background: COLOR.whale,
          filter: 'blur(70px)',
        }}
      />
      <Highlighter progress={bar} top={522} left={716} width={490} height={58} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 300,
          textAlign: 'center',
          fontFamily: FONT.serif,
          fontSize: SIZE.display,
          lineHeight: 1,
          color: COLOR.cream,
          opacity: word,
          transform: `translateY(${(1 - word) * 40}px)`,
        }}
      >
        seek
      </div>
      <Meta left="Open weights / 开源权重" right="02 / 04" color={COLOR.cream} />
      <Grain opacity={0.07} />
    </AbsoluteFill>
  );
};

/* ---------- 03 时间轴：真实发布记录 ---------- */

const RELEASES = [
  {name: 'DeepSeek-V3', date: '2024.12.26', tag: '语言 · 编码', year: '2024'},
  {name: 'DeepSeek-R1', date: '2025.01.20', tag: '推理', year: '2025'},
  {name: 'DeepSeek-V3.1', date: '2025.08.21', tag: '混合推理', year: '2025'},
  {name: 'DeepSeek-V3.2', date: '2025.12.01', tag: '语言 · 推理', year: '2025'},
  {name: 'DeepSeek-V4', date: '2026.04.24', tag: 'New', year: '2026'},
];

const Line: React.FC = () => {
  const f = useCurrentFrame();
  const CARD_W = 280;
  const GAP = 40;
  const START = (WIDTH - (5 * CARD_W + 4 * GAP)) / 2;
  const AXIS = 800;
  const TOP = 380;

  const shown = RELEASES.map((_, i) => ramp(f, i * 2 * BEAT + BEAT, i * 2 * BEAT + 2 * BEAT));
  let last = -1;
  RELEASES.forEach((_, i) => {
    if (shown[i] > 0.5) last = i;
  });
  const year = last >= 0 ? RELEASES[last].year : RELEASES[0].year;
  const mark = ramp(f, BEAT, 2 * BEAT);

  return (
    <AbsoluteFill style={{background: COLOR.paper}}>
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 40,
          fontFamily: FONT.serif,
          fontSize: 460,
          lineHeight: 1,
          color: COLOR.watermark,
          opacity: mark,
        }}
      >
        {year}
      </div>
      <div
        style={{
          position: 'absolute',
          left: START,
          top: AXIS,
          width: 5 * CARD_W + 4 * GAP,
          height: 2,
          background: COLOR.hairline,
        }}
      />
      {RELEASES.map((r, i) => {
        const x = START + i * (CARD_W + GAP);
        const p = shown[i];
        const tilt = i % 2 === 0 ? -1.5 : 1.5;
        return (
          <React.Fragment key={r.name}>
            <div
              style={{
                position: 'absolute',
                left: x + CARD_W / 2 - 1,
                top: TOP + 190,
                width: 2,
                height: (AXIS - TOP - 190) * p,
                background: COLOR.hairline,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: x + CARD_W / 2 - 8,
                top: AXIS - 7,
                width: 16,
                height: 16,
                borderRadius: 8,
                background: p > 0.5 ? COLOR.accent : COLOR.hairline,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: x,
                top: AXIS + 26,
                width: CARD_W,
                textAlign: 'center',
                fontFamily: FONT.mono,
                fontSize: SIZE.meta,
                letterSpacing: '0.08em',
                color: COLOR.ink,
                opacity: p,
              }}
            >
              {r.date}
            </div>
            <div
              style={{
                position: 'absolute',
                left: x,
                top: TOP,
                width: CARD_W,
                height: 190,
                boxSizing: 'border-box',
                padding: 24,
                background: COLOR.card,
                borderRadius: 18,
                boxShadow: '0 18px 40px rgba(20,20,20,0.10)',
                opacity: p,
                transform: `translateY(${(1 - p) * 36}px) rotate(${tilt}deg)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: FONT.mono,
                  fontSize: 18,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: COLOR.ink,
                }}
              >
                <span>{r.tag}</span>
                <span>0{i + 1}</span>
              </div>
              <div style={{marginTop: 46, fontFamily: FONT.sans, fontWeight: 700, fontSize: SIZE.body, color: COLOR.ink}}>
                {r.name}
              </div>
            </div>
          </React.Fragment>
        );
      })}
      <Meta left="Releases / 发布历程" right="03 / 04" color={COLOR.ink} />
      <Grain />
    </AbsoluteFill>
  );
};

/* ---------- 04 收束：定格 ---------- */

const Close: React.FC = () => {
  const f = useCurrentFrame();
  const a = ramp(f, 0, 2 * BEAT);
  const bar = ramp(f, 2 * BEAT, 3 * BEAT);
  const b = ramp(f, 3 * BEAT, 4 * BEAT);
  const settle = interpolate(f, [4 * BEAT, 180], [1, 1.025], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: easeExit,
  });
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${COLOR.sea} 0%, ${COLOR.seaDeep} 100%)`}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${settle})`, transformOrigin: 'center center'}}>
        <Highlighter progress={bar} top={470} left={530} width={860} height={64} />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 330,
            textAlign: 'center',
            fontFamily: FONT.serif,
            fontSize: 220,
            lineHeight: 1,
            color: COLOR.cream,
            opacity: a,
            transform: `translateY(${(1 - a) * 40}px)`,
          }}
        >
          深度求索
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 610,
            textAlign: 'center',
            fontFamily: FONT.sans,
            fontWeight: 700,
            fontSize: SIZE.title,
            letterSpacing: '0.02em',
            color: COLOR.cream,
            opacity: b,
          }}
        >
          DeepSeek
        </div>
      </div>
      <Meta left="deepseek.com" right="04 / 04" color={COLOR.cream} />
      <Grain opacity={0.07} />
    </AbsoluteFill>
  );
};

/* ---------- 主时间线 ---------- */

const Film: React.FC = () => (
  <AbsoluteFill style={{background: COLOR.paper}}>
    <Sequence from={SEG.open.from} durationInFrames={SEG.open.dur}>
      <Open />
    </Sequence>
    <Sequence from={SEG.deep.from} durationInFrames={SEG.deep.dur}>
      <Deep />
    </Sequence>
    <Sequence from={SEG.line.from} durationInFrames={SEG.line.dur}>
      <Line />
    </Sequence>
    <Sequence from={SEG.close.from} durationInFrames={SEG.close.dur}>
      <Close />
    </Sequence>
  </AbsoluteFill>
);

const RemotionRoot: React.FC = () => (
  <Composition id="DeepSeek30" component={Film} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} />
);

registerRoot(RemotionRoot);
