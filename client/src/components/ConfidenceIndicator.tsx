import { Badge } from "@/components/ui/badge"

interface ConfidenceIndicatorProps {
  confidence: number
  size?: 'sm' | 'default'
}

export default function ConfidenceIndicator({ confidence, size = 'default' }: ConfidenceIndicatorProps) {
  const getConfidenceColor = (conf: number) => {
    if (conf >= 0.9) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    if (conf >= 0.7) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  }

  const getConfidenceLabel = (conf: number) => {
    if (conf >= 0.9) return 'High'
    if (conf >= 0.7) return 'Medium'
    return 'Low'
  }

  return (
    <Badge 
      className={`${getConfidenceColor(confidence)} ${size === 'sm' ? 'text-xs px-1.5 py-0.5' : ''}`}
      data-testid="indicator-confidence"
    >
      {getConfidenceLabel(confidence)} ({Math.round(confidence * 100)}%)
    </Badge>
  )
}