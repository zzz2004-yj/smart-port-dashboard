# 智慧港口一体化平台网页部署说明

这个文件夹是一个 Vite + React 网页项目，可以部署到 Vercel、Netlify、阿里云、腾讯云等平台。

## 一、本地预览

电脑需要先安装 Node.js。

```bash
npm install
npm run dev
```

浏览器打开终端提示的地址，一般是：

```text
http://localhost:5173
```

## 二、打包成可部署文件

```bash
npm run build
```

打包完成后，会生成：

```text
dist
```

这个 dist 文件夹就是最终网页。

## 三、部署到 Vercel

1. 把整个项目上传到 GitHub。
2. 打开 Vercel。
3. 新建项目，导入这个 GitHub 仓库。
4. Framework Preset 选择 Vite，Build Command 使用 `npm run build`，Output Directory 使用 `dist`。
5. 点击 Deploy。

## 四、部署到 Netlify

方法 A：连接 GitHub 自动部署

1. 把整个项目上传到 GitHub。
2. 打开 Netlify，新建项目并导入 GitHub 仓库。
3. Build Command 填 `npm run build`。
4. Publish Directory 填 `dist`。
5. 点击 Deploy。

方法 B：手动拖拽部署

1. 在本地运行 `npm install` 和 `npm run build`。
2. 打开 Netlify Drop。
3. 把生成的 `dist` 文件夹拖进去。
4. 等待生成网址。

## 五、修改页面内容

主要修改文件：

```text
src/App.jsx
```

里面可以改标题、表格数据、港口数据、告警内容、按钮文字等。
