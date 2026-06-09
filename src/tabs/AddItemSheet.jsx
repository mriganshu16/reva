import { useState, useEffect } from 'react'
import BottomSheet from '../components/BottomSheet'
import TapButton from '../components/TapButton'
import { useApp } from '../context/AppContext'
import {
  CATEGORY_ICONS,
  COLOR_SWATCHES,
  OCCASIONS,
  ACCESSORY_TYPES,
  CATEGORY_LABELS,
} from '../utils/constants'

const emptyForm = (category) => ({
  name: '',
  fabric: '',
  cut: '',
  icon: CATEGORY_ICONS[category]?.[0] || '👕',
  color: COLOR_SWATCHES[0].hex,
  colorName: COLOR_SWATCHES[0].name,
  type: 'jewellery',
  photoDataURL: null,
  occasions: [],
})

export default function AddItemSheet({ open, onClose, category }) {
  const { addWardrobeItem } = useApp()
  const [form, setForm] = useState(() => emptyForm(category))

  useEffect(() => {
    if (open) setForm(emptyForm(category))
  }, [open, category])

  const resetAndClose = () => {
    setForm(emptyForm(category))
    onClose()
  }

  const handlePhoto = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, photoDataURL: reader.result }))
    reader.readAsDataURL(file)
  }

  const toggleOccasion = (occ) => {
    setForm((f) => ({
      ...f,
      occasions: f.occasions.includes(occ)
        ? f.occasions.filter((o) => o !== occ)
        : [...f.occasions, occ],
    }))
  }

  const handleSave = () => {
    if (!form.name.trim()) return
    const item = {
      id: `${category[0]}${Date.now()}`,
      name: form.name.trim(),
      colorName: form.colorName,
      color: form.color,
      icon: form.icon,
      fabric: form.fabric.trim() || 'Unknown',
      cut: form.cut.trim() || undefined,
      photoDataURL: form.photoDataURL || undefined,
      occasions: form.occasions,
    }
    if (category === 'accessories') {
      item.type = form.type
      delete item.cut
    }
    addWardrobeItem(category, item)
    resetAndClose()
  }

  return (
    <BottomSheet open={open} onClose={resetAndClose} title={`Add ${CATEGORY_LABELS[category]}`}>
      <div className="space-y-5 pb-4">
        <div>
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-[20px] border-[1.5px] border-dashed border-[#2E2640] bg-[#1F1A28] py-8">
            {form.photoDataURL ? (
              <img src={form.photoDataURL} alt="Preview" className="h-32 w-32 rounded-[14px] object-cover" />
            ) : (
              <>
                <span className="text-2xl">📸</span>
                <span className="mt-2 text-sm text-[#F5EEF8]">Photograph this piece</span>
              </>
            )}
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhoto} />
          </label>
          <p className="mt-3 text-center text-xs text-[#7A6E8A]">— or pick an icon —</p>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {(CATEGORY_ICONS[category] || []).map((icon) => (
              <TapButton
                key={icon}
                onClick={() => setForm((f) => ({ ...f, icon }))}
                className={`flex h-11 items-center justify-center rounded-[12px] border-[1.5px] text-xl ${
                  form.icon === icon
                    ? 'border-[#C9A8F5] bg-[#C9A8F5]/10'
                    : 'border-[#2E2640] bg-[#16121C]'
                }`}
              >
                {icon}
              </TapButton>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Name (e.g. Blue linen kurta)"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full rounded-[14px] border-[1.5px] border-[#2E2640] bg-[#1F1A28] px-4 py-3 text-sm text-[#F5EEF8] placeholder:text-[#7A6E8A] outline-none focus:border-[#C9A8F5]"
          />
          <input
            type="text"
            placeholder="Cotton, Silk, Chiffon..."
            value={form.fabric}
            onChange={(e) => setForm((f) => ({ ...f, fabric: e.target.value }))}
            className="w-full rounded-[14px] border-[1.5px] border-[#2E2640] bg-[#1F1A28] px-4 py-3 text-sm text-[#F5EEF8] placeholder:text-[#7A6E8A] outline-none focus:border-[#C9A8F5]"
          />
          {category !== 'accessories' && (
            <input
              type="text"
              placeholder="A-line, Crop, Fitted..."
              value={form.cut}
              onChange={(e) => setForm((f) => ({ ...f, cut: e.target.value }))}
              className="w-full rounded-[14px] border-[1.5px] border-[#2E2640] bg-[#1F1A28] px-4 py-3 text-sm text-[#F5EEF8] placeholder:text-[#7A6E8A] outline-none focus:border-[#C9A8F5]"
            />
          )}
        </div>

        {category === 'accessories' && (
          <div>
            <p className="mb-2 text-xs text-[#7A6E8A]">Type</p>
            <div className="flex gap-2">
              {ACCESSORY_TYPES.map((t) => (
                <TapButton
                  key={t.id}
                  onClick={() => setForm((f) => ({ ...f, type: t.id }))}
                  className={`flex-1 rounded-full border-[1.5px] py-2 text-xs ${
                    form.type === t.id
                      ? 'border-[#C9A8F5] bg-[#C9A8F5]/10 text-[#F5EEF8]'
                      : 'border-[#2E2640] text-[#7A6E8A]'
                  }`}
                >
                  {t.label}
                </TapButton>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="mb-2 text-xs text-[#7A6E8A]">Colour</p>
          <div className="flex flex-wrap gap-2">
            {COLOR_SWATCHES.map((c) => (
              <TapButton
                key={c.hex}
                onClick={() => setForm((f) => ({ ...f, color: c.hex, colorName: c.name }))}
                className={`h-8 w-8 rounded-full border-[2px] ${
                  form.color === c.hex ? 'border-[#C9A8F5]' : 'border-transparent'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs text-[#7A6E8A]">Occasions</p>
          <div className="flex flex-wrap gap-2">
            {OCCASIONS.map((occ) => (
              <TapButton
                key={occ}
                onClick={() => toggleOccasion(occ)}
                className={`rounded-full border-[1.5px] px-3 py-1.5 text-xs ${
                  form.occasions.includes(occ)
                    ? 'border-[#C9A8F5] bg-[#C9A8F5]/10 text-[#F5EEF8]'
                    : 'border-[#2E2640] text-[#7A6E8A]'
                }`}
              >
                {occ}
              </TapButton>
            ))}
          </div>
        </div>

        <TapButton
          onClick={handleSave}
          className="w-full rounded-[20px] bg-[#C9A8F5] py-3.5 text-sm font-medium text-[#0C0A0E]"
        >
          Save piece
        </TapButton>
      </div>
    </BottomSheet>
  )
}
