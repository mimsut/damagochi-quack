import { DuckState, DuckStage } from '@/types/duck.types'
import { DUCK_STATE_CONFIG } from '@/lib/duckConfig'

interface Props {
  state: DuckState
  stage: DuckStage
  size?: number
  onClick?: () => void
}

// SVG 픽셀아트 오리 컴포넌트 - stage별 색상, state별 애니메이션
const STAGE_BODY_COLOR: Record<DuckStage, string> = {
  egg:   '#f5e642',
  baby:  '#f5c842',
  teen:  '#f5a623',
  adult: '#e8961a',
}

const STAGE_WING_COLOR: Record<DuckStage, string> = {
  egg:   '#e8d83a',
  baby:  '#e8b83a',
  teen:  '#e8921a',
  adult: '#d48010',
}

// state별 눈 모양 (cx, cy, r)
const EYE_SHAPES: Record<DuckState, { shape: 'circle' | 'line' | 'half'; color: string }> = {
  happy:    { shape: 'line',   color: '#1a1a2e' },   // ^ 모양
  normal:   { shape: 'circle', color: '#1a1a2e' },
  hungry:   { shape: 'circle', color: '#1a1a2e' },
  tired:    { shape: 'half',   color: '#1a1a2e' },   // 반쯤 감긴
  sad:      { shape: 'line',   color: '#1a1a2e' },   // ㅠ 모양
  lonely:   { shape: 'circle', color: '#53d8fb' },   // 파란 눈
  excited:  { shape: 'line',   color: '#f5e642' },   // * 모양
  sick:     { shape: 'half',   color: '#a8ff78' },   // 초록빛
  sleeping: { shape: 'half',   color: '#1a1a2e' },
  growing:  { shape: 'circle', color: '#f5e642' },
}

function DuckEye({ state, x, y }: { state: DuckState; x: number; y: number }) {
  const eye = EYE_SHAPES[state]
  if (eye.shape === 'circle') {
    return <circle cx={x} cy={y} r={1.5} fill={eye.color} />
  }
  if (eye.shape === 'half') {
    return <rect x={x - 1.5} y={y} width={3} height={1.5} fill={eye.color} />
  }
  // line = ^ or ㅠ
  const isHappy = state === 'happy' || state === 'excited'
  return (
    <path
      d={isHappy ? `M${x-2} ${y+1} Q${x} ${y-1} ${x+2} ${y+1}` : `M${x-2} ${y-1} Q${x} ${y+1} ${x+2} ${y-1}`}
      stroke={eye.color}
      strokeWidth={1.2}
      fill="none"
    />
  )
}

// 수면 중 zzz
function ZzzBubble() {
  return (
    <g style={{ animation: 'zzz-float 2s ease-in-out infinite' }}>
      <text x={32} y={12} fontSize={6} fill="#b0b0c4" fontFamily="monospace">z</text>
      <text x={36} y={8} fontSize={8} fill="#b0b0c4" fontFamily="monospace">z</text>
      <text x={41} y={4} fontSize={10} fill="#b0b0c4" fontFamily="monospace">z</text>
    </g>
  )
}

// 눈물
function TearDrop({ x, y }: { x: number; y: number }) {
  return (
    <circle
      cx={x} cy={y} r={1}
      fill="#53d8fb"
      style={{ animation: 'zzz-float 1.5s ease-in-out infinite' }}
    />
  )
}

export function DuckSprite({ state, stage, size = 80, onClick }: Props) {
  const bodyColor = STAGE_BODY_COLOR[stage]
  const wingColor = STAGE_WING_COLOR[stage]
  const anim = DUCK_STATE_CONFIG[state].animation
  const scale = size / 64

  return (
    <div
      style={{
        width: size,
        height: size,
        cursor: onClick ? 'pointer' : 'default',
        display: 'inline-block',
      }}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        style={{
          imageRendering: 'pixelated',
          animation: `${anim} ${
            anim === 'duck-idle' ? '1.2s' :
            anim === 'duck-happy' ? '0.6s' :
            anim === 'duck-peck' ? '0.5s' :
            anim === 'duck-tired' ? '1.5s' :
            anim === 'duck-sad' ? '2s' :
            anim === 'duck-excited' ? '0.4s' :
            anim === 'duck-sleep' ? '3s' :
            anim === 'duck-sick' ? '0.3s' :
            anim === 'duck-grow' ? '1s' : '1s'
          } ease-in-out infinite`,
          transformOrigin: 'center bottom',
          display: 'block',
        }}
      >
        {/* 몸통 */}
        <ellipse cx={32} cy={40} rx={14} ry={12} fill={bodyColor} />

        {/* 날개 왼쪽 */}
        <ellipse
          cx={20} cy={40}
          rx={6} ry={8}
          fill={wingColor}
          style={
            state === 'happy' || state === 'excited'
              ? { animation: 'duck-happy 0.3s ease-in-out infinite', transformOrigin: '20px 40px' }
              : undefined
          }
        />
        {/* 날개 오른쪽 */}
        <ellipse
          cx={44} cy={40}
          rx={6} ry={8}
          fill={wingColor}
          style={
            state === 'happy' || state === 'excited'
              ? { animation: 'duck-happy 0.3s ease-in-out infinite 0.15s', transformOrigin: '44px 40px' }
              : undefined
          }
        />

        {/* 머리 */}
        <circle cx={32} cy={24} r={10} fill={bodyColor} />

        {/* 부리 */}
        <polygon points="38,24 44,22 44,26" fill="#f5a623" />

        {/* 눈 왼쪽 */}
        <DuckEye state={state} x={28} y={22} />
        {/* 눈 오른쪽 */}
        <DuckEye state={state} x={35} y={22} />

        {/* 다리 */}
        <rect x={27} y={50} width={4} height={6} fill="#f5a623" />
        <rect x={33} y={50} width={4} height={6} fill="#f5a623" />
        {/* 발 */}
        <rect x={24} y={55} width={8} height={2} fill="#f5a623" />
        <rect x={32} y={55} width={8} height={2} fill="#f5a623" />

        {/* stage=egg: 껍데기 균열 */}
        {stage === 'egg' && (
          <>
            <ellipse cx={32} cy={38} rx={16} ry={18} fill="#f5e642" stroke="#e8d83a" strokeWidth={1} />
            <path d="M28 28 L30 32 L27 36 L31 40" stroke="#c8b820" strokeWidth={1} fill="none" />
            <circle cx={32} cy={24} r={0} fill="transparent" />
          </>
        )}

        {/* 수면 zzz */}
        {state === 'sleeping' && <ZzzBubble />}

        {/* 슬픔 눈물 */}
        {state === 'sad' && (
          <>
            <TearDrop x={28} y={28} />
            <TearDrop x={35} y={29} />
          </>
        )}

        {/* 아픔: 땀방울 */}
        {state === 'sick' && (
          <ellipse cx={40} cy={18} rx={2} ry={3} fill="#53d8fb" opacity={0.7} />
        )}

        {/* 성장: 빛 효과 */}
        {state === 'growing' && (
          <>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1={32} y1={10}
                x2={32 + Math.cos((deg * Math.PI) / 180) * 8}
                y2={10 + Math.sin((deg * Math.PI) / 180) * 8}
                stroke="#f5e642"
                strokeWidth={1.5}
                transform={`rotate(${deg}, 32, 32)`}
              />
            ))}
          </>
        )}
      </svg>
      {/* 확대 배율 텍스트 - 개발 확인용 (production에서 제거 가능) */}
      <span style={{ display: 'none' }}>{scale}</span>
    </div>
  )
}
