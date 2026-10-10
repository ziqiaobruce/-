# 在线预览与下载

网站完整代码保存在 `museum-preview` 分支。

- 浏览代码：https://github.com/ziqiaobruce/-/tree/museum-preview
- 下载 ZIP：https://github.com/ziqiaobruce/-/archive/refs/heads/museum-preview.zip

## GitHub Pages

由仓库所有者在 GitHub 设置中启用：

1. 打开 https://github.com/ziqiaobruce/-/settings/pages
2. 在 **Build and deployment → Source** 选择 **Deploy from a branch**。
3. 在 **Branch** 选择 **museum-preview**，目录选择 **/ (root)**，点击 **Save**。
4. 等待 GitHub 完成部署，以该页面实际显示的 **Visit site** 链接访问。

仓库名为 `-`，默认情况下部署地址预计为 `https://ziqiaobruce.github.io/-/`。只有部署成功且地址可访问后，这才是可用的预览链接。若账户权限或套餐不支持当前仓库的 Pages，请按 GitHub 显示的提示处理；不要为了预览盲目更改仓库可见性。

使用 Pages 前请查看现有设置。更改 Pages 源分支会切换该仓库已有的 Pages 网站；此分支不修改 `main`。

这是纯静态应用，所有引用使用相对路径，支持在 GitHub Pages 项目子目录中运行。`.nojekyll` 避免不必要的 Jekyll 处理。页面不依赖第三方图片/CDN，没有构建步骤。

用户上传的影像和展馆布局仍只保存在每个访问者自己的浏览器中，尚不具备账号同步和公开个人展馆功能。发布原型代码不包含开发浏览器中的上传媒体。
