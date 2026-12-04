import { Zap } from 'lucide-react'

// Вращающийся 3D-аккумулятор на чистом CSS (перспектива + preserve-3d).
const face = 'absolute grid place-items-center border border-white/20 bg-gradient-to-br from-[#FF8A00] to-[#D84F00]'
export default function Battery3D({ className = '' }: { className?: string }) {
  return (
    <div className={className} style={{ perspective: 600 }} aria-hidden="true">
      <div className="animate-floaty">
        <div className="animate-spin3d relative h-[84px] w-[132px]">
          <div className={`${face} inset-0`} style={{ transform: 'translateZ(28px)' }}><Zap className="text-white" fill="currentColor" size={34} /></div>
          <div className={`${face} inset-0`} style={{ transform: 'rotateY(180deg) translateZ(28px)' }}><Zap className="text-white" fill="currentColor" size={34} /></div>
          <div className={`${face} top-0 h-[84px] w-[56px]`} style={{ left: 38, transform: 'rotateY(90deg) translateZ(66px)', filter: 'brightness(.8)' }} />
          <div className={`${face} top-0 h-[84px] w-[56px]`} style={{ left: 38, transform: 'rotateY(-90deg) translateZ(66px)', filter: 'brightness(.8)' }} />
          <div className={`${face} left-0 h-[56px] w-[132px]`} style={{ top: 14, transform: 'rotateX(90deg) translateZ(42px)', filter: 'brightness(1.15)' }} />
          <div className={`${face} left-0 h-[56px] w-[132px]`} style={{ top: 14, transform: 'rotateX(-90deg) translateZ(42px)', filter: 'brightness(.6)' }} />
        </div>
      </div>
    </div>
  )
}
