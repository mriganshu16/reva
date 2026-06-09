import { motion } from 'framer-motion'
import FabricSwatch from '../components/FabricSwatch'
import ScoreBadge from '../components/ScoreBadge'
import { useApp } from '../context/AppContext'

export default function HistoryTab() {
  const { history } = useApp()

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="shrink-0 px-4 pt-4">
        <h2 className="font-syne text-xl text-[#F5EEF8]">History 📖</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="text-5xl">📖</span>
            <p className="mt-4 text-sm font-medium text-[#F5EEF8]">No saved looks yet.</p>
            <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#7A6E8A]">
              Build an outfit on the board and save it. Your fashion history starts now.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[20px] border-[1.5px] border-[#2E2640] bg-[#16121C] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-sm text-[#F5EEF8]">{entry.name}</p>
                    <p className="mt-0.5 text-[10px] text-[#7A6E8A]">
                      {new Date(entry.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <ScoreBadge score={entry.rating} variant="gold" />
                </div>

                <div className="mt-3 flex gap-1.5 overflow-x-auto">
                  {entry.pieces?.map((piece, j) => (
                    <FabricSwatch
                      key={j}
                      item={piece}
                      size="mini"
                      showLabels={false}
                    />
                  ))}
                </div>

                {entry.quote && (
                  <p className="mt-3 line-clamp-2 text-xs italic text-[#7A6E8A]">
                    &ldquo;{entry.quote}&rdquo;
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
