import SummaryCard from '../SummaryCard'

export default function SummaryCardExample() {
  const mockSummary = {
    formType: 'W-2 Tax Form',
    keyFields: [
      { label: 'Employee', value: 'John Smith' },
      { label: 'Employer', value: 'Tech Corp' },
      { label: 'Year', value: '2024' },
      { label: 'Income', value: '$85,000' },
      { label: 'State', value: 'CA' }
    ],
    dateProcessed: '2 hours ago',
    confidence: 0.93
  }

  return (
    <div className="p-6 max-w-sm">
      <SummaryCard
        formId="summary-1"
        summary={mockSummary}
        onViewDetails={(id) => console.log('View details:', id)}
      />
    </div>
  )
}