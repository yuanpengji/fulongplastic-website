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

const videos: SiteVideo[] = [
  {
    id: "custom-tissue-culture-bottle-185x96mm",
    fileName: "custom-tissue-culture-bottle-185x96mm.mp4",
    videoPath: "/videos/custom-tissue-culture-bottle-185x96mm.mp4",
    coverPath: "/videos/covers/custom-tissue-culture-bottle-185x96mm.webp",
    category: "product-demonstrations",
    publishedOn: "2026-12-10",
    orientation: "landscape",
    status: "published",
    duration: "0:23",
    zh: {
      title: "185×96mm 客户定制组培瓶实拍",
      description: "展示富龙塑业185×96mm客户定制组培瓶的实际产品外观。"
    },
    en: {
      title: "185 × 96 mm Custom Tissue Culture Bottle",
      description: "A real-world look at a custom 185 × 96 mm tissue culture bottle manufactured by Fulong Plastic."
    }
  },
  {
    id: "nanchang-exhibition",
    fileName: "nanchang-exhibition.mp4",
    videoPath: "/videos/nanchang-exhibition.mp4",
    coverPath: "/videos/covers/nanchang-exhibition.jpg",
    category: "exhibitions",
    publishedOn: "2026-11-17",
    orientation: "landscape",
    status: "published",
    duration: "0:51",
    zh: {
      title: "富龙塑业｜江西南昌展会现场",
      description: "记录富龙塑业在江西南昌展会现场展示的组培容器、培养袋及配套产品。"
    },
    en: {
      title: "Fulong Plastic at an Exhibition in Nanchang, China",
      description: "A look at the tissue culture containers, culture bags, and accessories Fulong Plastic displayed in Nanchang."
    }
  },
  {
    id: "tissue-culture-container-close-up",
    fileName: "tissue-culture-container-close-up.mp4",
    videoPath: "/videos/tissue-culture-container-close-up.mp4",
    coverPath: "/videos/covers/tissue-culture-container-close-up.jpg",
    category: "manufacturing",
    publishedOn: "2026-11-17",
    orientation: "portrait",
    status: "published",
    duration: "0:19",
    zh: {
      title: "组培容器实物近拍",
      description: "通过手持近拍，展示一款透明组培容器的瓶身、螺纹瓶口和底部。"
    },
    en: {
      title: "A Closer Look at a Tissue Culture Container",
      description: "A handheld close-up shows the body, threaded neck, and base of a clear tissue culture container."
    }
  },
  {
    id: "tissue-culture-industry-event",
    fileName: "tissue-culture-industry-event.mp4",
    videoPath: "/videos/tissue-culture-industry-event.mp4",
    coverPath: "/videos/covers/tissue-culture-industry-event.jpg",
    category: "exhibitions",
    publishedOn: "2026-11-17",
    orientation: "landscape",
    status: "published",
    duration: "0:24",
    zh: {
      title: "富龙塑业｜组培行业展会现场",
      description: "走近组培行业活动现场，看看富龙塑业展台上的培养瓶、培养盒和配套耗材。"
    },
    en: {
      title: "Fulong Plastic at a Tissue Culture Industry Event",
      description: "See the culture bottles, culture boxes, and accessories on display at the Fulong Plastic booth."
    }
  },
  {
    id: "product-shipment",
    fileName: "product-shipment.mp4",
    videoPath: "/videos/product-shipment.mp4",
    coverPath: "/videos/covers/product-shipment.jpg",
    category: "manufacturing",
    publishedOn: "2026-11-17",
    orientation: "portrait",
    status: "published",
    duration: "0:18",
    zh: {
      title: "富龙塑业｜产品装车发货",
      description: "记录富龙塑业将已包装的货品装车、准备发运的现场。"
    },
    en: {
      title: "Loading a Product Shipment at Fulong Plastic",
      description: "See packed goods being loaded onto a truck for shipment from Fulong Plastic."
    }
  },
  {
    id: "plant-tissue-culture-symposium",
    fileName: "plant-tissue-culture-symposium.mp4",
    videoPath: "/videos/plant-tissue-culture-symposium.mp4",
    coverPath: "/videos/covers/plant-tissue-culture-symposium.jpg",
    category: "exhibitions",
    publishedOn: "2026-11-17",
    orientation: "landscape",
    status: "published",
    duration: "0:44",
    zh: {
      title: "富龙塑业｜第十二届全国植物组培研讨会现场",
      description: "第十二届全国植物组培、脱毒快繁及工厂化种苗生产技术学术研讨会现场，以及富龙塑业展示的组培容器和配套耗材。"
    },
    en: {
      title: "Fulong Plastic at the 12th National Plant Tissue Culture Symposium",
      description: "A look at the symposium and Fulong Plastic's display of tissue culture containers and accessories."
    }
  },
  {
    id: "tissue-culture-cup-demonstration",
    fileName: "tissue-culture-cup-demonstration.mp4",
    videoPath: "/videos/tissue-culture-cup-demonstration.mp4",
    coverPath: "/videos/covers/tissue-culture-cup-demonstration.jpg",
    category: "product-demonstrations",
    publishedOn: "2026-11-17",
    orientation: "landscape",
    status: "published",
    duration: "0:34",
    zh: {
      title: "透明组培杯外观展示",
      description: "手持展示透明组培杯的杯口、侧壁和杯底，画面也记录了成箱摆放的杯体。"
    },
    en: {
      title: "A Closer Look at a Clear Tissue Culture Cup",
      description: "A handheld look at the rim, sidewall, and base of a clear tissue culture cup, with boxed cups in view."
    }
  }
];

const homeFeaturedVideoIds = [
  "custom-tissue-culture-bottle-185x96mm",
  "nanchang-exhibition",
  "tissue-culture-container-close-up",
  "product-shipment"
] as const;

export function getHomeFeaturedVideos() {
  return homeFeaturedVideoIds.slice(0, 3).flatMap((id) => {
    const video = videos.find((entry) => entry.id === id && entry.status === "published");
    return video ? [video] : [];
  });
}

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
