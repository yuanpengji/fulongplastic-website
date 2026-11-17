import { VideosPage } from "@/lib/page-components";
import { buildMetadata } from "@/lib/seo";
import { videoCopy, videosPath } from "@/lib/videos";

export const metadata = buildMetadata({
  locale: "zh",
  path: videosPath,
  title: `${videoCopy.zh.pageName} | 富龙塑业`,
  description: videoCopy.zh.pageDescription,
  image: ""
});

export default function Page() {
  return <VideosPage locale="zh" />;
}
