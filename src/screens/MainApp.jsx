import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import BottomNav from '../components/BottomNav'
import FlyingReva from '../components/FlyingReva'
import AmbientBackground from '../components/AmbientBackground'
import RevaGreeting from '../components/RevaGreeting'
import StyleTab from '../tabs/StyleTab'
import WardrobeTab from '../tabs/WardrobeTab'
import HistoryTab from '../tabs/HistoryTab'
import SettingsTab from '../tabs/SettingsTab'
import AddItemSheet from '../tabs/AddItemSheet'
import { useApp } from '../context/AppContext'

const TABS = {
  style: StyleTab,
  wardrobe: WardrobeTab,
  history: HistoryTab,
  settings: SettingsTab,
}

export default function MainApp() {
  const { activeTab, setActiveTab, openChatOnMain, setOpenChatOnMain } = useApp()
  const [addCategory, setAddCategory] = useState(null)

  const ActiveComponent = TABS[activeTab] || StyleTab

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <AmbientBackground intensity="normal" />
      <RevaGreeting />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, type: 'spring', stiffness: 300, damping: 30 }}
          className="relative z-10 flex flex-1 flex-col overflow-hidden"
        >
          {activeTab === 'style' ? (
            <StyleTab onAddPiece={(cat) => setAddCategory(cat)} />
          ) : (
            <ActiveComponent />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20">
        <BottomNav active={activeTab} onChange={setActiveTab} />
      </div>

      <FlyingReva
        defaultOpen={openChatOnMain}
        onChatOpened={() => setOpenChatOnMain(false)}
      />

      {addCategory && (
        <AddItemSheet
          open={Boolean(addCategory)}
          onClose={() => setAddCategory(null)}
          category={addCategory}
        />
      )}
    </div>
  )
}
