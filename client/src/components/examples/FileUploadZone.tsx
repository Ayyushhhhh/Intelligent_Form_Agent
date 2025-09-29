import FileUploadZone from '../FileUploadZone'

export default function FileUploadZoneExample() {
  return (
    <div className="p-6 max-w-2xl">
      <FileUploadZone 
        onFileUpload={(files) => console.log('Files uploaded:', files)}
        isProcessing={false}
      />
    </div>
  )
}