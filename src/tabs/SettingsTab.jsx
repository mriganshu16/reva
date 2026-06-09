import TapButton from '../components/TapButton'
import AiStatusCard from '../components/AiStatusCard'
import { useApp } from '../context/AppContext'
import { clearWardrobe, clearHistory } from '../utils/storage'
import { BODY_TYPES, STYLE_PREFS, HONESTY_LEVELS, DEFAULT_PROFILE } from '../utils/constants'

export default function SettingsTab() {
  const {
    profile,
    setPhase,
    setOnboardingStep,
    setWardrobe,
    setHistory,
    clearBoard,
  } = useApp()

  const p = profile || DEFAULT_PROFILE

  const bodyLabel = BODY_TYPES.find((b) => b.id === p.bodyType)?.label || p.bodyType
  const styleLabel = STYLE_PREFS.find((s) => s.id === p.style)?.label || p.style
  const honestyLabel = HONESTY_LEVELS.find((h) => h.id === p.honesty)?.label || p.honesty

  const handleEditProfile = () => {
    setOnboardingStep(1)
    setPhase('onboarding')
  }

  const handleClearWardrobe = () => {
    if (window.confirm('Clear entire wardrobe? This cannot be undone.')) {
      setWardrobe(clearWardrobe())
      clearBoard()
    }
  }

  const handleClearHistory = () => {
    if (window.confirm('Clear all saved looks? This cannot be undone.')) {
      setHistory(clearHistory())
    }
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto px-4 py-4">
      <h2 className="font-syne text-xl text-[#F5EEF8]">Settings ⚙️</h2>

      <div className="mt-4 space-y-4">
        <AiStatusCard />

        <div className="rounded-[20px] border-[1.5px] border-[#2E2640] bg-[#16121C] p-4">
          <h3 className="font-syne text-sm text-[#F5EEF8]">Your Profile</h3>
          <div className="mt-3 space-y-2">
            {[
              ['Name', p.name || '—'],
              ['Body type', bodyLabel],
              ['Style', styleLabel],
              ['Honesty', honestyLabel],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-[#7A6E8A]">{label}</span>
                <span className="text-[#F5EEF8]">{value}</span>
              </div>
            ))}
          </div>
          <TapButton
            onClick={handleEditProfile}
            className="mt-4 w-full rounded-[14px] border-[1.5px] border-[#2E2640] py-2.5 text-sm text-[#C9A8F5]"
          >
            Edit profile
          </TapButton>
        </div>

        <div className="rounded-[20px] border-[1.5px] border-[#2E2640] bg-[#16121C] p-4">
          <h3 className="font-syne text-sm text-[#F5EEF8]">Your Data</h3>
          <div className="mt-3 flex flex-col gap-2">
            <TapButton
              onClick={handleClearWardrobe}
              className="rounded-[14px] border-[1.5px] border-[#FF6B6B]/40 py-2.5 text-sm text-[#FF6B6B]"
            >
              Clear wardrobe
            </TapButton>
            <TapButton
              onClick={handleClearHistory}
              className="rounded-[14px] border-[1.5px] border-[#FF6B6B]/40 py-2.5 text-sm text-[#FF6B6B]"
            >
              Clear history
            </TapButton>
          </div>
        </div>
      </div>

      <p className="mt-8 pb-4 text-center text-[10px] text-[#7A6E8A]">
        Reva v2.0 · chai-powered, cloud-free ☕ · all data stays on your device
      </p>
    </div>
  )
}
