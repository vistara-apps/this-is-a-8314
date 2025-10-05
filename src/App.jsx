import React, { useEffect } from 'react'
import { Header } from './components/layout/Header'
import { Navigation } from './components/layout/Navigation'
import { LoopGenerator } from './components/generators/LoopGenerator'
import { HumToMidi } from './components/generators/HumToMidi'
import { AIMastering } from './components/generators/AIMastering'
import { GenreFeed } from './components/feed/GenreFeed'
import { useStore } from './store/useStore'

function App() {
  const { currentTab } = useStore()
  
  // Initialize mock user
  useEffect(() => {
    useStore.getState().setUser({
      id: '1',
      email: 'demo@loopforge.com',
      displayName: 'Demo User'
    })
  }, [])
  
  const renderCurrentTab = () => {
    switch (currentTab) {
      case 'loops':
        return <LoopGenerator />
      case 'hum2midi':
        return <HumToMidi />
      case 'mastering':
        return <AIMastering />
      case 'feed':
        return <GenreFeed />
      default:
        return <LoopGenerator />
    }
  }
  
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <Navigation />
      
      <main className="px-4 md:px-6 py-8">
        {renderCurrentTab()}
      </main>
      
      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
    </div>
  )
}

export default App