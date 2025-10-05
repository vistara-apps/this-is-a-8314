import React from 'react'
import { cn } from '../../lib/utils'

export function Card({ children, className, ...props }) {
  return (
    <div
      className={cn('card p-6', className)}
      {...props}
    >
      {children}
    </div>
  )
}