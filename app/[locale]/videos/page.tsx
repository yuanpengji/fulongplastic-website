import { VideosPage } from "@/lib/page-components";
import { buildMetadata } from "@/lib/seo";
import { videoCopy, videosPath } from "@/lib/videos";

export const metadata = buildMetadata({
  locale: "en",
  path: videosPath,
  title: `${videoCopy.en.pageName} | Fulong Plastic`,
  description: videoCopy.en.pageDescription,
  image: ""
});

export default function Page() {
  return <VideosPage locale="en" />;
}
