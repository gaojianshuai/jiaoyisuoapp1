import axios from 'axios'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

class AIService {
  private apiKey: string = ''
  private baseURL: string = 'https://api.deepseek.com/v1'
  private conversationHistory: ChatMessage[] = []

  // 设置 API Key（从环境变量或用户输入）
  setApiKey(key: string) {
    this.apiKey = key
    // 保存到 localStorage
    if (key) {
      localStorage.setItem('deepseek_api_key', key)
    } else {
      localStorage.removeItem('deepseek_api_key')
    }
  }

  // 获取 API Key
  getApiKey(): string {
    if (!this.apiKey) {
      this.apiKey = localStorage.getItem('deepseek_api_key') || ''
    }
    return this.apiKey
  }

  // 发送消息到 DeepSeek API
  async sendMessage(message: string): Promise<string> {
    const apiKey = this.getApiKey()
    
    if (!apiKey) {
      throw new Error('请先设置 DeepSeek API Key')
    }

    // 添加用户消息到历史记录
    this.conversationHistory.push({
      role: 'user',
      content: message,
      timestamp: Date.now(),
    })

    try {
      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: 'deepseek-chat',
          messages: this.conversationHistory.map((msg) => ({
            role: msg.role,
            content: msg.content,
          })),
          temperature: 0.7,
          max_tokens: 2000,
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000, // 30秒超时
        }
      )

      const assistantMessage = response.data.choices[0]?.message?.content || '抱歉，我无法理解您的问题。'
      
      // 添加助手回复到历史记录
      this.conversationHistory.push({
        role: 'assistant',
        content: assistantMessage,
        timestamp: Date.now(),
      })

      return assistantMessage
    } catch (error: any) {
      console.error('AI API Error:', error)
      
      // 处理错误
      if (error.response?.status === 401) {
        throw new Error('API Key 无效，请检查您的密钥')
      } else if (error.response?.status === 429) {
        throw new Error('请求过于频繁，请稍后再试')
      } else if (error.code === 'ECONNABORTED') {
        throw new Error('请求超时，请检查网络连接')
      } else {
        throw new Error(error.response?.data?.error?.message || 'AI 服务暂时不可用，请稍后再试')
      }
    }
  }

  // 清空对话历史
  clearHistory() {
    this.conversationHistory = []
  }

  // 获取对话历史
  getHistory(): ChatMessage[] {
    return [...this.conversationHistory]
  }

  // 设置对话历史
  setHistory(history: ChatMessage[]) {
    this.conversationHistory = history
  }

  // 模拟模式（当没有 API Key 时使用）
  async sendMessageMock(message: string): Promise<string> {
    // 模拟延迟
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // 简单的关键词匹配回复
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes('价格') || lowerMessage.includes('行情')) {
      return '您可以在"市场"页面查看实时加密货币价格。目前支持查看现货、合约和期权市场的价格数据。'
    } else if (lowerMessage.includes('交易') || lowerMessage.includes('买卖')) {
      return '您可以在"交易"页面进行买入和卖出操作。支持市价和限价委托，还可以设置止盈止损。'
    } else if (lowerMessage.includes('充币') || lowerMessage.includes('充值')) {
      return '您可以在"资产"页面点击"链上充币"或"充币"按钮，选择币种和网络后获取充值地址。'
    } else if (lowerMessage.includes('提币') || lowerMessage.includes('提现')) {
      return '您可以在"资产"页面点击"提币"按钮，输入提币地址和金额即可提币。'
    } else if (lowerMessage.includes('c2c') || lowerMessage.includes('买币')) {
      return '您可以在"资产"页面点击"C2C 买币"，选择币种和金额后，选择合适的商家进行购买。'
    } else if (lowerMessage.includes('合约') || lowerMessage.includes('杠杆')) {
      return '合约交易支持多种杠杆倍数（10x、20x、50x、100x），您可以在"市场"页面的"合约"标签查看合约市场。'
    } else if (lowerMessage.includes('期权')) {
      return '期权交易支持看涨和看跌期权，您可以在"市场"页面的"期权"标签查看期权市场。'
    } else if (lowerMessage.includes('资产') || lowerMessage.includes('余额')) {
      return '您可以在"资产"页面查看您的总资产、账户分布和持有的加密货币。'
    } else if (lowerMessage.includes('帮助') || lowerMessage.includes('怎么')) {
      return '我是您的 AI 助手，可以帮您解答关于交易所的各种问题。您可以问我关于价格、交易、充提币、C2C 交易等问题。'
    } else {
      return '感谢您的提问。我是您的 AI 助手，可以帮您解答关于交易所的问题。您可以问我关于价格行情、交易操作、资产管理等方面的问题。如需使用完整 AI 功能，请设置 DeepSeek API Key。'
    }
  }
}

export default new AIService()
export type { ChatMessage }

