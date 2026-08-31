export default function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full">
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
        <div
          className="h-full rounded-full bg-red-600 transition-all duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">{value}% complete</span>
    </div>
  )
}