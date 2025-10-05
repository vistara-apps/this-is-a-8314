import React from 'react'
import { cn } from '../../lib/utils'

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  loading = false,
  className,
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-250 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-primary hover:bg-primary/90 text-white shadow-lg',
    secondary: 'bg-surface hover:bg-surface/80 text-text border border-border',
    accent: 'bg-accent hover:bg-accent/90 text-white shadow-lg',
    ghost: 'hover:bg-surface/50 text-textMuted hover:text-text'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-md',
    md: 'px-6 py-3 rounded-md',
    lg: 'px-8 py-4 text-lg rounded-lg'
  }
  
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      )}
      {children}
    </button>
  )
}