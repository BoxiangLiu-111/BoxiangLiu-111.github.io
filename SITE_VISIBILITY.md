# 个人主页上线与下线

网站地址：<https://boxiangliu.com/>。网站由 GitHub Pages 托管，部署工作流只接受手动触发。向 `main` 分支提交修改不会自动重新发布网站。

## 每次下线：Settings → Pages

1. 用拥有仓库管理权限的 GitHub 账号登录，打开本仓库的 [Settings → Pages](https://github.com/BoxiangLiu-111/BoxiangLiu-111.github.io/settings/pages)。
2. 在 **Your site is live at** 右侧点击 **⋯**，选择 **Unpublish site**，按页面提示确认。
3. 等待状态更新。用无痕浏览窗口或另一台机器访问 `https://boxiangliu.com/`，确认网站不可访问。

如果网站已经下线，**Your site is live at** 和 **Unpublish site** 可能不再显示。下线期间不要运行部署工作流；只要成功部署，网站就会重新上线。无需修改 Spaceship DNS。

## 每次恢复：Actions → 具体工作流 → Run workflow

1. 用有仓库写入权限的 GitHub 账号登录，打开 [Deploy Academic Homepage to GitHub Pages 工作流页面](https://github.com/BoxiangLiu-111/BoxiangLiu-111.github.io/actions/workflows/deploy.yml)。
2. 如果从仓库主页进入 **Actions**，先在左侧 **All workflows** 列表中点击 **Deploy Academic Homepage to GitHub Pages**。**Run workflow** 不在 **All workflows** 总览页。
3. 在该工作流的运行记录列表上方、靠右的位置点击 **Run workflow**。
4. 在弹出的菜单中确认分支为 `main`，再点击菜单里的 **Run workflow**。
5. 等待新运行记录显示绿色成功标记，并确认 **build-and-deploy** 成功。随后用无痕浏览窗口访问 `https://boxiangliu.com/`。

若具体工作流页面仍没有 **Run workflow**，先确认已登录 `BoxiangLiu-111` 或其他有仓库写入权限的账号，再刷新页面；也可直接使用第 1 步的链接。不要把旧运行记录里的 **Re-run jobs** 当作发布最新 `main` 分支的入口。

## 网站在线时更新内容

修改并提交 `main` 分支后，仍需按“每次恢复”的步骤手动运行工作流，新内容才会发布。

下线只移除公开网站，不会把公开仓库中的源代码变成私密内容；搜索引擎的旧结果也可能暂时保留，但点击后无法访问已下线的网站。

官方说明：[下线与恢复 GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site)、[手动运行 GitHub Actions 工作流](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)。
