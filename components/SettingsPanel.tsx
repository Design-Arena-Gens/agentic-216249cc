'use client'

import { X, Server, Sliders, MessageSquare, Mic, Terminal } from 'lucide-react'

interface SettingsPanelProps {
  settings: any
  setSettings: (settings: any) => void
  onClose: () => void
}

export default function SettingsPanel({ settings, setSettings, onClose }: SettingsPanelProps) {
  const updateSetting = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value })
  }

  return (
    <div className="flex flex-col h-full">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-4 flex items-center justify-between border-b border-slate-700/50">
        <h2 className="text-xl font-bold text-white">Settings</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Server className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold text-white">AI Provider</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Provider</label>
              <select
                value={settings.provider}
                onChange={(e) => updateSetting('provider', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="ollama">Ollama</option>
                <option value="lmstudio">LM Studio</option>
              </select>
            </div>

            {settings.provider === 'ollama' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Ollama URL</label>
                <input
                  type="text"
                  value={settings.ollamaUrl}
                  onChange={(e) => updateSetting('ollamaUrl', e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="http://localhost:11434"
                />
              </div>
            )}

            {settings.provider === 'lmstudio' && (
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">LM Studio URL</label>
                <input
                  type="text"
                  value={settings.lmStudioUrl}
                  onChange={(e) => updateSetting('lmStudioUrl', e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="http://localhost:1234"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Model Name</label>
              <input
                type="text"
                value={settings.model}
                onChange={(e) => updateSetting('model', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="llama2, mistral, etc."
              />
              <p className="text-xs text-slate-400 mt-1">Enter the model name as it appears in Ollama/LM Studio</p>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <Sliders className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-semibold text-white">Model Parameters</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Temperature: {settings.temperature}
              </label>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={settings.temperature}
                onChange={(e) => updateSetting('temperature', parseFloat(e.target.value))}
                className="w-full"
              />
              <p className="text-xs text-slate-400 mt-1">Higher = more creative, Lower = more focused</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Max Tokens</label>
              <input
                type="number"
                value={settings.maxTokens}
                onChange={(e) => updateSetting('maxTokens', parseInt(e.target.value))}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                min="256"
                max="8192"
                step="256"
              />
              <p className="text-xs text-slate-400 mt-1">Maximum length of AI responses</p>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-5 h-5 text-green-400" />
            <h3 className="text-lg font-semibold text-white">System Prompt</h3>
          </div>

          <textarea
            value={settings.systemPrompt}
            onChange={(e) => updateSetting('systemPrompt', e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
            placeholder="Define AI behavior and capabilities..."
          />
          <p className="text-xs text-slate-400 mt-1">Instructions for how the AI should behave</p>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <Mic className="w-5 h-5 text-pink-400" />
            <h3 className="text-lg font-semibold text-white">Voice Settings</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-300">Enable Voice Input</label>
              <button
                onClick={() => updateSetting('enableVoice', !settings.enableVoice)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.enableVoice ? 'bg-purple-600' : 'bg-slate-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.enableVoice ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-300">Auto-Speak Responses</label>
              <button
                onClick={() => updateSetting('autoSpeak', !settings.autoSpeak)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.autoSpeak ? 'bg-purple-600' : 'bg-slate-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.autoSpeak ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Voice Language</label>
              <select
                value={settings.voiceLanguage}
                onChange={(e) => updateSetting('voiceLanguage', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es-ES">Spanish</option>
                <option value="fr-FR">French</option>
                <option value="de-DE">German</option>
                <option value="it-IT">Italian</option>
                <option value="pt-BR">Portuguese</option>
                <option value="zh-CN">Chinese</option>
                <option value="ja-JP">Japanese</option>
                <option value="ko-KR">Korean</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <Terminal className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-semibold text-white">Advanced Features</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Enable System Commands</label>
                <p className="text-xs text-slate-400 mt-1">Allow AI to execute local commands (use with caution)</p>
              </div>
              <button
                onClick={() => updateSetting('enableCommands', !settings.enableCommands)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.enableCommands ? 'bg-yellow-600' : 'bg-slate-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.enableCommands ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-3">
          <p className="text-xs text-slate-400">
            <strong className="text-slate-300">Note:</strong> This application connects to locally running AI models.
            Make sure Ollama or LM Studio is running on your machine with the specified model loaded.
          </p>
        </div>
      </div>
    </div>
  )
}
