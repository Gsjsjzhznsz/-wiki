import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://www.mysv.dpdns.org/',
  integrations: [
    starlight({
      title: '一秋小镇 Wiki',
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
      },
      sidebar: [
        {
          label: '首页',
          link: '/',
        },
        {
          label: '服务器指南',
          items: [
            { label: '快速开始', link: '/guide/getting-started' },
            { label: '多端直连接入', link: '/guide/join' },
            { label: '服务器规则', link: '/guide/rules' },
          ],
        },
        {
          label: '核心系统',
          items: [
            { label: 'Lecithin 多线程内核', link: '/core/folia' },
            { label: '版本兼容 (Via系列)', link: '/core/viaversion' },
            { label: '基岩版互通 (Geyser)', link: '/core/geyser' },
            { label: 'Chunky 区块预生成', link: '/core/chunky' },
            { label: '性能监控', link: '/core/performance' },
          ],
        },
        {
          label: '经济与交易',
          items: [
            { label: 'FAuction 全球拍卖行', link: '/economy/fauction' },
            { label: 'AxTrade 安全面对面交易', link: '/economy/axtrade' },
            { label: 'XConomy 经济系统', link: '/economy/xconomy' },
            { label: 'QuickShop-Hikari 玩家商店', link: '/economy/quickshop' },
            { label: 'UltimateShop 百货商店', link: '/economy/ultimateshop' },
            { label: 'InstaRestock 自动补货', link: '/economy/instarestock' },
          ],
        },
        {
          label: '领地与传送',
          items: [
            { label: 'Dominion 领地保护', link: '/territory/dominion' },
            { label: 'HuskHomes 传送系统', link: '/territory/huskhomes' },
          ],
        },
        {
          label: '实用与辅助工具',
          items: [
            { label: 'AxShulkers 便携潜影盒', link: '/tools/axshulkers' },
            { label: 'SquareMap 直连世界地图', link: '/tools/squaremap' },
            { label: 'FancyHolograms 全息显示', link: '/tools/fancyholograms' },
            { label: 'WorldEdit 建筑辅助', link: '/tools/worldedit' },
            { label: 'SuperHarvest 连锁采集', link: '/tools/superharvest' },
            { label: 'FancyNpcs 自定义NPC', link: '/tools/fancynpcs' },
            { label: 'TAB 信息面板', link: '/tools/tab' },
            { label: 'SkinsRestorer 皮肤修复', link: '/tools/skinsrestorer' },
          ],
        },
        {
          label: '管理与安全',
          items: [
            { label: 'LuckPerms 权限管理', link: '/admin/luckperms' },
            { label: 'AuthMe 账户安全', link: '/admin/authme' },
            { label: 'GrimAC 反作弊', link: '/admin/grimac' },
            { label: 'BotSentinel 防压测/防假人', link: '/admin/botsentinel' },
            { label: 'Sentry 日志监控', link: '/admin/sentry' },
          ],
        },
        {
          label: '社交与休闲',
          items: [
            { label: 'GSit 坐躺爬行动作', link: '/social/gsit' },
            { label: 'FairyChat 聊天系统', link: '/social/fairychat' },
            { label: 'EasyBot 机器人', link: '/social/easybot' },
          ],
        },
        {
          label: '活动、奖励与菜单',
          items: [
            { label: 'EvenMoreFish 钓鱼大赛', link: '/rewards/evenmorefish' },
            { label: 'LushRewards 每日与在线奖励', link: '/rewards/lushrewards' },
            { label: 'zMenu 快捷菜单 (/menu)', link: '/rewards/zmenu' },
          ],
        },
        {
          label: '其他插件',
          items: [
            { label: 'Worlds 多世界', link: '/misc/worlds' },
            { label: 'MiniMOTD 服务器图标', link: '/misc/minimotd' },
            { label: 'BlueDream Lottery 幸运抽奖', link: '/misc/lottery' },
            { label: '插件总览', link: '/plugins/overview' },
          ],
        },
      ],
      customCss: ['./src/styles/global.css'],
      social: [
        {
          label: 'GitHub',
          href: 'https://github.com/Gsjsjzhznsz/-wiki',
          icon: 'github',
        },
        {
          label: 'QQ群',
          href: 'https://qm.qq.com/q/5BaZIV1ipi',
          icon: 'discord',
        },
        {
          label: '世界地图',
          href: 'http://ipv4.mysv.dpdns.org:8080',
          icon: 'external',
        },
      ],
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'description',
            content: '一秋小镇 Minecraft 26.3 服务器 Wiki — 纯粹生电·硬核红石·全线路直连·Java/基岩互通',
          },
        },
      ],
    }),
  ],
});
