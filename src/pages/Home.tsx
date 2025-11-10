import { useState, useEffect } from 'react'
import { Search, Gift, MessageCircle, X, TrendingUp, Infinity, Coins, Bot, Eye, ArrowRight, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import cryptoAPI, { CryptoPrice } from '../services/api'
import InboxPanel from '../components/InboxPanel'
import newsAPI, { NewsItem } from '../services/newsApi'
import { PieChart, Pie, Cell, Tooltip as PieTooltip, ResponsiveContainer as PieResponsiveContainer, Legend } from 'recharts'

export default function Home() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [showBanner, setShowBanner] = useState(true)
  const [earnData] = useState({
    yesterdayEarnings: 0,
    earnAssets: 0,
    totalEarnings: 0,
  })
  const [featuredCoins, setFeaturedCoins] = useState<CryptoPrice[]>([])
  const [showInbox, setShowInbox] = useState(false)
  const unreadChats = 3
  const unreadNoti = 2
  const [news, setNews] = useState<NewsItem[]>([])
  const [binanceNews, setBinanceNews] = useState<NewsItem[]>([])
  const [okxNews, setOkxNews] = useState<NewsItem[]>([])
  const [bybitNews, setBybitNews] = useState<NewsItem[]>([])
  const [topExchanges, setTopExchanges] = useState<{ name: string; volume: number }[]>([])

  useEffect(() => {
    // 获取特色币种
    cryptoAPI.getMarketData().then((data) => {
      setFeaturedCoins(data.slice(0, 2))
    }).catch((error) => {
      console.error('Failed to load featured coins:', error)
      // 使用空数组作为后备
      setFeaturedCoins([])
    })
    // 获取热点新闻
    newsAPI.getHotNews().then((items) => {
      setNews(items)
    }).catch((e) => {
      console.error('Failed to load news:', e)
      setNews([])
    })
    // 三大平台热点
    Promise.all([
      newsAPI.getExchangeNews('binance'),
      newsAPI.getExchangeNews('okx'),
      newsAPI.getExchangeNews('bybit'),
      newsAPI.getTopExchanges(),
    ]).then(([b, o, y, tops]) => {
      setBinanceNews(b)
      setOkxNews(o)
      setBybitNews(y)
      setTopExchanges(tops)
    }).catch(() => {
      setBinanceNews([])
      setOkxNews([])
      setBybitNews([])
      setTopExchanges([])
    })
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/market?search=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleHotTrade = () => {
    navigate('/trade?pair=SOL/USDT')
  }

  return (
    <>
    <div className="pb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100">
        <div className="w-6 h-6 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-0.5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-1 h-1 bg-black rounded-sm" />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">交易所</span>
          <span className="text-xs">▼</span>
        </div>
        <div className="flex items-center gap-3">
          <Gift className="w-5 h-5 text-gray-600" />
          <button
            onClick={() => setShowInbox(true)}
            className="relative"
            title="消息/营销"
          >
            <MessageCircle className="w-5 h-5 text-gray-600" />
            {(unreadChats + unreadNoti) > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full min-w-4 h-4 px-1 flex items-center justify-center">
                {unreadChats + unreadNoti}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3 bg-white">
        <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="搜索币种"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <button
            type="button"
            onClick={handleHotTrade}
            className="flex items-center gap-1 ml-2 cursor-pointer hover:opacity-80"
          >
            <TrendingUp className="w-3 h-3 text-orange-500" />
            <span className="text-xs text-gray-500">SOL 热门交易</span>
          </button>
        </form>
      </div>

      {/* Promotional Banner */}
      {showBanner && (
        <div className="mx-4 mb-4 bg-gradient-to-r from-primary to-primary-dark rounded-xl p-4 relative overflow-hidden">
          <button
            onClick={() => setShowBanner(false)}
            className="absolute top-2 right-2 text-white/80 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="text-white">
            <h3 className="text-lg font-semibold mb-1">全天候智能交易, 轻松躺盈</h3>
            <p className="text-sm text-white/90 mb-3">
              一键开启智能交易, 赚取高达 17.74% 年化收益。
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs">天地网格</span>
                <div className="flex -space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-5 h-5 bg-white/20 rounded-full border border-white/30"
                    />
                  ))}
                </div>
                <span className="text-xs">97,533</span>
              </div>
            </div>
          </div>
          <div className="absolute right-4 top-4 opacity-20">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center">
              <Bot className="w-12 h-12 text-primary" />
            </div>
          </div>
        </div>
      )}

      {/* Feature Icons */}
      <div className="flex justify-around px-4 py-4 bg-white">
        {[
          { icon: Gift, label: '简单赚币', active: false, action: () => navigate('/assets') },
          { icon: Infinity, label: '链上赚币', active: true, action: () => navigate('/assets') },
          { icon: Coins, label: '借贷', active: false, action: () => navigate('/lending') },
          { icon: Bot, label: '策略交易', active: false, action: () => navigate('/strategy') },
        ].map((feature, index) => {
          const Icon = feature.icon
          return (
            <button
              key={index}
              onClick={feature.action}
              className="flex flex-col items-center cursor-pointer active:opacity-70"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  feature.active ? 'bg-primary/10' : 'bg-gray-100'
                }`}
              >
                <Icon className={`w-6 h-6 ${feature.active ? 'text-primary' : 'text-gray-600'}`} />
              </div>
              <span className="text-xs text-gray-600">{feature.label}</span>
              {feature.active && (
                <div className="w-8 h-0.5 bg-primary mt-1 rounded-full" />
              )}
            </button>
          )
        })}
      </div>

      {/* Earn Crypto Section */}
      <div
        className="mx-4 mt-4 bg-white rounded-xl p-4 cursor-pointer hover:bg-gray-50 active:bg-gray-100"
        onClick={() => navigate('/assets')}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold">赚币</h3>
          <ArrowRight className="w-4 h-4 text-gray-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">昨日收益</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold">{earnData.yesterdayEarnings.toFixed(2)} USD</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">赚币资产</span>
            <span className="text-base font-medium">{earnData.earnAssets.toFixed(2)} USD</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">总收益</span>
            <span className="text-base font-medium">{earnData.totalEarnings.toFixed(2)} USD</span>
          </div>
        </div>
      </div>

      {/* Featured Coins */}
      <div className="mx-4 mt-4 grid grid-cols-2 gap-3">
        {featuredCoins.map((coin) => (
          <div
            key={coin.id}
            className="bg-white rounded-xl p-4 flex items-center justify-between"
            onClick={() => navigate(`/market?coin=${coin.id}`)}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-sm">{coin.symbol.toUpperCase().slice(0, 1)}</span>
              </div>
              <div>
                <div className="font-medium">{coin.symbol.toUpperCase()}</div>
                {coin.symbol === 'doge' && (
                  <div className="text-xs text-primary">1% 年化</div>
                )}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-400" />
          </div>
        ))}
      </div>

      {/* 热点新闻 */}
      <div className="mx-4 mt-4 bg-white rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-base font-semibold">热点新闻</h3>
          <button
            onClick={() => window.open('https://news.google.com/search?q=crypto', '_blank', 'noopener,noreferrer')}
            className="text-xs text-gray-500 hover:text-primary"
          >
            更多
          </button>
        </div>
        {news.length === 0 ? (
          <div className="px-4 py-6 text-center text-gray-400 text-sm">暂无新闻</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {news.map((item) => (
              <button
                key={item.id}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 active:bg-gray-100"
                onClick={() => window.open(item.url, '_blank', 'noopener,noreferrer')}
                title={item.title}
              >
                <div className="flex items-start gap-2">
                  {item.tag && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full mt-0.5 ${
                      item.tag === '快讯' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {item.tag}
                    </span>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{item.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {item.source} · {item.time}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 三大平台热点：Binance / OKX / Bybit */}
      <div className="mx-4 mt-4 grid grid-cols-1 gap-3">
        {[
          { title: 'Binance 热点', data: binanceNews, link: 'https://www.binance.com/', tagClass: 'bg-yellow-100 text-yellow-700' },
          { title: 'OKX 热点', data: okxNews, link: 'https://www.okx.com/', tagClass: 'bg-black text-white' },
          { title: 'Bybit 热点', data: bybitNews, link: 'https://www.bybit.com/' , tagClass: 'bg-purple-100 text-purple-700'},
        ].map((blk) => (
          <div key={blk.title} className="bg-white rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-base font-semibold">{blk.title}</h3>
              <button
                onClick={() => window.open(blk.link, '_blank', 'noopener,noreferrer')}
                className="text-xs text-gray-500 hover:text-primary"
              >
                官网
              </button>
            </div>
            {blk.data.length === 0 ? (
              <div className="px-4 py-6 text-center text-gray-400 text-sm">暂无更新</div>
            ) : (
              <div className="divide-y divide-gray-100">
                {blk.data.map((item) => (
                  <button
                    key={item.id}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 active:bg-gray-100"
                    onClick={() => window.open(item.url, '_blank', 'noopener,noreferrer')}
                  >
                    <div className="flex items-start gap-2">
                      {item.tag && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full mt-0.5 ${blk.tagClass}`}>
                          {item.tag}
                        </span>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{item.title}</div>
                        <div className="text-xs text-gray-400 mt-0.5">
                          {item.source} · {item.time}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 全国 Top10 交易所占比（扇形图） */}
      <div className="mx-4 mt-4 bg-white rounded-xl">
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-base font-semibold">全国 Top10 交易所占比</h3>
          <span className="text-xs text-gray-400">数据为模拟占比</span>
        </div>
        <div className="h-64 px-4 py-2">
          {topExchanges.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-400 text-sm">加载中...</div>
          ) : (
            <PieResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topExchanges}
                  dataKey="volume"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  labelLine={false}
                  label={(entry: any) => `${entry.name} ${entry.volume}%`}
                >
                  {topExchanges.map((entry, index) => {
                    const COLORS = ['#00D9A5','#10B981','#3B82F6','#F59E0B','#EF4444','#8B5CF6','#06B6D4','#84CC16','#F472B6','#9CA3AF']
                    return <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  })}
                </Pie>
                <PieTooltip formatter={(value: any, name: any) => [`${value}%`, '占比']} />
                <Legend verticalAlign="bottom" height={24} />
              </PieChart>
            </PieResponsiveContainer>
          )}
        </div>
      </div>
    </div>
    <InboxPanel open={showInbox} onClose={() => setShowInbox(false)} />
    </>
  )
}

