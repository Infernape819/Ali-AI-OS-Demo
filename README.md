# Smart Card Hub - AI OS 产品 Demo

蚂蚁信用卡管家（Smart Card Hub）AI OS 时代产品演示。

## 三个 Story Demo

| Story | 核心场景 | 用户诉求 |
|-------|---------|---------|
| **Story 1** | 一句话还掉所有信用卡 | 持有多卡用户希望语音一键还款 |
| **Story 2** | 智能优化还款顺序 | 财务敏感用户希望先还利率最高的卡 |
| **Story 3** | 每笔还款安全确认 | 注重安全的用户要求逐笔验证 |
| **Story 4** | 消费场景智能用卡+里程兑换 | 携程订机酒时自动推荐最优卡+发现可用里程+跨APP兑换 |

## 操作说明

每个 Demo 页面左侧为 iPhone 15 模拟器，右侧为控制面板：

1. 点击 **▶ 播放按钮** 开始自动演示
2. 演示会自动播放完整用户旅程
3. 底部进度条显示当前步骤
4. 点击 **⏸ 暂停按钮** 可重置演示

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开浏览器访问
# http://localhost:3000
```

## 构建部署

```bash
# 构建静态文件
npm run build

# 产出在 out/ 目录，可直接部署到任何静态托管服务
```

## 技术栈

- **Next.js 14** - React 全栈框架
- **TypeScript** - 类型安全
- **纯 CSS** - 无第三方 UI 库依赖
- **Static Export** - 可部署到任何静态服务器

## 项目结构

```
src/
├── app/
│   ├── layout.tsx          # 全局布局
│   ├── globals.css         # 全局样式
│   ├── page.tsx            # 首页（Story 选择）
│   ├── story1/page.tsx     # Story 1: 一句话还款
│   ├── story2/page.tsx     # Story 2: 智能优化还款
│   ├── story3/page.tsx     # Story 3: 安全确认还款
│   └── story4/page.tsx     # Story 4: 智能用卡+里程兑换
├── components/
│   ├── IPhoneFrame.tsx     # iPhone 15 机身组件
│   ├── HomeScreen.tsx      # iOS 主屏幕组件
│   └── NavBar.tsx          # 顶部导航栏
```
