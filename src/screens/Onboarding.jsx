import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TapButton from '../components/TapButton'
import { useApp } from '../context/AppContext'
import {
  BODY_TYPES,
  STYLE_PREFS,
  SKIN_TONES,
  HONESTY_LEVELS,
  DEFAULT_PROFILE,
} from '../utils/constants'

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
}

export default function Onboarding() {
  const { onboardingStep, setOnboardingStep, setProfile, setPhase, profile } = useApp()
  const [direction, setDirection] = useState(1)
  const [form, setForm] = useState(() => ({
    name: profile?.name || DEFAULT_PROFILE.name,
    bodyType: profile?.bodyType || DEFAULT_PROFILE.bodyType,
    style: profile?.style || DEFAULT_PROFILE.style,
    skinTone: profile?.skinTone || DEFAULT_PROFILE.skinTone,
    honesty: profile?.honesty || DEFAULT_PROFILE.honesty,
  }))

  const goNext = () => {
    setDirection(1)
    setOnboardingStep(2)
  }

  const goBack = () => {
    setDirection(-1)
    setOnboardingStep(1)
  }

  const finish = () => {
    setProfile(form)
    setPhase('main')
  }

  const selectPill = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  return (
    <div className="flex flex-1 flex-col overflow-hidden px-5 py-6">
      <AnimatePresence mode="wait" custom={direction}>
        {onboardingStep === 1 ? (
          <motion.div
            key="step1"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex flex-1 flex-col"
          >
            <h2 className="font-syne text-2xl text-[#F5EEF8]">Quick setup 🧍‍♀️</h2>
            <p className="mt-1 text-sm text-[#7A6E8A]">
              So Reva can style you properly, not accidentally.
            </p>

            <div className="mt-5">
              <label className="text-xs font-medium text-[#7A6E8A]">What should Reva call you?</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Your name, bestie..."
                className="mt-1.5 w-full rounded-[14px] border-[1.5px] border-[#2E2640] bg-[#16121C] px-4 py-3 text-sm text-[#F5EEF8] placeholder:text-[#7A6E8A] outline-none focus:border-[#C9A8F5]"
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {BODY_TYPES.map((bt) => (
                <TapButton
                  key={bt.id}
                  onClick={() => selectPill('bodyType', bt.id)}
                  className={`flex flex-col items-center rounded-[14px] border-[1.5px] p-2.5 text-center ${
                    form.bodyType === bt.id
                      ? 'border-[#C9A8F5] bg-[#C9A8F5]/10'
                      : 'border-[#2E2640] bg-[#16121C]'
                  }`}
                >
                  <span className="text-xl">{bt.emoji}</span>
                  <span className="mt-1 text-[10px] font-medium text-[#F5EEF8]">{bt.label}</span>
                  <span className="mt-0.5 text-[8px] leading-tight text-[#7A6E8A]">{bt.desc}</span>
                </TapButton>
              ))}
            </div>

            <p className="mt-6 text-xs font-medium text-[#7A6E8A]">Style preference</p>
            <div className="mt-2 flex flex-col gap-2">
              {STYLE_PREFS.map((sp) => (
                <TapButton
                  key={sp.id}
                  onClick={() => selectPill('style', sp.id)}
                  className={`rounded-full border-[1.5px] px-4 py-2.5 text-left text-sm ${
                    form.style === sp.id
                      ? 'border-[#C9A8F5] bg-[#C9A8F5]/10 text-[#F5EEF8]'
                      : 'border-[#2E2640] bg-[#16121C] text-[#7A6E8A]'
                  }`}
                >
                  {sp.label}
                </TapButton>
              ))}
            </div>

            <div className="mt-auto pt-6">
              <TapButton
                onClick={goNext}
                className="w-full rounded-[20px] bg-[#C9A8F5] py-3.5 text-sm font-medium text-[#0C0A0E]"
              >
                Next
              </TapButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex flex-1 flex-col"
          >
            <h2 className="font-syne text-2xl text-[#F5EEF8]">Almost there ✨</h2>
            <p className="mt-1 text-sm text-[#7A6E8A]">
              Last two questions, we timed it — under 30 seconds.
            </p>

            <p className="mt-6 text-xs font-medium text-[#7A6E8A]">Skin tone</p>
            <div className="mt-3 flex justify-between gap-2">
              {SKIN_TONES.map((tone) => (
                <TapButton
                  key={tone}
                  onClick={() => selectPill('skinTone', tone)}
                  className={`h-11 w-11 rounded-full border-[2.5px] ${
                    form.skinTone === tone ? 'border-[#C9A8F5]' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: tone }}
                  aria-label={`Skin tone ${tone}`}
                />
              ))}
            </div>

            <p className="mt-6 text-xs font-medium text-[#7A6E8A]">Honesty level</p>
            <div className="mt-2 flex flex-col gap-2">
              {HONESTY_LEVELS.map((h) => (
                <TapButton
                  key={h.id}
                  onClick={() => selectPill('honesty', h.id)}
                  className={`rounded-[14px] border-[1.5px] px-4 py-3 text-left ${
                    form.honesty === h.id
                      ? 'border-[#C9A8F5] bg-[#C9A8F5]/10'
                      : 'border-[#2E2640] bg-[#16121C]'
                  }`}
                >
                  <span className="text-sm text-[#F5EEF8]">{h.label}</span>
                  <span className="mt-0.5 block text-[11px] text-[#7A6E8A]">{h.subtitle}</span>
                </TapButton>
              ))}
            </div>

            <div className="mt-auto flex gap-3 pt-6">
              <TapButton
                onClick={goBack}
                className="flex-1 rounded-[20px] border-[1.5px] border-[#2E2640] py-3.5 text-sm text-[#7A6E8A]"
              >
                Back
              </TapButton>
              <TapButton
                onClick={finish}
                className="flex-1 rounded-[20px] bg-[#C9A8F5] py-3.5 text-sm font-medium text-[#0C0A0E]"
              >
                Finish
              </TapButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
