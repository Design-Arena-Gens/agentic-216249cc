import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

interface Message {
  role: string
  content: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { messages, settings } = req.body

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid messages format' })
    }

    const provider = settings.provider || 'ollama'
    const model = settings.model || 'llama2'

    let response

    if (provider === 'ollama') {
      const ollamaUrl = settings.ollamaUrl || 'http://localhost:11434'

      const formattedMessages = [
        { role: 'system', content: settings.systemPrompt || 'You are a helpful AI assistant.' },
        ...messages
      ]

      response = await axios.post(`${ollamaUrl}/api/chat`, {
        model: model,
        messages: formattedMessages,
        stream: false,
        options: {
          temperature: settings.temperature || 0.7,
          num_predict: settings.maxTokens || 2048,
        }
      }, {
        timeout: 120000,
        headers: {
          'Content-Type': 'application/json',
        }
      })

      return res.status(200).json({
        message: response.data.message.content,
        model: model,
        provider: 'ollama'
      })

    } else if (provider === 'lmstudio') {
      const lmStudioUrl = settings.lmStudioUrl || 'http://localhost:1234'

      const formattedMessages = [
        { role: 'system', content: settings.systemPrompt || 'You are a helpful AI assistant.' },
        ...messages
      ]

      response = await axios.post(`${lmStudioUrl}/v1/chat/completions`, {
        model: model,
        messages: formattedMessages,
        temperature: settings.temperature || 0.7,
        max_tokens: settings.maxTokens || 2048,
        stream: false
      }, {
        timeout: 120000,
        headers: {
          'Content-Type': 'application/json',
        }
      })

      return res.status(200).json({
        message: response.data.choices[0].message.content,
        model: model,
        provider: 'lmstudio'
      })
    }

    return res.status(400).json({ error: 'Invalid provider' })

  } catch (error: any) {
    console.error('Chat API Error:', error.message)

    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'Cannot connect to AI service. Make sure Ollama or LM Studio is running on your local machine.'
      })
    }

    if (error.response) {
      return res.status(error.response.status).json({
        error: error.response.data?.error || 'AI service error'
      })
    }

    return res.status(500).json({
      error: 'Failed to process request. Please check your settings and try again.'
    })
  }
}
