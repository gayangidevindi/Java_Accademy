import type { MDXComponents } from 'mdx/types'
import CodeBlock from '@/components/tutorial/CodeBlock'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    pre: (props) => <CodeBlock {...props} />,
    h1: (props) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
    h2: (props) => <h2 className="text-2xl font-bold mt-6 mb-3" {...props} />,
    h3: (props) => <h3 className="text-xl font-semibold mt-4 mb-2" {...props} />,
    p: (props) => <p className="text-gray-700 dark:text-gray-300 leading-7 mb-4" {...props} />,
    ul: (props) => <ul className="list-disc list-inside mb-4 space-y-1" {...props} />,
    li: (props) => <li className="text-gray-700 dark:text-gray-300" {...props} />,
    a: (props) => <a className="text-red-600 hover:underline" {...props} />,
    ...components,
  }
}