'use client'

import { useState, ReactNode, isValidElement } from 'react'
import { Check, Copy } from 'lucide-react'

interface CodeBlockProps {
  children?: ReactNode
  className?: string
}

function extractText(node: ReactNode): string {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (isValidElement(node)) return extractText((node.props as any).children)
  return ''
}

export default function CodeBlock({ children, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const text = extractText(children)
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="group relative my-4">
      <button
        onClick={handleCopy}
        className="absolute right-3 top-3 rounded-md bg-gray-800 p-1.5 text-gray-300 opacity-0 transition-opacity hover:bg-gray-700 group-hover:opacity-100"
        aria-label="Copy code"
      >
        {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
      </button>
      <pre className={`overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100 ${className ?? ''}`}>
        {children}
      </pre>
    </div>
  )
}