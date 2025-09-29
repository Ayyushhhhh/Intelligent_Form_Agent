import ConfidenceIndicator from '../ConfidenceIndicator'

export default function ConfidenceIndicatorExample() {
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-4">
        <span>High Confidence:</span>
        <ConfidenceIndicator confidence={0.95} />
      </div>
      <div className="flex items-center gap-4">
        <span>Medium Confidence:</span>
        <ConfidenceIndicator confidence={0.75} />
      </div>
      <div className="flex items-center gap-4">
        <span>Low Confidence:</span>
        <ConfidenceIndicator confidence={0.45} />
      </div>
      <div className="flex items-center gap-4">
        <span>Small Size:</span>
        <ConfidenceIndicator confidence={0.88} size="sm" />
      </div>
    </div>
  )
}