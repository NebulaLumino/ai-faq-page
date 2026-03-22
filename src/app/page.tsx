'use client'
import { useState } from 'react'
export default function Home() {
  const [productName, setProductName] = useState('')
  const [category, setCategory] = useState('')
  const [segments, setSegments] = useState('')
  const [questions, setQuestions] = useState('')
  const [tone, setTone] = useState('professional')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const generate = async () => {
    if (!productName.trim()) { setError('Enter product name'); return }
    setIsLoading(true); setError('')
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ productName, category, segments, questions, tone }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOutput(data.output)
    } catch (e: any) { setError(e.message) } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/10"><div className="max-w-3xl mx-auto px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div><div><h1 className="text-xl font-semibold text-white">AI FAQ Page Generator</h1><p className="text-xs text-slate-400">Structured FAQ pages with accordion layout</p></div></div></div></header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-surface rounded-xl p-6 border border-white/5 space-y-4 mb-6">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Product / Service Name</label><input value={productName} onChange={e=>setProductName(e.target.value)} placeholder="e.g., Acme Project Management Tool" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Category</label><input value={category} onChange={e=>setCategory(e.target.value)} placeholder="e.g., B2B SaaS, E-commerce, Healthcare" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Customer Segments</label><input value={segments} onChange={e=>setSegments(e.target.value)} placeholder="e.g., Developers, Marketing teams, Enterprise admins" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Common Questions / Support Ticket Themes</label><textarea value={questions} onChange={e=>setQuestions(e.target.value)} rows={3} placeholder="e.g., How do I reset my password? Can I export my data? What's the refund policy?" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Tone</label>
            <select value={tone} onChange={e=>setTone(e.target.value)} className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white">
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="technical">Technical</option>
              <option value="casual">Casual</option>
            </select>
          </div>
          <button onClick={generate} disabled={isLoading} className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg font-medium">{isLoading ? 'Generating...' : 'Generate FAQ Page'}</button>
          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">{error}</div>}
        </div>
        {output && <div className="bg-surface rounded-xl p-6 border border-white/5"><h3 className="text-lg font-semibold text-white mb-4">Your FAQ Page</h3><pre className="whitespace-pre-wrap text-sm text-slate-300">{output}</pre></div>}
      </main>
      <footer className="border-t border-white/10 mt-12"><div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-slate-500">AI FAQ Page Generator • Powered by DeepSeek</div></footer>
    </div>
  )
}
