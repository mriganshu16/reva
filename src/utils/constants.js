export const SLOTS = ['top', 'bottom', 'shoes', 'jewellery', 'bag']

export const SLOT_LABELS = {
  top: 'Top',
  bottom: 'Bottom',
  shoes: 'Shoes',
  jewellery: 'Jewellery',
  bag: 'Bag',
}

export const SLOT_EMOJIS = {
  top: '👕',
  bottom: '👖',
  shoes: '👟',
  jewellery: '💍',
  bag: '👜',
}

export const WARDROBE_CATEGORIES = ['tops', 'bottoms', 'dresses', 'ethnic', 'accessories']

export const CATEGORY_LABELS = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  dresses: 'Dresses',
  ethnic: 'Ethnic',
  accessories: 'Accessories',
}

export const PICKER_CATEGORIES = ['tops', 'bottoms', 'dresses', 'ethnic', 'accessories']

export const BODY_TYPES = [
  { id: 'hourglass', emoji: '⌛', label: 'Hourglass', desc: 'balanced bust & hips' },
  { id: 'pear', emoji: '🍐', label: 'Pear', desc: 'fuller hips' },
  { id: 'apple', emoji: '🍎', label: 'Apple', desc: 'fuller midsection' },
  { id: 'rectangle', emoji: '📏', label: 'Rectangle', desc: 'straight frame' },
  { id: 'inverted', emoji: '🔺', label: 'Inverted Triangle', desc: 'broad shoulders' },
  { id: 'petite', emoji: '🌸', label: 'Petite', desc: 'smaller frame' },
]

export const STYLE_PREFS = [
  { id: 'indian', label: 'Mostly Indian 🪔' },
  { id: 'western', label: 'Mostly Western 🎸' },
  { id: 'fusion', label: 'Both — fusion 🌍' },
]

export const SKIN_TONES = ['#F5D5A8', '#E8A87C', '#C47840', '#8B5428', '#5C3010']

export const HONESTY_LEVELS = [
  { id: 'nice', label: 'Be nice 🌸', subtitle: 'gentle nudges' },
  { id: 'balanced', label: 'Balanced ⚖️', subtitle: 'medium spice' },
  { id: 'brutal', label: 'Full auntie energy 💀', subtitle: 'zero filter' },
]

export const COLOR_SWATCHES = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Off-white', hex: '#F5F0E8' },
  { name: 'Beige', hex: '#D4B896' },
  { name: 'Blush', hex: '#F4C6C6' },
  { name: 'Salmon', hex: '#E8A090' },
  { name: 'Red', hex: '#CC5555' },
  { name: 'Maroon', hex: '#8B3A3A' },
  { name: 'Mustard', hex: '#E8A020' },
  { name: 'Orange', hex: '#D4834A' },
  { name: 'Mint', hex: '#A8C890' },
  { name: 'Bottle green', hex: '#2C5F3A' },
  { name: 'Sky blue', hex: '#7BBBD8' },
  { name: 'Blue', hex: '#2E6DA4' },
  { name: 'Navy', hex: '#1A3A6B' },
  { name: 'Lavender', hex: '#C4A8D8' },
  { name: 'Purple', hex: '#9060B0' },
  { name: 'Tan', hex: '#8B6A5A' },
  { name: 'Brown', hex: '#6B4A35' },
  { name: 'Grey', hex: '#888888' },
  { name: 'Black', hex: '#1A1818' },
  { name: 'Gold', hex: '#E8B84B' },
  { name: 'Silver', hex: '#C0C0C0' },
]

export const OCCASIONS = ['Daily', 'College', 'Work', 'Party', 'Wedding', 'Travel']

export const CATEGORY_ICONS = {
  tops: ['👕', '👚', '🎽', '👘', '🥼'],
  bottoms: ['👖', '🩳', '🩲'],
  dresses: ['👗', '🩱'],
  ethnic: ['👘', '🥻', '🎀', '🩴'],
  accessories: ['💍', '📿', '👜', '👝', '🎒', '👟', '👠', '👡', '🕶️', '⌚', '🧣'],
}

export const ACCESSORY_TYPES = [
  { id: 'jewellery', label: 'Jewellery' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'bag', label: 'Bag' },
]

export const EMPTY_COPY = {
  tops: 'No tops logged. Reva is concerned but not surprised.',
  bottoms: 'Zero bottoms. Bold strategy honestly.',
  dresses: 'The dress section is giving sparse closet energy.',
  ethnic: 'Kuch toh ethnic pahenno yaar. Add your Indian fits.',
  accessories: "No accessories? That's a crime. Add them immediately.",
  board: "Tap a slot. Pick something. I'll tell you if it's a mistake.",
}

export const LOADING_MESSAGES = [
  'Reva is forming her thoughts...',
  'Consulting the fashion universe...',
  'Judging this combination respectfully...',
  'Checking if those colours actually go together...',
]

export const AUTO_STYLE_LOADING = 'Reva is picking your best look...'

export const DEFAULT_PROFILE = {
  name: '',
  bodyType: 'hourglass',
  style: 'fusion',
  honesty: 'balanced',
  skinTone: '#C47840',
}
