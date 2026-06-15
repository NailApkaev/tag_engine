'use client'

import { createContext, ReactNode, useContext } from 'react'

interface LayoutContextType {
  layout: 'split-screen'
  resultStyle: 'expandable'
}

export const LayoutContext = createContext<LayoutContextType | undefined>(undefined)

export function LayoutProvider({ children }: { children: ReactNode }) {
  return (
    <LayoutContext.Provider
      value={{ layout: 'split-screen', resultStyle: 'expandable' }}
    >
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const context = useContext(LayoutContext)
  if (!context) {
    throw new Error('useLayout must be used within LayoutProvider')
  }
  return context
}
