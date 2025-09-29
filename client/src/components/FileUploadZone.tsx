import { Upload, FileText, Image } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useState, useRef } from "react"

interface FileUploadZoneProps {
  onFileUpload: (files: File[]) => void
  isProcessing?: boolean
}

export default function FileUploadZone({ onFileUpload, isProcessing = false }: FileUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    console.log('Files dropped:', files.length)
    onFileUpload(files)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    console.log('Files selected:', files.length)
    onFileUpload(files)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <Card 
      className={`
        relative border-2 border-dashed p-8 text-center cursor-pointer transition-colors hover-elevate
        ${isDragOver ? 'border-primary bg-primary/5' : 'border-border'}
        ${isProcessing ? 'opacity-50 pointer-events-none' : ''}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      data-testid="zone-file-upload"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,.webp"
        multiple
        onChange={handleFileSelect}
        className="hidden"
        data-testid="input-file-upload"
      />
      
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="p-3 rounded-full bg-primary/10">
            <Upload className="w-6 h-6 text-primary" />
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-2">Upload Your Forms</h3>
          <p className="text-muted-foreground mb-4">
            Drag and drop your forms here, or click to browse
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              <span>PDF</span>
            </div>
            <div className="flex items-center gap-1">
              <Image className="w-4 h-4" />
              <span>Images</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}