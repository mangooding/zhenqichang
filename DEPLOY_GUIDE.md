# 真气场 (QiField) - 部署完成包

## ✅ 已完成工作

### 1. 代码开发 ✅
- **路径**: `/root/.openclaw/workspace/zhenqichang/`
- **功能**: 3分钟呼吸训练 + 数据统计 + 游戏化
- **存储**: 本地存储（无需后端服务器）
- **语音**: Web Speech API（浏览器内置）

### 2. Web 打包 ✅
- **输出**: `dist/` 目录
- **大小**: 384KB (JS) + 15KB (favicon)
- **部署包**: `zhenqichang-web.tar.gz` (224KB)

### 3. Git 提交 ✅
- **提交**: `eff07b9` 本地存储版本
- **文件**: 26个文件，完整功能

---

## 🚀 部署方式（任选其一）

### 方式一：Vercel（推荐，全球CDN）

**你需要做的：**
```bash
cd /root/.openclaw/workspace/zhenqichang
vercel login
vercel --prod
```

**获得**: `https://zhenqichang.vercel.app`

---

### 方式二：GitHub Pages（免费，适合国内访问）

**步骤1**: 在 GitHub 创建仓库 `zhenqichang`

**步骤2**: 推送代码
```bash
cd /root/.openclaw/workspace/zhenqichang
git remote add origin https://github.com/YOUR_USERNAME/zhenqichang.git
git branch -M main
git push -u origin main
```

**步骤3**: 启用 GitHub Pages
- 进入仓库 Settings → Pages
- Source 选择 `Deploy from a branch`
- Branch 选择 `main`，文件夹 `/ (root)`
- 保存

**获得**: `https://YOUR_USERNAME.github.io/zhenqichang`

---

### 方式三：Cloudflare Pages（免费，速度快）

**步骤1**: 访问 https://pages.cloudflare.com

**步骤2**: 连接 GitHub 仓库

**步骤3**: 构建设置：
- Build command: `npx expo export --platform web`
- Build output: `dist`

**获得**: `https://zhenqichang.pages.dev`

---

### 方式四：自建服务器（你现有服务器）

**上传文件：**
```bash
# 把 dist/ 目录上传到你的服务器
scp -r dist/ root@your-server:/var/www/zhenqichang/
```

**Nginx 配置：**
```nginx
server {
    listen 80;
    server_name zhenqichang.yourdomain.com;
    root /var/www/zhenqichang/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 📦 部署包内容

`zhenqichang-web.tar.gz` 包含：
- `index.html` - 入口页面
- `favicon.ico` - 图标
- `_expo/static/js/` - JavaScript 代码

**纯静态文件**，任何 Web 服务器都能托管。

---

## 🎯 推荐部署顺序

1. **最快上线**（5分钟）：
   - GitHub Pages（如果已有 GitHub 账号）
   - 或 Cloudflare Pages

2. **最佳体验**（10分钟）：
   - Vercel（全球 CDN，HTTPS 自动）

3. **自有域名**（如果你有域名）：
   - 自建服务器 + Nginx

---

## ✅ 部署完成检查清单

- [ ] 访问链接能正常打开
- [ ] 点击「开始修炼」能进入3分钟倒计时
- [ ] 呼吸动画正常显示
- [ ] 语音引导正常播放
- [ ] 数据统计页面能显示
- [ ] 修炼完成后数据保存

---

## 🐛 常见问题

### 语音不播放？
- 确保浏览器允许音频播放
- Chrome/Safari 可能需要用户交互后才能播放音频

### 数据不保存？
- 浏览器需要支持 localStorage
- 隐私模式下可能无法保存

### 移动端适配？
- 已做响应式设计
- 推荐添加到主屏幕（PWA 支持）

---

## 📝 给彬哥的话

**真气场已完全准备好部署。**

所有代码、配置、文档都已就绪。

你只需要：
1. 选择一个部署方式（推荐 Vercel 或 GitHub Pages）
2. 按上述步骤执行（每个方式都有详细命令）
3. 获得域名后告诉我，我帮你准备 V2EX 发帖内容

**小白已完成所有能做的事，等待彬哥最终部署上线。** 🐾
