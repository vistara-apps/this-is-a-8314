import React, { useState } from 'react'
import { Mic, Square, Download, Play } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Select } from '../ui/Select'
import toast from 'react-hot-toast'

const scales = [
  { value: 'major', label: 'Major' },
  { value: 'minor', label: 'Minor' },
  { value: 'pentatonic', label: 'Pentatonic' },
  { value: 'blues', label: 'Blues' }
]

export function HumToMidi() {
  const [isRecording, setIsRecording] = useState(false)
  const [hasRecording, setHasRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [midiData, setMidiData] = useState(null)
  const [selectedKey, setSelectedKey] = useState('C')
  const [selectedScale, setSelectedScale] = useState('major')
  
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      setIsRecording(true)
      toast.success('Recording started! Hum your melody...')
      
      // Simulate recording for demo
      setTimeout(() => {
        stopRecording()
        stream.getTracks().forEach(track => track.stop())
      }, 5000)
    } catch (error) {
      toast.error('Microphone access denied')
    }
  }
  
  const stopRecording = () => {
    setIsRecording(false)
    setHasRecording(true)
    processAudio()
  }
  
  const processAudio = async () => {
    setIsProcessing(true)
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setMidiData({
      notes: [
        { note: 'C4', start: 0, duration: 0.5 },
        { note: 'D4', start: 0.5, duration: 0.5 },
        { note: 'E4', start: 1.0, duration: 0.5 },
        { note: 'F4', start: 1.5, duration: 0.5 },
        { note: 'G4', start: 2.0, duration: 1.0 }
      ]
    })
    setIsProcessing(false)
    toast.success('MIDI conversion complete!')
  }
  
  const downloadMidi = () => {
    // In a real app, this would generate and download a MIDI file
    toast.success('MIDI file downloaded!')
  }
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Card>
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Hum to MIDI Converter</h2>
            <p className="text-textMuted">
              Record a melody and we'll convert it to MIDI notes
            </p>
          </div>
          
          {/* Recording Interface */}
          <div className="space-y-6">
            <div className="flex justify-center">
              <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all ${
                isRecording 
                  ? 'border-accent bg-accent/10 animate-pulse' 
                  : 'border-border bg-surface hover:border-primary'
              }`}>
                {isRecording ? (
                  <Square 
                    className="w-12 h-12 text-accent cursor-pointer" 
                    onClick={stopRecording}
                  />
                ) : (
                  <Mic 
                    className="w-12 h-12 text-textMuted cursor-pointer hover:text-primary" 
                    onClick={startRecording}
                  />
                )}
              </div>
            </div>
            
            <div className="text-center">
              {isRecording && (
                <div className="text-accent font-medium">
                  Recording... Click to stop
                </div>
              )}
              {!isRecording && !hasRecording && (
                <Button onClick={startRecording}>
                  Start Recording
                </Button>
              )}
              {hasRecording && !midiData && (
                <div className="text-textMuted">
                  {isProcessing ? 'Processing audio...' : 'Ready to process'}
                </div>
              )}
            </div>
          </div>
          
          {/* Processing Settings */}
          {hasRecording && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
              <div>
                <label className="block text-sm font-medium mb-2">Key</label>
                <Select
                  options={[
                    { value: 'C', label: 'C' },
                    { value: 'D', label: 'D' },
                    { value: 'E', label: 'E' },
                    { value: 'F', label: 'F' },
                    { value: 'G', label: 'G' },
                    { value: 'A', label: 'A' },
                    { value: 'B', label: 'B' }
                  ]}
                  value={selectedKey}
                  onChange={setSelectedKey}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Scale</label>
                <Select
                  options={scales}
                  value={selectedScale}
                  onChange={setSelectedScale}
                />
              </div>
            </div>
          )}
        </div>
      </Card>
      
      {/* MIDI Preview */}
      {midiData && (
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Generated MIDI</h3>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Play className="w-4 h-4" />
                </Button>
                <Button onClick={downloadMidi} size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download MIDI
                </Button>
              </div>
            </div>
            
            {/* Piano Roll Visualization */}
            <div className="bg-surface/50 rounded-lg p-4">
              <div className="text-sm text-textMuted mb-2">Piano Roll Preview</div>
              <div className="grid grid-cols-8 gap-1 h-32">
                {midiData.notes.map((note, i) => (
                  <div
                    key={i}
                    className="bg-primary rounded-sm flex items-center justify-center text-xs text-white"
                    style={{ gridColumn: `span ${Math.ceil(note.duration * 2)}` }}
                  >
                    {note.note}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}