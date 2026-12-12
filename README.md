# Christmas Photo · 圣诞相册 H5

一个适合分享给情侣和朋友的圣诞主题单页 H5：粒子入场动画、圣诞树 360° 旋转、树上悬挂照片、点击照片沉浸式查看与打卡。当前阶段照片资源写死在项目内，不接入任何接口。

## 快速开始

```bash
npm install
npm run dev      # 开发服务，默认 http://localhost:5173
npm run build    # 构建到 dist/
npm run preview  # 预览构建产物
```

`dist/` 是纯静态文件，可直接部署到任意静态托管。

## 项目结构

```
christmas-photo/
├─ docs/                     需求 / 技术 / 任务 / 验收 四份文档
├─ public/favicon.svg
├─ src/
│  ├─ App.vue                场景状态机（入场 → 主场景）
│  ├─ style.css              全局样式与设计变量
│  ├─ data/photos.js         写死的照片配置（改这里即可换照片）
│  ├─ composables/
│  │  ├─ useParticles.js     Canvas 粒子引擎
│  │  ├─ useOrbit.js         360° 旋转 / 惯性 / 自动旋转
│  │  ├─ useCheckins.js      打卡与 localStorage 持久化
│  │  └─ motion.js           减少动态效果检测
│  ├─ components/
│  │  ├─ ParticleStage.vue   粒子舞台
│  │  ├─ IntroScreen.vue     入场页
│  │  ├─ ChristmasScene.vue  主场景与打卡状态
│  │  ├─ TreeArt.vue         圣诞树 SVG 与彩灯
│  │  ├─ PhotoOrbit.vue      3D 照片环
│  │  ├─ PhotoCard.vue       单张照片卡片
│  │  └─ PhotoViewer.vue     沉浸式查看层
│  └─ assets/photos/         8 张内置 SVG 插画照片
```

## 交互说明

- 打开页面后出现粒子入场动画，点击「开启圣诞惊喜」或等待 5 秒自动进入主场景。
- 主场景中拖动鼠标/手指即可让圣诞树与照片整体 360° 旋转；松手后有惯性滑行。
- 右上角可开关自动旋转；键盘左右方向键也可微调角度。
- 点击任意照片：缩放 + 3D 翻转打开沉浸式查看，支持左右切换、Esc 关闭、移动端滑动切换。
- 点击「打卡留念」记录到 localStorage，刷新后仍保留状态。

## 更换照片

1. 把新图片放入 `src/assets/photos/`；
2. 在 `src/data/photos.js` 中修改对应 `src`、`title`、`wish`、`date`；
3. 数量可变，照片环角度会自动按数量均分。

## 兼容性

支持 Chrome / Edge / Safari / 微信内置浏览器；移动端优先。开启系统「减少动态效果」时会自动关闭粒子与自动旋转，但所有功能保持可用。
