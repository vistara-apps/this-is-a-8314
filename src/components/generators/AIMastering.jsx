import React, { useState } from 'react'
import { Upload, Download, Sliders, Volume2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Select } from '../ui/Select'
import toast from 'react-hot-toast'

const genres = [
  { value: 'lofi', label: 'Lo-fi Hip Hop' },
  { value: 'edm', label: 'EDM' },
  { value: 'rock', label: 'Indie Rock' },
  { value: 'pop', label: 'Pop' },
  { value: 'trap', label: 'Trap' },
  { value: 'ambient', label: 'Ambient' }
]

export function AIMastering() {
  const [uploadedFile, setUploadedFile] = useState(null)
  const [selectedGenre, setSelectedGenre] = useState('lofi')
  const [isProcessing, setIsProcessing] = useState(false)
  const [masteredFile, setMasteredFile] = useState(null)
  
  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && (file.type === 'audio/mp3' || file.type === 'audio/wav')) {
      setUploadedFile(file)
      toast.success('Audio file uploaded successfully!')
    } else {
      toast.error('Please upload an MP3 or WAV file')
    }
  }
  
  const startMastering = async () => {
    if (!uploadedFile) {
      toast.error('Please upload an audio file first')
      return
    }
    
    setIsProcessing(true)
    
    // Simulate mastering process
    await new Promise(resolve => setTimeout(resolve, 5000))
    
    setMasteredFile({
      name: `${uploadedFile.name.split('.')[0]}_mastered.mp3`,
      size: uploadedFile.size,
      genre: selectedGenre
    })
    setIsProcessing(false)
    toast.success('Mastering complete!')
  }
  
  const downloadMastered = () => {
    toast.success('Mastered file downloaded!')
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card>
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <Sliders className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-semibold">AI Mastering</h2>
          </div>
          
          <p className="text-textMuted">
            Upload your raw audio and get professional mastering in 60 seconds. 
            Optimized for streaming platforms with -14 LUFS loudness standard.
          </p>
          
          {/* File Upload */}
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
              <input
                type="file"
                accept=".mp3,.wav"
                onChange={handleFileUpload}
                className="hidden"
                id="audio-upload"
              />
              <label htmlFor="audio-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 text-textMuted mx-auto mb-4" />
                <div className="text-lg font-medium mb-2">Upload Audio File</div>
                <div className="text-textMuted">MP3 or WAV files up to 50MB</div>
              </label>
            </div>
            
            {uploadedFile && (
              <div className="bg-surface/50 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Volume2 className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">{uploadedFile.name}</div>
                    <div className="text-sm text-textMuted">
                      {(uploadedFile.size / 1024 / 1024).toFixed(1)} MB
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Remove
                </Button>
              </div>
            )}
          </div>
          
          {/* Genre Selection */}
          {uploadedFile && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Genre Preset</label>
                <Select
                  options={genres}
                  value={selectedGenre}
                  onChange={setSelectedGenre}
                  className="max-w-xs"
                />
              </div>
              
              <Button
                onClick={startMastering}
                loading={isProcessing}
                disabled={!uploadedFile}
              >
                {isProcessing ? 'Mastering...' : 'Start Mastering ($0.25)'}
              </Button>
            </div>
          )}
        </div>
      </Card>
      
      {/* Mastered Result */}
      {masteredFile && (
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Mastered Audio</h3>
              <Button onClick={downloadMastered}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
            
            <div className="bg-surface/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-medium">{masteredFile.name}</div>
                  <div className="text-sm text-textMuted">
                    Genre: {masteredFile.genre} • -14 LUFS • 320kbps
                  </div>
                </div>
              </div>
              
              {/* Mock before/after comparison */}
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-textMuted mb-1">Before</div>
                  <div className="h-8 bg-textMuted/20 rounded overflow-hidden">
                    <div className="h-full bg-textMuted/60 w-3/4 rounded" />
                  </div>
                </div>
                <div>
                  <div className="text-sm text-primary mb-1">After</div>
                  <div className="h-8 bg-primary/20 rounded overflow-hidden">
                    <div className="h-full bg-primary/80 w-full rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}