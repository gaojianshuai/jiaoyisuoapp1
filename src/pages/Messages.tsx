import { ArrowLeft, MessageCircle } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'

export default function Messages() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const targetUser = searchParams.get('user') || ''

  const chats = [
    { id: 'u1', user: 'OTC商家-小王', lastMessage: '已收到您的付款，稍后放币。', time: '14:08', unread: 2 },
    { id: 'u2', user: '币友-阿东', lastMessage: 'BTC 现价如何？', time: '昨天', unread: 0 },
    { id: 'u3', user: '客服小优', lastMessage: '本次问题是否已解决？', time: '周一', unread: 1 },
  ]

  return (
    <div className="pb-4">
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-lg font-semibold flex-1">消息</h2>
      </div>
      <div className="divide-y divide-gray-100">
        {chats.map((chat) => {
          const highlight = targetUser && chat.user === targetUser
          return (
            <div
              key={chat.id}
              className={`px-4 py-3 flex items-center gap-3 ${highlight ? 'bg-primary/5' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm truncate">{chat.user}</span>
                  <span className="text-xs text-gray-400">{chat.time}</span>
                </div>
                <div className="text-xs text-gray-500 truncate">{chat.lastMessage}</div>
              </div>
              {chat.unread > 0 && (
                <span className="ml-2 text-xs bg-red-500 text-white rounded-full px-2 py-0.5">
                  {chat.unread}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}


