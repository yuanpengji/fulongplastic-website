import type { Locale } from "@/lib/content";

export const videosPath = "/videos";

export const videoCategories = {
  manufacturing: { zh: "生产制造", en: "Manufacturing" },
  "quality-inspection": { zh: "品质检验", en: "Quality Inspection" },
  exhibitions: { zh: "展会活动", en: "Exhibitions" },
  "product-demonstrations": { zh: "产品展示", en: "Product Demonstrations" }
} as const;

export type VideoCategory = keyof typeof videoCategories;

type VideoCopy = { title: string; description: string };

export type SiteVideo = {
  id: string;
  fileName: `${string}.mp4`;
  videoPath: `/videos/${string}.mp4`;
  coverPath: `/videos/covers/${string}`;
  category: VideoCategory;
  publishedOn: string;
  orientation: "landscape" | "portrait";
  status: "draft" | "published";
  zh: VideoCopy;
  en: VideoCopy;
  duration?: string;
  relatedProducts?: string[];
};

const videos: SiteVideo[] = [];

export function getPublishedVideos() {
  return videos
    .filter((video) => video.status === "published")
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn) || a.id.localeCompare(b.id));
}

export const videoCopy = {
  zh: {
    pageName: "视频中心",
    pageTitle: "走进富龙塑业",
    pageDescription: "通过真实视频了解我们的生产制造、产品检验、产品展示及展会活动。",
    latestTitle: "最新视频",
    latestDescription: "了解富龙塑业的生产制造、品质检验、产品展示与展会动态。",
    viewAll: "查看全部视频",
    all: "全部",
    filter: "视频分类",
    empty: "暂无已发布的视频。",
    emptyCategory: "该分类暂无视频。",
    loadMore: "加载更多",
    play: "播放",
    close: "关闭播放器",
    playbackError: "视频暂时无法播放，请稍后重试。",
    unsupported: "当前浏览器不支持视频播放。"
  },
  en: {
    pageName: "Videos",
    pageTitle: "Inside Fulong Plastic",
    pageDescription: "Discover our manufacturing processes, product inspections, product demonstrations, and exhibition activities through real videos.",
    latestTitle: "Latest Videos",
    latestDescription: "Explore real moments from our manufacturing operations, quality inspections, product demonstrations, and exhibitions.",
    viewAll: "View All Videos",
    all: "All",
    filter: "Video categories",
    empty: "No videos have been published yet.",
    emptyCategory: "No videos in this category yet.",
    loadMore: "Load More",
    play: "Play",
    close: "Close player",
    playbackError: "This video could not be played. Please try again later.",
    unsupported: "Your browser does not support video playback."
  }
} satisfies Record<Locale, Record<string, string>>;
