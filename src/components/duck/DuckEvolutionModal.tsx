import { DuckStage } from '@/types/duck.types'
import { STAGE_NAMES, STAGE_COLORS } from '@/lib/duckConfig'
import { DuckSprite } from './DuckSprite'
import { PixelButton } from '@/components/ui/PixelButton'

interface Props {
  open: boolean
  newStage: DuckStage
  onClose: () => void
}

const FEATHER_POSITIONS = [
  { tx: '30px', ty: '-50px', tr: '180deg', delay: '0s' },
  { tx: '-30px', ty: '-40px', tr: '-120deg', delay: '0.1s' },
  { tx: '50px', ty: '-30px', tr: '90deg', delay: '0.2s' },
  { tx: '-50px', ty: '-35px', tr: '240deg', delay: '0.15s' },
  { tx: '20px', ty: '-60px', tr: '300deg', delay: '0.05s' },
  { tx: '-20px', ty: '-55px', tr: '-60deg', delay: '0.25s' },
  { tx: '40px', ty: '-45px', tr: '150deg', delay: '0.18s' },
  { tx: '-40px', ty: '-48px', tr: '-200deg', delay: '0.08s' },
]

export function DuckEvolutionModal({ open, newStage, onClose }: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="bg-pixel-panel border-2 border-pixel-yellow w-[300px] flex flex-col items-center p-6 gap-4">
        {/* 제목 */}
        <p className="font-retro text-xs text-pixel-yellow tracking-wider">진화!</p>

        {/* 파티클 + 오리 */}
        <div className="relative flex items-center justify-center w-32 h-32">
          {FEATHER_POSITIONS.map((f, i) => (
            <span
              key={i}
              className="absolute text-lg"
              style={{
                ['--tx' as string]: f.tx,
                ['--ty' as string]: f.ty,
                ['--tr' as string]: f.tr,
                animation: `feather-fly 1.2s ease-out ${f.delay} forwards`,
              }}
            >
              🪶
            </span>
          ))}
          <DuckSprite state="growing" stage={newStage} size={96} />
        </div>

        {/* 단계 이름 */}
        <div className="text-center">
          <p className="font-pixel text-sm" style={{ color: STAGE_COLORS[newStage] }}>
            {STAGE_NAMES[newStage]}
          </p>
          <p className="font-body text-xs text-pixel-muted mt-1">
            오리가 성장했어요! 꽥꽥! 🦆
          </p>
        </div>

        <PixelButton onClick={onClose} variant="primary" size="md">
          축하해요! 🎉
        </PixelButton>
      </div>
    </div>
  )
}
