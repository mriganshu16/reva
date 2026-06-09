import { motion } from 'framer-motion'

const ICON_MAP = {
  '👕': 'shirt', '🎽': 'shirt', '🥼': 'shirt',
  '👚': 'crop', '🩱': 'crop',
  '👘': 'kurta',
  '👖': 'jeans', '🩳': 'shorts', '🩲': 'jeans',
  '👗': 'midiDress',
  '🥻': 'saree', '🎀': 'saree',
  '👟': 'sneakers', '🩴': 'sneakers', '👡': 'sneakers',
  '👠': 'heels',
  '💍': 'jhumka', '📿': 'necklace', '💛': 'jhumka', '⚪': 'jhumka',
  '👜': 'tote', '👝': 'clutch', '🎒': 'backpack',
  '🕶️': 'sunglasses', '⌚': 'watch', '🧣': 'scarf',
}

function GarmentSvg({ type, gradId, color }) {
  const stroke = 'rgba(0,0,0,0.2)'
  const highlight = `url(#${gradId})`
  const shadow = 'rgba(0,0,0,0.15)'

  const garments = {
    shirt: (
      <g>
        <path d="M8 14 L16 8 L24 8 L32 14 L30 20 L28 52 L4 52 L2 20 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M16 8 L16 20 M24 8 L24 20" stroke={shadow} strokeWidth="0.8" fill="none" />
        <path d="M10 14 L6 22 L8 24" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M30 14 L34 22 L32 24" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M14 26 L14 36 M20 26 L20 40 M26 26 L26 36" stroke={shadow} strokeWidth="0.5" opacity="0.5" />
        <circle cx="20" cy="24" r="0.8" fill={shadow} /><circle cx="20" cy="28" r="0.8" fill={shadow} /><circle cx="20" cy="32" r="0.8" fill={shadow} />
        <rect x="2" y="8" width="32" height="46" fill={highlight} opacity="0.45" pointerEvents="none" />
      </g>
    ),
    crop: (
      <g>
        <path d="M10 16 L16 10 L24 10 L30 16 L28 38 L4 38 L2 16 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M8 16 L4 24 L6 26" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M32 16 L36 24 L34 26" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M16 10 L16 18 M24 10 L24 18" stroke={shadow} strokeWidth="0.6" fill="none" />
        <rect x="2" y="10" width="32" height="30" fill={highlight} opacity="0.45" pointerEvents="none" />
      </g>
    ),
    kurta: (
      <g>
        <path d="M14 6 L26 6 L30 16 L28 54 L12 54 L10 16 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M14 20 L14 32 M20 18 L20 36 M26 20 L26 32" stroke={shadow} strokeWidth="0.5" opacity="0.4" />
        <path d="M12 54 L12 58 L28 58 L28 54" fill={color} stroke={stroke} strokeWidth="0.5" />
        <ellipse cx="20" cy="10" rx="4" ry="2" fill="none" stroke={shadow} strokeWidth="0.6" />
        <rect x="10" y="6" width="24" height="52" fill={highlight} opacity="0.4" pointerEvents="none" />
      </g>
    ),
    jeans: (
      <g>
        <path d="M10 8 L30 8 L32 22 L26 56 L20 56 L20 30 L14 56 L8 56 L6 22 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M10 8 L14 22 M30 8 L26 22 M20 8 L20 22" stroke={shadow} strokeWidth="0.6" fill="none" />
        <path d="M12 30 L16 34 L12 38 Z" fill={shadow} opacity="0.3" />
        <path d="M28 30 L24 34 L28 38 Z" fill={shadow} opacity="0.3" />
        <rect x="6" y="8" width="28" height="50" fill={highlight} opacity="0.35" pointerEvents="none" />
      </g>
    ),
    shorts: (
      <g>
        <path d="M10 10 L30 10 L32 24 L28 40 L20 40 L20 28 L12 40 L8 24 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <rect x="8" y="10" width="24" height="32" fill={highlight} opacity="0.4" pointerEvents="none" />
      </g>
    ),
    midiDress: (
      <g>
        <path d="M14 10 Q20 6 26 10 L28 18 Q30 22 28 26 L32 56 L8 56 L12 26 Q10 22 12 18 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M14 10 L14 22 M26 10 L26 22" stroke={shadow} strokeWidth="0.8" fill="none" />
        <ellipse cx="20" cy="12" rx="6" ry="3" fill="none" stroke={shadow} strokeWidth="0.6" />
        <path d="M12 34 Q20 40 28 34" fill="none" stroke={shadow} strokeWidth="0.5" opacity="0.5" />
        <path d="M10 44 Q20 50 30 44" fill="none" stroke={shadow} strokeWidth="0.5" opacity="0.4" />
        <path d="M8 56 Q20 52 32 56" fill="none" stroke={shadow} strokeWidth="0.6" />
        <rect x="8" y="8" width="26" height="50" fill={highlight} opacity="0.45" pointerEvents="none" />
      </g>
    ),
    dress: (
      <g>
        <path d="M12 8 Q20 4 28 8 L30 20 L34 56 L6 56 L10 20 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M16 20 L16 30 M24 20 L24 30" stroke={shadow} strokeWidth="0.5" />
        <path d="M8 40 Q20 48 32 40" fill="none" stroke={shadow} strokeWidth="0.5" opacity="0.4" />
        <rect x="6" y="6" width="30" height="52" fill={highlight} opacity="0.45" pointerEvents="none" />
      </g>
    ),
    saree: (
      <g>
        <path d="M16 8 L24 12 L28 56 L8 56 L12 14 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M16 8 Q20 20 22 32 Q24 44 28 56" fill="none" stroke={shadow} strokeWidth="0.8" opacity="0.5" />
        <path d="M6 20 Q14 28 16 24 L16 56" fill={color} fillOpacity="0.7" stroke={stroke} strokeWidth="0.5" />
        <path d="M10 30 L26 26" stroke={shadow} strokeWidth="0.5" opacity="0.4" />
        <ellipse cx="20" cy="10" rx="5" ry="3" fill={color} stroke={stroke} strokeWidth="0.5" />
        <rect x="6" y="8" width="26" height="50" fill={highlight} opacity="0.4" pointerEvents="none" />
      </g>
    ),
    anarkali: (
      <g>
        <path d="M14 8 L26 8 L30 18 L32 56 L8 56 L10 18 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M8 56 Q20 48 32 56" fill="none" stroke={shadow} strokeWidth="0.6" />
        <path d="M14 18 L14 28 M20 16 L20 32 M26 18 L26 28" stroke={shadow} strokeWidth="0.4" opacity="0.4" />
        <path d="M4 22 Q8 18 12 22 L12 40 Q6 36 4 30 Z" fill={color} fillOpacity="0.6" stroke={stroke} strokeWidth="0.4" />
        <rect x="8" y="8" width="26" height="50" fill={highlight} opacity="0.4" pointerEvents="none" />
      </g>
    ),
    sneakers: (
      <g>
        <path d="M4 36 L32 36 L34 44 L2 44 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M6 36 Q8 26 14 26 Q20 26 22 30 Q26 26 30 28 L32 36" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M8 40 L30 40" stroke="white" strokeWidth="1" opacity="0.3" />
        <ellipse cx="12" cy="38" rx="3" ry="1.5" fill={shadow} opacity="0.3" />
        <rect x="2" y="26" width="34" height="20" fill={highlight} opacity="0.35" pointerEvents="none" />
      </g>
    ),
    heels: (
      <g>
        <path d="M6 34 L28 34 L30 44 L4 44 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M22 34 L26 20 L28 34" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M26 20 L28 44" stroke={shadow} strokeWidth="1" />
        <rect x="4" y="20" width="28" height="26" fill={highlight} opacity="0.35" pointerEvents="none" />
      </g>
    ),
    jhumka: (
      <g>
        <circle cx="20" cy="14" r="3" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M20 17 L20 22" stroke={stroke} strokeWidth="0.8" />
        <path d="M14 22 Q20 18 26 22 L28 38 Q20 44 12 38 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M16 30 Q20 34 24 30" fill="none" stroke={shadow} strokeWidth="0.4" />
      </g>
    ),
    necklace: (
      <g>
        <path d="M8 18 Q20 8 32 18" fill="none" stroke={color} strokeWidth="2" />
        <circle cx="20" cy="28" r="4" fill={color} stroke={stroke} strokeWidth="0.5" />
        <circle cx="12" cy="22" r="2" fill={color} /><circle cx="28" cy="22" r="2" fill={color} />
      </g>
    ),
    tote: (
      <g>
        <path d="M6 22 L34 22 L36 50 L4 50 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M12 22 Q12 12 20 12 Q28 12 28 22" fill="none" stroke={color} strokeWidth="2" />
        <rect x="4" y="22" width="34" height="30" fill={highlight} opacity="0.35" pointerEvents="none" />
      </g>
    ),
    clutch: (
      <g>
        <rect x="10" y="24" width="20" height="28" rx="3" fill={color} stroke={stroke} strokeWidth="0.6" />
        <rect x="16" y="20" width="8" height="6" rx="2" fill="none" stroke={color} strokeWidth="1.5" />
      </g>
    ),
    backpack: (
      <g>
        <rect x="10" y="18" width="20" height="32" rx="4" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M14 18 L14 12 Q20 8 26 12 L26 18" fill="none" stroke={color} strokeWidth="2" />
        <rect x="14" y="26" width="12" height="10" rx="2" fill={shadow} opacity="0.2" />
      </g>
    ),
    sunglasses: (
      <g>
        <rect x="6" y="22" width="12" height="8" rx="3" fill={color} stroke={stroke} strokeWidth="0.5" />
        <rect x="22" y="22" width="12" height="8" rx="3" fill={color} stroke={stroke} strokeWidth="0.5" />
        <path d="M18 26 L22 26" stroke={color} strokeWidth="1.5" />
      </g>
    ),
    watch: (
      <g>
        <rect x="14" y="20" width="12" height="16" rx="3" fill={color} stroke={stroke} strokeWidth="0.6" />
        <circle cx="20" cy="28" r="4" fill="none" stroke={shadow} strokeWidth="0.8" />
        <rect x="8" y="26" width="6" height="4" rx="1" fill={color} />
        <rect x="26" y="26" width="6" height="4" rx="1" fill={color} />
      </g>
    ),
    scarf: (
      <g>
        <path d="M8 16 Q20 10 32 16 L30 48 Q20 54 10 48 Z" fill={color} stroke={stroke} strokeWidth="0.6" />
        <path d="M8 16 L6 36 M32 16 L34 36" stroke={shadow} strokeWidth="0.5" opacity="0.4" />
      </g>
    ),
  }

  return garments[type] || garments.shirt
}

export function getGarmentType(item, category) {
  if (item?.icon && ICON_MAP[item.icon]) return ICON_MAP[item.icon]
  if (category === 'dresses') return 'midiDress'
  if (category === 'bottoms') return 'jeans'
  if (category === 'ethnic') return 'anarkali'
  if (category === 'accessories') {
    if (item?.type === 'shoes') return item?.icon === '👠' ? 'heels' : 'sneakers'
    if (item?.type === 'bag') return 'tote'
    return 'jhumka'
  }
  return 'shirt'
}

function getFabricPattern(fabric) {
  const f = (fabric || '').toLowerCase()
  if (f.includes('denim')) return 'fabric-denim'
  if (f.includes('silk') || f.includes('satin')) return 'fabric-silk'
  if (f.includes('linen') || f.includes('cotton')) return 'fabric-linen'
  if (f.includes('chiffon') || f.includes('georgette')) return 'fabric-chiffon'
  if (f.includes('leather') || f.includes('faux')) return 'fabric-leather'
  if (f.includes('metal')) return 'fabric-metal'
  if (f.includes('crepe')) return 'fabric-chiffon'
  return 'fabric-weave'
}

export default function ClothingIllustration({ item, category, size = 48, animated = true }) {
  const garment = getGarmentType(item, category || item?._category)
  const color = item?.color || '#2A2235'
  const gradId = `g-${garment}-${(color || '').replace('#', '')}-${size}`

  const svg = (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 40 60"
      style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.3))' }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.35" />
          <stop offset="45%" stopColor="white" stopOpacity="0" />
          <stop offset="100%" stopColor="black" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <GarmentSvg type={garment} gradId={gradId} color={color} />
    </svg>
  )

  if (!animated) return svg

  return (
    <motion.div
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      {svg}
    </motion.div>
  )
}

export { getFabricPattern }
