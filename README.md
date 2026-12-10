# 轩的待办

一个可以离线打开、也可以发布到 GitHub Pages 的中文待办清单。界面以暖白色为底，背景采用为本项目生成的彩色玻璃圆片图，表单与清单位于浅色面板中。

## 离线使用

双击本目录的 **index.html**。移动到其他电脑时请复制整个项目文件夹，以保留样式、脚本和背景图。使用 Edge、Chrome、Firefox 等现代浏览器即可，无需安装依赖。

## 清单操作

| 操作 | 说明 |
| --- | --- |
| 添加 | 输入事项名称，可选截止日期，按回车或点击“添加”。纯空格不能提交。 |
| 完成与恢复 | 点击复选框或事项名称切换状态，只有名称显示删除线。 |
| 查看截止日期 | 在页面打开或操作时，按设备的本地日期标出逾期未完成项。 |
| 排序 | 首次点击按日期从早到晚排列，再次点击反转。没有日期的事项始终位于末尾。 |
| 整理 | 可以删除单项、一键全部完成，或清空所有已完成事项。底部同步显示数量。 |

清单保存在当前页面的内存中。刷新或重新打开会恢复三条示例。发布后，访客各自操作独立的清单，分享网址不会附带你输入的任务。

## 本机预览发布效果

如果已安装 Python，在项目目录运行以下命令，在浏览器打开 http://127.0.0.1:8000/ 。按 Ctrl+C 停止。

~~~sh
python -m http.server 8000 --bind 127.0.0.1
~~~

## 决定发布到 GitHub 时

离线和在线共用根目录入口。所有资源均使用相对路径，可以部署在仓库子路径下，无需构建。

1. 在 GitHub 创建一个空的公开仓库，例如 xuan-todo。若要保留本地提交历史，创建时跳过初始化 README。
2. 在本项目目录运行以下命令。请把 YOUR-NAME 和 xuan-todo 换成实际账户及仓库名。

~~~sh
git remote add origin https://github.com/YOUR-NAME/xuan-todo.git
git push -u origin master
~~~

3. 打开仓库 **Settings → Pages**，选择 **Deploy from a branch → master → /(root)**，保存。
4. 部署成功后，在 Pages 设置页复制实际站点地址。普通项目仓库的网址形如 https://YOUR-NAME.github.io/xuan-todo/ 。
5. 后续更新时，提交修改并推送到同一发布分支即可。

[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 项目维护

| 文件 | 用途 |
| --- | --- |
| index.html | 页面标题、表单、清单区及操作按钮 |
| style.css | 背景定位、面板、配色、键盘焦点及手机布局 |
| app.js | 任务状态、清单渲染、日期排序和批量操作 |
| assets/glass.png | 离线和在线页面共用的背景图 |
| .nojekyll | 将分支中的文件按静态站点发布 |
| .git/ | 本地版本历史，可用 git log --oneline --graph --all 查看 |

复查交互时，可以添加昨天、今天和无日期的三条事项，切换两次排序，再勾选、全部完成并清空。检查无日期项是否始终在末尾、逾期标识是否随完成状态更新、空清单时批量按钮是否禁用。

后续可扩展事项编辑及刷新恢复。
