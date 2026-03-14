'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Mic, MicOff, X, Loader2, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface VoiceSearchProps {
  onSearch: (query: string) => void
  isOpen: boolean
  onClose: () => void
}

export function VoiceSearch({ onSearch, isOpen, onClose }: VoiceSearchProps) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [isSupported, setIsSupported] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const startListening = useCallback(() => {
    if (typeof window === 'undefined') return
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    
    if (!SpeechRecognition) {
      setIsSupported(false)
      setError('Voice search is not supported in this browser')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onstart = () => {
      setIsListening(true)
      setError(null)
    }

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const current = event.resultIndex
      const result = event.results[current]
      const transcriptText = result[0].transcript
      setTranscript(transcriptText)

      if (result.isFinal) {
        setIsListening(false)
        onSearch(transcriptText)
        onClose()
      }
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setIsListening(false)
      setError(`Error: ${event.error}`)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    try {
      recognition.start()
    } catch (err) {
      setError('Failed to start voice recognition')
    }
  }, [onSearch, onClose])

  useEffect(() => {
    if (isOpen) {
      setTranscript('')
      setError(null)
      startListening()
    }
  }, [isOpen, startListening])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass-card rounded-2xl p-8 max-w-md w-full mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-foreground">Voice Search</h3>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex flex-col items-center space-y-6">
            {/* Animated Microphone */}
            <div className="relative">
              <motion.div
                animate={isListening ? {
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5]
                } : {}}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className={cn(
                  "absolute inset-0 rounded-full",
                  isListening ? "bg-primary/30" : "bg-transparent"
                )}
                style={{ transform: 'scale(1.5)' }}
              />
              <Button
                size="lg"
                className={cn(
                  "w-24 h-24 rounded-full relative z-10",
                  isListening 
                    ? "bg-destructive hover:bg-destructive/90" 
                    : "bg-primary hover:bg-primary/90"
                )}
                onClick={isListening ? onClose : startListening}
                disabled={!isSupported}
              >
                {isListening ? (
                  <MicOff className="h-10 w-10 text-destructive-foreground" />
                ) : (
                  <Mic className="h-10 w-10 text-primary-foreground" />
                )}
              </Button>
            </div>

            {/* Status Text */}
            <div className="text-center min-h-[60px]">
              {isListening && (
                <div className="flex items-center gap-2 text-primary">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Listening...</span>
                </div>
              )}
              
              {transcript && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-lg text-foreground"
                >
                  &ldquo;{transcript}&rdquo;
                </motion.p>
              )}

              {error && (
                <p className="text-destructive">{error}</p>
              )}

              {!isListening && !transcript && !error && (
                <p className="text-muted-foreground">
                  Click the microphone and say what you&apos;re looking for
                </p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2 w-full">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  onSearch('electronics')
                  onClose()
                }}
                className="text-xs"
              >
                <Search className="h-3 w-3 mr-1" />
                Electronics
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  onSearch('fashion')
                  onClose()
                }}
                className="text-xs"
              >
                <Search className="h-3 w-3 mr-1" />
                Fashion
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// Type declarations for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition
    webkitSpeechRecognition: typeof SpeechRecognition
  }
}
