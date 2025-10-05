import React from 'react'
import { Music, Zap, User, Settings } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { Button } from '../ui/Button'

export function Header() {
  const { credits, tier, user } = useStore()
  
  return (
    <header className="border-b border-border bg-bg/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">LoopForge</span>
          </div>
          
          {/* Credits & User */}
          <div className="flex items-center space-x-4">
            {/* Credits Badge */}
            <div className="flex items-center space-x-2 px-3 py-2 bg-surface rounded-lg border border-border">
              <Zap className={`w-4 h-4 ${credits < 5 ? 'text-accent' : 'text-primary'}`} />
              <span className="text-sm font-medium">
                {tier === 'free' ? `${credits} credits` : 'Unlimited'}
              </span>
            </div>
            
            {/* User Menu */}
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <Settings className="w-5 h-5 text-textMuted hover:text-text cursor-pointer" />
              </div>
            ) : (
              <Button variant="secondary" size="sm">
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}