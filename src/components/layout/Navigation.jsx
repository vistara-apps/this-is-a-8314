import React from 'react'
import { Music2, Mic, Sliders, Radio } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { cn } from '../../lib/utils'

const tabs = [
  { id: 'loops', label: 'Loop Generator', icon: Music2 },
  { id: 'hum2midi', label: 'Hum to MIDI', icon: Mic },
  { id: 'mastering', label: 'AI Mastering', icon: Sliders },
  { id: 'feed', label: 'Genre Feed', icon: Radio }
]

export function Navigation() {
  const { currentTab, setCurrentTab } = useStore()
  
  return (
    <nav className="border-b border-border bg-surface/50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = currentTab === tab.id
            
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={cn(
                  'flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap',
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-textMuted hover:text-text'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}