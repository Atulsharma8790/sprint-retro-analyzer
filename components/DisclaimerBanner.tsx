'use client'
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
export default function DisclaimerBanner() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { if (!sessionStorage.getItem('retro_disclaimer_dismissed')) setVisible(true) }, [])
  if (!visible) return null
  return (
    <div className="w-full flex items-center justify-between gap-4 px-4 py-2.5"
      style={{ background: 'rgba(139,92,246,0.1)', borderBottom: '1px solid rgba(139,92,246,0.2)', color: '#C4B5FD' }}>
      <p className="flex-1 text-center text-xs">
        <strong>AI retrospective analysis</strong> is a starting point — validate themes and action items with your team before acting on them.
      </p>
      <button onClick={() => { sessionStorage.setItem('retro_disclaimer_dismissed', '1'); setVisible(false) }} className="shrink-0 opacity-70 hover:opacity-100">
        <X size={14} />
      </button>
    </div>
  )
}
