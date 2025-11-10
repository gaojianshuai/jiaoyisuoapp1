import { ArrowLeft, Bell } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Notifications() {
  const navigate = useNavigate()

  const notifications = [
    { id: 'n1', title: '新手限时福利', content: '充币即送 10 USDT 体验金', time: '12:20', unread: true },
    { id: 'n2', title: '合约费率更新', content: 'BTC 永续资金费率 -0.0123%', time: '09:15', unread: true },
    { id: 'n3', title: '系统维护公告', content: '本周五 02:00-03:00 例行维护', time: '昨天', unread: false },
  ]

  return (
    <div className="pb-4">
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h2 className="text-lg font-semibold flex-1">营销通知</h2>
      </div>

      <div className="divide-y divide-gray-100">
        {notifications.map((n) => (
          <div key={n.id} className="px-4 py-3 flex items-start gap-3 bg-white">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
              <Bell className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">{n.title}</span>
                <span className="text-xs text-gray-400">{n.time}</span>
              </div>
              <div className="text-xs text-gray-500 mt-0.5">{n.content}</div>
              {n.unread && (
                <span className="inline-block mt-1 text-[10px] text-primary">未读</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


