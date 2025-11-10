export interface NewsItem {
  id: string
  title: string
  source: string
  time: string
  url: string
  tag?: string
}

class NewsAPI {
  async getHotNews(): Promise<NewsItem[]> {
    // 模拟请求，真实环境可替换为第三方资讯接口
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'n-1',
            title: '比特币突破 105,000 美元，创阶段新高',
            source: 'CoinDesk',
            time: '10 分钟前',
            url: 'https://www.coindesk.com/',
            tag: '快讯',
          },
          {
            id: 'n-2',
            title: '以太坊 Dencun 升级社区讨论要点汇总',
            source: 'The Block',
            time: '25 分钟前',
            url: 'https://www.theblock.co/',
            tag: '深度',
          },
          {
            id: 'n-3',
            title: '某头部交易所宣布上架新 L2 代币，24h 涨幅 36%',
            source: 'BlockBeats',
            time: '1 小时前',
            url: 'https://www.theblockbeats.info/',
          },
          {
            id: 'n-4',
            title: '美国 ETF 净流入连续 7 日为正，机构关注度提升',
            source: 'Bloomberg Crypto',
            time: '2 小时前',
            url: 'https://www.bloomberg.com/crypto',
          },
        ])
      }, 400)
    })
  }

  async getExchangeNews(exchange: 'binance' | 'okx' | 'bybit'): Promise<NewsItem[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const now = new Date()
        const timeAgo = (mins: number) =>
          `${mins < 60 ? `${mins} 分钟前` : `${Math.floor(mins / 60)} 小时前`}`
        const base: Record<string, NewsItem[]> = {
          binance: [
            {
              id: 'b-1',
              title: 'Binance 上线新 Launchpool 项目，支持质押 BNB',
              source: 'Binance Blog',
              time: timeAgo(12),
              url: 'https://www.binance.com/en/blog',
              tag: '活动',
            },
            {
              id: 'b-2',
              title: 'Binance 研究院发布 L2 行业深度报告',
              source: 'Binance Research',
              time: timeAgo(45),
              url: 'https://research.binance.com/',
            },
          ],
          okx: [
            {
              id: 'o-1',
              title: 'OKX Jumpstart 公告：新项目认购规则发布',
              source: 'OKX News',
              time: timeAgo(25),
              url: 'https://www.okx.com/help',
              tag: '公告',
            },
            {
              id: 'o-2',
              title: 'OKX Web3 钱包联合空投教程合集',
              source: 'OKX Web3',
              time: timeAgo(70),
              url: 'https://www.okx.com/web3',
            },
          ],
          bybit: [
            {
              id: 'y-1',
              title: 'Bybit 公布新合约交易竞赛，百万奖池等你来战',
              source: 'Bybit Blog',
              time: timeAgo(18),
              url: 'https://blog.bybit.com/',
              tag: '活动',
            },
            {
              id: 'y-2',
              title: 'Bybit 学院：期权交易入门到进阶',
              source: 'Bybit Learn',
              time: timeAgo(90),
              url: 'https://learn.bybit.com/',
            },
          ],
        }
        resolve(base[exchange])
      }, 400)
    })
  }

  async getTopExchanges(): Promise<{ name: string; volume: number }[]> {
    // 模拟 Top10 交易所现货/合约综合占比（百分比和）
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { name: 'Binance', volume: 28 },
          { name: 'OKX', volume: 18 },
          { name: 'Bybit', volume: 15 },
          { name: 'Coinbase', volume: 10 },
          { name: 'HTX', volume: 7 },
          { name: 'Kraken', volume: 6 },
          { name: 'Bitget', volume: 6 },
          { name: 'KuCoin', volume: 5 },
          { name: 'Gate', volume: 3 },
          { name: 'Gemini', volume: 2 },
        ])
      }, 400)
    })
  }

  async getWeb3Feed(): Promise<Web3FeedItem[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'feed-1',
            user: {
              name: 'DeFi Max',
              avatar: '🦄',
              role: 'DeFi 研究员',
            },
            content:
              '刚试用了 LayerZero 新的跨链桥，Gas 便宜不少。通过了官方任务还拿到一枚 POAP，推荐大家尽早完成~',
            media: [],
            likes: 234,
            comments: 56,
            time: '5 分钟前',
            tags: ['跨链桥', 'LayerZero'],
            link: 'https://layerzero.network/',
          },
          {
            id: 'feed-2',
            user: {
              name: 'NFT Alice',
              avatar: '🎨',
              role: 'NFT 收藏家',
            },
            content:
              'Azuki 新系列上线，主打日系像素风格。地板价 0.12 ETH，官方 Discord 在这里 👉',
            media: [],
            likes: 189,
            comments: 31,
            time: '12 分钟前',
            tags: ['NFT', 'Azuki'],
            link: 'https://discord.gg/azuki',
          },
          {
            id: 'feed-3',
            user: {
              name: 'Web3 钱包侠',
              avatar: '🛡️',
              role: '安全达人',
            },
            content:
              '提醒：最近有伪装成 zkSync 空投的网站，千万不要连接钱包。真正的任务通道请认准官方推特置顶！',
            media: [],
            likes: 420,
            comments: 87,
            time: '25 分钟前',
            tags: ['安全提醒', '空投'],
            link: 'https://twitter.com/zksync',
          },
          {
            id: 'feed-4',
            user: {
              name: 'On-chain Analyst',
              avatar: '📊',
              role: '链上分析师',
            },
            content:
              '今天 GameFi 板块热度明显提升，STEPN 日活回到 12 万。链上活跃地址增幅 18%，可能是市场情绪回暖的信号。',
            media: [],
            likes: 96,
            comments: 12,
            time: '40 分钟前',
            tags: ['行情观察', 'GameFi'],
          },
        ])
      }, 500)
    })
  }
}

const newsAPI = new NewsAPI()
export default newsAPI
export interface Web3FeedItem {
  id: string
  user: {
    name: string
    avatar: string
    role: string
  }
  content: string
  media?: string[]
  likes: number
  comments: number
  time: string
  tags?: string[]
  link?: string
}


