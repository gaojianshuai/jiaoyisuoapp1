import { X, MessageCircle, Bell } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

interface InboxPanelProps {
  open: boolean
  onClose: () => void
}

interface ChatPreview {
  id: string
  user: string
  lastMessage: string
  time: string
  unread: number
}

interface NotificationItem {
  id: string
  title: string
  content: string
  time: string
  unread: boolean
}

export default function InboxPanel({ open, onClose }: InboxPanelProps) {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'messages' | 'notifications'>('messages')

  if (!open) return null

  const chats: ChatPreview[] = [
    { id: 'u1', user: 'OTC商家-小王', lastMessage: '已收到您的付款，稍后放币。', time: '14:08', unread: 2 },
    { id: 'u2', user: '币友-阿东', lastMessage: 'BTC 现价如何？', time: '昨天', unread: 0 },
    { id: 'u3', user: '客服小优', lastMessage: '本次问题是否已解决？', time: '周一', unread: 1 },
  ]

  const notifications: NotificationItem[] = [
    { id: 'n1', title: '新手限时福利', content: '充币即送 10 USDT 体验金', time: '12:20', unread: true },
    { id: 'n2', title: '合约费率更新', content: 'BTC 永续资金费率 -0.0123%', time: '09:15', unread: true },
    { id: 'n3', title: '系统维护公告', content: '本周五 02:00-03:00 例行维护', time: '昨天', unread: false },
  ]

  const unreadChats = chats.reduce((s, c) => s + (c.unread || 0), 0)
  const unreadNoti = notifications.filter(n => n.unread).length

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div
        className="absolute right-0 top-0 bottom-0 bg-white w-[90%] max-w-sm shadow-xl flex flex-col"
        style={{ maxWidth: '428px', marginLeft: 'auto' }}
      >
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTab('messages')}
              className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                tab === 'messages' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              消息 {unreadChats > 0 ? `(${unreadChats})` : ''}
            </button>
            <button
              onClick={() => setTab('notifications')}
              className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                tab === 'notifications' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              营销 {unreadNoti > 0 ? `(${unreadNoti})` : ''}
            </button>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {tab === 'messages' ? (
            <div className="divide-y divide-gray-100">
              {chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    onClose()
                    navigate(`/messages?user=${encodeURIComponent(chat.user)}`)
                  }}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 text-left"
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
                </button>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {notifications.map((n) => (
                <div key={n.id} className="px-4 py-3 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                    <Bell className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{n.title}</span>
                      <span className="text-xs text-gray-400">{n.time}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{n.content}</div>
                    {n.unread && <span className="inline-block mt-1 text-[10px] text-primary">未读</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-3 border-t border-gray-100 flex items-center gap-2">
          <button
            onClick={() => {
              onClose()
              navigate('/messages')
            }}
            className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium"
          >
            全部消息
          </button>
          <button
            onClick={() => {
              onClose()
              navigate('/notifications')
            }}
            className="flex-1 py-2 bg-primary text-white rounded-lg text-sm font-medium"
          >
            全部营销
          </button>
        </div>
      </div>
    </div>
  )
}

