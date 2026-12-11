import React, {useEffect} from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {normalizeMediaSource} from '../media';
import {DEFAULT_THEME, type BawhTheme} from '../brand';
import {ensureHikayatFonts, waitForHikayatFonts} from './fonts';
import {HikayatMuallimLogo} from './Logo';
import {HIKAYAT_MUALLIM_DEFAULTS as D, HM, HM_FPS, HM_FONT, type HikayatMuallimCommonProps} from './theme';

ensureHikayatFonts();

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const reveal = (frame: number, fps: number, delay = 0) =>
  spring({frame: frame - delay, fps, config: {damping: 22, stiffness: 130, mass: 0.8}});

const Grain: React.FC<{opacity?: number}> = ({opacity = 0.08}) => (
  <AbsoluteFill
    style={{
      opacity,
      backgroundImage:
        'radial-gradient(circle at 20% 30%, #1d1d1b 0 1px, transparent 1.5px), radial-gradient(circle at 70% 60%, #1d1d1b 0 1px, transparent 1.5px)',
      backgroundSize: '18px 18px, 23px 23px',
      mixBlendMode: 'multiply',
    }}
  />
);

const PageStroke: React.FC<{width?: number; style?: React.CSSProperties}> = ({width = 320, style}) => (
  <svg viewBox="0 0 320 74" style={{width, height: 'auto', ...style}}>
    <path d="M18 55C93 11 207 13 302 31" fill="none" stroke={HM.terracotta} strokeWidth="22" strokeLinecap="round"/>
  </svg>
);

const FrameLines: React.FC = () => (
  <>
    <div style={{position: 'absolute', inset: 38, border: `1px solid ${HM.ink}18`}} />
    <div style={{position: 'absolute', right: 72, top: 72, width: 84, height: 4, background: HM.terracotta}} />
  </>
);

const useFonts = () => {
  useEffect(() => {
    void waitForHikayatFonts();
  }, []);
};

export const HikayatIdentityBoard: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{background: HM.paper, color: HM.ink, fontFamily: HM_FONT, overflow: 'hidden'}}>
      <Grain opacity={0.045}/><FrameLines/>
      <div style={{position: 'absolute', inset: 100, display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 90, alignItems: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <HikayatMuallimLogo width={690}/>
        </div>
        <div dir="rtl" style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 38}}>
          <div style={{fontSize: 30, fontWeight: 700, color: HM.terracotta}}>الهوية البصرية للبرنامج</div>
          <div style={{fontSize: 68, lineHeight: 1.12, fontWeight: 900}}>حكايات تصنع<br/>أثرًا لا يُنسى</div>
          <div style={{display: 'flex', gap: 16}}>
            {[HM.ink, HM.paper, HM.terracotta, HM.sage, HM.mist].map((c) => <div key={c} style={{width: 76, height: 76, borderRadius: 38, background: c, border: `1px solid ${HM.ink}20`}}/>)}
          </div>
          <div style={{fontSize: 26, lineHeight: 1.6, fontWeight: 500, color: HM.sage, maxWidth: 520}}>
            دافئة، إنسانية، وثائقية. مساحة هادئة لصوت المعلّم وقصته.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const HikayatOpener: React.FC<HikayatMuallimCommonProps> = (props) => {
  useFonts();
  const p = {...D, ...props};
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const logoIn = reveal(frame, fps, 8);
  const titleIn = reveal(frame, fps, 23);
  const exit = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: HM.paper, color: HM.ink, fontFamily: HM_FONT, overflow: 'hidden', opacity: exit}}>
      <Grain/><FrameLines/>
      <div style={{position: 'absolute', width: 950, height: 950, borderRadius: '50%', border: `2px solid ${HM.terracotta}24`, left: -220, top: -310}}/>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `translateY(${interpolate(logoIn, [0, 1], [55, 0])}px)`, opacity: logoIn}}>
        <HikayatMuallimLogo width={650}/>
        <PageStroke width={250} style={{marginTop: -40, marginRight: 260}}/>
        <div dir="rtl" style={{marginTop: 52, fontSize: 48, fontWeight: 700, opacity: titleIn, transform: `translateY(${interpolate(titleIn, [0, 1], [32, 0])}px)`, borderTop: `1px solid ${HM.ink}38`, paddingTop: 28}}>{p.episodeTitle}</div>
      </div>
    </AbsoluteFill>
  );
};

export const HikayatLowerThird: React.FC<HikayatMuallimCommonProps> = (props) => {
  useFonts();
  const p = {...D, ...props};
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = reveal(frame, fps, 2);
  const leave = interpolate(frame, [durationInFrames - 18, durationInFrames], [1, 0], clamp);
  return (
    <AbsoluteFill style={{fontFamily: HM_FONT, opacity: leave}}>
      <div dir="rtl" style={{position: 'absolute', right: 86, bottom: 88, width: p.lowerThirdWidth ?? 720, display: 'flex', alignItems: 'stretch', transform: `translateX(${interpolate(enter, [0, 1], [130, 0])}px)`, opacity: enter}}>
        <div style={{width: 15, background: HM.terracotta, borderRadius: '0 18px 18px 0'}}/>
        <div style={{flex: 1, background: HM.paper, color: HM.ink, padding: '30px 42px 26px', boxShadow: '0 18px 60px #0004'}}>
          <div style={{fontSize: 46, fontWeight: 900, lineHeight: 1.1}}>{p.guestName}</div>
          <div style={{fontSize: 25, fontWeight: 500, color: HM.sage, marginTop: 10}}>{p.guestRole}</div>
        </div>
        <div style={{width: 142, background: HM.ink, display: 'grid', placeItems: 'center'}}><HikayatMuallimLogo width={118} light/></div>
      </div>
    </AbsoluteFill>
  );
};

export const HikayatQuoteCard: React.FC<HikayatMuallimCommonProps> = (props) => {
  useFonts();
  const p = {...D, ...props};
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = reveal(frame, fps, 5);
  return (
    <AbsoluteFill style={{background: HM.ink, color: HM.paper, fontFamily: HM_FONT, overflow: 'hidden'}}>
      <Grain opacity={0.08}/>
      <div style={{position: 'absolute', width: 790, height: 790, borderRadius: '50%', background: HM.terracotta, right: -350, top: -280, opacity: .9}}/>
      <div dir="rtl" style={{position: 'absolute', inset: '170px 190px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', opacity: a, transform: `translateY(${interpolate(a,[0,1],[46,0])}px)`}}>
        <div style={{fontSize: 140, lineHeight: .5, color: HM.terracotta, fontWeight: 900}}>«</div>
        <div style={{fontSize: 70, lineHeight: 1.48, fontWeight: 700, maxWidth: 1320}}>{p.quote}</div>
        <div style={{width: 120, height: 5, background: HM.terracotta, marginTop: 48}}/>
        <div style={{fontSize: 28, color: HM.mist, marginTop: 20}}>{p.guestName} — {p.guestRole}</div>
      </div>
      <HikayatMuallimLogo width={185} light style={{position: 'absolute', left: 76, bottom: 62, opacity: .9}}/>
    </AbsoluteFill>
  );
};

export const HikayatChapterCard: React.FC<HikayatMuallimCommonProps> = (props) => {
  useFonts();
  const p = {...D, ...props};
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = reveal(frame, fps, 4);
  return (
    <AbsoluteFill style={{background: HM.paper, color: HM.ink, fontFamily: HM_FONT}}>
      <Grain opacity={0.04}/><FrameLines/>
      <div style={{position: 'absolute', left: 120, top: 115, fontSize: 270, fontWeight: 900, color: HM.terracotta, opacity: .16}}>{p.chapterNumber}</div>
      <div dir="rtl" style={{position: 'absolute', right: 180, top: 330, width: 1250, opacity: a, transform: `translateX(${interpolate(a,[0,1],[90,0])}px)`}}>
        <div style={{fontSize: 29, fontWeight: 700, color: HM.terracotta}}>الفصل {p.chapterNumber}</div>
        <div style={{fontSize: 118, fontWeight: 900, lineHeight: 1.15, marginTop: 18}}>{p.chapterTitle}</div>
        <div style={{width: 320, height: 7, background: HM.terracotta, marginTop: 30}}/>
      </div>
      <HikayatMuallimLogo width={210} style={{position: 'absolute', right: 96, bottom: 68}}/>
    </AbsoluteFill>
  );
};

export const HikayatCornerBug: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = reveal(frame, fps, 0);
  return <AbsoluteFill><HikayatMuallimLogo width={190} style={{position: 'absolute', right: 58, top: 50, opacity: .88 * a, filter: 'drop-shadow(0 5px 12px #0005)'}}/></AbsoluteFill>;
};

export const HikayatEndCard: React.FC<HikayatMuallimCommonProps> = (props) => {
  useFonts();
  const p = {...D, ...props};
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = reveal(frame, fps, 6);
  return (
    <AbsoluteFill style={{background: HM.paper, color: HM.ink, fontFamily: HM_FONT}}>
      <Grain opacity={0.05}/><FrameLines/>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: a, transform: `scale(${interpolate(a,[0,1],[.93,1])})`}}>
        <HikayatMuallimLogo width={610}/>
        <div dir="rtl" style={{fontSize: 36, fontWeight: 700, marginTop: 44}}>شكرًا لأنكم كنتم جزءًا من الحكاية</div>
        <div style={{fontSize: 25, color: HM.terracotta, marginTop: 18, fontWeight: 700}}>{p.socialHandle}</div>
      </div>
    </AbsoluteFill>
  );
};

export const HikayatVerticalPromo: React.FC<HikayatMuallimCommonProps> = (props) => {
  useFonts();
  const p = {...D, ...props};
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = reveal(frame, fps, 4);
  return (
    <AbsoluteFill style={{background: HM.ink, color: HM.paper, fontFamily: HM_FONT, overflow: 'hidden'}}>
      <Grain opacity={0.09}/>
      <div style={{position: 'absolute', top: -260, right: -330, width: 980, height: 980, borderRadius: '50%', background: HM.terracotta}}/>
      <div style={{position: 'absolute', inset: '220px 86px 160px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', opacity: a}}>
        <HikayatMuallimLogo width={590} light/>
        <div dir="rtl" style={{textAlign: 'center'}}>
          <div style={{fontSize: 38, color: HM.terracotta, fontWeight: 700}}>حلقة جديدة</div>
          <div style={{fontSize: 92, lineHeight: 1.25, fontWeight: 900, marginTop: 24}}>{p.episodeTitle}</div>
          <div style={{width: 150, height: 6, background: HM.terracotta, margin: '42px auto'}}/>
          <div style={{fontSize: 34, fontWeight: 500}}>{p.guestName}</div>
        </div>
        <div style={{fontSize: 25, color: HM.mist}}>{p.socialHandle}</div>
      </div>
    </AbsoluteFill>
  );
};

export type HikayatLibraryVariant =
  | 'single' | 'portrait' | 'square' | 'duo' | 'nameDate' | 'archive'
  | 'location' | 'photoEnd' | 'overlay' | 'symbols' | 'photoTicker'
  | 'splitLive' | 'splitPhoto' | 'quickTransition' | 'voxCollage' | 'paperTransition'
  | 'paperLayersTransition';

export type HikayatVoxCollageLayout = 'hero' | 'duo' | 'stacked';
export type HikayatVoxCollageSide = 'imageLeft' | 'imageRight';
export type HikayatVoxImageEntryDirection = 'left' | 'right' | 'top' | 'bottom';
export type HikayatTransitionSound = 'default' | 'swoosh' | 'soft' | 'air' | 'fast';

export const HIKAYAT_TRANSITION_SOUND_OPTIONS: ReadonlyArray<{value: HikayatTransitionSound; label: string; src: string}> = [
  {value: 'default', label: 'الصوت الجديد (افتراضي)', src: 'hikayat-muallim/circle-transition-default.mp3'},
  {value: 'swoosh', label: 'Swoosh الأصلي', src: 'hikayat-muallim/circle-transition-swoosh.wav'},
  {value: 'soft', label: 'Soft', src: 'hikayat-muallim/circle-transition-soft.wav'},
  {value: 'air', label: 'Air', src: 'hikayat-muallim/circle-transition-air.wav'},
  {value: 'fast', label: 'Fast', src: 'hikayat-muallim/circle-transition-fast.wav'},
];

const transitionSoundSrc = (value: HikayatTransitionSound | undefined) =>
  HIKAYAT_TRANSITION_SOUND_OPTIONS.find((sound) => sound.value === value)?.src
  ?? HIKAYAT_TRANSITION_SOUND_OPTIONS[0].src;

export type HikayatVoxSlide = {
  image?: string;
  image2?: string;
  title?: string;
  subtitle?: string;
  meta?: string;
  layout?: HikayatVoxCollageLayout;
  collageSide?: HikayatVoxCollageSide;
  durationSeconds?: number;
  textBlockScale?: number;
  imageFinalX?: number;
  imageFinalY?: number;
  imageFinalScale?: number;
  imageEntryRotation?: number;
  imageEntryFrom?: HikayatVoxImageEntryDirection;
  image2FinalX?: number;
  image2FinalY?: number;
  image2FinalScale?: number;
  image2EntryRotation?: number;
  image2EntryFrom?: HikayatVoxImageEntryDirection;
  frameStyle?: 'none' | 'auto' | 'portrait' | 'landscape' | 'square';
};

export type HikayatLibraryProps = {
  variant: HikayatLibraryVariant;
  image?: string;
  image2?: string;
  imageX?: number;
  imageY?: number;
  image2X?: number;
  image2Y?: number;
  imageScale?: number;
  image2Scale?: number;
  imageFinalX?: number;
  imageFinalY?: number;
  imageEntryFrom?: HikayatVoxImageEntryDirection;
  imageEntryDistance?: number;
  imageEntryDelay?: number;
  imageEntryDuration?: number;
  imageEntryRotation?: number;
  imageFinalScale?: number;
  image2FinalX?: number;
  image2FinalY?: number;
  image2EntryFrom?: HikayatVoxImageEntryDirection;
  image2EntryDistance?: number;
  image2EntryDelay?: number;
  image2EntryDuration?: number;
  image2EntryRotation?: number;
  image2FinalScale?: number;
  transitionIn?: boolean;
  transitionOut?: boolean;
  transitionInFrames?: number;
  transitionOutFrames?: number;
  transitionSoundVolume?: number;
  transitionSound?: HikayatTransitionSound;
  transitionInFrom?: HikayatVoxImageEntryDirection;
  transitionOutTo?: HikayatVoxImageEntryDirection;
  aspect?: '16:9' | '9:16';
  direction?: HikayatVoxImageEntryDirection;
  mode?: 'cover' | 'reveal' | 'coverReveal';
  layout?: HikayatVoxCollageLayout;
  collageSide?: HikayatVoxCollageSide;
  slides?: HikayatVoxSlide[];
  paperBackground?: string;
  title?: string;
  subtitle?: string;
  meta?: string;
  textBlockScale?: number;
  tickerSpeed?: number;
  leftVideo?: string;
  rightVideo?: string;
  splitRatio?: number;
  splitMargin?: number;
  splitGap?: number;
  leftLabel?: string;
  rightLabel?: string;
  leftTitle?: string;
  rightTitle?: string;
  splitTitleSize?: number;
  durationSeconds?: number;
  transparent?: boolean;
  matteOnly?: boolean;
  showPaperArc?: boolean;
  showArchivalWipe?: boolean;
  paperArcScale?: number;
  archivalWipeScale?: number;
  previewProgress?: number;
  theme?: BawhTheme;
  frameStyle?: 'none' | 'auto' | 'portrait' | 'landscape' | 'square';
};

export const HIKAYAT_SPLIT_LIVE_DEFAULT_DURATION_SECONDS = 300;
export const hikayatSplitLiveDurationInFrames = (durationSeconds?: number) => {
  return hikayatLibraryDurationInFrames(durationSeconds, HIKAYAT_SPLIT_LIVE_DEFAULT_DURATION_SECONDS);
};

export const hikayatLibraryDurationInFrames = (
  durationSeconds?: number,
  fallbackDurationSeconds = HIKAYAT_SPLIT_LIVE_DEFAULT_DURATION_SECONDS,
) => {
  const seconds = Number(durationSeconds);
  return Math.max(
    2,
    Math.round(
      (Number.isFinite(seconds) && seconds > 0
        ? seconds
        : fallbackDurationSeconds) * HM_FPS,
    ),
  );
};

export const hikayatVoxSlidesDurationInFrames = (
  slides: HikayatVoxSlide[] | undefined,
  fallbackDurationSeconds = 5,
  transitionInFrames = 14,
) => {
  if (!slides?.length) return hikayatLibraryDurationInFrames(undefined, fallbackDurationSeconds);
  return slides.reduce((total, slide, index) => {
    const frames = hikayatLibraryDurationInFrames(slide.durationSeconds, fallbackDurationSeconds);
    const overlap = index === 0 ? 0 : Math.min(
      Math.max(1, Math.round(transitionInFrames)),
      Math.floor(frames * 0.25),
    );
    return total + frames - overlap;
  }, 0);
};

export const HIKAYAT_LIBRARY_DEFAULTS: HikayatLibraryProps = {
  variant: 'single',
  slides: [],
  image: 'bawh-episode/memory-fields-photo.png',
  image2: '',
  imageX: 0,
  imageY: 0,
  textBlockScale: 1.18,
  title: 'حكاية معلّم',
  subtitle: 'أثرٌ يبقى بعد انتهاء الدرس',
  meta: 'البحرين · 1985',
  tickerSpeed: 0.42,
  imageScale: 1,
  image2Scale: 1,
  imageFinalX: 0,
  imageFinalY: 0,
  imageEntryFrom: 'left',
  imageEntryDistance: 320,
  imageEntryDelay: 0,
  imageEntryDuration: 48,
  imageEntryRotation: -3,
  imageFinalScale: 1,
  image2FinalX: 0,
  image2FinalY: 0,
  image2EntryFrom: 'right',
  image2EntryDistance: 320,
  image2EntryDelay: 6,
  image2EntryDuration: 48,
  image2EntryRotation: 3,
  image2FinalScale: 1,
  transitionIn: true,
  transitionOut: true,
  transitionInFrames: 14,
  transitionOutFrames: 14,
  // Documentary transitions must sit below the dialogue by default.
  transitionSoundVolume: 0.3,
  transitionSound: 'default',
  layout: 'hero',
  collageSide: 'imageLeft',
  paperBackground: 'hikayat-muallim/hikayat-muallim-vox-paper-background-4k.png',
  leftVideo: '',
  rightVideo: '',
  splitRatio: 0.5,
  splitMargin: 52,
  splitGap: 34,
  leftLabel: '',
  rightLabel: '',
  leftTitle: '',
  rightTitle: '',
  splitTitleSize: 30,
  showPaperArc: true,
  showArchivalWipe: true,
  paperArcScale: 1,
  archivalWipeScale: 1,
  frameStyle: 'auto',
};

type HikayatPhotoMotion = Pick<
  HikayatLibraryProps,
  | 'imageFinalX'
  | 'imageFinalY'
  | 'imageEntryFrom'
  | 'imageEntryDistance'
  | 'imageEntryDelay'
  | 'imageEntryDuration'
  | 'imageEntryRotation'
  | 'imageFinalScale'
>;

const getHikayatPhotoMotion = (
  frame: number,
  durationInFrames: number,
  motion: HikayatPhotoMotion,
) => {
  const entryDelay = Math.max(0, Math.round(Number(motion.imageEntryDelay) || 0));
  const entryDuration = Math.max(1, Math.round(Number(motion.imageEntryDuration) || 48));
  const entryEnd = entryDelay + entryDuration;
  const entryProgress = interpolate(
    frame,
    [entryDelay, entryEnd],
    [0, 1],
    {
      easing: Easing.bezier(0.22, 1, 0.36, 1),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );
  const entryDistance = Math.max(0, Number(motion.imageEntryDistance) || 0);
  const finalX = Number.isFinite(motion.imageFinalX) ? Number(motion.imageFinalX) : 0;
  const finalY = Number.isFinite(motion.imageFinalY) ? Number(motion.imageFinalY) : 0;
  const direction = motion.imageEntryFrom ?? 'left';
  const startX = finalX + (direction === 'left' ? -entryDistance : direction === 'right' ? entryDistance : 0);
  const startY = finalY + (direction === 'top' ? -entryDistance : direction === 'bottom' ? entryDistance : 0);
  const finalScale = Math.max(0.1, Number(motion.imageFinalScale) || 1);
  const lifeProgress = interpolate(
    frame,
    [entryEnd, Math.max(entryEnd + 1, durationInFrames - 1)],
    [0, 1],
    clamp,
  );
  const entryScale = interpolate(entryProgress, [0, 1], [finalScale * 0.96, finalScale]);
  // A restrained documentary push-in keeps the held collage alive after
  // its controller-driven entrance has settled.
  const settledScale = interpolate(lifeProgress, [0, 1], [1, 1.035]);
  const rotation = interpolate(
    entryProgress,
    [0, 1],
    [Number(motion.imageEntryRotation) || 0, 0],
  );
  const x = interpolate(entryProgress, [0, 1], [startX, finalX]);
  const y = interpolate(entryProgress, [0, 1], [startY, finalY]);
  const opacity = interpolate(entryProgress, [0, 0.38], [0, 1], clamp);
  const blur = interpolate(entryProgress, [0, 0.85], [12, 0], clamp);

  return {
    transform: `translate(${x}px, ${y}px) scale(${entryScale * settledScale}) rotate(${rotation}deg)`,
    opacity,
    filter: `blur(${blur}px)`,
    entryProgress,
  };
};

const HikayatAnimatedPhoto: React.FC<{
  src?: string;
  motion: HikayatPhotoMotion;
  frame: number;
  durationInFrames: number;
  opacityMultiplier?: number;
  staticPosition?: boolean;
  style: React.CSSProperties;
}> = ({src, motion, frame, durationInFrames, opacityMultiplier = 1, staticPosition = false, style}) => {
  const animation = staticPosition
    ? {
        transform: `translate(${Number(motion.imageFinalX) || 0}px, ${Number(motion.imageFinalY) || 0}px) scale(${Math.max(0.1, Number(motion.imageFinalScale) || 1)})`,
        opacity: 1,
        filter: 'blur(0px)',
      }
    : getHikayatPhotoMotion(frame, durationInFrames, motion);
  const media = src ? normalizeMediaSource(src) : null;
  return (
    <div style={{
      position: 'absolute',
      ...style,
      opacity: animation.opacity * opacityMultiplier,
      transform: animation.transform,
      filter: animation.filter,
      transformOrigin: 'center center',
      maskImage: 'none',
      WebkitMaskImage: 'none',
      clipPath: 'none',
    }}>
      {media ? (
        <Img
          src={media}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center center',
            maskImage: 'none',
            WebkitMaskImage: 'none',
            clipPath: 'none',
          }}
        />
      ) : (
        <div style={{width: '100%', height: '100%', display: 'grid', placeItems: 'center', color: HM.ink, fontFamily: HM_FONT, fontSize: 24}}>
          أضف الصورة الرئيسية
        </div>
      )}
    </div>
  );
};

const HikayatPaperBackground: React.FC<{src?: string}> = ({src}) => {
  const media = src ? normalizeMediaSource(src) : null;
  return (
    <>
      {media && <Img src={media} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/>}
      <div aria-hidden="true" style={{position: 'absolute', left: 48, top: 54, width: 42, height: 4, background: HM.terracotta, opacity: 0.75}}/>
      <div aria-hidden="true" style={{position: 'absolute', right: 48, bottom: 52, width: 24, height: 4, background: HM.sage, opacity: 0.75}}/>
    </>
  );
};

// A paper surround for split-screen overlays.  Its two window cut-outs keep
// the interview panes genuinely transparent in Premiere instead of filling
// them with the paper texture.
const HikayatSplitPaperBackdrop: React.FC<{
  src?: string;
  splitRatio?: number;
  splitMargin?: number;
  splitGap?: number;
}> = ({src, splitRatio = 0.5, splitMargin = 52, splitGap = 34}) => {
  const media = src ? normalizeMediaSource(src) : null;
  if (!media) return null;
  const ratio = Math.max(0.3, Math.min(0.7, splitRatio));
  const margin = Math.max(24, Math.min(180, splitMargin));
  const gap = Math.max(16, Math.min(160, splitGap));
  const availableWidth = 1920 - margin * 2 - gap;
  const leftWindowWidth = availableWidth * ratio;
  const rightWindowX = margin + leftWindowWidth + gap;
  const rightWindowWidth = availableWidth * (1 - ratio);
  const windowHeight = 1080 - margin * 2;
  return (
    <svg
      viewBox="0 0 1920 1080"
      preserveAspectRatio="none"
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: 24, overflow: 'hidden', pointerEvents: 'none'}}
    >
      <defs>
        <mask id="hikayat-split-paper-alpha-mask" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080">
          <rect width="1920" height="1080" fill="white"/>
          <rect x={margin} y={margin} width={leftWindowWidth} height={windowHeight} rx="22" fill="black"/>
          <rect x={rightWindowX} y={margin} width={rightWindowWidth} height={windowHeight} rx="22" fill="black"/>
        </mask>
      </defs>
      <image href={media} width="1920" height="1080" preserveAspectRatio="xMidYMid slice" mask="url(#hikayat-split-paper-alpha-mask)"/>
    </svg>
  );
};

type PaperCollageTransitionOptions = Pick<
  HikayatLibraryProps,
  'transitionIn' | 'transitionOut' | 'transitionInFrames' | 'transitionOutFrames' | 'transitionInFrom' | 'transitionOutTo'
> & {
  fallbackInFrom?: HikayatVoxImageEntryDirection;
  maxTransitionFraction?: number;
};

type PaperCollageTransitionState = {
  frame: number;
  inFrames: number;
  outFrames: number;
  inProgress: number;
  outProgress: number;
  geometry: PaperSweepGeometry;
  inFrom: HikayatVoxImageEntryDirection;
  outTo: HikayatVoxImageEntryDirection;
  contentDelayFrames: number;
  entering: boolean;
  exiting: boolean;
};

type PaperSweepGeometry = {
  boundaryX: number;
};

const oppositeDirection = (direction: HikayatVoxImageEntryDirection): HikayatVoxImageEntryDirection => {
  if (direction === 'left') return 'right';
  if (direction === 'right') return 'left';
  if (direction === 'top') return 'bottom';
  return 'top';
};

const getPaperSweepGeometry = (progress: number, width: number, height: number) => {
  const paperEdgeWidth = (height / 3) * 0.14;
  const trailWidth = paperEdgeWidth;
  const boundaryX = interpolate(progress, [0, 1], [-trailWidth, width + trailWidth], clamp);
  return {boundaryX};
};

const getPaperMatteStyle = (boundaryX: number | undefined, width: number): React.CSSProperties => {
  if (boundaryX === undefined) return {};
  const feather = 50;
  if (boundaryX >= width + feather) return {};
  if (boundaryX <= -feather) {
    const maskImage = 'linear-gradient(90deg, transparent 0px, transparent 100%)';
    return {maskImage, WebkitMaskImage: maskImage, maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat'};
  }
  // The fade is wholly inside the paper slice's opaque area. It softens the
  // content boundary without exposing any underlying collage past the tear.
  const opaqueEnd = Math.max(0, boundaryX - feather);
  const transparentStart = Math.min(width, boundaryX);
  const maskImage = `linear-gradient(90deg, #000 0px, #000 ${opaqueEnd}px, transparent ${transparentStart}px, transparent 100%)`;
  return {
    maskImage,
    WebkitMaskImage: maskImage,
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
  };
};

const usePaperCollageTransition = (
  frame: number,
  durationInFrames: number,
  options: PaperCollageTransitionOptions,
  width: number,
  height: number,
): PaperCollageTransitionState => {
  const maxTransitionFrames = Math.floor(durationInFrames * (options.maxTransitionFraction ?? 0.25));
  const inFrames = options.transitionIn === false
    ? 0
    : Math.min(Math.max(0, Math.round(Number(options.transitionInFrames) || 14)), maxTransitionFrames);
  const outFrames = options.transitionOut === false
    ? 0
    : Math.min(Math.max(0, Math.round(Number(options.transitionOutFrames) || 14)), maxTransitionFrames);
  const inFrom: HikayatVoxImageEntryDirection = 'left';
  const outTo: HikayatVoxImageEntryDirection = 'left';
  const entering = inFrames > 0 && frame < inFrames;
  const exiting = outFrames > 0 && frame >= durationInFrames - outFrames;
  const inProgress = inFrames > 0
    ? interpolate(
        frame,
        [0, inFrames],
        [0, 1],
        {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        },
      )
    : 1;
  const outProgress = outFrames > 0
    ? interpolate(
        frame,
        [durationInFrames - outFrames, durationInFrames - 1],
        [0, 1],
        {
          easing: Easing.bezier(0.4, 0, 0.6, 1),
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        },
      )
    : 0;

  // Content is always the left side of the matte. The exit therefore walks
  // the same edge back from right to left instead of exposing content on the
  // edge's right side.
  const sweepProgress = entering ? inProgress : exiting ? 1 - outProgress : undefined;
  const geometry = getPaperSweepGeometry(sweepProgress ?? 1, width, height);

  return {
    frame,
    inFrames,
    outFrames,
    inProgress,
    outProgress,
    geometry,
    inFrom,
    outTo,
    contentDelayFrames: inFrames > 0 ? Math.round(inFrames * 0.62) : 0,
    entering,
    exiting,
  };
};

const HikayatBrandCircleTransitionLayers: React.FC<{
  transition: PaperCollageTransitionState;
  frameWidth: number;
  frameHeight: number;
}> = ({transition, frameWidth, frameHeight}) => {
  if (!transition.entering && !transition.exiting) return null;
  const progress = transition.entering ? transition.inProgress : transition.outProgress;
  if (progress <= 0 || progress >= 1) return null;
  const centerX = frameWidth / 2;
  const centerY = frameHeight / 2;
  const coverRadius = Math.hypot(frameWidth, frameHeight) / 2 + 4;
  // Leave a short full-screen beat between expansion and contraction.  It
  // makes the cover frame editable in Premiere instead of a one-frame flash.
  const coverStart = 0.38;
  const coverEnd = 0.62;
  const expansion = interpolate(progress, [0, coverStart], [0, 1], clamp);
  const contraction = interpolate(progress, [coverEnd, 1], [1, 0], clamp);
  const circleScale = transition.entering
    ? (progress < coverStart ? expansion : progress <= coverEnd ? 1 : contraction)
    : (progress < coverStart ? expansion : progress <= coverEnd ? 1 : contraction);
  const logoOpacity = transition.entering
    ? interpolate(progress, [0, 0.12, 0.38, 0.56], [0, 1, 1, 0], clamp)
    : interpolate(progress, [0.3, 0.48, 0.78, 1], [0, 1, 1, 0], clamp);
  const logoScale = interpolate(logoOpacity, [0, 1], [0.2, 1], clamp);
  return (
    <AbsoluteFill
      style={{
        zIndex: 100,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div style={{position: 'absolute', left: '50%', top: '50%', width: coverRadius * 2, height: coverRadius * 2, borderRadius: '50%', background: HM.paper, transform: `translate(-50%, -50%) scale(${Math.max(0.01, circleScale)})`, transformOrigin: 'center center'}}/>
      <div style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%, -50%) scale(${logoScale})`, opacity: logoOpacity, background: HM.paper, border: `5px solid ${HM.terracotta}`, borderRadius: 999, padding: 18}}>
        <HikayatMuallimLogo width={145}/>
      </div>
    </AbsoluteFill>
  );
};

const EducationMarks: React.FC<{opacity?: number; dense?: boolean}> = ({opacity = .11, dense = false}) => {
  const count = dense ? 30 : 16;
  return <div style={{position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: `repeat(${dense ? 6 : 4},1fr)`, gap: 22, padding: 48, opacity}}>
    {Array.from({length: count}, (_, i) => <svg key={i} viewBox="0 0 120 90" fill="none" stroke={i % 3 === 0 ? HM.terracotta : HM.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      {i % 6 === 0 && <><path d="M18 20h38c12 0 18 8 18 18v35c-6-8-15-12-27-12H18z"/><path d="M102 20H64c-12 0-18 8-18 18v35c6-8 15-12 27-12h29z"/></>}
      {i % 6 === 1 && <><path d="M28 70L82 16l12 12-54 54-20 6z"/><path d="M76 22l12 12"/></>}
      {i % 6 === 2 && <><path d="M60 12v16"/><path d="M35 42a25 25 0 1150 0c0 13-9 17-13 27H48c-4-10-13-14-13-27z"/><path d="M48 77h24"/></>}
      {i % 6 === 3 && <><path d="M20 20h80v54H20z"/><path d="M35 38h50M35 53h32"/></>}
      {i % 6 === 4 && <><path d="M25 70l28-48 42 48z"/><path d="M54 22v48"/></>}
      {i % 6 === 5 && <><path d="M20 70h80"/><path d="M28 70V35m16 35V20m16 50V42m16 28V28m16 42V48"/></>}
    </svg>)}
  </div>;
};

const HmFrame: React.FC<React.PropsWithChildren<{
  transparent?: boolean;
  dark?: boolean;
  paperColor?: string;
  inkColor?: string;
  contentBackground?: string;
  contentBoundaryX?: number;
  contentOpacity?: number;
  transitionLayers?: React.ReactNode;
}>> = ({transparent, dark, paperColor = HM.paper, inkColor = HM.ink, contentBackground, contentBoundaryX, contentOpacity = 1, transitionLayers, children}) => {
  const {width} = useVideoConfig();
  // Crossfade ContentLayer out exactly while the paper crop fades in: this
  // prevents labels or photo detail from showing through the paper's soft
  // leading edge before its opaque torn section takes over.
  const matteBoundaryX = contentBoundaryX === undefined ? undefined : contentBoundaryX - 150;
  const contentStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    opacity: contentOpacity,
    background: contentBackground ?? (matteBoundaryX === undefined || transparent ? undefined : dark ? inkColor : paperColor),
    ...getPaperMatteStyle(matteBoundaryX, width),
  };
  return (
  <AbsoluteFill style={{background: contentOpacity < 1 || contentBoundaryX !== undefined ? 'transparent' : transparent ? 'transparent' : dark ? inkColor : paperColor, color: dark ? paperColor : inkColor, fontFamily: HM_FONT, overflow: 'hidden'}}>
    <div aria-label="ContentLayer" style={contentStyle}>
      {!transparent && <Grain opacity={dark ? .07 : .035}/>}
      {children}
    </div>
    {transitionLayers}
  </AbsoluteFill>
  );
};

export const HikayatQuickTransitionWipe: React.FC<{progress: number; coverAtEnd?: boolean}> = ({
  progress,
  coverAtEnd = false,
}) => {
  const p = Math.max(0, Math.min(1, progress)) * (coverAtEnd ? 0.5 : 1);
  const left = interpolate(p, [0, .45, .55, 1], [-130, -5, -5, 115], clamp);
  return (
    <AbsoluteFill style={{overflow: 'hidden', pointerEvents: 'none'}}>
      <div style={{position: 'absolute', insetBlock: 0, left: `${left}%`, width: '115%', background: HM.terracotta, transform: 'skewX(-10deg)'}}/>
      <div style={{position: 'absolute', insetBlock: 0, left: `${left + 92}%`, width: '8%', background: HM.paper, transform: 'skewX(-10deg)'}}/>
      <div style={{position: 'absolute', insetBlock: 0, left: `${left + 88}%`, width: '4%', background: HM.ink, transform: 'skewX(-10deg)'}}/>
    </AbsoluteFill>
  );
};

const HikayatQuickTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return <HikayatQuickTransitionWipe progress={frame / Math.max(1, durationInFrames - 1)}/>;
};

const HikayatPhotoEdgeTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const transitionFrames = Math.max(2, Math.min(Math.round(fps * 0.8), Math.floor(durationInFrames / 2)));
  if (frame < transitionFrames) {
    return <HikayatQuickTransitionWipe progress={frame / (transitionFrames - 1)}/>;
  }
  if (frame >= durationInFrames - transitionFrames) {
    return (
      <HikayatQuickTransitionWipe
        progress={(frame - (durationInFrames - transitionFrames)) / (transitionFrames - 1)}
        coverAtEnd
      />
    );
  }
  return null;
};

const HmCaption: React.FC<{
  title: string;
  subtitle: string;
  meta: string;
  compact?: boolean;
  align?: 'right' | 'center';
  colors?: ReturnType<typeof getHikayatPhotoPalette>;
  fontScale?: number;
  lineHeightScale?: number;
  fontWeight?: number;
}> = ({title, subtitle, meta, compact, align = 'right', colors = getHikayatPhotoPalette(), fontScale = 1, lineHeightScale = 1, fontWeight = 700}) => <div dir="rtl" style={{textAlign: align, width: '100%', color: colors.ink}}>
  <div style={{fontSize: (compact ? 46 : 60) * fontScale, fontWeight: Math.max(400, Math.min(900, 800 + fontWeight - 700)), lineHeight: 1.24 * lineHeightScale}}>{title}</div>
  {subtitle && <div style={{fontSize: (compact ? 23 : 28) * fontScale, fontWeight: Math.max(400, Math.min(900, 500 + fontWeight - 700)), lineHeight: 1.55 * lineHeightScale, color: colors.sage, marginTop: 14, whiteSpace: 'pre-line'}}>{subtitle}</div>}
  {meta && <div style={{fontSize: 20 * fontScale, fontWeight: Math.max(400, Math.min(900, 600 + fontWeight - 700)), color: colors.terracotta, marginTop: 13}}>{meta}</div>}
</div>;

const getHikayatPhotoPalette = (theme?: BawhTheme) => ({
  ink: theme && theme.layl !== DEFAULT_THEME.layl ? theme.layl : HM.ink,
  paper: theme && theme.qirtas !== DEFAULT_THEME.qirtas ? theme.qirtas : HM.paper,
  terracotta: theme && theme.nuhas !== DEFAULT_THEME.nuhas ? theme.nuhas : HM.terracotta,
  sage: theme && theme.hams !== DEFAULT_THEME.hams ? theme.hams : HM.sage,
  mist: HM.mist,
  white: theme && theme.white !== DEFAULT_THEME.white ? theme.white : HM.white,
});

export type HikayatPaperCollageTransitionProps = {
  transparent?: boolean;
  direction?: HikayatVoxImageEntryDirection;
  durationSeconds?: number;
  mode?: 'cover' | 'reveal' | 'coverReveal';
  color?: string;
  transitionSoundVolume?: number;
  transitionSound?: HikayatTransitionSound;
};

export const HikayatPaperCollageTransition: React.FC<HikayatPaperCollageTransitionProps> = ({
  mode = 'coverReveal',
  transitionSoundVolume = 0.3,
  transitionSound = 'default',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const finalFrame = Math.max(1, durationInFrames - 1);
  const easing = {easing: Easing.bezier(0.22, 1, 0.36, 1), ...clamp};
  const timelineProgress = interpolate(frame, [0, finalFrame], [0, 1], easing);
  // Keep this standalone transition on the exact same circle curve as the
  // documentary collage: grow, hold while fully covering the frame, then
  // contract. The previous midpoint split ran that whole motion twice.
  const circleProgress = mode === 'cover'
    ? interpolate(timelineProgress, [0, 1], [0, 0.62], clamp)
    : mode === 'reveal'
      ? interpolate(timelineProgress, [0, 1], [0.38, 1], clamp)
      : timelineProgress;
  const transition: PaperCollageTransitionState = {
    frame,
    inFrames: finalFrame,
    outFrames: finalFrame,
    inProgress: circleProgress,
    outProgress: 0,
    geometry: getPaperSweepGeometry(circleProgress, width, height),
    inFrom: 'left',
    outTo: 'left',
    contentDelayFrames: 0,
    entering: true,
    exiting: false,
  };
  const volume = Math.max(0, Math.min(1.5, Number(transitionSoundVolume) || 0));
  const soundSrc = staticFile(transitionSoundSrc(transitionSound));
  const contractionFrame = Math.round(finalFrame * 0.62);

  return (
    <AbsoluteFill style={{background: 'transparent'}}>
      {mode !== 'reveal' && volume > 0 && (
        <Audio src={soundSrc} volume={0.9 * volume}/>
      )}
      {mode !== 'cover' && volume > 0 && (
        <Sequence from={contractionFrame} durationInFrames={Math.max(1, durationInFrames - contractionFrame)}>
          <Audio src={soundSrc} volume={0.75 * volume}/>
        </Sequence>
      )}
      <HikayatBrandCircleTransitionLayers transition={transition} frameWidth={width} frameHeight={height}/>
    </AbsoluteFill>
  );
};

/**
 * Transparent archival-paper layers for use as a short, self-contained
 * Remotion transition. The two supplied PNGs remain independent props so a
 * future collage can use either layer without baking it into a video.
 */
export const HikayatPaperLayersTransition: React.FC<HikayatLibraryProps> = (props) => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const progress = Number.isFinite(props.previewProgress)
    ? Math.max(0, Math.min(1, Number(props.previewProgress)))
    : interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], clamp);
  const softEase = {easing: Easing.bezier(0.22, 1, 0.36, 1), ...clamp};
  const edgeIn = interpolate(progress, [0.05, 0.42], [0, 1], softEase);
  const edgeOut = interpolate(progress, [0.78, 1], [1, 0], softEase);
  const arcIn = interpolate(progress, [0.22, 0.58], [0, 1], softEase);
  const arcOut = interpolate(progress, [0.66, 0.94], [1, 0], softEase);
  const paperArcScale = Math.max(0.25, Math.min(2.5, Number(props.paperArcScale) || 1));
  const archivalWipeScale = Math.max(0.25, Math.min(2.5, Number(props.archivalWipeScale) || 1));
  // Imperfect paper movement: a very small, decaying hand-held tremble while
  // the wipe lands, followed by a stable hold rather than a digital snap.
  const paperJitter = Math.sin(frame * 1.31) * 2.5 * (1 - edgeIn) + Math.sin(frame * 0.47) * 0.8 * edgeOut;
  const edgeX = interpolate(edgeIn, [0, 1], [-width * 0.16, 0], softEase)
    + interpolate(1 - edgeOut, [0, 1], [0, -width * 0.05], softEase);
  const arcOpacity = Math.min(arcIn, arcOut);
  const edgeOpacity = Math.min(edgeIn, edgeOut);

  return (
    <AbsoluteFill style={{background: 'transparent', overflow: 'hidden', pointerEvents: 'none'}}>
      {props.showArchivalWipe !== false && (
        <Img
          src={staticFile('hikayat-muallim/transitions/bawh-archival-paper-wipe-left-alpha.png')}
          style={{
            position: 'absolute', left: 0, top: 0, height, width: Math.max(width * 0.48, height * 0.57),
            objectFit: 'fill', objectPosition: 'left center', opacity: edgeOpacity,
            transformOrigin: 'left center',
            transform: `translateX(${edgeX + paperJitter}px) scale(${archivalWipeScale})`,
          }}
        />
      )}
      {props.showPaperArc !== false && (
        <Img
          src={staticFile('hikayat-muallim/transitions/bawh-paper-circle-arc-alpha.png')}
          style={{
            position: 'absolute', left: '50%', top: '50%', height: height * 1.12, width: height * 1.12,
            objectFit: 'contain', opacity: arcOpacity,
            transformOrigin: 'center center',
            transform: `translate(-50%, -50%) scale(${paperArcScale * interpolate(arcIn, [0, 1], [0.74, 1.08], softEase) * interpolate(1 - arcOut, [0, 1], [1, 0.9], softEase)}) rotate(${interpolate(arcIn, [0, 1], [-7, 0], softEase) + interpolate(1 - arcOut, [0, 1], [0, 4], softEase)}deg)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const HikayatLibraryElement: React.FC<HikayatLibraryProps> = (props) => {
  useFonts();
  const p = {...HIKAYAT_LIBRARY_DEFAULTS, ...props};
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width, height} = useVideoConfig();
  if (p.variant === 'paperLayersTransition') {
    return <HikayatPaperLayersTransition {...p}/>;
  }
  if (p.variant === 'voxCollage' && p.slides && p.slides.length > 0) {
    let startFrame = 0;
    const transitionFrames = Math.max(1, Math.round(p.transitionInFrames ?? 14));
    return (
      <AbsoluteFill>
        {p.slides.map((slide, index) => {
          const slideFrames = hikayatLibraryDurationInFrames(slide.durationSeconds, 5);
          const overlap = index === 0 ? 0 : Math.min(transitionFrames, Math.floor(slideFrames * 0.25));
          startFrame -= overlap;
          const sequenceStart = startFrame;
          startFrame += slideFrames;
          return (
            <Sequence key={`${index}-${slide.image ?? 'slide'}`} from={sequenceStart} durationInFrames={slideFrames}>
              <HikayatLibraryElement
                {...p}
                {...slide}
                slides={undefined}
                durationSeconds={slide.durationSeconds}
                transitionIn={index === 0 ? p.transitionIn : true}
                transitionOut={index === p.slides!.length - 1 ? p.transitionOut : false}
              />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    );
  }
  const enter = reveal(frame, fps, 3);
  const opacity = interpolate(frame, [0, 8, durationInFrames - 9, durationInFrames - 1], [0, 1, 1, 0], clamp);
  const photoPalette = getHikayatPhotoPalette(p.theme);
  const photoFontScale = p.theme?.fontScale ?? 1;
  const photoLineHeight = p.theme?.lineHeight ?? 1;
  const photoFontWeight = p.theme?.fontWeight ?? 700;
  const textBlockScale = Math.max(0.5, Math.min(2, Number(p.textBlockScale) || 1));
  const imageMotionSettings: HikayatPhotoMotion = {
    imageFinalX: p.imageFinalX,
    imageFinalY: p.imageFinalY,
    imageEntryFrom: p.imageEntryFrom,
    imageEntryDistance: p.imageEntryDistance,
    imageEntryDelay: p.imageEntryDelay,
    imageEntryDuration: p.imageEntryDuration,
    imageEntryRotation: p.imageEntryRotation,
    imageFinalScale: p.imageFinalScale,
  };
  const image2MotionSettings: HikayatPhotoMotion = {
    imageFinalX: p.image2FinalX,
    imageFinalY: p.image2FinalY,
    imageEntryFrom: p.image2EntryFrom,
    imageEntryDistance: p.image2EntryDistance,
    imageEntryDelay: p.image2EntryDelay,
    imageEntryDuration: p.image2EntryDuration,
    imageEntryRotation: p.image2EntryRotation,
    imageFinalScale: p.image2FinalScale,
  };
  const paperCollageVariants: HikayatLibraryVariant[] = [
    'voxCollage', 'single', 'portrait', 'square', 'duo', 'nameDate',
    'location', 'photoTicker', 'photoEnd', 'splitPhoto',
  ];
  const usesPaperCollage = paperCollageVariants.includes(p.variant);
  const paperTransition = usePaperCollageTransition(frame, durationInFrames, {
    transitionIn: p.transitionIn,
    transitionOut: p.transitionOut,
    transitionInFrames: p.transitionInFrames,
    transitionOutFrames: p.transitionOutFrames,
    transitionInFrom: p.transitionInFrom,
    transitionOutTo: p.transitionOutTo,
    fallbackInFrom: p.imageEntryFrom,
  }, width, height);
  // The brand circle is the transition matte; the collage remains intact
  // beneath it so its own controller-driven motion never freezes or clips.
  const contentBoundaryX = undefined;
  const constrainPhotoMotion = (motion: HikayatPhotoMotion): HikayatPhotoMotion => {
    // Do not launch the portrait while the logo disk is still expanding.
    // It starts exactly at the cover beat (the disk's first full-screen
    // frame), then respects any later delay set by the existing controller.
    const circleCoverDelay = usesPaperCollage && paperTransition.inFrames > 0
      ? Math.ceil(paperTransition.inFrames * 0.42)
      : 0;
    const requestedDelay = Math.max(
      circleCoverDelay,
      Math.max(0, Math.round(Number(motion.imageEntryDelay) || 0)),
    );
    const maxDelay = paperTransition.inFrames > 0
      ? Math.max(0, paperTransition.inFrames - 1)
      : Math.max(0, durationInFrames - paperTransition.outFrames - 2);
    const delay = Math.min(requestedDelay, maxDelay);
    const maxDuration = Math.max(1, durationInFrames - paperTransition.outFrames - delay - 1);
    const requestedDuration = Math.max(1, Math.round(Number(motion.imageEntryDuration) || 48));
    return {
      ...motion,
      imageEntryDelay: delay,
      imageEntryDuration: Math.min(requestedDuration, maxDuration),
    };
  };
  const imageMotion = constrainPhotoMotion(imageMotionSettings);
  const image2Motion = constrainPhotoMotion(image2MotionSettings);
  const photoContentOpacity = 1;
  // Transparent exports are overlays only while the brand disk is hiding or
  // revealing the scene beneath. Once the disk covers the complete frame,
  // the paper card becomes fully opaque; it returns to alpha only after the
  // outgoing disk has covered the complete frame again.
  const collageTransparentPhase = usesPaperCollage && p.transparent === true && (
    paperTransition.entering
      ? paperTransition.inProgress < 0.42
      : paperTransition.exiting
        ? paperTransition.outProgress >= 0.58
        : false
  );
  const circleContentOpacity = usesPaperCollage
    ? paperTransition.entering
      ? (paperTransition.inProgress < 0.42 ? 0 : 1)
      : paperTransition.exiting
        ? (paperTransition.outProgress >= 0.58 ? 0 : 1)
        : 1
    : 1;
  const paperTransitionLayers = usesPaperCollage
    ? <>
        {/**
         * Split-screen is often used for long interview segments.  Keep the
         * visual brand-circle reveal, but never lay a swoosh over dialogue.
         */}
        {p.variant !== 'splitPhoto' && paperTransition.inFrames > 0 && (
          <Sequence from={0} durationInFrames={paperTransition.inFrames}>
            <Audio src={staticFile(transitionSoundSrc(p.transitionSound))} volume={0.9 * Math.max(0, Math.min(1.5, Number(p.transitionSoundVolume) || 0))}/>
          </Sequence>
        )}
        {p.variant !== 'splitPhoto' && paperTransition.outFrames > 0 && (
          <Sequence from={durationInFrames - paperTransition.outFrames} durationInFrames={paperTransition.outFrames}>
            <Audio src={staticFile(transitionSoundSrc(p.transitionSound))} volume={0.75 * Math.max(0, Math.min(1.5, Number(p.transitionSoundVolume) || 0))}/>
          </Sequence>
        )}
        <HikayatBrandCircleTransitionLayers
          transition={paperTransition}
          frameWidth={width}
          frameHeight={height}
        />
      </>
    : null;
  const logo = <HikayatMuallimLogo width={230}/>;
  const photo = (
    src: string | undefined,
    motion: HikayatPhotoMotion,
    style: React.CSSProperties,
    staticPosition = false,
  ) => (
    <HikayatAnimatedPhoto
      src={src}
      motion={motion}
      frame={frame}
      durationInFrames={durationInFrames}
      opacityMultiplier={photoContentOpacity}
      staticPosition={staticPosition}
      style={style}
    />
  );
  const paperCaption = (includeMeta: boolean, align: 'right' | 'center' = 'right') => (
    <HmCaption
      title={p.title!}
      subtitle={p.subtitle!}
      meta={includeMeta ? p.meta! : ''}
      align={align}
      colors={photoPalette}
      fontScale={photoFontScale}
      lineHeightScale={photoLineHeight}
      fontWeight={photoFontWeight}
    />
  );

  if (p.variant === 'paperTransition') {
    return (
      <HikayatPaperCollageTransition
        transparent={p.transparent ?? true}
        direction={p.direction}
        durationSeconds={p.durationSeconds}
        mode={p.mode}
        transitionSoundVolume={p.transitionSoundVolume}
        transitionSound={p.transitionSound}
      />
    );
  }
  if (p.variant === 'quickTransition') return <HikayatQuickTransition/>;
  if (p.variant === 'voxCollage') {
    const layout = p.layout ?? 'hero';
    const imageOnRight = p.collageSide === 'imageRight';
    // Keep the collage's controller-driven entrance alive underneath the
    // paper matte. The caption follows the established spring timing rather
    // than appearing as a frozen card.
    const textReveal = reveal(frame, fps, paperTransition.contentDelayFrames);
    const mainPhotoStyle: any = layout === 'duo'
      ? imageOnRight
        ? {right: '5%', top: '21%', width: '42%', height: '60%', scale: p.imageFinalScale ?? 1, x: p.imageFinalX ?? 0, y: p.imageFinalY ?? 0}
        : {left: '5%', top: '21%', width: '42%', height: '60%', scale: p.imageFinalScale ?? 1, x: p.imageFinalX ?? 0, y: p.imageFinalY ?? 0}
      : layout === 'stacked'
        ? imageOnRight
          ? {right: '6%', top: '11%', width: '57%', height: '62%', scale: p.imageFinalScale ?? 1, x: p.imageFinalX ?? 0, y: p.imageFinalY ?? 0}
          : {left: '6%', top: '11%', width: '57%', height: '62%', scale: p.imageFinalScale ?? 1, x: p.imageFinalX ?? 0, y: p.imageFinalY ?? 0}
        : imageOnRight
          ? {right: '5%', top: '15%', width: '64%', height: '70%', scale: p.imageFinalScale ?? 1, x: p.imageFinalX ?? 0, y: p.imageFinalY ?? 0}
          : {left: '5%', top: '15%', width: '64%', height: '70%', scale: p.imageFinalScale ?? 1, x: p.imageFinalX ?? 0, y: p.imageFinalY ?? 0};
    const secondPhotoStyle: any = layout === 'duo'
      ? imageOnRight
        ? {right: '42%', top: '31%', width: '27%', height: '48%', scale: p.image2FinalScale ?? 1, x: p.image2FinalX ?? 0, y: p.image2FinalY ?? 0}
        : {left: '42%', top: '31%', width: '27%', height: '48%', scale: p.image2FinalScale ?? 1, x: p.image2FinalX ?? 0, y: p.image2FinalY ?? 0}
      : layout === 'stacked'
        ? imageOnRight
          ? {right: '39%', top: '53%', width: '27%', height: '31%', scale: p.image2FinalScale ?? 1, x: p.image2FinalX ?? 0, y: p.image2FinalY ?? 0}
          : {left: '39%', top: '53%', width: '27%', height: '31%', scale: p.image2FinalScale ?? 1, x: p.image2FinalX ?? 0, y: p.image2FinalY ?? 0}
        : imageOnRight
          ? {right: '48%', top: '61%', width: '20%', height: '24%', scale: p.image2FinalScale ?? 1, x: p.image2FinalX ?? 0, y: p.image2FinalY ?? 0}
          : {left: '48%', top: '61%', width: '20%', height: '24%', scale: p.image2FinalScale ?? 1, x: p.image2FinalX ?? 0, y: p.image2FinalY ?? 0};
    const showSecondPhoto = Boolean(p.image2) && layout !== 'hero';

    // Determine frame image and aspect ratio based on frameStyle
    // For auto mode, we pick the frame from the photo box aspect ratio so the
    // frame matches the image box (and therefore the image inside it).
    const frameStyle = p.frameStyle ?? 'auto';

    const boxAspectRatio = (box: React.CSSProperties) => {
      const w = box.width ? Number(String(box.width).replace('%', '')) : 0;
      const h = box.height ? Number(String(box.height).replace('%', '')) : 0;
      return w && h ? w / h : 1;
    };

    const getFrameProps = (style: typeof frameStyle, boxStyle: React.CSSProperties) => {
      if (style === 'none') return { frameSrc: null, aspectRatio: '' };
      let effectiveFrameStyle = style;
      if (style === 'auto') {
        const ratio = boxAspectRatio(boxStyle);
        if (ratio > 1.05) effectiveFrameStyle = 'landscape';
        else if (ratio < 0.95) effectiveFrameStyle = 'portrait';
        else effectiveFrameStyle = 'square';
      }
      switch (effectiveFrameStyle) {
        case 'portrait':
          return { frameSrc: staticFile('collage/vintage-parchment-photo-frame-portrait-3x4-alpha.png'), aspectRatio: '3 / 4', frameRatio: 3 / 4 };
        case 'landscape':
          return { frameSrc: staticFile('collage/vintage-parchment-photo-frame-landscape-4x3-alpha.png'), aspectRatio: '4 / 3', frameRatio: 4 / 3 };
        case 'square':
          return { frameSrc: staticFile('collage/vintage-parchment-photo-frame-square-1x1-alpha.png'), aspectRatio: '1 / 1', frameRatio: 1 };
        default:
          return { frameSrc: null, aspectRatio: '', frameRatio: 1 };
      }
    };

    // Compute fitted pixel rect for frame within layout box (percentage-based)
    // Returns { left, top, width, height } in pixels, centered within the box
    const computeFittedFrameRect = (boxStyle: React.CSSProperties, frameRatio: number) => {
      // Layout box percentages relative to canvas
      const boxLeftPct = boxStyle.left ? Number(String(boxStyle.left).replace('%', '')) : boxStyle.right ? 100 - Number(String(boxStyle.right).replace('%', '')) - (boxStyle.width ? Number(String(boxStyle.width).replace('%', '')) : 0) : 0;
      const boxTopPct = boxStyle.top ? Number(String(boxStyle.top).replace('%', '')) : 0;
      const boxWidthPct = boxStyle.width ? Number(String(boxStyle.width).replace('%', '')) : 0;
      const boxHeightPct = boxStyle.height ? Number(String(boxStyle.height).replace('%', '')) : 0;

      // Convert to pixels
      const boxLeft = (boxLeftPct / 100) * width;
      const boxTop = (boxTopPct / 100) * height;
      const boxWidth = (boxWidthPct / 100) * width;
      const boxHeight = (boxHeightPct / 100) * height;
      const boxRatio = boxWidth / boxHeight;

      let fittedWidth, fittedHeight, fittedLeft, fittedTop;
      if (frameRatio > boxRatio) {
        // Frame is wider than box: fit to box width, center vertically
        fittedWidth = boxWidth;
        fittedHeight = boxWidth / frameRatio;
        fittedLeft = boxLeft;
        fittedTop = boxTop + (boxHeight - fittedHeight) / 2;
      } else {
        // Frame is taller than box: fit to box height, center horizontally
        fittedHeight = boxHeight;
        fittedWidth = boxHeight * frameRatio;
        fittedTop = boxTop;
        fittedLeft = boxLeft + (boxWidth - fittedWidth) / 2;
      }
      return { left: fittedLeft, top: fittedTop, width: fittedWidth, height: fittedHeight };
    };

    const mainFrameProps = getFrameProps(frameStyle, mainPhotoStyle);
    const secondFrameProps = getFrameProps(frameStyle, secondPhotoStyle);

    const mainFittedRect = mainFrameProps.frameSrc ? computeFittedFrameRect(mainPhotoStyle, mainFrameProps.frameRatio) : null;
    const secondFittedRect = secondFrameProps.frameSrc ? computeFittedFrameRect(secondPhotoStyle, secondFrameProps.frameRatio) : null;

    // Apply the photo's entry motion (transform/scale/opacity/filter) to the
    // whole photo+frame unit so the frame moves and scales together with the
    // image as a single piece. The unit's own motion settles at identity:
    // the controller's final pan/zoom lives on the static photo layer inside
    // the frame, so those values are never applied twice at rest.
    const unitEntranceMotion = (motion: HikayatPhotoMotion): HikayatPhotoMotion => ({
      ...motion,
      imageFinalX: 0,
      imageFinalY: 0,
      imageFinalScale: 1,
    });
    const unitStyle = (motion: HikayatPhotoMotion, base: React.CSSProperties): React.CSSProperties => {
      const animation = getHikayatPhotoMotion(frame, durationInFrames, motion);
      // scale/x/y are controller pass-through values for the inner photo's
      // static transform, not box styles; `scale` is a real CSS property and
      // would double-scale the unit if it leaked onto the div.
      const box = {...base} as Record<string, unknown>;
      delete box.scale;
      delete box.x;
      delete box.y;
      return {
        ...(box as React.CSSProperties),
        position: 'absolute' as const,
        opacity: animation.opacity,
        transform: animation.transform,
        filter: animation.filter,
        transformOrigin: 'center center',
      };
    };

    // Wrapper component for photo with vintage frame
    // When fittedRect is provided (in pixels), the outer div locks to the frame's
    // natural aspect ratio fitted within the layout box, so frame and photo align
    // perfectly with backgroundSize: 'contain' (no stretching, no letterboxing).
    const FrameWrapper = ({
      children,
      frameSrc,
      aspectRatio,
      style,
      fittedRect
    }: {
      children: React.ReactNode;
      frameSrc: string | null;
      aspectRatio: string;
      style: React.CSSProperties;
      fittedRect?: { left: number; top: number; width: number; height: number } | null;
    }) => {
      if (!frameSrc) return <div style={style}>{children}</div>;
      const outerStyle = fittedRect
        ? {
            // The fitted rect discards the % box, so carry the unit's entry
            // motion (opacity/transform/filter) onto it explicitly — the frame
            // and photo must move as one piece during the entrance.
            ...style,
            position: 'absolute' as const,
            right: undefined,
            left: fittedRect.left,
            top: fittedRect.top,
            width: fittedRect.width,
            height: fittedRect.height,
            overflow: 'visible',
          }
        : { ...style, position: 'relative' as const, display: 'inline-block' };
      return (
        <div style={outerStyle}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                aspectRatio: aspectRatio || undefined,
                backgroundImage: `url(${frameSrc})`,
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                zIndex: 1,
              }}
            />
          </div>
          <div style={{position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden'}}>
            {children}
          </div>
        </div>
      );
    };

    return (
      <HmFrame transparent={collageTransparentPhase} paperColor={photoPalette.paper} inkColor={photoPalette.ink} contentBoundaryX={contentBoundaryX} contentOpacity={circleContentOpacity} transitionLayers={paperTransitionLayers}>
        <AbsoluteFill>
        {!collageTransparentPhase && <HikayatPaperBackground src={p.paperBackground}/>}
        <FrameWrapper
          frameSrc={mainFrameProps.frameSrc}
          aspectRatio={mainFrameProps.aspectRatio}
          style={unitStyle(unitEntranceMotion(imageMotion), { ...mainPhotoStyle, overflow: 'hidden' })}
          fittedRect={mainFittedRect}
        >
          {photo(p.image, imageMotion, { width: '100%', height: '100%', transform: `scale(${mainPhotoStyle.scale || 1}) translate(${mainPhotoStyle.x || 0}px, ${mainPhotoStyle.y || 0}px)` }, true)}
        </FrameWrapper>
        {showSecondPhoto && (
          <FrameWrapper
            frameSrc={secondFrameProps.frameSrc}
            aspectRatio={secondFrameProps.aspectRatio}
            style={unitStyle(unitEntranceMotion(image2Motion), { ...secondPhotoStyle, overflow: 'hidden' })}
            fittedRect={secondFittedRect}
          >
            <HikayatAnimatedPhoto
              src={p.image2}
              motion={image2Motion}
              frame={frame}
              durationInFrames={durationInFrames}
              staticPosition
              style={{ width: '100%', height: '100%', transform: `scale(${secondPhotoStyle.scale || 1}) translate(${secondPhotoStyle.x || 0}px, ${secondPhotoStyle.y || 0}px)` }}
            />
          </FrameWrapper>
        )}
        <div style={{position: 'absolute', ...(imageOnRight ? {left: '7%'} : {right: '7%'}), top: layout === 'stacked' ? '22%' : '24%', width: '24%', opacity: textReveal * photoContentOpacity, transform: `translateY(${interpolate(textReveal, [0, 1], [18, 0])}px) scale(${textBlockScale})`, transformOrigin: imageOnRight ? 'left top' : 'right top'}}>
          <div dir="rtl" style={{textAlign: 'right', color: photoPalette.ink, fontFamily: HM_FONT}}>
            {p.meta && <div style={{fontSize: 23 * photoFontScale, fontWeight: photoFontWeight, color: photoPalette.terracotta, marginBottom: 15}}>{p.meta}</div>}
            <div style={{fontSize: 62 * photoFontScale, fontWeight: Math.max(400, Math.min(900, 900 + photoFontWeight - 700)), lineHeight: 1.22 * photoLineHeight, overflowWrap: 'anywhere'}}>{p.title}</div>
            {p.subtitle && <div style={{fontSize: 30 * photoFontScale, fontWeight: Math.max(400, Math.min(900, 500 + photoFontWeight - 700)), lineHeight: 1.55 * photoLineHeight, color: photoPalette.sage, marginTop: 20, whiteSpace: 'pre-line'}}>{p.subtitle}</div>}
            <div style={{width: 84, height: 5, background: photoPalette.terracotta, marginTop: 28, marginLeft: 'auto', marginRight: 0}}/>
            <div
              aria-label="شعار البرنامج"
              style={{
                width: '100%',
                display: 'flex',
                direction: 'ltr',
                justifyContent: 'flex-end',
                marginTop: 72,
              }}
            >
              <HikayatMuallimLogo width={190} style={{transform: 'translateX(52px) scale(1.34)', transformOrigin: 'right center', marginRight: 0}}/>
            </div>
          </div>
        </div>
        <div aria-hidden="true" style={{position: 'absolute', ...(imageOnRight ? {right: '70%'} : {left: '70%'}), bottom: '12%', width: 42, height: 12, borderRadius: 2, background: photoPalette.sage, opacity: 0.8}}/>
        </AbsoluteFill>
      </HmFrame>
    );
  }
  if (p.variant === 'symbols') return <HmFrame><EducationMarks dense opacity={.72}/><div style={{position: 'absolute', inset: 34, border: `1px solid ${HM.terracotta}55`, borderRadius: 26}}/></HmFrame>;
  if (p.variant === 'overlay') return <HmFrame transparent><div style={{position: 'absolute', left: 54, bottom: 48, opacity}}>{logo}</div><div dir="rtl" style={{position: 'absolute', right: 72, bottom: 64, width: 700, padding: '20px 28px', background: `${HM.paper}E8`, borderRight: `9px solid ${HM.terracotta}`, opacity}}><HmCaption title={p.title!} subtitle={p.subtitle!} meta={p.meta!} compact/></div></HmFrame>;
  if (p.variant === 'archive') return <HmFrame dark><EducationMarks opacity={.1}/><div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity, transform: `scale(${.94 + .06 * enter})`}}><div style={{textAlign: 'center'}}>{logo}<div dir="rtl" style={{fontSize: 74, fontWeight: 800, marginTop: 26}}>{p.title}</div><PageStroke width={250}/></div></div></HmFrame>;
  if (p.variant === 'photoEnd') {
    return (
      <HmFrame transparent={p.transparent} paperColor={photoPalette.paper} inkColor={photoPalette.ink} contentBoundaryX={contentBoundaryX} contentOpacity={circleContentOpacity} transitionLayers={paperTransitionLayers}>
        {!p.transparent && <HikayatPaperBackground src={p.paperBackground}/>}
        {photo(p.image, imageMotion, {left: '5%', top: '14%', width: '62%', height: '72%'})}
        <div dir="rtl" style={{position: 'absolute', right: '8%', top: '27%', width: '24%', opacity: photoContentOpacity, textAlign: 'right'}}>
          <div style={{display: 'flex', justifyContent: 'flex-start', marginBottom: 28}}><HikayatMuallimLogo width={230}/></div>
          <div style={{fontSize: 42 * photoFontScale, fontWeight: Math.max(400, Math.min(900, 800 + photoFontWeight - 700)), lineHeight: 1.3 * photoLineHeight, color: photoPalette.ink}}>{p.title}</div>
        </div>
      </HmFrame>
    );
  }
  if (p.variant === 'duo') {
    const titleReveal = 1;
    return (
      <HmFrame transparent={p.transparent} paperColor={photoPalette.paper} inkColor={photoPalette.ink} contentBoundaryX={contentBoundaryX} contentOpacity={circleContentOpacity} transitionLayers={paperTransitionLayers}>
        {!p.transparent && <HikayatPaperBackground src={p.paperBackground}/>}
        {photo(p.image, imageMotion, {left: '5%', top: '16%', width: '38%', height: '67%'})}
        {photo(p.image2 || 'bawh-episode/memory-fields-photo.png', image2Motion, {left: '43%', top: '24%', width: '26%', height: '57%'})}
        <div style={{position: 'absolute', right: '8%', top: '34%', width: '23%', opacity: titleReveal * photoContentOpacity, transform: `translateY(${interpolate(titleReveal, [0, 1], [16, 0])}px)`}}>
          <HmCaption title={p.title!} subtitle={p.subtitle!} meta="" colors={photoPalette} fontScale={photoFontScale} lineHeightScale={photoLineHeight} fontWeight={photoFontWeight}/>
        </div>
      </HmFrame>
    );
  }
  if (p.variant === 'photoTicker') {
    const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1) * Math.max(.2, Math.min(2, p.tickerSpeed!)));
    const tx = interpolate(progress, [0, 1], [-100, 110]);
    const titleReveal = 1;
    return (
      <HmFrame transparent={p.transparent} paperColor={photoPalette.paper} inkColor={photoPalette.ink} contentBoundaryX={contentBoundaryX} contentOpacity={circleContentOpacity} transitionLayers={paperTransitionLayers}>
        {!p.transparent && <HikayatPaperBackground src={p.paperBackground}/>}
        {photo(p.image, imageMotion, {left: '5%', top: '12%', width: '62%', height: '66%'})}
        <div style={{position: 'absolute', right: '8%', top: '27%', width: '24%', opacity: titleReveal * photoContentOpacity, transform: `translateY(${interpolate(titleReveal, [0, 1], [16, 0])}px)`}}>
          <div style={{marginBottom: 24}}>{logo}</div>
          {paperCaption(false)}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 88, height: 132, background: photoPalette.terracotta, color: photoPalette.white, overflow: 'hidden', display: 'flex', alignItems: 'center', opacity: photoContentOpacity}}>
          <div dir="rtl" style={{whiteSpace: 'nowrap', fontSize: 44 * photoFontScale, fontWeight: photoFontWeight, transform: `translateX(${tx}%)`}}>{p.subtitle}　•　{p.subtitle}　•　{p.subtitle}</div>
        </div>
      </HmFrame>
    );
  }
  if (p.variant === 'splitLive' || p.variant === 'splitPhoto') {
    const hasSplitTransition = p.variant === 'splitLive';
    // `transparent` keeps the two video panes alpha-ready.  It must not be
    // treated as matte-only, otherwise the paper surround is skipped.
    const splitMatteOnly = hasSplitTransition && p.matteOnly === true;
    const splitRatio = Math.max(0.3, Math.min(0.7, Number(p.splitRatio) || 0.5));
    const splitMargin = Math.max(24, Math.min(180, Number(p.splitMargin) || 52));
    const splitGap = Math.max(16, Math.min(160, Number(p.splitGap) || 34));
    const splitTitleSize = Math.max(18, Math.min(64, Number(p.splitTitleSize) || 30));
    const leftTitle = p.leftTitle || p.leftLabel;
    const rightTitle = p.rightTitle || p.rightLabel;
    // Match the photo cards: the logo disk expands to cover the screen then
    // contracts to reveal the split.  The split is intentionally silent, as
    // it often sits over a long interview rather than a short photo beat.
    const splitVisible = !hasSplitTransition || (
      paperTransition.entering
        ? paperTransition.inProgress >= 0.62
        : paperTransition.exiting
          ? paperTransition.outProgress < 0.38
          : true
    );
    // Hand the logo from the moving disk to the persistent split-screen
    // badge with a short overlap, so it never disappears between the two.
    const logoOpacity = !hasSplitTransition
      ? 1
      : paperTransition.entering
        ? interpolate(paperTransition.inProgress, [0.52, 0.68], [0, 1], clamp)
        : paperTransition.exiting
          ? interpolate(paperTransition.outProgress, [0.20, 0.36], [1, 0], clamp)
          : 1;
    const media = (src?: string) => {
      const source = src ? normalizeMediaSource(src) : null;
      return source ? <OffthreadVideo muted src={source} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 19, clipPath: 'inset(0 round 19px)'}}/> : null;
    };
    const cardStyle: React.CSSProperties = {
      position: 'relative',
      overflow: 'hidden',
      border: `3px solid ${HM.sage}`,
      borderRadius: 22,
      clipPath: 'inset(0 round 22px)',
      background: p.transparent || splitMatteOnly ? 'transparent' : HM.ink,
    };
    return (
      <HmFrame
        transparent={p.transparent || splitMatteOnly}
        transitionLayers={p.variant === 'splitPhoto' ? paperTransitionLayers : undefined}
        contentBoundaryX={p.variant === 'splitPhoto' ? contentBoundaryX : undefined}
        contentOpacity={p.variant === 'splitPhoto' ? circleContentOpacity : 1}
      >
        {!splitMatteOnly && (
          <div style={{opacity: hasSplitTransition ? (splitVisible ? 1 : 0) : 1}}>
            {p.transparent ? (
              <HikayatSplitPaperBackdrop
                src={p.paperBackground || HIKAYAT_LIBRARY_DEFAULTS.paperBackground}
                splitRatio={splitRatio}
                splitMargin={splitMargin}
                splitGap={splitGap}
              />
            ) : (
              <HikayatPaperBackground
                src={p.paperBackground || HIKAYAT_LIBRARY_DEFAULTS.paperBackground}
              />
            )}
          </div>
        )}
        {splitMatteOnly && (
          <svg
            viewBox="0 0 1920 1080"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: splitVisible ? 1 : 0,
            }}
          >
            <path
              fill={HM.paper}
              fillRule="evenodd"
              d="M0 0H1920V1080H0Z M74 55H921A19 19 0 0 1 940 74V1006A19 19 0 0 1 921 1025H74A19 19 0 0 1 55 1006V74A19 19 0 0 1 74 55Z M999 55H1846A19 19 0 0 1 1865 74V1006A19 19 0 0 1 1846 1025H999A19 19 0 0 1 980 1006V74A19 19 0 0 1 999 55Z"
            />
          </svg>
        )}
        {!p.transparent && !splitMatteOnly && <EducationMarks opacity={.06}/>}
        <div
          style={{
            position: 'absolute',
            inset: splitMargin,
            display: 'grid',
            gridTemplateColumns: `${splitRatio}fr ${1 - splitRatio}fr`,
            gap: splitGap,
            opacity: hasSplitTransition ? (splitVisible ? 1 : 0) : p.variant === 'splitPhoto' ? 1 : opacity,
          }}
        >
          <div style={cardStyle}>
            {!splitMatteOnly && p.variant !== 'splitLive' && media(p.leftVideo)}
            {leftTitle && <div dir="rtl" style={{position: 'absolute', right: 24, bottom: 20, color: HM.paper, fontSize: splitTitleSize, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,.8)'}}>{leftTitle}</div>}
          </div>
          <div style={cardStyle}>
            {!splitMatteOnly && (p.variant === 'splitPhoto'
              ? photo(
                  p.image,
                  imageMotion,
                  {inset: 0},
                )
              : p.variant !== 'splitLive' ? media(p.rightVideo) : null)}
            {rightTitle && <div dir="rtl" style={{position: 'absolute', right: 24, bottom: 20, color: HM.paper, fontSize: splitTitleSize, fontWeight: 700, textShadow: '0 2px 8px rgba(0,0,0,.8)'}}>{rightTitle}</div>}
          </div>
        </div>
        {hasSplitTransition && (
          <HikayatBrandCircleTransitionLayers
            transition={paperTransition}
            frameWidth={width}
            frameHeight={height}
          />
        )}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%,-50%)',
            opacity: logoOpacity,
            background: HM.paper,
            border: `5px solid ${HM.terracotta}`,
            borderRadius: 999,
            padding: 18,
          }}
        >
          <HikayatMuallimLogo width={145}/>
        </div>
      </HmFrame>
    );
  }

  const portrait = p.variant === 'portrait';
  const square = p.variant === 'square';
  const centeredTitle = p.variant === 'single';
  const photoWidth = portrait ? '54%' : square ? '58%' : '62%';
  const textReveal = 1;
  return (
    <HmFrame
      transparent={p.transparent}
      paperColor={photoPalette.paper}
      inkColor={photoPalette.ink}
      contentBoundaryX={contentBoundaryX}
      contentOpacity={circleContentOpacity}
      transitionLayers={paperTransitionLayers}
    >
      {!p.transparent && <HikayatPaperBackground src={p.paperBackground}/>}
      {photo(p.image, imageMotion, {left: '5%', top: '14%', width: photoWidth, height: '72%'})}
      <div style={{position: 'absolute', right: '8%', top: '24%', width: '26%', display: 'flex', flexDirection: 'column', alignItems: centeredTitle ? 'center' : 'flex-start', opacity: textReveal * photoContentOpacity, transform: `translateY(${interpolate(textReveal, [0, 1], [18, 0])}px)`}}>
        <div style={{marginBottom: 22}}>{logo}</div>
        <div style={{width: 84, height: 5, background: photoPalette.terracotta, margin: '0 0 22px'}}/>
        {paperCaption(p.variant === 'location' || p.variant === 'nameDate', centeredTitle ? 'center' : 'right')}
      </div>
    </HmFrame>
  );
};
