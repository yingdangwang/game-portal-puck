import type { Config } from '@puckeditor/core'
import { Gamepad2 } from 'lucide-react'
import { AnnouncementBar, type AnnouncementBarProps } from '../blocks/AnnouncementBar'
import { GameReviewSection, type GameReviewSectionProps } from '../blocks/GameReviewSection'
import { HeroCarousel, type HeroCarouselProps } from '../blocks/HeroCarousel'
import { MiniGameGrid, type MiniGameGridProps } from '../blocks/MiniGameGrid'
import { NewsFeedSection, type NewsFeedSectionProps } from '../blocks/NewsFeedSection'
import { SplitBannerSection, type SplitBannerSectionProps } from '../blocks/SplitBannerSection'
import { VideoTrailerSection, type VideoTrailerSectionProps } from '../blocks/VideoTrailerSection'
import {
  aspectRatioField,
  bannerAspectRatioField,
  columnsField,
  compactColumnsField,
  createImageField,
  radiusField,
  toneField,
  type ToneId,
} from '../fields/commonFields'

export interface PortalRootProps {
  siteName: string
  navLinksText: string
  footerNote: string
  pageTone: ToneId
  maxWidth: '1120px' | '1280px' | '1440px'
}

export type PortalComponents = {
  AnnouncementBar: AnnouncementBarProps
  HeroCarousel: HeroCarouselProps
  MiniGameGrid: MiniGameGridProps
  GameReviewSection: GameReviewSectionProps
  NewsFeedSection: NewsFeedSectionProps
  VideoTrailerSection: VideoTrailerSectionProps
  SplitBannerSection: SplitBannerSectionProps
}

export const puckConfig: Config<PortalComponents, PortalRootProps> = {
  categories: {
    spotlight: {
      title: '焦点展示',
      components: ['AnnouncementBar', 'HeroCarousel', 'SplitBannerSection'],
    },
    games: {
      title: '游戏与评测',
      components: ['MiniGameGrid', 'GameReviewSection'],
    },
    content: {
      title: '内容与视频',
      components: ['NewsFeedSection', 'VideoTrailerSection'],
    },
  },
  root: {
    label: '页面全局设置',
    fields: {
      siteName: { type: 'text', label: '站点名称' },
      navLinksText: {
        type: 'text',
        label: '导航栏菜单（用逗号分隔）',
      },
      footerNote: { type: 'text', label: '页脚版权文字' },
      pageTone: toneField,
      maxWidth: {
        type: 'select',
        label: '内容区最大宽度',
        options: [
          { label: '紧凑杂志 (1120px)', value: '1120px' },
          { label: '标准桌面 (1280px)', value: '1280px' },
          { label: '宽屏门户 (1440px)', value: '1440px' },
        ],
      },
    },
    defaultProps: {
      siteName: '游匣门户',
      navLinksText: '首页推荐,小游戏库,网游评测,新游预告,攻略资讯',
      footerNote: '游匣门户 · 由 @puckeditor/core 模块化装修引擎驱动（MIT 开源）',
      pageTone: 'editorial-light',
      maxWidth: '1280px',
    },
    render: ({ children, siteName, navLinksText, footerNote, pageTone, maxWidth }) => {
      const links = (navLinksText || '')
        .split(/[，,]/)
        .map((s) => s.trim())
        .filter(Boolean)

      return (
        <div className="gp-shell" data-tone={pageTone || 'editorial-light'}>
          <header className="gp-site-header">
            <div className="gp-site-header-inner" style={{ maxWidth }}>
              <a
                href="#top"
                className="gp-brand"
                onClick={(e) => e.preventDefault()}
              >
                <span className="gp-brand-mark">
                  <Gamepad2 size={18} />
                </span>
                <span>{siteName || '游匣门户'}</span>
              </a>
              <nav className="gp-nav" aria-label="主导航">
                {links.map((label, idx) => (
                  <a
                    key={`${label}-${idx}`}
                    href={`#nav-${idx}`}
                    className="gp-nav-link"
                    onClick={(e) => e.preventDefault()}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          </header>

          <main className="gp-site-main" style={{ maxWidth }}>
            {children}
          </main>

          <footer className="gp-site-footer">
            <div className="gp-site-footer-inner" style={{ maxWidth }}>
              <span>{footerNote}</span>
              <span>支持拖拽排序 · 实时多端预览 · JSON 导入导出</span>
            </div>
          </footer>
        </div>
      )
    },
  },
  components: {
    AnnouncementBar: {
      label: '公告条',
      fields: {
        noticeType: {
          type: 'select',
          label: '公告类型',
          options: [
            { label: '热门活动', value: 'event' },
            { label: '维护通知', value: 'maintenance' },
            { label: '重磅更新', value: 'update' },
            { label: '福利领取', value: 'gift' },
          ],
        },
        badgeText: { type: 'text', label: '徽章标签' },
        message: { type: 'textarea', label: '公告内容' },
        actionLabel: { type: 'text', label: '按钮文案' },
        actionHref: { type: 'text', label: '跳转链接' },
        density: {
          type: 'radio',
          label: '高度密度',
          options: [
            { label: '紧凑', value: 'compact' },
            { label: '标准', value: 'standard' },
          ],
        },
        radius: radiusField,
        tone: toneField,
      },
      defaultProps: {
        noticeType: 'event',
        badgeText: '冬季盛典',
        message: '全新机甲资料片《钢铁苍穹 2.0》公测开启，登录即领限定涂装与 30 连抽补给箱。',
        actionLabel: '查看详情',
        actionHref: '#',
        density: 'standard',
        radius: 14,
        tone: 'editorial-light',
      },
      render: (props) => <AnnouncementBar {...props} />,
    },

    HeroCarousel: {
      label: '大图轮播海报',
      fields: {
        slides: {
          type: 'array',
          label: '轮播海报列表',
          getItemSummary: (item, idx) => item.title || `海报 #${(idx ?? 0) + 1}`,
          defaultItemProps: {
            title: '新游重磅登场',
            subtitle: '在此填写海报简介与核心卖点文案',
            tag: '焦点推荐',
            ctaLabel: '立即体验',
            ctaHref: '#',
            coverImage: 'assets/hero-mech.jpg',
          },
          arrayFields: {
            title: { type: 'text', label: '主标题' },
            subtitle: { type: 'textarea', label: '副标题简介' },
            tag: { type: 'text', label: '角标标签' },
            ctaLabel: { type: 'text', label: '按钮文案' },
            ctaHref: { type: 'text', label: '跳转链接' },
            coverImage: createImageField('海报封面图'),
          },
        },
        aspectRatio: bannerAspectRatioField,
        autoPlay: {
          type: 'radio',
          label: '自动轮播',
          options: [
            { label: '开启', value: 'yes' },
            { label: '关闭', value: 'no' },
          ],
        },
        radius: radiusField,
        tone: toneField,
      },
      defaultProps: {
        aspectRatio: '16:9',
        autoPlay: 'yes',
        radius: 14,
        tone: 'editorial-light',
        slides: [
          {
            title: '钢铁苍穹：赤土防线',
            subtitle: '重装机甲小队突击峡谷要塞，全动态破坏地形与三人协同突围现已同步上线。',
            tag: '编辑首推 · 动作 RPG',
            ctaLabel: '进入专题页',
            ctaHref: '#',
            coverImage: 'assets/hero-mech.jpg',
          },
          {
            title: '云巅问剑录',
            subtitle: '百里水墨群峰自由御风，无职业束缚的兵器切换体系带来全新的东方幻想开放世界。',
            tag: '年度资料片 · MMO',
            ctaLabel: '立即预约',
            ctaHref: '#',
            coverImage: 'assets/hero-fantasy.jpg',
          },
        ],
      },
      render: (props) => <HeroCarousel {...props} />,
    },

    MiniGameGrid: {
      label: '小游戏卡片墙',
      fields: {
        title: { type: 'text', label: '模块标题' },
        subtitle: { type: 'text', label: '模块副标题' },
        columns: columnsField,
        aspectRatio: aspectRatioField,
        radius: radiusField,
        tone: toneField,
        games: {
          type: 'array',
          label: '游戏条目（可增删/排序）',
          getItemSummary: (item, idx) => item.name || `游戏 #${(idx ?? 0) + 1}`,
          defaultItemProps: {
            name: '新小游戏',
            genre: '休闲冒险',
            rating: '9.0',
            playersText: '12万在玩',
            badge: '新作',
            summary: '点击即玩，三分钟一局的爽快体验。',
            coverImage: 'assets/game-racer.jpg',
            playUrl: '#',
          },
          arrayFields: {
            name: { type: 'text', label: '游戏名称' },
            genre: { type: 'text', label: '类型标签' },
            rating: { type: 'text', label: '评分' },
            playersText: { type: 'text', label: '热度文案' },
            badge: { type: 'text', label: '左上角标' },
            summary: { type: 'textarea', label: '一句话简介' },
            playUrl: { type: 'text', label: '开玩链接' },
            coverImage: createImageField('封面图'),
          },
        },
      },
      defaultProps: {
        title: '即开即玩 · 热门小游戏墙',
        subtitle: '精选无需下载的轻量佳作，右侧可自由切换 2/3/4/5 列与 16:9 / 3:4 封面比例',
        columns: 4,
        aspectRatio: '3:4',
        radius: 14,
        tone: 'editorial-light',
        games: [
          {
            name: '赤沙狂飙',
            genre: '街机竞速',
            rating: '9.2',
            playersText: '28.4万在玩',
            badge: '飙升榜 #1',
            summary: '漂移过弯攒满氮气，穿越红岩峡谷的复古拉力赛。',
            coverImage: 'assets/game-racer.jpg',
            playUrl: '#',
          },
          {
            name: '翡翠王座',
            genre: '策略战棋',
            rating: '9.4',
            playersText: '16.8万在玩',
            badge: '编辑推荐',
            summary: '林地伏击与高地守卫并重，每一步棋局都充满变数。',
            coverImage: 'assets/game-tactics.jpg',
            playUrl: '#',
          },
          {
            name: '余烬地窟',
            genre: '肉鸽地牢',
            rating: '8.9',
            playersText: '21.0万在玩',
            badge: '新赛季',
            summary: '提灯深入青铜遗迹，自由组合百余种符文与武器流派。',
            coverImage: 'assets/game-dungeon.jpg',
            playUrl: '#',
          },
          {
            name: '风车海湾',
            genre: '海岛模拟',
            rating: '9.1',
            playersText: '19.3万在玩',
            badge: '治愈解压',
            summary: '规划风车与帆船航线，打造一座阳光充沛的地中海港口。',
            coverImage: 'assets/game-isle.jpg',
            playUrl: '#',
          },
        ],
      },
      render: (props) => <MiniGameGrid {...props} />,
    },

    GameReviewSection: {
      label: '网游深度评测卡',
      fields: {
        title: { type: 'text', label: '模块标题' },
        subtitle: { type: 'text', label: '模块副标题' },
        layout: {
          type: 'radio',
          label: '排版样式',
          options: [
            { label: '杂志横排', value: 'magazine' },
            { label: '多列卡片', value: 'grid' },
          ],
        },
        columns: compactColumnsField,
        aspectRatio: aspectRatioField,
        radius: radiusField,
        tone: toneField,
        reviews: {
          type: 'array',
          label: '评测条目',
          getItemSummary: (item, idx) =>
            item.gameTitle ? `${item.gameTitle}（${item.score}）` : `评测 #${(idx ?? 0) + 1}`,
          defaultItemProps: {
            gameTitle: '新网游深度评测',
            score: '8.8',
            platform: 'PC / 移动端',
            verdict: '填写编辑部对该作品核心玩法与长线体验的总结评语。',
            pros: '美术风格统一，核心战斗循环扎实。',
            cons: '后期资源产出节奏略显紧绷。',
            reviewer: '特约评测组',
            coverImage: 'assets/hero-fantasy.jpg',
          },
          arrayFields: {
            gameTitle: { type: 'text', label: '游戏名称' },
            score: { type: 'text', label: '综合评分（0-10）' },
            platform: { type: 'text', label: '平台标签' },
            reviewer: { type: 'text', label: '评测作者' },
            verdict: { type: 'textarea', label: '核心总评' },
            pros: { type: 'textarea', label: '亮点优势' },
            cons: { type: 'textarea', label: '待改进' },
            coverImage: createImageField('评测封面图'),
          },
        },
      },
      defaultProps: {
        title: '游匣深度评测局',
        subtitle: '编辑部实测 60+ 小时，拆解画面、战斗手感与长期养成曲线',
        layout: 'magazine',
        columns: 2,
        aspectRatio: '16:9',
        radius: 14,
        tone: 'obsidian-dark',
        reviews: [
          {
            gameTitle: '云巅问剑录 · 2.4 资料片深度评析',
            score: '9.1',
            platform: 'PC / 跨端互通',
            verdict:
              '轻功探索与山河画卷融合得极为自然，新版三人秘境大幅降低了日常肝度，令老玩家与回流新人都能在周末轻松体验完整剧情与团本乐趣。',
            pros: '美术表现与环境光影顶级；兵器自由切换流派丰富；社交氛围友好。',
            cons: '高帧率下大城主干道偶有加载卡顿；新手引导前两章略慢。',
            reviewer: '林川',
            coverImage: 'assets/hero-fantasy.jpg',
          },
          {
            gameTitle: '钢铁苍穹：赤土防线 正式版评测',
            score: '8.7',
            platform: 'PC / 主机',
            verdict:
              '每一次肩炮齐射的后坐力与甲片飞溅都极具重量感，峡谷动态掩体系统让团队推进颇具战术张力，是近年少有的硬派机甲合作佳作。',
            pros: '机甲打击反馈扎实；自定义涂装与模块化挂载自由度极高。',
            cons: '部分支线据点结构重复；单人模式 AI 队友指挥选项偏少。',
            reviewer: '阿泽',
            coverImage: 'assets/hero-mech.jpg',
          },
        ],
      },
      render: (props) => <GameReviewSection {...props} />,
    },

    NewsFeedSection: {
      label: '图文资讯流',
      fields: {
        title: { type: 'text', label: '模块标题' },
        subtitle: { type: 'text', label: '模块副标题' },
        layout: {
          type: 'radio',
          label: '排版样式',
          options: [
            { label: '头条 + 列表', value: 'featured' },
            { label: '多列图文网格', value: 'grid' },
          ],
        },
        columns: compactColumnsField,
        aspectRatio: aspectRatioField,
        radius: radiusField,
        tone: toneField,
        articles: {
          type: 'array',
          label: '资讯条目',
          getItemSummary: (item, idx) => item.title || `资讯 #${(idx ?? 0) + 1}`,
          defaultItemProps: {
            title: '新资讯标题',
            category: '版本速递',
            publishedAt: '今天',
            author: '游匣编辑部',
            excerpt: '在此填写资讯摘要与核心看点。',
            coverImage: 'assets/game-isle.jpg',
          },
          arrayFields: {
            title: { type: 'text', label: '标题' },
            category: { type: 'text', label: '栏目分类' },
            publishedAt: { type: 'text', label: '发布时间' },
            author: { type: 'text', label: '作者' },
            excerpt: { type: 'textarea', label: '摘要导语' },
            coverImage: createImageField('配图封面'),
          },
        },
      },
      defaultProps: {
        title: '图文资讯与专题观察',
        subtitle: '追踪新游动向、独立开发者访谈与版本改动解析',
        layout: 'featured',
        columns: 3,
        aspectRatio: '16:9',
        radius: 14,
        tone: 'editorial-light',
        articles: [
          {
            title: '《风车海湾》制作人专访：如何用 6 人团队打磨出令人放松的海岸经营循环',
            category: '开发者访谈',
            publishedAt: '2 小时前',
            author: '陈屿',
            excerpt:
              '从删减繁琐科技树到重做昼夜潮汐音景，主创团队分享了让玩家“下班玩半小时就解压”的设计取舍。',
            coverImage: 'assets/game-isle.jpg',
          },
          {
            title: '《翡翠王座》春季平衡性补丁前瞻：弓箭手高地射程迎来重做',
            category: '版本前瞻',
            publishedAt: '5 小时前',
            author: '周默',
            excerpt: '地形加成与夜战视野同步调整，林地伏击阵容有望重返排位主流。',
            coverImage: 'assets/game-tactics.jpg',
          },
          {
            title: '《赤沙狂飙》联动赛事报名开启，周末限时开放经典拉力赛图',
            category: '赛事活动',
            publishedAt: '昨天',
            author: '游匣编辑部',
            excerpt: '排名前 500 名车手即可解锁专属金属徽章与复古红白涂装。',
            coverImage: 'assets/game-racer.jpg',
          },
          {
            title: '《余烬地窟》无尽模式通关构筑汇总：三大稳健开荒流派推荐',
            category: '攻略指南',
            publishedAt: '12月24日',
            author: '北辰',
            excerpt: '低门槛也能突破 50 层遗迹，附核心圣物抓取优先级对照表。',
            coverImage: 'assets/game-dungeon.jpg',
          },
        ],
      },
      render: (props) => <NewsFeedSection {...props} />,
    },

    VideoTrailerSection: {
      label: '视频预告栏',
      fields: {
        title: { type: 'text', label: '模块标题' },
        subtitle: { type: 'text', label: '模块副标题' },
        columns: compactColumnsField,
        aspectRatio: aspectRatioField,
        radius: radiusField,
        tone: toneField,
        videos: {
          type: 'array',
          label: '预告视频列表',
          getItemSummary: (item, idx) => item.title || `视频 #${(idx ?? 0) + 1}`,
          defaultItemProps: {
            title: '实机宣传片',
            gameName: '新游名称',
            duration: '02:30',
            viewsText: '12万次播放',
            videoUrl: '#',
            coverImage: 'assets/hero-mech.jpg',
          },
          arrayFields: {
            title: { type: 'text', label: '视频标题' },
            gameName: { type: 'text', label: '关联游戏' },
            duration: { type: 'text', label: '时长' },
            viewsText: { type: 'text', label: '播放量文案' },
            videoUrl: { type: 'text', label: '视频或嵌入链接（支持 YouTube / B站播放器）' },
            coverImage: createImageField('视频封面帧'),
          },
        },
      },
      defaultProps: {
        title: '实机预告片展映',
        subtitle: '点击任意卡片弹出播放器窗口，支持直接填入 YouTube 或 Bilibili 嵌入链接',
        columns: 3,
        aspectRatio: '16:9',
        radius: 14,
        tone: 'cobalt-esports',
        videos: [
          {
            title: '《钢铁苍穹 2.0》峡谷协同突击实机演示',
            gameName: '钢铁苍穹：赤土防线',
            duration: '03:42',
            viewsText: '46.2万次播放',
            videoUrl: '#',
            coverImage: 'assets/hero-mech.jpg',
          },
          {
            title: '《云巅问剑录》秋山御风全场景风光巡礼',
            gameName: '云巅问剑录',
            duration: '02:18',
            viewsText: '38.7万次播放',
            videoUrl: '#',
            coverImage: 'assets/hero-fantasy.jpg',
          },
          {
            title: '《风车海湾》港口扩建与贸易航线玩法预告',
            gameName: '风车海湾',
            duration: '01:55',
            viewsText: '19.5万次播放',
            videoUrl: '#',
            coverImage: 'assets/game-isle.jpg',
          },
        ],
      },
      render: (props) => <VideoTrailerSection {...props} />,
    },

    SplitBannerSection: {
      label: '分栏横幅',
      fields: {
        columns: {
          type: 'radio',
          label: '分栏数量',
          options: [
            { label: '双栏', value: 2 },
            { label: '三栏', value: 3 },
          ],
        },
        layout: {
          type: 'radio',
          label: '呈现样式',
          options: [
            { label: '图底文字叠加', value: 'overlay' },
            { label: '左图右文分栏', value: 'split' },
          ],
        },
        aspectRatio: bannerAspectRatioField,
        radius: radiusField,
        tone: toneField,
        banners: {
          type: 'array',
          label: '横幅卡片列表',
          getItemSummary: (item, idx) => item.title || `横幅 #${(idx ?? 0) + 1}`,
          defaultItemProps: {
            eyebrow: '专题精选',
            title: '分栏活动标题',
            description: '简短描述活动亮点或专题内容。',
            ctaLabel: '立即前往',
            ctaHref: '#',
            coverImage: 'assets/game-isle.jpg',
          },
          arrayFields: {
            eyebrow: { type: 'text', label: '引导眉标' },
            title: { type: 'text', label: '主标题' },
            description: { type: 'textarea', label: '补充描述' },
            ctaLabel: { type: 'text', label: '行动按钮文案' },
            ctaHref: { type: 'text', label: '跳转链接' },
            coverImage: createImageField('横幅封面图'),
          },
        },
      },
      defaultProps: {
        columns: 2,
        layout: 'overlay',
        aspectRatio: '16:9',
        radius: 14,
        tone: 'editorial-light',
        banners: [
          {
            eyebrow: '独立游戏周',
            title: '海湾与风车 · 治愈系建造合集',
            description: '精选 12 款低压力、高画质的轻模拟独立作品。',
            ctaLabel: '浏览专题',
            ctaHref: '#',
            coverImage: 'assets/game-isle.jpg',
          },
          {
            eyebrow: '硬核科幻专场',
            title: '赤土机甲 · 重装火力全开',
            description: '查阅最新机体涂装图鉴与三人突袭战术路线。',
            ctaLabel: '查看攻略',
            ctaHref: '#',
            coverImage: 'assets/hero-mech.jpg',
          },
        ],
      },
      render: (props) => <SplitBannerSection {...props} />,
    },
  },
}
