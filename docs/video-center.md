# 视频中心维护

## 添加视频

1. 把允许公开的原片拖进项目的 `public/videos/inbox/`。
2. 告诉 Codex：「把视频收件箱里的新视频整理并发布到官网视频中心。」
3. Codex 检查视频编码、时长、方向、文件大小，并比对文件内容以识别重复。根据实际画面及你确认的信息整理中英文标题、简介、分类及发布日期；无法确认的展会、客户、国家或型号不写。
4. 保留原片。用英文小写和连字符命名发布用 MP4，放入 `public/videos/`。如无现成封面，可从视频选帧，制作 16:9 图片放入 `public/videos/covers/`。没有可确认的画面或本地处理工具时，先向你确认。
5. 在 `lib/videos.ts` 添加一条资料，核对两种语言、首页精选顺序和播放器。构建通过后仅提交本次素材和资料；上线前听从用户的部署指示。

仅拖入文件不会新增视频卡片，也不会自动发布。**`public/` 会直接提供静态文件**：即使 Git 忽略收件箱，直接从本机预览或上传整个目录仍可能暴露文件。不要将客户隐私、内部机密或不允许公开的原片放进去；部署时只使用已审核提交中的正式素材。

## 资料与发布

- `id` 唯一；`fileName` 与 `videoPath` 的实际文件名（含大小写）一致。
- `publishedOn` 使用确认后的 `YYYY-MM-DD` 日期；仅 `status: "published"` 会进入页面。视频中心按日期倒序，每次增加九条。
- 首页按 `homeFeaturedVideoIds` 展示最多三条已发布视频。新视频默认只进入视频中心；仅在用户明确要求时调整首页名单和顺序。
- 根据真实方向填 `landscape` 或 `portrait`。时长和关联产品未确认就不填。
- 发布 MP4 优先使用 H.264 视频和 AAC 音频（如有），开启 Fast Start。先在浏览器测试音视频及进度拖动。
- [Cloudflare Pages 单文件上限为 25 MiB](https://developers.cloudflare.com/pages/platform/limits/#file-size)；[GitHub 阻止大于 100 MiB 的常规 Git 文件](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github#file-size-limits)。接近或超过 Pages 上限时，不直接提交原片，先确认压缩副本或独立视频存储（如 Cloudflare R2 / Stream）。

## 本地预览

在项目目录执行 `npm run dev`，按终端显示的地址打开 `/`、`/en`、`/videos`、`/en/videos`。执行 `npm run build` 可检查生产构建。没有登记已发布素材时，预览会显示空状态。
