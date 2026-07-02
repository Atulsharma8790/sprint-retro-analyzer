'use client'
import { useState } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import type { RetroInput } from '@/lib/types'
import { EXAMPLE_RETRO } from '@/lib/config'

interface Props { onGenerate: (input: RetroInput) => void; isLoading: boolean }

const EMPTY: RetroInput = { sprintName: '', teamSize: '', plannedVelocity: '', actualVelocity: '', wentWell: '', improvements: '', blockers: '', additionalNotes: '' }

export default function RetroForm({ onGenerate, isLoading }: Props) {
  const [form, setForm] = useState<RetroInput>(EMPTY)
  function set<K extends keyof RetroInput>(k: K, v: string) { setForm(f => ({ ...f, [k]: v })) }
  const canSubmit = form.sprintName.trim() && (form.wentWell.trim() || form.improvements.trim() || form.blockers.trim())

  return (
    <div className="rounded-2xl p-6 space-y-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)' }}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>Sprint Retrospective Data</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>Paste raw retro notes — AI clusters themes, scores team health, and generates action items</p>
        </div>
        <button onClick={() => setForm(EXAMPLE_RETRO)} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-medium" style={{ background: 'rgba(139,92,246,0.1)', color: '#C4B5FD', border: '1px solid rgba(139,92,246,0.25)' }}>
          <Sparkles size={12} /> Load Example
        </button>
      </div>

      {/* Sprint meta */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Sprint Name / Number <span style={{ color: 'var(--accent-violet)' }}>*</span></label>
          <input value={form.sprintName} onChange={e => set('sprintName', e.target.value)} placeholder="e.g. Sprint 24 — Payments Refactor" className="input-themed" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Team Size</label>
          <input type="number" value={form.teamSize} onChange={e => set('teamSize', e.target.value)} placeholder="e.g. 7" className="input-themed" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Velocity (Planned)</label>
          <input type="number" value={form.plannedVelocity} onChange={e => set('plannedVelocity', e.target.value)} placeholder="e.g. 52" className="input-themed" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Actual Velocity Delivered</label>
        <input type="number" value={form.actualVelocity} onChange={e => set('actualVelocity', e.target.value)} placeholder="e.g. 38" className="input-themed" />
      </div>

      {/* Three retro columns */}
      <div>
        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--accent-green)' }}>✅ What Went Well</label>
        <textarea value={form.wentWell} onChange={e => set('wentWell', e.target.value)} rows={5} placeholder="Paste notes, bullet points, sticky content — anything the team said went well this sprint…" className="input-themed resize-y" style={{ borderColor: 'rgba(16,185,129,0.3)' }} />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--accent-amber)' }}>🔧 What Can Be Improved</label>
        <textarea value={form.improvements} onChange={e => set('improvements', e.target.value)} rows={5} placeholder="What frustrated the team? What slowed you down? What process or technical issues came up?" className="input-themed resize-y" style={{ borderColor: 'rgba(245,158,11,0.3)' }} />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--accent-red)' }}>🚧 Blockers & Impediments</label>
        <textarea value={form.blockers} onChange={e => set('blockers', e.target.value)} rows={4} placeholder="What blocked the team? Dependencies, missing access, unclear requirements, external delays…" className="input-themed resize-y" style={{ borderColor: 'rgba(239,68,68,0.3)' }} />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Additional Context <span style={{ color: 'var(--text-dimmer)' }}>(optional)</span></label>
        <textarea value={form.additionalNotes} onChange={e => set('additionalNotes', e.target.value)} rows={2} placeholder="Team morale observations, 1:1 feedback, context about the sprint that doesn't fit elsewhere…" className="input-themed resize-y" />
      </div>

      <button onClick={() => onGenerate(form)} disabled={!canSubmit || isLoading} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white disabled:opacity-40" style={{ background: 'var(--accent-grad)' }}>
        {isLoading ? <><Loader2 size={16} className="animate-spin" /> Analyzing Retrospective…</> : <><Sparkles size={16} /> Analyze Retrospective</>}
      </button>
    </div>
  )
}
