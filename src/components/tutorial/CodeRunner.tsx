'use client'

import { useState } from 'react'
import { Play, Loader2 } from 'lucide-react'
import Button from '@/components/ui/Button'

const PISTON_URL = 'https://emkc.org/api/v2/piston/execute'

export default function CodeRunner({ initialCode }: { initialCode: string }) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)

  const runCode = async () => {
    setLoading(true)
    setOutput('')
    try {
      const res = await fetch(PISTON_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: 'java',
          version: '15.0.2',
          files: [{ name: 'Main.java', content: code }],
        }),
      })
      const data = await res.json()
      setOutput(data.run?.output ?? 'No output')
    } catch (err) {
      setOutput('Error running code. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between bg-gray-100 px-4 py-2 dark:bg-gray-800">
        <span className="text-sm font-medium">Try it yourself</span>
        <Button size="sm" onClick={runCode} disabled={loading}>
          {loading ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Play className="mr-1.5 h-4 w-4" />}
          Run
        </Button>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        rows={10}
        className="w-full resize-none bg-gray-900 p-4 font-mono text-sm text-gray-100 outline-none"
      />
      {output && (
        <div className="border-t border-gray-200 bg-black p-4 font-mono text-sm text-green-400 dark:border-gray-800">
          <p className="mb-1 text-xs text-gray-500">Output:</p>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  )
}