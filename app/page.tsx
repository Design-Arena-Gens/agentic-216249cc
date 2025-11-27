'use client'

import { useState, useEffect, useRef } from 'react'
import ChatInterface from '@/components/ChatInterface'
import SettingsPanel from '@/components/SettingsPanel'
import { Settings, MessageSquare } from 'lucide-react'

export default function Home() {
  const [showSettings, setShowSettings] = useState(false)
  const [settings, setSettings] = useState({
    provider: 'ollama',
    ollamaUrl: 'http://localhost:11434',
    lmStudioUrl: 'http://localhost:1234',
    model: 'llama2',
    temperature: 0.7,
    maxTokens: 2048,
    systemPrompt: 'You are a helpful AI assistant with access to local system commands. Be concise and accurate.',
    enableVoice: true,
    voiceLanguage: 'en-US',
    autoSpeak: false,
    enableCommands: false,
  })

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-7xl h-[90vh] flex gap-4">
        <div className="flex-1 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden flex flex-col">
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-4 flex items-center justify-between border-b border-slate-700/50">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-purple-400" />
              <h1 className="text-2xl font-bold text-white">AI Voice Chat Assistant</h1>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="Settings"
            >
              <Settings className="w-6 h-6 text-slate-300" />
            </button>
          </div>
          <ChatInterface settings={settings} />
        </div>

        {showSettings && (
          <div className="w-96 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden">
            <SettingsPanel settings={settings} setSettings={setSettings} onClose={() => setShowSettings(false)} />
          </div>
        )}
      </div>
    </main>
  )
}
