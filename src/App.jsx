import { AnimatePresence, motion } from 'framer-motion'
import PhoneFrame from './components/PhoneFrame'
import Splash from './screens/Splash'
import Onboarding from './screens/Onboarding'
import MainApp from './screens/MainApp'
import { AppProvider, useApp } from './context/AppContext'

function AppRouter() {
  const { phase } = useApp()

  return (
    <AnimatePresence mode="wait">
      {phase === 'splash' && (
        <motion.div
          key="splash"
          className="flex flex-1 flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Splash />
        </motion.div>
      )}
      {phase === 'onboarding' && (
        <motion.div
          key="onboarding"
          className="flex flex-1 flex-col"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
        >
          <Onboarding />
        </motion.div>
      )}
      {phase === 'main' && (
        <motion.div
          key="main"
          className="flex flex-1 flex-col overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <MainApp />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <AppProvider>
      <PhoneFrame>
        <AppRouter />
      </PhoneFrame>
    </AppProvider>
  )
}
