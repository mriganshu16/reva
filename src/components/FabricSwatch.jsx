import { motion } from 'framer-motion'
import TapButton from './TapButton'
import ClothingIllustration, { getFabricPattern } from './ClothingIllustration'

export default function FabricSwatch({
  item,
  size = 'md',
  category,
  onClick,
  onRemove,
  selected,
  slotted,
  showLabels = true,
  animateIn = false,
  deleting = false,
  hoverLift = false,
}) {
  const sizes = {
    slot: { w: 68, h: 82, illus: 40, radius: '14px' },
    picker: { w: '100%', h: 72, illus: 36, radius: '12px' },
    wardrobe: { w: '100%', h: 0, illus: 52, radius: '14px', aspect: true },
    mini: { w: 40, h: 46, illus: 28, radius: '10px' },
  }

  const s = sizes[size] || sizes.md
  const pattern = getFabricPattern(item?.fabric)
  const color = item?.color || '#2A2235'

  const content = (
    <motion.div
      className={`group relative overflow-hidden border border-white/5 ${hoverLift ? 'swatch-hover' : ''}`}
      style={{
        width: s.w,
        height: s.aspect ? undefined : s.h,
        aspectRatio: s.aspect ? '1' : undefined,
        borderRadius: s.radius,
        backgroundColor: color,
        boxShadow: 'inset 0 -8px 16px rgba(0,0,0,0.15), inset 0 2px 8px rgba(255,255,255,0.08)',
      }}
      whileHover={hoverLift ? { y: -3, scale: 1.02 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {item?.photoDataURL ? (
        <img src={item.photoDataURL} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : null}

      <div className={`fabric-shine pointer-events-none absolute inset-0 z-[1]`} />
      <div className={`pointer-events-none absolute inset-0 z-[2] opacity-40 ${pattern}`} />

      {item && !item.photoDataURL && (
        <div className="absolute inset-0 z-[3] flex items-center justify-center pt-1">
          <ClothingIllustration
            item={item}
            category={category || item?._category}
            size={s.illus}
            animated={size === 'wardrobe' || size === 'picker'}
          />
        </div>
      )}

      {item?.photoDataURL && item?.icon && (
        <div className="absolute bottom-1 right-1 z-[4] text-sm opacity-80">{item.icon}</div>
      )}

      {slotted && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute inset-0 z-[5] flex items-center justify-center bg-black/30"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C9A8F5] text-xs text-[#0C0A0E] shadow-lg">
            ✓
          </span>
        </motion.div>
      )}

      {selected && (
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 z-[5] ring-2 ring-[#C9A8F5] ring-inset"
          style={{ borderRadius: s.radius }}
        />
      )}

      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          className="absolute top-0.5 right-0.5 z-[6] flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100"
        >
          ✕
        </button>
      )}
    </motion.div>
  )

  const wrapper = onClick ? (
    <TapButton onClick={onClick} className="block w-full text-left">
      {content}
      {showLabels && item && size !== 'mini' && size !== 'slot' && (
        <div className="mt-1.5">
          <p className="truncate text-[11px] font-medium text-[#F5EEF8]">{item.name}</p>
          <p className="truncate text-[9px] text-[#7A6E8A]">
            {item.colorName}
            {item.fabric ? ` · ${item.fabric}` : ''}
          </p>
        </div>
      )}
      {showLabels && item && size === 'slot' && (
        <p className="mt-1 truncate text-center text-[9px] text-[#7A6E8A]">{item.name}</p>
      )}
    </TapButton>
  ) : (
    <div>
      {content}
      {showLabels && item && size === 'mini' && <p className="sr-only">{item.name}</p>}
    </div>
  )

  if (deleting) {
    return (
      <motion.div
        animate={{ x: [0, -4, 4, -4, 4, 0], opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.5 }}
      >
        {wrapper}
      </motion.div>
    )
  }

  if (animateIn) {
    return (
      <motion.div
        initial={{ scale: 0, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 14 }}
      >
        {wrapper}
      </motion.div>
    )
  }

  return wrapper
}
