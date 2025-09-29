import ExtractedDataView from '../ExtractedDataView'

export default function ExtractedDataViewExample() {
  const mockFields = [
    { label: 'Full Name', value: 'John Smith', confidence: 0.95 },
    { label: 'SSN', value: '***-**-1234', confidence: 0.89 },
    { label: 'Employer', value: 'Tech Corp Inc.', confidence: 0.92 },
    { label: 'Annual Income', value: '$85,000', confidence: 0.98 },
    { label: 'Filing Status', value: 'Single', confidence: 0.87 }
  ]

  return (
    <div className="p-6 max-w-2xl">
      <ExtractedDataView
        formId="form-1"
        fields={mockFields}
        onExport={() => console.log('Export data')}
        onHighlight={(field) => console.log('Highlight field:', field.label)}
      />
    </div>
  )
}