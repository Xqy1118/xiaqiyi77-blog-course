# 个人博客网站（xiaqiyi77-blog-course）

> 《开发工具与工程实践》课程期末作品  
> 作者：夏麒义（学号：2026116040198）

## 项目简介

这是一个使用原生 HTML、CSS 与 JavaScript 手写的静态个人博客网站，主题为「77 的编程学习记录」。网站包含首页、文章列表、文章详情、作品集、关于我等板块，配有可交互的 Three.js 三维水晶球背景与雪景渲染效果，并通过 Git + Nginx 部署到 Linux 云服务器。

- **在线访问地址**：https://blog.xiaqiyi77.club
- **代码仓库地址**：https://github.com/Xqy1118/xiaqiyi77-blog-course

## 主要功能

- **首页**：全屏三维水晶球主视觉（拖动可环视、双击球体扬雪），支持轻雪 / 大雪 / 暴风雪三种天气模式，配打字机标题动画
- **文章板块**：16 篇预渲染文章页面，支持按分类、标签、归档检索，站内相关文章推荐
- **作品集**：以卡片形式展示课程项目与课余小作品，附技术栈标签与年份状态
- **关于我**：个人介绍、学习时间线与学习方向
- **响应式与无障碍**：窄屏自适应布局、跳过导航链接、`aria` 标签与 `prefers-reduced-motion` 适配

## 技术栈

- **页面结构**：HTML5
- **样式**：CSS3（CSS 变量主题、Grid / Flex 响应式布局）
- **交互逻辑**：原生 JavaScript（ES Module、Hash 路由、静态数据驱动渲染）
- **三维背景**：Three.js（WebGL 2 水晶球与雪景场景）
- **版本控制**：Git + GitHub
- **服务器与部署**：Ubuntu 24.04 + Nginx（官方 apt 软件包）+ Let's Encrypt HTTPS

## 目录结构

```text
xiaqiyi77-blog-course/
├── index.html              # 首页入口（加载站点脚本与三维场景脚本）
├── 404.html                # 404 页面
├── feed.xml                # RSS 订阅
├── robots.txt              # 爬虫规则
├── sitemap.xml             # 站点地图
├── blog/                   # 16 篇文章的预渲染页面（blog/<slug>/index.html）
├── build/                  # 预构建脚本 bundle（site.js / scene.js）
├── src/                    # 站点源码（站点配置、文章数据、样式与交互脚本）
│   ├── site.js             # 站点文案与静态内容配置
│   ├── posts.js            # 文章数据（正文 HTML 片段）
│   ├── app.js              # 路由与页面渲染
│   ├── main.js             # 三维场景入口
│   ├── style.css           # 布局壳层样式
│   ├── blog.css            # 内容区样式
│   ├── components/         # 三维场景组件
│   └── systems/            # 三维场景系统（雪、天气、交互等）
├── vendor/                 # Three.js 本地依赖
├── fonts/                  # 自托管中文字体（Noto Serif SC）
├── photos/                 # 文章配图、图辑与作品集图片
├── public/                 # 站点图标等公共资源
└── README.md               # 项目说明文档
```

## 本地预览

网站为纯静态站点，无需构建或安装依赖。克隆或解压源码后，直接用浏览器打开根目录下的 `index.html` 即可浏览；也可以启动本地静态服务后访问：

```bash
python -m http.server 8080
# 浏览器打开 http://127.0.0.1:8080/
```

## 部署说明（Ubuntu + Nginx）

1. **SSH 登录云服务器**

   ```bash
   ssh ubuntu@162.14.98.79
   ```

2. **安装并启动 Nginx**

   ```bash
   sudo apt update
   sudo apt install -y nginx git
   sudo systemctl enable --now nginx
   nginx -v
   systemctl status nginx --no-pager
   ```

3. **从 GitHub 拉取仓库代码**

   ```bash
   sudo mkdir -p /var/www/blog
   sudo chown -R ubuntu:ubuntu /var/www/blog
   git clone https://github.com/Xqy1118/xiaqiyi77-blog-course.git /var/www/blog
   ```

4. **配置 Nginx 站点**

   在 `/etc/nginx/sites-available/blog.conf` 中写入站点配置，并软链接到 `sites-enabled/`：

   ```nginx
   server {
       listen 80;
       server_name blog.xiaqiyi77.club;

       location ^~ /.well-known/acme-challenge/ {
           root /var/www/letsencrypt;
           default_type text/plain;
           try_files $uri =404;
       }

       location / {
           return 301 https://$host$request_uri;
       }
   }

   server {
       listen 443 ssl;
       server_name blog.xiaqiyi77.club;

       ssl_certificate     /etc/letsencrypt/live/xiaqiyi77.club/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/xiaqiyi77.club/privkey.pem;
       ssl_protocols       TLSv1.2 TLSv1.3;

       root  /var/www/blog;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }

       location ~* \.(css|js|jpg|jpeg|png|gif|svg|webp|woff2?)$ {
           expires 30d;
           add_header Cache-Control "public";
       }
   }
   ```

   启用站点并检查语法后重载：

   ```bash
   sudo ln -s /etc/nginx/sites-available/blog.conf /etc/nginx/sites-enabled/blog.conf
   sudo nginx -t
   sudo systemctl reload nginx
   ```

5. **后续版本更新**

   本地修改后提交推送，再到服务器拉取即可，静态站点无需重启 Nginx：

   ```bash
   # 本地
   git add .
   git commit -m "feat: 更新内容"
   git push origin main

   # 服务器
   cd /var/www/blog
   git pull origin main
   ```

## 部署验证

- 线上地址 https://blog.xiaqiyi77.club 已启用 HTTPS（Let's Encrypt 证书）
- 站点根目录 `/var/www/blog`，Nginx 站点配置文件 `/etc/nginx/sites-available/blog.conf`
- 每次本地 `git push` 后在服务器执行 `git pull origin main` 即完成版本更新
