# 个人主页上线与下线

网站地址：<https://boxiangliu.com/>。网站由 GitHub Pages 托管，部署工作流现在只接受手动触发。向 `main` 分支提交修改不会自动重新发布网站。

## 暂时下线

1. 登录 GitHub，打开本仓库的 [Settings → Pages](https://github.com/BoxiangLiu-111/BoxiangLiu-111.github.io/settings/pages)。
2. 在 **Your site is live at** 旁点击 **⋯**，选择 **Unpublish site**。
3. 等待发布状态更新，再用无痕浏览窗口访问 `https://boxiangliu.com/`，确认网站已不可访问。

下线期间不要运行部署工作流；成功部署会使网站重新上线。无需修改 Spaceship DNS。

## 重新上线

1. 打开 [Actions → Deploy Academic Homepage to GitHub Pages](https://github.com/BoxiangLiu-111/BoxiangLiu-111.github.io/actions/workflows/deploy.yml)。
2. 点击 **Run workflow**，选择 `main` 分支，再点击 **Run workflow**。
3. 等待工作流显示成功，然后访问 `https://boxiangliu.com/` 核对页面。

## 网站在线时更新内容

修改并提交 `main` 分支后，按上面的“重新上线”步骤手动运行一次工作流，新内容才会发布。

下线只移除公开网站，不会把这个公开仓库中的源代码变成私密内容；搜索引擎的旧结果也可能暂时保留，但点击后无法访问已下线的网站。
