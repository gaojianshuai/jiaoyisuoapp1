import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Send, Settings, Trash2, Key, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import aiService, { ChatMessage } from '../services/aiService'

export default function AIAssistant() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [showApiKeyInput, setShowApiKeyInput] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // 加载保存的 API Key
    const savedKey = aiService.getApiKey()
    setApiKey(savedKey)
    
    // 加载对话历史
    const history = aiService.getHistory()
    if (history.length > 0) {
      setMessages(history)
    } else {
      // 显示欢迎消息
      setMessages([
        {
          role: 'assistant',
          content: '您好！我是您的 AI 智能助手，可以帮您解答关于加密货币交易所的各种问题。\n\n您可以问我：\n• 价格行情\n• 交易操作\n• 充提币流程\n• C2C 交易\n• 合约和期权\n• 资产管理\n\n如需使用完整 AI 功能，请在设置中配置 DeepSeek API Key。',
          timestamp: Date.now(),
        },
      ])
    }
  }, [])

  useEffect(() => {
    // 自动滚动到底部
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSend = async () => {
    if (!inputMessage.trim() || loading) return

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputMessage.trim(),
      timestamp: Date.now(),
    }

    // 添加用户消息
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInputMessage('')
    setLoading(true)

    try {
      const hasApiKey = aiService.getApiKey()
      let response: string

      if (hasApiKey) {
        // 使用真实 API
        response = await aiService.sendMessage(userMessage.content)
      } else {
        // 使用模拟模式
        response = await aiService.sendMessageMock(userMessage.content)
      }

      // 添加助手回复
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
      }

      setMessages([...newMessages, assistantMessage])
      
      // 更新服务中的历史记录
      aiService.setHistory([...newMessages, assistantMessage])
    } catch (error: any) {
      // 显示错误消息
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: `❌ 错误：${error.message}`,
        timestamp: Date.now(),
      }
      setMessages([...newMessages, errorMessage])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleClearHistory = () => {
    if (confirm('确定要清空对话历史吗？')) {
      aiService.clearHistory()
      setMessages([
        {
          role: 'assistant',
          content: '对话历史已清空。有什么可以帮您的吗？',
          timestamp: Date.now(),
        },
      ])
    }
  }

  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      aiService.setApiKey(apiKey.trim())
      setShowApiKeyInput(false)
      alert('API Key 已保存！')
    } else {
      alert('请输入有效的 API Key')
    }
  }

  const handleRemoveApiKey = () => {
    if (confirm('确定要删除 API Key 吗？')) {
      aiService.setApiKey('')
      setApiKey('')
      setShowApiKeyInput(false)
      alert('API Key 已删除')
    }
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h2 className="text-lg font-semibold">AI 智能助手</h2>
            <p className="text-xs text-gray-500">
              {aiService.getApiKey() ? 'DeepSeek AI' : '模拟模式'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold">设置</h3>
            <button
              onClick={() => setShowSettings(false)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {!showApiKeyInput ? (
            <div className="space-y-2">
              {aiService.getApiKey() ? (
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <Key className="w-4 h-4 text-gray-500" />
                    <span className="text-xs text-gray-600">API Key 已配置</span>
                  </div>
                  <button
                    onClick={handleRemoveApiKey}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    删除
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowApiKeyInput(true)}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-primary/10 text-primary rounded-lg text-sm"
                >
                  <Key className="w-4 h-4" />
                  配置 DeepSeek API Key
                </button>
              )}
              
              <button
                onClick={handleClearHistory}
                className="w-full flex items-center justify-center gap-2 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm"
              >
                <Trash2 className="w-4 h-4" />
                清空对话历史
              </button>
              
              <p className="text-xs text-gray-500 mt-2">
                获取 API Key: <a href="https://platform.deepseek.com/api_keys" target="_blank" rel="noopener noreferrer" className="text-primary underline">deepseek.com</a>
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <input
                type="password"
                placeholder="输入 DeepSeek API Key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSaveApiKey}
                  className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium"
                >
                  保存
                </button>
                <button
                  onClick={() => {
                    setShowApiKeyInput(false)
                    setApiKey(aiService.getApiKey())
                  }}
                  className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm"
                >
                  取消
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-800 border border-gray-200'
              }`}
            >
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {message.content}
              </div>
              <div
                className={`text-xs mt-2 ${
                  message.role === 'user' ? 'text-white/70' : 'text-gray-400'
                }`}
              >
                {formatTime(message.timestamp)}
              </div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl px-4 py-3 border border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            placeholder="输入您的问题..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            className="flex-1 px-4 py-2 bg-gray-100 rounded-full outline-none text-sm"
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={!inputMessage.trim() || loading}
            className={`p-2 rounded-full ${
              inputMessage.trim() && !loading
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        {!aiService.getApiKey() && (
          <p className="text-xs text-gray-400 mt-2 text-center">
            当前为模拟模式，配置 API Key 可使用完整 AI 功能
          </p>
        )}
      </div>
    </div>
  )
}

