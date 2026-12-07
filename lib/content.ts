import { articles } from "@/content/articles";

export type Locale = "zh" | "en";

export { articles } from "@/content/articles";
export type { KnowledgeArticle } from "@/content/articles";

export const siteUrl = "https://www.fulongplastic.com";

export const locales: Locale[] = ["zh", "en"];

export const localePrefix = (locale: Locale) => (locale === "en" ? "/en" : "");

export const text = {
  zh: {
    brand: "富龙塑业",
    nav: {
      home: "首页",
      products: "产品中心",
      applications: "应用领域",
      knowledge: "知识库",
      about: "关于我们",
      contact: "联系我们"
    },
    actions: {
      viewProducts: "查看产品",
      requestQuote: "获取报价",
      learnMore: "了解更多",
      viewDetails: "查看规格",
      relatedProducts: "相关产品",
      relatedArticles: "相关文章"
    },
    fields: {
      productCode: "产品编号",
      capacity: "容量",
      height: "高度",
      topDimensions: "顶部长×宽",
      topDiameter: "顶部直径",
      bottomDimensions: "底部长×宽",
      bottomDiameter: "底部直径",
      openingDiameter: "口径",
      length: "长度",
      width: "宽度",
      weight: "重量",
      modelNumber: "型号",
      filmSize: "膜片尺寸",
      ventHoleDiameter: "透气孔径",
      filterPatchInfo: "透气膜选项",
      filterMembraneDiameter: "透气膜直径",
      material: "材质",
      quantity: "数量",
      piecesPerRoll: "每卷数量",
      closureType: "闭合方式",
      compatibleLid: "适配盖",
      name: "姓名",
      company: "公司",
      country: "国家",
      email: "邮箱",
      message: "留言"
    }
  },
  en: {
    brand: "Fulong Plastic",
    nav: {
      home: "Home",
      products: "Products",
      applications: "Applications",
      knowledge: "Knowledge Base",
      about: "About Us",
      contact: "Contact"
    },
    actions: {
      viewProducts: "View Products",
      requestQuote: "Request Quote",
      learnMore: "Learn More",
      viewDetails: "View Specifications",
      relatedProducts: "Related Products",
      relatedArticles: "Related Articles"
    },
    fields: {
      productCode: "Product Code",
      capacity: "Capacity",
      height: "Height",
      topDimensions: "Top Dimensions",
      topDiameter: "Top Diameter",
      bottomDimensions: "Bottom Dimensions",
      bottomDiameter: "Bottom Diameter",
      openingDiameter: "Opening Diameter",
      length: "Length",
      width: "Width",
      weight: "Weight",
      modelNumber: "Model",
      filmSize: "Film Size",
      ventHoleDiameter: "Vent Hole Diameter",
      filterPatchInfo: "Breathable Membrane Option",
      filterMembraneDiameter: "Filter Membrane Diameter",
      material: "Material",
      quantity: "Quantity",
      piecesPerRoll: "Pieces per Roll",
      closureType: "Closure Type",
      compatibleLid: "Compatible Lid",
      name: "Name",
      company: "Company",
      country: "Country",
      email: "Email",
      message: "Message"
    }
  }
} as const;

export const homepage = {
  zh: {
    heroTitle: "组织培养容器源头生产厂家",
    heroSubtitle: "富龙塑业深耕组织培养容器制造20余年，长期为高校、科研院所、组培实验室、种苗繁育企业及海外客户提供规格稳定的容器与配套耗材。",
    knowledgePreviewTitles: {
      "product-encyclopedia": "产品资料库",
      "tissue-culture-knowledge": "组织培养知识库",
      faq: "常见问题",
      "industry-news-insights": "行业资讯"
    }
  },
  en: {
    heroTitle: "Tissue Culture Container Manufacturer & Supplier",
    heroSubtitle:
      "With more than 20 years of manufacturing experience, Fulong Plastic supplies specification-stable tissue culture containers and accessories for universities, research institutes, tissue culture laboratories, commercial propagation companies, and international buyers.",
    knowledgePreviewTitles: {
      "product-encyclopedia": "Product Library",
      "tissue-culture-knowledge": "Tissue Culture Knowledge Base",
      faq: "FAQ",
      "industry-news-insights": "Industry Insights"
    }
  }
};

export const company = {
  email: "sales.fulongplastic@gmail.com",
  whatsapp: "+86 18358715006",
  phone: "+86 18358715006",
  social: {
    linkedin: "https://www.linkedin.com/in/pengji-yuan-a6659441b/",
    facebook: "https://www.facebook.com/profile.php?id=61591366291630",
    whatsapp: "https://wa.me/8618358715006"
  },
  marketplace: {
    alibaba: "https://fulongplastic.m.en.alibaba.com/productlist.html?spm=a2700.shop_index.88.9.665e12acsMqdSW"
  },
  zh: {
    positioning: "组织培养容器及相关配套产品源头生产厂家",
    about:
      "富龙塑业是一家专注于组织培养容器及配套耗材的源头生产厂家，拥有20余年塑料培养容器制造经验。公司产品涵盖PC组培瓶、PC组培试管、PC广口培养杯、PP组培容器、一次性PP培养盒、组培袋、组培盖、封口膜及组培筐等，服务于植物组织培养、科研实验、农业研究、种苗繁育及相关培养场景。",
    aboutMore:
      "公司长期服务高校、科研院所、商业化繁育企业、农业科研客户及国际客户，重视规格一致性、容器适配性和长期供货稳定性。针对不同培养流程和使用习惯，富龙塑业可配合客户进行产品结构、规格和配套方案的开发沟通。",
    proofPoints: [
      "20+年组织培养容器制造经验",
      "组织培养容器源头工厂",
      "服务高校与科研机构",
      "服务商业化种苗繁育企业",
      "全球客户长期供货",
      "定制化产品开发能力",
      "稳定批量交付能力"
    ]
  },
  en: {
    positioning: "Original manufacturer of tissue culture containers and related accessories",
    about:
      "Fulong Plastic is an original manufacturer focused on tissue culture containers and related consumables, with more than 20 years of experience in plastic culture vessel manufacturing. The product range includes PC tissue culture bottles, PC culture tubes, PC wide-mouth culture cups, PP tissue culture containers, Disposable PP Culture Boxes, culture bags, culture lids, sealing film, culture baskets, and supporting supplies.",
    aboutMore:
      "We supply universities, research institutes, commercial propagation companies, agricultural research customers, and international buyers. Our work focuses on specification consistency, container compatibility, reliable long-term supply, and practical product development for different tissue culture and cultivation workflows.",
    proofPoints: [
      "20+ years in tissue culture container manufacturing",
      "Original factory for tissue culture containers",
      "Serving universities and research institutions",
      "Serving commercial seedling propagation companies",
      "Long-term supply for global customers",
      "Custom product development capability",
      "Stable bulk delivery capability"
    ]
  }
};

export const applications = [
  {
    slug: "plant-tissue-culture",
    zh: "植物组织培养实验",
    en: "Plant Tissue Culture Research"
  },
  {
    slug: "seedling-propagation",
    zh: "商业化种苗繁育",
    en: "Commercial Seedling Propagation"
  },
  {
    slug: "micropropagation",
    zh: "植物微繁殖生产",
    en: "Plant Micropropagation Production"
  },
  {
    slug: "agricultural-research",
    zh: "农业与园艺科研",
    en: "Agricultural and Horticultural Research"
  },
  {
    slug: "university-laboratory-research",
    zh: "高校与科研机构",
    en: "Universities and Research Institutions"
  },
  {
    slug: "other-research-cultivation-applications",
    zh: "其他培养与繁育应用",
    en: "Other Culture and Propagation Applications"
  }
];

export const applicationGallery = [
  {
    image: "/applications/vent-filter-application.webp",
    zh: "透气膜应用展示",
    en: "Vent Filter Application",
    alt: { zh: "手持组培容器盖，中央可见圆形透气膜", en: "Handheld tissue culture container lid with a circular vent filter at the center" }
  },
  {
    image: "/applications/tissue-culture-container-display.webp",
    zh: "组培容器集中展示",
    en: "Tissue Culture Container Display",
    alt: { zh: "展台上集中摆放的多只组培容器", en: "Multiple tissue culture containers arranged together on a display table" }
  },
  {
    image: "/applications/plantlet-root-development.webp",
    zh: "组培苗根系展示",
    en: "Plantlet Root Development",
    alt: { zh: "透明组培容器底部可见组培苗根系", en: "Plantlet roots visible through the base of a clear tissue culture container" }
  },
  {
    image: "/applications/tissue-culture-container-application.webp",
    zh: "组培容器应用展示",
    en: "Tissue Culture Container Application",
    alt: { zh: "透明组培容器内的组培苗与培养基", en: "Plantlets and culture medium inside a clear tissue culture container" }
  },
  {
    image: "/applications/tissue-culture-container-sealing.webp",
    zh: "组培容器封口展示",
    en: "Tissue Culture Container Sealing",
    alt: { zh: "使用封口膜包覆的组培容器展示", en: "Tissue culture containers wrapped with sealing film" }
  },
  {
    image: "/applications/plant-tissue-culture-display.webp",
    zh: "组培苗培养展示",
    en: "Plant Tissue Culture Display",
    alt: { zh: "带盖透明组培容器中的组培苗", en: "Plantlets growing in clear tissue culture containers with lids" }
  },
  {
    image: "/applications/exhibition-discussions.webp",
    zh: "展会交流现场",
    en: "Exhibition Discussions",
    alt: { zh: "展会现场，富龙塑业展位内的产品展示与交流", en: "Product displays and discussions at the Fulong Plastic exhibition booth" }
  },
  {
    image: "/applications/industry-event.webp",
    zh: "行业展会现场",
    en: "Industry Event",
    alt: { zh: "行业展会中富龙塑业展位与参观者", en: "The Fulong Plastic booth and visitors at an industry event" }
  },
  {
    image: "/applications/8th-sweet-potato-conference.webp",
    zh: "第八届甘薯大会现场",
    en: "8th Sweet Potato Conference",
    alt: { zh: "第八届甘薯大会展厅内的展位与参观人群", en: "Exhibition booths and visitors at the 8th Sweet Potato Conference" }
  },
  {
    image: "/applications/application-01.jpg",
    zh: "实验室规模化组培生产",
    en: "Laboratory Tissue Culture Production",
    alt: { zh: "实验室规模化组培生产", en: "Laboratory Tissue Culture Production" }
  },
  {
    image: "/applications/application-02.jpg",
    zh: "客户大批量育苗应用",
    en: "Large-Scale Commercial Propagation",
    alt: { zh: "客户大批量育苗应用", en: "Large-Scale Commercial Propagation" }
  },
  {
    image: "/applications/application-03.jpg",
    zh: "透气封口膜应用效果",
    en: "Tissue Culture Sealing Film Performance",
    alt: { zh: "透气封口膜应用效果", en: "Tissue Culture Sealing Film Performance" }
  },
  {
    image: "/applications/application-04.jpg",
    zh: "PP组培盒实际应用",
    en: "Disposable PP Culture Boxes with Sealing Film",
    alt: { zh: "PP组培盒实际应用", en: "Disposable PP Culture Boxes with Sealing Film" }
  },
  {
    image: "/applications/application-05.jpg",
    zh: "自立组培袋育苗应用",
    en: "Self-Standing Culture Bag Application",
    alt: { zh: "自立组培袋育苗应用", en: "Self-Standing Culture Bag Application" }
  },
  {
    image: "/applications/application-06.jpg",
    zh: "透气组培袋生产效果",
    en: "Ventilated Culture Bag Production",
    alt: { zh: "透气组培袋生产效果", en: "Ventilated Culture Bag Production" }
  },
  {
    image: "/applications/application-07.webp",
    zh: "PP组培桶生产应用",
    en: "PP Culture Containers in Use",
    alt: { zh: "PP组培桶生产应用", en: "PP Culture Containers in Use" }
  },
  {
    image: "/applications/application-08.jpg",
    zh: "组培袋规模化培养",
    en: "Large-Scale Culture Bag Cultivation",
    alt: { zh: "组培袋规模化培养", en: "Large-Scale Culture Bag Cultivation" }
  },
  {
    image: "/applications/application-09.webp",
    zh: "热封组培袋应用效果",
    en: "Heat-Seal Culture Bag Application",
    alt: { zh: "热封组培袋应用效果", en: "Heat-Seal Culture Bag Application" }
  },
  {
    image: "/applications/application-10.jpg",
    zh: "组培瓶规模化生产",
    en: "Mass Production with Culture Bottles",
    alt: { zh: "组培瓶规模化生产", en: "Mass Production with Culture Bottles" }
  }
];

export const productCategories = [
  {
    slug: "pc-series",
    image: "/products/pc-tissue-culture-bottles.webp",
    zh: {
      name: "PC组培系列",
      title: "PC组培系列",
      description: "富龙塑业PC组培系列采用高透明聚碳酸酯（PC）材料制造，具有优异的透光性和机械强度。产品支持透气培养，可重复使用，并可耐受最高130℃高温高压灭菌。"
    },
    en: {
      name: "PC Tissue Culture Series",
      title: "PC Tissue Culture Series",
      description: "Manufactured from high-transparency polycarbonate (PC), these products provide excellent clarity and durability. They support ventilated culture and are autoclavable up to 130°C."
    }
  },
  {
    slug: "pp-series",
    image: "/products/pp-culture-containers.webp",
    zh: {
      name: "PP组培系列",
      title: "PP组培系列",
      description: "富龙塑业PP组培系列采用优质聚丙烯（PP）材料制造，具有良好的透明度、耐热性和化学稳定性，兼顾培养效果与经济性。"
    },
    en: {
      name: "PP Culture Series",
      title: "PP Culture Series",
      description: "Fulong PP tissue culture products are manufactured from high-quality polypropylene (PP), offering excellent transparency, heat resistance, chemical stability, and cost efficiency."
    }
  },
  {
    slug: "accessories",
    image: "/products/culture-lids.webp",
    zh: {
      name: "组培配套产品",
      title: "组培配套产品",
      description: "涵盖组培盖、封口膜与组培筐，围绕容器适配、封口透气、集中摆放、转运和管理需求供应。"
    },
    en: {
      name: "Accessories",
      title: "Accessories",
      description: "Culture lids, sealing films, and tissue culture baskets for container matching, sealing, ventilation, organized placement, transportation, and management."
    }
  },
  {
    slug: "featured",
    image: "/products/sugar-free-ventilated-culture-box.webp",
    zh: {
      name: "特色产品",
      title: "特色产品",
      description: "展示无糖透气培养盒等特色培养设备，支持无糖培养及特殊培养环境应用。"
    },
    en: {
      name: "Featured Products",
      title: "Featured Products",
      description: "Featuring specialty cultivation equipment such as the Sugar-Free Ventilated Culture Box for sugar-free culture and specialized cultivation environments."
    }
  },
] as const;

export type Product = {
  slug: string;
  category: "pc-series" | "pp-series" | "accessories" | "featured";
  image: string;
  displayImage?: string;
  cardMaterial?: string;
  specs: {
    capacity: string;
    height: string;
    topDimensions?: string;
    bottomDimensions?: string;
    bottomDiameter: string;
    material: string;
    compatibleLid: string;
    filterMembraneDiameter?: string;
  };
  variants?: string[];
  related: string[];
  zh: {
    name: string;
    description: string;
    features: string[];
    seoTitle: string;
    metaDescription: string;
  };
  en: {
    name: string;
    description: string;
    features: string[];
    seoTitle: string;
    metaDescription: string;
  };
};

const gammaHeatSealImagePath = "/products/gamma-sterilized-heat-seal-culture-cups";
const gammaHeatSealCoverImage = `${gammaHeatSealImagePath}/gamma-sterilized-heat-seal-series.webp`;
const ventFilterPatchesImage = "/products/tissue-culture-vent-filter-patches/type-2.webp";
const ventFilterPatchesCopy = {
  zh: {
    name: "组培透气膜贴片",
    description: "组培透气膜贴片采用 PTFE 透气膜材料，具有防水透气特性，并配有自粘背胶，可贴附于塑料组织培养容器及培养盖的透气孔位置。膜片在允许气体交换的同时，有助于减少外部水分及污染物进入培养容器的风险，适用于植物组织培养容器的透气孔贴膜加工。\n\n提供 1.8cm 和 2cm 两种膜片直径，每张包含 40 枚圆形贴片。使用时应确保贴附表面完全平整、清洁且干燥，以保证贴合效果。"
  },
  en: {
    name: "Tissue Culture Vent Filter Patches",
    description: "Our self-adhesive PTFE vent filter patches are designed for ventilation openings in plastic plant tissue culture containers and lids. The water-resistant, breathable membrane allows gas exchange while helping reduce the risk of external moisture and contaminants entering the culture vessel.\n\nAvailable in 18mm and 20mm membrane diameters, with 40 circular patches per sheet. For proper adhesion, apply to a completely flat, clean, and dry surface."
  }
};

export const products: Product[] = [
  {
    slug: "pc-tissue-culture-bottles",
    category: "pc-series",
    image: "/products/pc-tissue-culture-bottles.webp",
    specs: {
      capacity: "145mL / 160mL / 180mL / 240mL / 250mL / 260mL / 270mL / 300mL / 330mL / 350mL / 520mL / 600mL / 650mL / 800mL / 1000mL",
      height: "96mm / 80mm / 57mm / 72mm / 98mm / 90mm / 108mm / 96mm / 110mm / 100mm / 145mm / 185mm",
      bottomDiameter: "60mm / 77x77mm / 77mm / 67mm / 70mm / 68mm / 80mm / 91mm / 95x95mm / 96mm",
      material: "PC",
      compatibleLid: "41# / 53# / 58# / 60# / 72# / 61# / 64# / 69# / 77# / 95#"
    },
    variants: ["96×60mm", "80×60mm", "57×77×77mm", "80×77mm", "72×77×77mm", "98×67mm", "90×70mm", "108×68mm", "96×77mm", "96×80mm", "96×77×77mm", "110×77mm", "108×91mm", "100×95×95mm", "110×95×95mm", "145×96mm", "185×96mm"],
    related: ["pc-culture-tubes", "pc-wide-mouth-culture-cups", "culture-lids"],
    zh: {
      name: "PC组培瓶",
      description: "富龙塑业PC组培瓶采用高透明PC材料制造，透光性优异，便于观察培养状态。产品支持透气培养，可重复使用，并可耐受最高130℃高温高压灭菌，适用于植物组织培养、种苗繁育及科研实验等应用场景。",
      features: ["高透明PC材质", "支持透气培养", "可重复使用", "可耐受最高130℃高温高压灭菌"],
      seoTitle: "PC组培瓶 | 富龙塑业组织培养容器",
      metaDescription: "富龙塑业PC组培瓶采用高透明PC材料制造，支持透气培养、重复使用及最高130℃高温高压灭菌。"
    },
    en: {
      name: "PC Tissue Culture Bottles",
      description: "Fulong PC tissue culture bottles are manufactured from high-transparency polycarbonate, offering excellent clarity and durability. They support ventilated culture, are reusable, and autoclavable up to 130°C for tissue culture, propagation, and laboratory applications.",
      features: ["High-transparency PC material", "Ventilated culture supported", "Reusable design", "Autoclavable up to 130°C"],
      seoTitle: "PC Tissue Culture Bottles | Fulong Plastic",
      metaDescription: "Fulong PC tissue culture bottles offer excellent clarity, ventilated culture support, reusability, and autoclaving up to 130°C."
    }
  },
  {
    slug: "pc-culture-tubes",
    category: "pc-series",
    image: "/products/pc-culture-tubes.webp",
    specs: {
      capacity: "50mL / 80mL / 100mL / 120mL",
      height: "100mm / 150mm / 200mm / 91mm",
      bottomDiameter: "30mm / 47mm",
      material: "PC",
      compatibleLid: "30# / 40#"
    },
    variants: ["100×30mm", "150×30mm", "200×30mm", "91×47mm"],
    related: ["pc-tissue-culture-bottles", "pc-wide-mouth-culture-cups", "culture-lids"],
    zh: {
      name: "PC组培试管",
      description: "富龙塑业PC组培试管采用高透明聚碳酸酯（PC）材料制造，具有优异的透光性和机械强度。产品支持透气培养，并可耐受最高130℃高温高压灭菌。试管培养方式有助于降低污染风险，特别适用于植物组织培养初代培养阶段、无菌实验及科研培养应用。",
      features: ["高透明PC材质", "支持透气培养", "最高130℃高温高压灭菌", "适用于初代培养与无菌实验"],
      seoTitle: "PC组培试管 | 富龙塑业",
      metaDescription: "富龙塑业PC组培试管采用高透明PC材料，支持透气培养和最高130℃高温高压灭菌，适用于初代培养与无菌实验。"
    },
    en: {
      name: "PC Culture Tubes",
      description: "Fulong PC culture tubes are manufactured from high-transparency polycarbonate (PC), providing excellent clarity and durability. They support ventilated culture and are autoclavable up to 130°C. The tube format helps reduce contamination risk and is particularly suitable for primary culture stages, sterile laboratory work, and research applications.",
      features: ["High-transparency PC material", "Ventilated culture supported", "Autoclavable up to 130°C", "Suitable for primary culture and sterile work"],
      seoTitle: "PC Culture Tubes | Fulong Plastic",
      metaDescription: "Fulong PC culture tubes provide excellent clarity, ventilated culture support, and autoclaving up to 130°C for primary culture and sterile laboratory work."
    }
  },
  {
    slug: "pc-wide-mouth-culture-cups",
    category: "pc-series",
    image: "/products/pc-wide-mouth-culture-cups.webp",
    specs: {
      capacity: "340mL / 430mL / /",
      height: "65mm / 85mm / 95mm / 125mm",
      bottomDiameter: "82mm / 81mm / 83mm",
      material: "PC",
      compatibleLid: "90# / 透气款 / 密封款"
    },
    variants: ["65×90×82mm", "85×90×81mm", "95×90×83mm", "125×90×83mm"],
    related: ["pc-tissue-culture-bottles", "pc-culture-tubes", "culture-lids"],
    zh: {
      name: "PC广口培养杯",
      description: "富龙塑业PC广口培养杯采用高透明PC材料制造，广口设计便于接种、观察和取样。产品支持透气培养，可重复使用，并可耐受最高130℃高温高压灭菌，广泛应用于植物组织培养及实验培养领域。",
      features: ["广口设计", "高透明PC材质", "支持透气培养", "可耐受最高130℃高温高压灭菌"],
      seoTitle: "PC广口培养杯 | 富龙塑业",
      metaDescription: "富龙塑业PC广口培养杯采用高透明PC材料，广口设计便于接种、观察和取样，支持透气培养及最高130℃灭菌。"
    },
    en: {
      name: "PC Wide-Mouth Culture Cups",
      description: "The wide-mouth design allows easier inoculation, observation, and sampling. Manufactured from high-transparency PC, these culture cups support ventilated culture and are autoclavable up to 130°C.",
      features: ["Wide-mouth design", "High-transparency PC material", "Ventilated culture supported", "Autoclavable up to 130°C"],
      seoTitle: "PC Wide-Mouth Culture Cups | Fulong Plastic",
      metaDescription: "Fulong PC wide-mouth culture cups support easier inoculation, observation, sampling, ventilated culture, and autoclaving up to 130°C."
    }
  },
  {
    slug: "pp-culture-containers",
    category: "pp-series",
    image: "/products/pp-culture-containers.webp",
    specs: {
      capacity: "160mL / 200mL / 300mL / 500mL / 750mL / 1000mL / 145–150mL / 500mL / 750mL / 1000mL",
      height: "68mm / 65mm / 73mm / 90mm / 110mm / 124mm / 45mm / 85mm / 95mm / 120mm",
      bottomDiameter: "55mm / 73mm / 77mm / 92mm / 96mm / 105mm / 不适用 / 80×80mm / 88×88mm / 92×92mm",
      material: "PP",
      compatibleLid: "/"
    },
    variants: ["68×67×55mm", "65×80×73mm", "73×100×77mm", "90×120×92mm", "110×122×96mm", "124×130×105mm", "87×60×45mm", "95×95×85mm", "110×110×95mm", "110×110×120mm"],
    related: ["pp-culture-boxes", "heat-seal-culture-bags", "culture-lids"],
    zh: {
      name: "PP组培容器",
      description: "富龙塑业PP组培容器采用优质PP材料制造，可进行高温高压灭菌。在规范操作、正确灭菌及合理使用条件下，产品可重复使用数次，适用于科研实验、植物组织培养、商业化组培生产及日常培养管理。对于需要长期使用和标准化管理的培养流程，可帮助降低综合使用成本。",
      features: ["优质PP材质", "可高温高压灭菌", "规范条件下可重复使用数次", "适用于科研与商业化组培"],
      seoTitle: "PP组培容器 | 富龙塑业",
      metaDescription: "富龙塑业PP组培容器采用优质PP材料，支持透气培养和最高120℃高温高压灭菌，适用于科研实验及大批量培养。"
    },
    en: {
      name: "PP Tissue Culture Containers",
      description: "These polypropylene (PP) tissue culture containers are designed for laboratory tissue culture, commercial micropropagation, and routine culture management. The products are autoclavable and can be reused several times under proper operating, sterilization, and handling conditions. For standardized workflows that require repeated use, they provide a practical and cost-effective culture vessel option.",
      features: ["Polypropylene (PP) material", "Autoclavable", "Reusable several times under proper conditions", "Cost-effective for routine culture management"],
      seoTitle: "PP Tissue Culture Containers | Fulong Plastic",
      metaDescription: "Fulong PP tissue culture containers provide transparency, heat resistance, ventilated culture support, and autoclaving up to 120°C."
    }
  },
  {
    slug: "pp-culture-boxes",
    category: "pp-series",
    image: "/products/pp-culture-boxes.webp",
    specs: {
      capacity: "500mL / 600mL / 800mL / 不适用",
      topDimensions: "120mm / 120mm / 120mm / 120mm",
      bottomDimensions: "80mm / 90mm / 90mm / 88mm",
      height: "80mm / 80mm / 100mm / 60mm",
      bottomDiameter: "80mm / 90mm / 90mm / 88mm",
      material: "PP",
      compatibleLid: "不适用",
      filterMembraneDiameter: "不适用 / 不适用 / 不适用 / 不适用"
    },
    variants: ["120×80×80mm", "120×90×80mm", "120×90×100mm", "120×88×60mm"],
    related: ["pp-culture-containers", "heat-seal-culture-bags", "culture-baskets"],
    zh: {
      name: "一次性PP培养盒",
      description: "本系列产品主要用于一次性植物组织培养，无需清洗，可减少不同批次之间的交叉污染风险，适用于商业化组培、高周转生产及批量培养。各规格按照实际产品配置用于相应培养流程。",
      features: ["一次性植物组织培养", "无需清洗", "减少交叉污染风险", "适用于高周转批量培养"],
      seoTitle: "一次性PP培养盒 | 富龙塑业",
      metaDescription: "富龙塑业一次性PP培养盒无需清洗，可减少交叉污染风险，适用于商业化组培、高周转生产及批量培养。"
    },
    en: {
      name: "Disposable PP Culture Boxes",
      description: "Disposable PP Culture Boxes are intended for single-use tissue culture workflows where no cleaning is required and reducing the risk of cross-contamination between batches is important. They are suitable for high-throughput tissue culture production, commercial micropropagation, and batch cultivation. Models should be selected according to their actual product configuration.",
      features: ["Disposable PP Culture Boxes", "Single-use workflow", "No cleaning required", "Reduce the risk of cross-contamination"],
      seoTitle: "Disposable PP Culture Boxes | Fulong Plastic",
      metaDescription: "Fulong Disposable PP Culture Boxes are single-use tissue culture containers for commercial micropropagation, high-throughput production, and reduced cross-contamination risk."
    }
  },
  {
    slug: "heat-seal-culture-bags",
    category: "pp-series",
    image: "/products/self-seal-stand-up-culture-bags.jpg",
    specs: {
      capacity: "按规格匹配",
      height: "14cm / 18cm",
      bottomDiameter: "12cm / 8cm",
      material: "PP",
      compatibleLid: "密封 / 单孔 / 双孔可选"
    },
    variants: ["12×14cm 平口袋", "12×8×18cm 自立袋"],
    related: ["self-seal-stand-up-culture-bags", "sealing-film", "culture-lids"],
    zh: {
      name: "热封组培袋",
      description: "热封组培袋具有重量轻、运输方便、存储空间占用小等特点。产品支持高温高压灭菌，可选密封、单孔透气或双孔透气结构，适用于植物组织培养及无菌培养应用。作为一次性培养耗材，具有良好的经济性和使用便利性。",
      features: ["重量轻便于运输", "节省存储空间", "可选密封或透气结构", "适用于无菌培养应用"],
      seoTitle: "热封组培袋 | 富龙塑业",
      metaDescription: "热封组培袋重量轻、运输方便、节省存储空间，可选密封、单孔透气或双孔透气结构，适用于无菌培养应用。"
    },
    en: {
      name: "Heat-Seal Tissue Culture Bags",
      description: "Heat-seal culture bags are lightweight, easy to transport, and require minimal storage space. Available with sealed, single-vent, or dual-vent configurations for sterile culture applications.",
      features: ["Lightweight and easy to transport", "Minimal storage space", "Sealed or vented options", "For sterile culture applications"],
      seoTitle: "Heat-Seal Tissue Culture Bags | Fulong Plastic",
      metaDescription: "Heat-seal culture bags are lightweight, easy to transport, space-efficient, and available with sealed, single-vent, or dual-vent configurations."
    }
  },
  {
    slug: "self-seal-stand-up-culture-bags",
    category: "pp-series",
    image: "/products/heat-seal-culture-bags.webp",
    specs: {
      capacity: "按规格匹配",
      height: "14cm / 18.5cm",
      bottomDiameter: "12cm / 16cm",
      material: "PP",
      compatibleLid: "密封 / 单孔 / 双孔可选"
    },
    variants: ["12×14cm 自立袋", "16×18.5cm 自立袋"],
    related: ["heat-seal-culture-bags", "sealing-film", "culture-lids"],
    zh: {
      name: "自封自立组培袋",
      description: "自封自立组培袋兼具便捷封装和稳定摆放优势，重量轻、运输成本低、存储方便。产品支持高温高压灭菌，可选密封、单孔透气或双孔透气结构，适用于植物组织培养及无菌培养应用。作为一次性培养耗材，具有较高的经济效益。",
      features: ["自封自立结构", "重量轻且便于运输", "可选密封或透气结构", "适用于无菌培养应用"],
      seoTitle: "自封自立组培袋 | 富龙塑业",
      metaDescription: "自封自立组培袋便于封装和稳定摆放，支持高温高压灭菌，可选密封、单孔透气或双孔透气结构。"
    },
    en: {
      name: "Self-Seal Stand-Up Tissue Culture Bags",
      description: "Self-standing culture bags combine convenient sealing with stable placement. Lightweight and cost-efficient, they are available with sealed, single-vent, or dual-vent configurations for sterile culture applications.",
      features: ["Self-seal stand-up structure", "Lightweight and cost-efficient", "Sealed or vented options", "For sterile culture applications"],
      seoTitle: "Self-Seal Stand-Up Tissue Culture Bags | Fulong Plastic",
      metaDescription: "Self-standing culture bags combine convenient sealing with stable placement and are available with sealed, single-vent, or dual-vent configurations."
    }
  },
  {
    slug: "gamma-sterilized-heat-seal-culture-cups",
    category: "pp-series",
    image: "",
    displayImage: gammaHeatSealCoverImage,
    specs: { capacity: "", height: "", bottomDiameter: "", material: "", compatibleLid: "" },
    related: [],
    zh: {
      name: "无菌热封杯",
      description: "无菌热封杯系列采用PP材质，出厂前经过伽玛辐照灭菌处理，适用于植物组织培养的无菌灌装与热封包装。该系列支持超净工作台内的手工操作及配套封口设备封口，也可根据生产需求适配自动灌装、自动热封流水线。\n\n产品配有不同高度的培养杯、透气热封卷膜、密封热封卷膜及封口设备。自动化生产可根据设备配置选用一出四、一出八等膜材排列方式。由于培养杯、卷膜和封口设备需要相互匹配，建议客户在规划自动化流水线前联系我们确认适配方案。\n\n本系列为预灭菌产品，不适用于高压蒸汽灭菌或压力锅灭菌。具体灭菌交付条件及使用要求请在采购前确认。",
      features: [],
      seoTitle: "无菌热封杯 | 富龙塑业",
      metaDescription: "面向自动灌装与热封工艺的组培培养杯、热封卷膜及自动封口设备。系列计划采用伽玛辐照灭菌后交付，具体交付条件需在供货前确认。"
    },
    en: {
      name: "Gamma-Sterilized Heat-Seal Culture Cups",
      description: "Our Gamma-Sterilized Heat-Seal Culture Cup Series is made from polypropylene (PP) and undergoes gamma irradiation sterilization before shipment. Designed for aseptic plant tissue culture operations, the system supports both manual filling and heat sealing in a laminar flow cabinet, as well as automated filling and sealing production lines.\n\nThe range includes culture cups in different heights, breathable and non-breathable heat-seal film rolls, and compatible sealing equipment. Film configurations such as 4-up and 8-up layouts can be supplied for automated production, subject to equipment compatibility. As the cups, films, and sealing equipment must work together, customers planning an automated production line are encouraged to contact us for compatibility assessment.\n\nThese products are supplied pre-sterilized and are not suitable for autoclaving or pressure-steam sterilization. Sterilization and delivery specifications should be confirmed before ordering.",
      features: [],
      seoTitle: "Gamma-Sterilized Heat-Seal Culture Cups | Fulong Plastic",
      metaDescription: "Culture cups, sealing film rolls and automatic sealing equipment for automated tissue culture workflows. Gamma-sterilized supply conditions are to be confirmed."
    }
  },
  {
    slug: "culture-lids",
    category: "accessories",
    image: "/products/culture-lids.webp",
    cardMaterial: "PP",
    specs: {
      capacity: "不适用",
      height: "/",
      bottomDiameter: "30# / 40# / 52# / 53# / 54# / 55# / 56# / 57# / 58# / 60# / 61# / 63# / 64# / 65# / 69# / 70# / 72# / 75# / 77# / 80# / 82# / 90# / 95#",
      material: "/",
      compatibleLid: "按容器型号匹配"
    },
    variants: ["30#", "40#", "52#", "53#", "54#", "55#", "56#", "57#", "58#", "60#", "61#", "63#", "64#", "65#", "69#", "70#", "72#", "75#", "77#", "80#", "82#", "90#", "95#"],
    related: ["pc-tissue-culture-bottles", "pp-culture-containers", "sealing-film"],
    zh: {
      name: "组培盖",
      description: "可定制透气膜，膜片直径支持1cm、2cm、3cm，安装方式支持内置膜和外置膜。",
      features: ["支持透气膜定制", "1cm、2cm、3cm膜片直径", "支持内置膜和外置膜", "适配多类培养容器"],
      seoTitle: "组培盖 | 富龙塑业",
      metaDescription: "可定制透气膜，膜片直径支持1cm、2cm、3cm，安装方式支持内置膜和外置膜。"
    },
    en: {
      name: "Tissue Culture Lids",
      description: "Breathable membrane customization is available with 1 cm, 2 cm, and 3 cm membrane diameters, using internal or external membrane installation.",
      features: ["Breathable membrane customization", "1cm, 2cm, and 3cm membrane diameters", "Internal and external installation options", "Compatible with multiple culture containers"],
      seoTitle: "Tissue Culture Lids | Fulong Plastic",
      metaDescription: "Breathable membrane customization is available with 1 cm, 2 cm, and 3 cm membrane diameters, using internal or external membrane installation."
    }
  },
  {
    slug: "sealing-film",
    category: "accessories",
    image: "/products/vent-filter-patches.webp",
    specs: {
      capacity: "不适用",
      height: "/",
      bottomDiameter: "12×12cm / 14×14cm / 16×16cm",
      material: "PP",
      compatibleLid: "1cm / 2cm / 3cm"
    },
    variants: ["12×12cm", "14×14cm", "16×16cm"],
    related: ["culture-lids", "heat-seal-culture-bags", "self-seal-stand-up-culture-bags"],
    zh: {
      name: "封口膜",
      description: "富龙塑业封口膜可根据培养容器尺寸及培养需求进行定制。目前常规尺寸包括12×12cm、14×14cm及16×16cm，中心透气孔支持1cm、2cm及3cm规格。可根据客户需求定制更大尺寸及不同孔径方案，并支持多种透气膜配置，以满足不同培养环境要求。",
      features: ["支持尺寸定制", "常规尺寸12×12cm、14×14cm、16×16cm", "支持1cm、2cm、3cm中心透气孔", "可配置多种透气膜方案"],
      seoTitle: "封口膜 | 富龙塑业",
      metaDescription: "富龙塑业封口膜支持12×12cm、14×14cm、16×16cm常规尺寸及1cm、2cm、3cm中心透气孔，并可按需求定制。"
    },
    en: {
      name: "Sealing Films",
      description: "Sealing films can be customized according to container size and cultivation requirements. Standard sizes include 12×12cm, 14×14cm, and 16×16cm, with vent diameters of 1cm, 2cm, and 3cm. Larger dimensions, custom vent sizes, and different membrane options are available.",
      features: ["Custom film sizes available", "Standard 12×12cm, 14×14cm, and 16×16cm sizes", "1cm, 2cm, and 3cm central vent options", "Multiple membrane configurations available"],
      seoTitle: "Sealing Films | Fulong Plastic",
      metaDescription: "Fulong sealing films support standard and custom sizes, 1cm, 2cm, and 3cm vent diameters, and multiple membrane configurations."
    }
  },
  {
    slug: "culture-baskets",
    category: "accessories",
    image: "/products/culture-baskets.jpg",
    cardMaterial: "PP",
    specs: {
      capacity: "按规格匹配",
      height: "70mm / 50mm / 60mm",
      bottomDiameter: "510mm / 490mm / 520mm / 530mm / 600mm / 620mm / 670mm",
      material: "/",
      compatibleLid: "不适用"
    },
    variants: ["510×310×70mm", "490×320×50mm", "520×420×60mm", "520×420×70mm", "530×430×70mm", "600×440×60mm（网格A）", "600×440×60mm（网格B）", "620×520×60mm", "670×450×60mm"],
    related: ["pc-tissue-culture-bottles", "pp-culture-containers", "culture-lids"],
    zh: {
      name: "组培筐",
      description: "富龙塑业组培筐采用耐高温PP材料制造，具有良好的通风性和排水性。适用于组培瓶、培养杯等培养容器的集中摆放、转运和管理。不同规格组培筐可适配不同培养容器数量和尺寸需求，如需适配方案可联系富龙塑业获取专业建议。",
      features: ["耐高温PP材质", "良好通风性和排水性", "适用于集中摆放和转运", "支持不同容器适配需求"],
      seoTitle: "组培筐 | 富龙塑业",
      metaDescription: "富龙塑业组培筐采用耐高温PP材料，适用于组培瓶、培养杯等培养容器的集中摆放、转运和管理。"
    },
    en: {
      name: "Tissue Culture Baskets",
      description: "Manufactured from heat-resistant PP, tissue culture baskets provide excellent airflow and drainage. Designed for organized placement, transportation, and management of culture containers. Different basket sizes fit different cultivation requirements.",
      features: ["Heat-resistant PP material", "Excellent airflow and drainage", "For organized placement and transportation", "Multiple sizes for different cultivation needs"],
      seoTitle: "Tissue Culture Baskets | Fulong Plastic",
      metaDescription: "Fulong tissue culture baskets are manufactured from heat-resistant PP for organized placement, transportation, and management of culture containers."
    }
  },
  {
    slug: "tissue-culture-vent-filter-patches",
    category: "accessories",
    image: ventFilterPatchesImage,
    specs: { capacity: "", height: "", bottomDiameter: "", material: "", compatibleLid: "" },
    related: [],
    zh: {
      ...ventFilterPatchesCopy.zh,
      features: [],
      seoTitle: "组培透气膜贴片 | 富龙塑业",
      metaDescription: "用于植物组织培养容器透气孔的膜片产品，可根据容器结构及加工工艺进行匹配，适用于组培容器的透气膜贴附加工。"
    },
    en: {
      ...ventFilterPatchesCopy.en,
      features: [],
      seoTitle: "Tissue Culture Vent Filter Patches | Fulong Plastic",
      metaDescription: "Vent filter patches for ventilation openings in plant tissue culture containers. Available for matching with different container designs and membrane application processes."
    }
  },
  {
    slug: "sugar-free-ventilated-culture-box",
    category: "featured",
    image: "/products/sugar-free-ventilated-culture-box.webp",
    specs: {
      capacity: "/",
      height: "170mm",
      bottomDiameter: "240mm",
      material: "PP",
      compatibleLid: "透气盒盖"
    },
    variants: ["无糖透气培养盒"],
    related: ["pp-culture-boxes", "culture-lids", "sealing-film"],
    zh: {
      name: "无糖透气培养盒",
      description: "富龙塑业无糖透气培养盒采用主动换气设计，套装配有换气泵，可连接二氧化碳监测器及调节阀使用。产品采用四角出气、中央进气结构，并结合防菌膜与过滤器双重保护，实现空气流通同时有效阻隔污染源，提高培养稳定性和成活率。本产品拥有自主专利技术，适用于无糖培养及特殊培养环境应用。\n\n套装组成：每套包含8个无糖透气培养盒，并配有换气泵、皮管、阀门及缠绕卷膜。",
      features: ["主动换气设计", "套装含换气泵，可连接二氧化碳监测器及调节阀", "防菌膜与过滤器双重保护", "自主专利技术"],
      seoTitle: "无糖透气培养盒 | 富龙塑业",
      metaDescription: "富龙塑业无糖透气培养盒采用主动换气设计，可外接换气泵、二氧化碳监测器及调节阀，适用于无糖培养及特殊培养环境。"
    },
    en: {
      name: "Sterile Ventilated Tissue Culture Box",
      description: "The Sugar-Free Ventilated Culture Box features an active ventilation system with an included air pump and can be connected to CO₂ monitors and airflow control valves. Its four-corner exhaust and central intake design, combined with dual protection from filtration and antimicrobial membranes, improves cultivation stability and survival rates. This product is protected by proprietary patented technology.\n\nSet Contents: Each set includes 8 sugar-free ventilated culture boxes, an air pump, air tubing, an airflow control valve, and a roll of sealing film.",
      features: ["Active ventilation system", "Includes an air pump; compatible with CO₂ monitors and airflow control valves", "Dual filtration and antimicrobial membrane protection", "Proprietary patented technology"],
      seoTitle: "Sterile Ventilated Tissue Culture Box | Fulong Plastic",
      metaDescription: "The Sugar-Free Ventilated Culture Box features active ventilation, air pump and CO₂ monitor compatibility, dual protection, and proprietary patented technology."
    }
  },
];

type FieldKey = keyof (typeof text)["zh"]["fields"];

export type SpecCard = {
  id: string;
  image?: string;
  imageFit?: "cover" | "contain";
  name?: { zh: string; en: string };
  description?: { zh: string; en: string };
  imageFileName?: string;
  sourceName?: string;
  remark?: string;
  hiddenFields?: FieldKey[];
  fieldLabels?: Partial<Record<FieldKey, { zh: string; en: string }>>;
  englishFields?: Partial<Record<FieldKey, string>>;
  fields: Partial<Record<FieldKey, string>>;
};

export type ProductSpecGroup = {
  category: "pc-series" | "pp-series" | "accessories" | "featured";
  slug: string;
  image: string;
  zh: {
    name: string;
    description?: string;
  };
  en: {
    name: string;
    description?: string;
  };
  cards: SpecCard[];
};

const pcBottleImage = "/products/pc-tissue-culture-bottles.webp";
const pcTubeImage = "/products/pc-culture-tubes.webp";
const pcCupImage = "/products/pc-wide-mouth-culture-cups.webp";
const ppContainerImage = "/products/pp-culture-containers.webp";
const ppBoxImage = "/products/pp-culture-boxes.webp";
const bagImage = "/products/heat-seal-culture-bags.webp";
const lidImage = "/products/culture-lids.webp";
const filmImage = "/products/vent-filter-patches.webp";
const basketImage = "/products/culture-baskets.jpg";
const sugarFreeImage = "/products/sugar-free-ventilated-culture-box.webp";

const heatSealCupFieldLabels = {
  topDimensions: { zh: "顶部尺寸", en: "Top Dimensions" },
  bottomDimensions: { zh: "底部尺寸", en: "Bottom Dimensions" }
};

const ventFilterPatchSpecs: Pick<SpecCard, "fields" | "fieldLabels" | "englishFields"> = {
  fields: { material: "PTFE", filterMembraneDiameter: "1.8cm / 2cm", quantity: "40枚/张" },
  fieldLabels: { filterMembraneDiameter: { zh: "膜片直径", en: "Membrane Diameter" } },
  englishFields: { filterMembraneDiameter: "18mm / 20mm", quantity: "40 Patches/Sheet" }
};

export const productSpecGroups: ProductSpecGroup[] = [
  {
    category: "pc-series",
    slug: "pc-tissue-culture-bottles",
    image: pcBottleImage,
    zh: { name: "PC组培瓶", description: "富龙塑业PC组培瓶采用高透明PC材料制造，透光性优异，便于观察培养状态。" },
    en: { name: "PC Tissue Culture Bottles", description: "Fulong PC tissue culture bottles are manufactured from high-transparency polycarbonate for excellent clarity and durability." },
    cards: [
      { id: "pc-tissue-culture-bottles-1", image: "/products/pc-bottles/96x60.webp", imageFileName: "96x60.jpg", sourceName: "96×60mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-9660", capacity: "145mL", openingDiameter: "/", bottomDiameter: "60mm", height: "96mm", material: "PC", compatibleLid: "41#" } },
      { id: "pc-tissue-culture-bottles-2", image: "/products/pc-bottles/80x60.webp", imageFileName: "80x60.jpg", sourceName: "80×60mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-8060", capacity: "160mL", openingDiameter: "/", bottomDiameter: "60mm", height: "80mm", material: "PC", compatibleLid: "53#" } },
      { id: "pc-tissue-culture-bottles-3", image: "/products/pc-bottles/57x77x77.webp", imageFileName: "57x77x77.jpg", sourceName: "57×77×77mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-577777", capacity: "180mL", openingDiameter: "/", bottomDiameter: "77x77mm", height: "57mm", material: "PC", compatibleLid: "58#" } },
      { id: "pc-tissue-culture-bottles-4", image: "/products/pc-bottles/80x77.webp", imageFileName: "80x77.jpg", sourceName: "80×77mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-8077", capacity: "240mL", openingDiameter: "/", bottomDiameter: "77mm", height: "80mm", material: "PC", compatibleLid: "60#" } },
      { id: "pc-tissue-culture-bottles-5", image: "/products/pc-bottles/72x77x77.webp", imageFileName: "72x77x77.jpg", sourceName: "72×77×77mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-727777", capacity: "250mL", openingDiameter: "/", bottomDiameter: "77x77mm", height: "72mm", material: "PC", compatibleLid: "72#" } },
      { id: "pc-tissue-culture-bottles-6", image: "/products/pc-bottles/98x67.webp", imageFileName: "98x67.jpg", sourceName: "98×67mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-9867", capacity: "250mL", openingDiameter: "/", bottomDiameter: "67mm", height: "98mm", material: "PC", compatibleLid: "61#" } },
      { id: "pc-tissue-culture-bottles-7", image: "/products/pc-bottles/90x70.webp", imageFileName: "90x70.jpg", sourceName: "90×70mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-9070", capacity: "260mL", openingDiameter: "/", bottomDiameter: "70mm", height: "90mm", material: "PC", compatibleLid: "64#" } },
      { id: "pc-tissue-culture-bottles-8", image: "/products/pc-bottles/108x68.webp", imageFileName: "108x68.jpg", sourceName: "108×68mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-10868", capacity: "270mL", openingDiameter: "/", bottomDiameter: "68mm", height: "108mm", material: "PC", compatibleLid: "60#" } },
      { id: "pc-tissue-culture-bottles-9", image: "/products/pc-bottles/96x77.webp", imageFileName: "96x77.jpg", sourceName: "96×77mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-9677", capacity: "300mL", openingDiameter: "/", bottomDiameter: "77mm", height: "96mm", material: "PC", compatibleLid: "64#" } },
      { id: "pc-tissue-culture-bottles-9a", image: "/products/pc-bottles/96×80mm（330ml）.JPG", imageFileName: "96×80mm（330ml）.JPG", sourceName: "96×80mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-9680", capacity: "330mL", openingDiameter: "/", bottomDiameter: "80mm", height: "96mm", material: "PC", compatibleLid: "64#" } },
      { id: "pc-tissue-culture-bottles-10", image: "/products/pc-bottles/96x77x77.webp", imageFileName: "96x77x77.jpg", sourceName: "96×77×77mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-967777", capacity: "350mL", openingDiameter: "/", bottomDiameter: "77x77mm", height: "96mm", material: "PC", compatibleLid: "72#" } },
      { id: "pc-tissue-culture-bottles-11", image: "/products/pc-bottles/110x77.webp", imageFileName: "110x77.jpg", sourceName: "110×77mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-11077", capacity: "350mL", openingDiameter: "/", bottomDiameter: "77mm", height: "110mm", material: "PC", compatibleLid: "64#" } },
      { id: "pc-tissue-culture-bottles-12", image: "/products/pc-bottles/108x91.webp", imageFileName: "108x91.jpg", sourceName: "108×91mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-10891", capacity: "520mL", openingDiameter: "/", bottomDiameter: "91mm", height: "108mm", material: "PC", compatibleLid: "69#" } },
      { id: "pc-tissue-culture-bottles-13", image: "/products/pc-bottles/100x95x95.webp", imageFileName: "100x95x95.jpg", sourceName: "100×95×95mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-1009595", capacity: "600mL", openingDiameter: "/", bottomDiameter: "95x95mm", height: "100mm", material: "PC", compatibleLid: "77#" } },
      { id: "pc-tissue-culture-bottles-14", image: "/products/pc-bottles/110x95x95.webp", imageFileName: "110x95x95.jpg", sourceName: "110×95×95mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-1109595", capacity: "650mL", openingDiameter: "/", bottomDiameter: "95x95mm", height: "110mm", material: "PC", compatibleLid: "95#" } },
      { id: "pc-tissue-culture-bottles-15", image: "/products/pc-bottles/145x96.webp", imageFileName: "145x96.jpg", sourceName: "145×96mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-14596", capacity: "800mL", openingDiameter: "/", bottomDiameter: "96mm", height: "145mm", material: "PC", compatibleLid: "77#" } },
      { id: "pc-tissue-culture-bottles-16", image: "/products/pc-bottles/185x96.webp", imageFileName: "185x96.jpg", sourceName: "185×96mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-BTL-18596", capacity: "1000mL", openingDiameter: "/", bottomDiameter: "96mm", height: "185mm", material: "PC", compatibleLid: "77#" } },
    ]
  },
  {
    category: "pc-series",
    slug: "pc-culture-tubes",
    image: pcTubeImage,
    zh: { name: "PC组培试管", description: "富龙塑业PC组培试管适用于植物组织培养初代培养阶段、无菌实验及科研培养应用。" },
    en: { name: "PC Culture Tubes", description: "Fulong PC culture tubes are suitable for primary culture stages, sterile laboratory work, and research applications." },
    cards: [
      { id: "pc-culture-tubes-1", image: "/products/pc-tubes/100x30.webp", imageFileName: "100x30.jpg", sourceName: "100×30mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-TUB-10030", capacity: "50mL", openingDiameter: "/", bottomDiameter: "30mm", height: "100mm", material: "PC", compatibleLid: "30#" } },
      { id: "pc-culture-tubes-2", image: "/products/pc-tubes/150x30.webp", imageFileName: "150x30.jpg", sourceName: "150×30mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-TUB-15030", capacity: "80mL", openingDiameter: "/", bottomDiameter: "30mm", height: "150mm", material: "PC", compatibleLid: "30#" } },
      { id: "pc-culture-tubes-3", image: "/products/pc-tubes/200x30.webp", imageFileName: "200x30.jpg", sourceName: "200×30mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-TUB-20030", capacity: "100mL", openingDiameter: "/", bottomDiameter: "30mm", height: "200mm", material: "PC", compatibleLid: "30#" } },
      { id: "pc-culture-tubes-4", image: "/products/pc-tubes/91x47.webp", imageFileName: "91x47.jpg", sourceName: "91×47mm", hiddenFields: ["openingDiameter"], fields: { productCode: "PC-TUB-9147", capacity: "120mL", openingDiameter: "/", bottomDiameter: "47mm", height: "91mm", material: "PC", compatibleLid: "40#" } },
    ]
  },
  {
    category: "pc-series",
    slug: "pc-wide-mouth-culture-cups",
    image: pcCupImage,
    zh: { name: "PC广口培养杯", description: "广口设计便于接种、观察和取样，适用于植物组织培养及实验培养领域。" },
    en: { name: "PC Wide-Mouth Culture Cups", description: "The wide-mouth design allows easier inoculation, observation, and sampling in tissue culture and laboratory cultivation." },
    cards: [
      { id: "pc-wide-mouth-culture-cups-1", image: "/products/pc-wide-mouth-cups/65x90x82.webp", imageFileName: "65x90x82.jpg", sourceName: "65×90×82mm", fields: { productCode: "PC-CUP-659082", capacity: "340mL", openingDiameter: "90mm", bottomDiameter: "82mm", height: "65mm", material: "PC", compatibleLid: "90#" } },
      { id: "pc-wide-mouth-culture-cups-2", image: "/products/pc-wide-mouth-cups/85x90x81.webp", imageFileName: "85x90x81.jpg", sourceName: "85×90×81mm", fields: { productCode: "PC-CUP-859081", capacity: "430mL", openingDiameter: "90mm", bottomDiameter: "81mm", height: "85mm", material: "PC", compatibleLid: "90#" } },
      { id: "pc-wide-mouth-culture-cups-3", image: "/products/pc-wide-mouth-cups/95x90x83-vent.webp", imageFileName: "95x90x83-vent.jpg", sourceName: "95×90×83mm", fields: { productCode: "PC-CUP-959083-V", capacity: "/", openingDiameter: "90mm", bottomDiameter: "83mm", height: "95mm", material: "PC", compatibleLid: "透气款" } },
      { id: "pc-wide-mouth-culture-cups-4", image: "/products/pc-wide-mouth-cups/125x90x83-vent.webp", imageFileName: "125x90x83-vent.jpg", sourceName: "125×90×83mm", fields: { productCode: "PC-CUP-1259083-V", capacity: "/", openingDiameter: "90mm", bottomDiameter: "83mm", height: "125mm", material: "PC", compatibleLid: "透气款" } },
      { id: "pc-wide-mouth-culture-cups-5", image: "/products/pc-wide-mouth-cups/95x90x83-solid.webp", imageFileName: "95x90x83-solid.jpg", sourceName: "95×90×83mm", fields: { productCode: "PC-CUP-959083-S", capacity: "/", openingDiameter: "90mm", bottomDiameter: "83mm", height: "95mm", material: "PC", compatibleLid: "密封款" } },
      { id: "pc-wide-mouth-culture-cups-6", image: "/products/pc-wide-mouth-cups/125x90x83-solid.webp", imageFileName: "125x90x83-solid.jpg", sourceName: "125×90×83mm", fields: { productCode: "PC-CUP-1259083-S", capacity: "/", openingDiameter: "90mm", bottomDiameter: "83mm", height: "125mm", material: "PC", compatibleLid: "密封款" } },
    ]
  },
  {
    category: "pp-series",
    slug: "pp-culture-containers",
    image: ppContainerImage,
    zh: { name: "PP组培容器", description: "富龙塑业PP组培容器采用优质PP材料制造，可进行高温高压灭菌，适用于科研实验、植物组织培养及商业化组培生产。" },
    en: { name: "PP Tissue Culture Containers", description: "Polypropylene tissue culture containers for laboratory tissue culture, commercial micropropagation, and routine culture management." },
    cards: [
      { id: "pp-culture-containers-1", image: "/products/pp-containers/68x67x55-2cm.webp", imageFileName: "68x67x55-2cm.webp", sourceName: "68×67×55mm", hiddenFields: ["compatibleLid"], fields: { productCode: "PP-CON-686755", capacity: "160mL", openingDiameter: "67mm", bottomDiameter: "55mm", height: "68mm", material: "PP", filterMembraneDiameter: "2cm", closureType: "按压式", compatibleLid: "/" } },
      { id: "pp-culture-containers-3", image: "/products/pp-containers/73x100x77.webp", imageFileName: "73x100x77.jpg", sourceName: "73×100×77mm", hiddenFields: ["compatibleLid"], fields: { productCode: "PP-CON-7310077", capacity: "300mL", openingDiameter: "100mm", bottomDiameter: "77mm", height: "73mm", material: "PP", filterMembraneDiameter: "2cm", closureType: "按压式", compatibleLid: "/" } },
      { id: "pp-culture-containers-4", image: "/products/pp-containers/90x120x92.webp", imageFileName: "90x120x92.jpg", sourceName: "90×120×92mm", hiddenFields: ["compatibleLid"], fields: { productCode: "PP-CON-9012092", capacity: "500mL", openingDiameter: "120mm", bottomDiameter: "92mm", height: "90mm", material: "PP", filterMembraneDiameter: "3cm", closureType: "按压式", compatibleLid: "/" } },
      { id: "pp-culture-containers-5", image: "/products/pp-containers/110x122x96.webp", imageFileName: "110x122x96.jpg", sourceName: "110×122×96mm", hiddenFields: ["compatibleLid"], fields: { productCode: "PP-CON-11012296", capacity: "750mL", openingDiameter: "122mm", bottomDiameter: "96mm", height: "110mm", material: "PP", filterMembraneDiameter: "3cm", closureType: "按压式", compatibleLid: "/" } },
      { id: "pp-culture-containers-6", image: "/products/pp-containers/124x130x105.webp", imageFileName: "124x130x105.jpg", sourceName: "124×130×105mm", hiddenFields: ["compatibleLid"], fields: { productCode: "PP-CON-124130105", capacity: "1000mL", openingDiameter: "130mm", bottomDiameter: "105mm", height: "124mm", material: "PP", filterMembraneDiameter: "3cm", closureType: "按压式", compatibleLid: "/" } },
      { id: "pp-culture-containers-7", image: "/products/pp-culture-boxes/87x60x45.webp", imageFileName: "87x60x45.JPG", sourceName: "87×60×45mm", fields: { productCode: "PP-BOX-876045", capacity: "145–150mL", topDimensions: "87×60mm", bottomDimensions: "不适用", height: "45mm", material: "PP", closureType: "按压式", filterMembraneDiameter: "1cm" } },
      { id: "pp-culture-containers-12", image: "/products/pp-containers/75x65x70-m02.webp", imageFileName: "75x65x70-m02.webp", sourceName: "75×75×70mm", fieldLabels: { topDimensions: { zh: "顶部尺寸", en: "Top Dimensions" }, bottomDimensions: { zh: "底部尺寸", en: "Bottom Dimensions" } }, fields: { productCode: "PP-BOX-756570", capacity: "300mL", topDimensions: "75×75mm", bottomDimensions: "65×65mm", height: "70mm", material: "PP", filterMembraneDiameter: "2cm", closureType: "按压式" } },
      { id: "pp-culture-containers-8", image: "/products/pp-culture-boxes/95x80x85.JPG", imageFileName: "95x80x85.JPG", sourceName: "95×95×85mm", fields: { productCode: "PP-BOX-958085", capacity: "500mL", topDimensions: "95×95mm", bottomDimensions: "80×80mm", height: "85mm", material: "PP", closureType: "按压式", filterMembraneDiameter: "2cm" } },
      { id: "pp-culture-containers-9", image: "/products/pp-culture-boxes/110x88x95.JPG", imageFileName: "110x88x95.JPG", sourceName: "110×110×95mm", fields: { productCode: "PP-BOX-1108895", capacity: "750mL", topDimensions: "110×110mm", bottomDimensions: "88×88mm", height: "95mm", material: "PP", closureType: "按压式", filterMembraneDiameter: "3cm" } },
      { id: "pp-culture-containers-10", image: "/products/pp-culture-boxes/110x92x120.JPG", imageFileName: "110x92x120.JPG", sourceName: "110×110×120mm", fields: { productCode: "PP-BOX-11092120", capacity: "1000mL", topDimensions: "110×110mm", bottomDimensions: "92×92mm", height: "120mm", material: "PP", closureType: "按压式", filterMembraneDiameter: "3cm" } },
      { id: "pp-culture-containers-2", image: "/products/pp-containers/65x80x73.webp", imageFileName: "65x80x73.jpg", sourceName: "65×80×73mm", hiddenFields: ["compatibleLid"], fields: { productCode: "PP-CON-658073", capacity: "200mL", openingDiameter: "80mm", bottomDiameter: "73mm", height: "65mm", material: "PP", filterMembraneDiameter: "2cm", closureType: "旋拧式", compatibleLid: "/" } },
      { id: "pp-culture-containers-11", image: "/products/pp-containers/76x90x70.JPG", imageFileName: "76x90x70.JPG", sourceName: "76×90×70mm", fields: { productCode: "PP-CON-769070", capacity: "330mL", topDiameter: "90mm", bottomDiameter: "70mm", height: "76mm", material: "PP", filterMembraneDiameter: "1cm", closureType: "旋拧式" } },
    ]
  },
  {
    category: "pp-series",
    slug: "pp-culture-boxes",
    image: ppBoxImage,
    zh: { name: "一次性PP培养盒", description: "一次性PP培养盒主要用于一次性植物组织培养，无需清洗，适用于商业化组培、高周转生产及批量培养。" },
    en: { name: "Disposable PP Culture Boxes", description: "Disposable PP Culture Boxes for single-use tissue culture workflows, high-throughput production, and commercial micropropagation." },
    cards: [
      { id: "pp-culture-boxes-1", image: "/products/pp-culture-boxes/120x80x80.webp", imageFileName: "120x80x80.JPG", sourceName: "120×80×80mm", fields: { productCode: "PP-DBX-1208080", capacity: "500mL", topDimensions: "120mm", bottomDimensions: "80mm", height: "80mm", material: "PP", filterMembraneDiameter: "2cm" } },
      { id: "pp-culture-boxes-2", image: "/products/pp-culture-boxes/120x90x80.webp", imageFileName: "120x90x80.JPG", sourceName: "120×90×80mm", fields: { productCode: "PP-DBX-1209080", capacity: "600mL", topDimensions: "120mm", bottomDimensions: "90mm", height: "80mm", material: "PP", filterMembraneDiameter: "2cm" } },
      { id: "pp-culture-boxes-3", image: "/products/pp-culture-boxes/120x90x100.webp", imageFileName: "120x90x100.JPG", sourceName: "120×90×100mm", fields: { productCode: "PP-DBX-12090100", capacity: "800mL", topDimensions: "120mm", bottomDimensions: "90mm", height: "100mm", material: "PP", filterMembraneDiameter: "2cm" } },
      { id: "pp-culture-boxes-5", image: "/products/pp-culture-boxes/120x88x60.webp", imageFileName: "120x88x60.JPG", sourceName: "120×88×60mm", fields: { productCode: "PP-DBX-1208860", capacity: "500mL", topDimensions: "120mm", bottomDimensions: "88mm", height: "60mm", material: "PP", filterMembraneDiameter: "2cm" } },
    ]
  },
  {
    category: "pp-series",
    slug: "heat-seal-culture-bags",
    image: "/products/self-seal-stand-up-culture-bags.jpg",
    zh: { name: "热封组培袋", description: "热封组培袋重量轻、运输方便、存储空间占用小，适用于植物组织培养及无菌培养应用。" },
    en: { name: "Heat-Seal Tissue Culture Bags", description: "Heat-seal culture bags are lightweight, easy to transport, and require minimal storage space for sterile culture applications." },
    cards: [
      { id: "heat-seal-culture-bags-1", image: "/products/culture-bags/12x14-flat.webp", imageFileName: "bag-12x14-flat.jpg", sourceName: "12×14cm 平口袋", fields: { productCode: "PP-BAG-HS-1214", length: "/", width: "12cm", height: "14cm", material: "PP", filterPatchInfo: "密封 / 单孔 / 双孔可选" } },
      { id: "heat-seal-culture-bags-2", image: "/products/culture-bags/12x8x18-standup.webp", imageFileName: "bag-12x8x18-standup.jpg", sourceName: "12×8×18cm 自立袋", fields: { productCode: "PP-BAG-HS-12818", length: "12cm", width: "8cm", height: "18cm", material: "PP", filterPatchInfo: "密封 / 单孔 / 双孔可选" } },
    ]
  },
  {
    category: "pp-series",
    slug: "self-seal-stand-up-culture-bags",
    image: bagImage,
    zh: { name: "自封自立组培袋", description: "自封自立组培袋兼具便捷封装和稳定摆放优势，适用于植物组织培养及无菌培养应用。" },
    en: { name: "Self-Seal Stand-Up Tissue Culture Bags", description: "Self-standing culture bags combine convenient sealing with stable placement for sterile culture applications." },
    cards: [
      { id: "self-seal-stand-up-culture-bags-1", image: "/products/culture-bags/12x14-standup.webp", imageFileName: "bag-12x14-standup.jpg", sourceName: "12×14cm 自立袋", fields: { productCode: "PP-BAG-ZIP-1214", length: "/", width: "12cm", height: "14cm", material: "PP", filterPatchInfo: "密封 / 单孔 / 双孔可选" } },
      { id: "self-seal-stand-up-culture-bags-2", image: "/products/culture-bags/16x18.5-standup.webp", imageFileName: "bag-16x18.5-standup.jpg", sourceName: "16×18.5cm 自立袋", fields: { productCode: "PP-BAG-ZIP-16185", length: "/", width: "16cm", height: "18.5cm", material: "PP", filterPatchInfo: "密封 / 单孔 / 双孔可选" } },
    ]
  },
  {
    category: "pp-series",
    slug: "gamma-sterilized-heat-seal-culture-cups",
    image: gammaHeatSealCoverImage,
    zh: { name: "无菌热封杯" },
    en: { name: "Gamma-Sterilized Heat-Seal Culture Cups" },
    cards: [
      { id: "heat-seal-culture-cup-60", name: { zh: "无菌热封培养杯 60mm", en: "Heat-Seal Culture Cup – 60mm Height" }, image: `${gammaHeatSealImagePath}/heat-seal-cup-60mm.webp`, imageFileName: "6cm.png", fieldLabels: heatSealCupFieldLabels, fields: { productCode: "PP-HSC-1008060", capacity: "360mL", topDimensions: "100mm", bottomDimensions: "80mm", height: "60mm", material: "PP", closureType: "热封膜封口" }, englishFields: { closureType: "Heat-Sealed Film" } },
      { id: "heat-seal-culture-cup-80", name: { zh: "无菌热封培养杯 80mm", en: "Heat-Seal Culture Cup – 80mm Height" }, image: `${gammaHeatSealImagePath}/heat-seal-cup-80mm.webp`, imageFileName: "8cm.png", fieldLabels: heatSealCupFieldLabels, fields: { productCode: "PP-HSC-1008080", capacity: "480mL", topDimensions: "100mm", bottomDimensions: "80mm", height: "80mm", material: "PP", closureType: "热封膜封口" }, englishFields: { closureType: "Heat-Sealed Film" } },
      { id: "pp-culture-boxes-4", name: { zh: "无菌热封培养杯 100mm", en: "Heat-Seal Culture Cup – 100mm Height" }, image: `${gammaHeatSealImagePath}/heat-seal-cup-100mm.webp`, imageFileName: "10cm.png", sourceName: "100×80×100mm", fieldLabels: heatSealCupFieldLabels, fields: { productCode: "PP-HSC-10080100", capacity: "600mL", topDimensions: "100mm", bottomDimensions: "80mm", height: "100mm", material: "PP", closureType: "热封膜封口" }, englishFields: { closureType: "Heat-Sealed Film" } },
      { id: "breathable-heat-seal-film-roll", name: { zh: "透气热封卷膜", en: "Breathable Heat-Seal Film Roll" }, image: `${gammaHeatSealImagePath}/breathable-heat-seal-film-roll.webp`, imageFileName: "透气.jpg", fields: { productCode: "PP-HSF-V", material: "PP", piecesPerRoll: "1000片/卷" }, englishFields: { piecesPerRoll: "1000 Pieces/Roll" } },
      { id: "non-breathable-heat-seal-film-roll", name: { zh: "密封热封卷膜", en: "Non-Breathable Heat-Seal Film Roll" }, image: `${gammaHeatSealImagePath}/non-breathable-heat-seal-film-roll.webp`, imageFileName: "不透气.png", fields: { productCode: "PP-HSF-S", material: "PP", piecesPerRoll: "1500–1700片/卷" }, englishFields: { piecesPerRoll: "1500–1700 Pieces/Roll" } },
      { id: "automatic-heat-sealing-machine", name: { zh: "自动封口机", en: "Automatic Heat-Sealing Machine" }, image: `${gammaHeatSealImagePath}/automatic-heat-sealing-machine.webp`, imageFileName: "机器.png", fields: { productCode: "EQ-HSM-01" } }
    ]
  },
  {
    category: "accessories",
    slug: "culture-lids",
    image: lidImage,
    zh: { name: "组培盖", description: "可定制透气膜，膜片直径支持1cm、2cm、3cm，安装方式支持内置膜和外置膜。" },
    en: { name: "Tissue Culture Lids", description: "Breathable membrane customization is available with 1 cm, 2 cm, and 3 cm membrane diameters, using internal or external membrane installation." },
    cards: [
      { id: "culture-lids-1", image: "/products/culture-lids/lid-30.JPG", imageFileName: "30.jpg", sourceName: "30#", fields: { productCode: "CAP-030", modelNumber: "30#" } },
      { id: "culture-lids-2", image: "/products/culture-lids/lid-40.JPG", imageFileName: "40.jpg", sourceName: "40#", fields: { productCode: "CAP-040", modelNumber: "40#" } },
      { id: "culture-lids-3", image: "/products/culture-lids/lid-52.JPG", imageFileName: "52.jpg", sourceName: "52#", fields: { productCode: "CAP-052", modelNumber: "52#" } },
      { id: "culture-lids-4", image: "/products/culture-lids/lid-53.JPG", imageFileName: "53.jpg", sourceName: "53#", fields: { productCode: "CAP-053", modelNumber: "53#" } },
      { id: "culture-lids-5", image: "/products/culture-lids/lid-54.JPG", imageFileName: "54.jpg", sourceName: "54#", fields: { productCode: "CAP-054", modelNumber: "54#" } },
      { id: "culture-lids-6", image: "/products/culture-lids/lid-55.webp", imageFileName: "55.jpg", sourceName: "55#", fields: { productCode: "CAP-055", modelNumber: "55#" } },
      { id: "culture-lids-7", image: "/products/culture-lids/lid-56.JPG", imageFileName: "56.jpg", sourceName: "56#", fields: { productCode: "CAP-056", modelNumber: "56#" } },
      { id: "culture-lids-8", image: "/products/culture-lids/lid-57.webp", imageFileName: "57.jpg", sourceName: "57#", fields: { productCode: "CAP-057", modelNumber: "57#" } },
      { id: "culture-lids-9", image: "/products/culture-lids/lid-58.JPG", imageFileName: "58.jpg", sourceName: "58#", fields: { productCode: "CAP-058", modelNumber: "58#" } },
      { id: "culture-lids-10", image: "/products/culture-lids/lid-60.JPG", imageFileName: "60.jpg", sourceName: "60#", fields: { productCode: "CAP-060", modelNumber: "60#" } },
      { id: "culture-lids-11", image: "/products/culture-lids/lid-61.JPG", imageFileName: "61.jpg", sourceName: "61#", fields: { productCode: "CAP-061", modelNumber: "61#" } },
      { id: "culture-lids-12", image: "/products/culture-lids/lid-63.webp", imageFileName: "63.jpg", sourceName: "63#", fields: { productCode: "CAP-063", modelNumber: "63#" } },
      { id: "culture-lids-13", image: "/products/culture-lids/lid-64.JPG", imageFileName: "64.jpg", sourceName: "64#", fields: { productCode: "CAP-064", modelNumber: "64#" } },
      { id: "culture-lids-14", image: "/products/culture-lids/lid-65.JPG", imageFileName: "65.jpg", sourceName: "65#", fields: { productCode: "CAP-065", modelNumber: "65#" } },
      { id: "culture-lids-15", image: "/products/culture-lids/lid-69.JPG", imageFileName: "69.jpg", sourceName: "69#", fields: { productCode: "CAP-069", modelNumber: "69#" } },
      { id: "culture-lids-16", image: "/products/culture-lids/lid-70.webp", imageFileName: "70.jpg", sourceName: "70#", fields: { productCode: "CAP-070", modelNumber: "70#" } },
      { id: "culture-lids-17", image: "/products/culture-lids/lid-72.JPG", imageFileName: "72.jpg", sourceName: "72#", fields: { productCode: "CAP-072", modelNumber: "72#" } },
      { id: "culture-lids-18", image: "/products/culture-lids/lid-75.webp", imageFileName: "75.jpg", sourceName: "75#", fields: { productCode: "CAP-075", modelNumber: "75#" } },
      { id: "culture-lids-19", image: "/products/culture-lids/lid-77.JPG", imageFileName: "77.jpg", sourceName: "77#", fields: { productCode: "CAP-077", modelNumber: "77#" } },
      { id: "culture-lids-20", image: "/products/culture-lids/lid-80.webp", imageFileName: "80.jpg", sourceName: "80#", fields: { productCode: "CAP-080", modelNumber: "80#" } },
      { id: "culture-lids-21", image: "/products/culture-lids/lid-82.webp", imageFileName: "82.jpg", sourceName: "82#", fields: { productCode: "CAP-082", modelNumber: "82#" } },
      { id: "culture-lids-22", image: "/products/culture-lids/lid-90.webp", imageFileName: "90.jpg", sourceName: "90#", fields: { productCode: "CAP-090", modelNumber: "90#" } },
      { id: "culture-lids-23", image: "/products/culture-lids/lid-95.JPG", imageFileName: "95.jpg", sourceName: "95#", fields: { productCode: "CAP-095", modelNumber: "95#" } },
    ]
  },
  {
    category: "accessories",
    slug: "sealing-film",
    image: filmImage,
    zh: { name: "封口膜", description: "富龙塑业封口膜可根据培养容器尺寸及培养需求进行定制。" },
    en: { name: "Sealing Films", description: "Sealing films can be customized according to container size and cultivation requirements." },
    cards: [
      { id: "sealing-film-1", image: "/products/sealing-films/12x12-hole10.webp", imageFileName: "film-12x12-1cm.jpg", sourceName: "12×12cm", fields: { productCode: "FILM-1212-H01", filmSize: "12×12cm", ventHoleDiameter: "1cm" } },
      { id: "sealing-film-2", image: "/products/sealing-films/12x12-hole20.webp", imageFileName: "film-12x12-2cm.jpg", sourceName: "12×12cm", fields: { productCode: "FILM-1212-H02", filmSize: "12×12cm", ventHoleDiameter: "2cm" } },
      { id: "sealing-film-3", image: "/products/sealing-films/12x12-hole30.webp", imageFileName: "film-12x12-3cm.jpg", sourceName: "12×12cm", fields: { productCode: "FILM-1212-H03", filmSize: "12×12cm", ventHoleDiameter: "3cm" } },
      { id: "sealing-film-4", image: "/products/sealing-films/14x14-hole10.webp", imageFileName: "film-14x14-1cm.jpg", sourceName: "14×14cm", fields: { productCode: "FILM-1414-H01", filmSize: "14×14cm", ventHoleDiameter: "1cm" } },
      { id: "sealing-film-5", image: "/products/sealing-films/14x14-hole20.webp", imageFileName: "film-14x14-2cm.jpg", sourceName: "14×14cm", fields: { productCode: "FILM-1414-H02", filmSize: "14×14cm", ventHoleDiameter: "2cm" } },
      { id: "sealing-film-6", image: "/products/sealing-films/14x14-hole30.webp", imageFileName: "film-14x14-3cm.jpg", sourceName: "14×14cm", fields: { productCode: "FILM-1414-H03", filmSize: "14×14cm", ventHoleDiameter: "3cm" } },
      { id: "sealing-film-7", image: "/products/sealing-films/16x16-hole10.JPG", imageFileName: "film-16x16-1cm.jpg", sourceName: "16×16cm", fields: { productCode: "FILM-1616-H01", filmSize: "16×16cm", ventHoleDiameter: "1cm" } },
      { id: "sealing-film-8", image: "/products/sealing-films/16x16-hole20.JPG", imageFileName: "film-16x16-2cm.jpg", sourceName: "16×16cm", fields: { productCode: "FILM-1616-H02", filmSize: "16×16cm", ventHoleDiameter: "2cm" } },
      { id: "sealing-film-9", image: "/products/sealing-films/16x16-hole30.JPG", imageFileName: "film-16x16-3cm.jpg", sourceName: "16×16cm", fields: { productCode: "FILM-1616-H03", filmSize: "16×16cm", ventHoleDiameter: "3cm" } },
    ]
  },
  {
    category: "accessories",
    slug: "culture-baskets",
    image: basketImage,
    zh: { name: "组培筐", description: "富龙塑业组培筐采用耐高温PP材料制造，适用于培养容器集中摆放、转运和管理。" },
    en: { name: "Tissue Culture Baskets", description: "Tissue culture baskets are manufactured from heat-resistant PP for organized placement, transportation, and management." },
    cards: [
      { id: "culture-baskets-1", image: "/products/culture-baskets/510x310x70.JPG", imageFileName: "basket-510x310x70.jpg", sourceName: "510×310×70mm", fields: { productCode: "BASKET-51031070", length: "510mm", width: "310mm", height: "70mm", weight: "270g" } },
      { id: "culture-baskets-2", image: "/products/culture-baskets/490x320x50.JPG", imageFileName: "basket-490x320x50.jpg", sourceName: "490×320×50mm", fields: { productCode: "BASKET-49032050", length: "490mm", width: "320mm", height: "50mm", weight: "300g" } },
      { id: "culture-baskets-3", image: "/products/culture-baskets/520x420x60.JPG", imageFileName: "basket-520x420x60.jpg", sourceName: "520×420×60mm", fields: { productCode: "BASKET-52042060", length: "520mm", width: "420mm", height: "60mm", weight: "430g" } },
      { id: "culture-baskets-4", image: "/products/culture-baskets/520x420x70.JPG", imageFileName: "basket-520x420x70.jpg", sourceName: "520×420×70mm", fields: { productCode: "BASKET-52042070", length: "520mm", width: "420mm", height: "70mm", weight: "440g" } },
      { id: "culture-baskets-5", image: "/products/culture-baskets/530x430x70.JPG", imageFileName: "basket-530x430x70.jpg", sourceName: "530×430×70mm", fields: { productCode: "BASKET-53043070", length: "530mm", width: "430mm", height: "70mm", weight: "480g" } },
      { id: "basket-grid-a", image: "/products/culture-baskets/600x440x60-grid-a.JPG", imageFileName: "basket-600x440x60-a.jpg", sourceName: "600×440×60mm（网格A）", fields: { productCode: "BASKET-60044060-A", length: "600mm", width: "440mm", height: "60mm", weight: "500g" } },
      { id: "basket-grid-b", image: "/products/culture-baskets/600x440x60-grid-b.JPG", imageFileName: "basket-600x440x60-b.jpg", sourceName: "600×440×60mm（网格B）", fields: { productCode: "BASKET-60044060-B", length: "600mm", width: "440mm", height: "60mm", weight: "500g" } },
      { id: "culture-baskets-8", image: "/products/culture-baskets/620x520x60.JPG", imageFileName: "basket-620x520x60.jpg", sourceName: "620×520×60mm", fields: { productCode: "BASKET-62052060", length: "620mm", width: "520mm", height: "60mm", weight: "700g" } },
      { id: "culture-baskets-9", image: "/products/culture-baskets/670x450x60.webp", imageFileName: "basket-670x450x60.jpg", sourceName: "670×450×60mm", fields: { productCode: "BASKET-67045060", length: "670mm", width: "450mm", height: "60mm", weight: "700g" } },
    ]
  },
  {
    category: "accessories",
    slug: "tissue-culture-vent-filter-patches",
    image: ventFilterPatchesImage,
    zh: { name: ventFilterPatchesCopy.zh.name },
    en: { name: ventFilterPatchesCopy.en.name },
    cards: [
      {
        id: "vent-filter-patches-type-1",
        name: { zh: "组培透气膜贴片（蓝色底纸）", en: "PTFE Vent Filter Patches – Blue Backing" },
        image: "/products/tissue-culture-vent-filter-patches/type-1.webp",
        imageFileName: "6.jpg",
        ...ventFilterPatchSpecs
      },
      {
        id: "vent-filter-patches-type-2",
        name: { zh: "组培透气膜贴片（白色底纸）", en: "PTFE Vent Filter Patches – White Backing" },
        image: "/products/tissue-culture-vent-filter-patches/white-backing.webp",
        imageFileName: "19a655933793e825a75df1f9b6ce25c7.jpg",
        ...ventFilterPatchSpecs
      }
    ]
  },
  {
    category: "featured",
    slug: "sugar-free-ventilated-culture-box",
    image: sugarFreeImage,
    zh: { name: "无糖透气培养盒", description: "每套包含8个无糖透气培养盒，并配有换气泵、皮管、阀门及缠绕卷膜。" },
    en: { name: "Sterile Ventilated Tissue Culture Box", description: "Each set includes 8 sugar-free ventilated culture boxes, an air pump, air tubing, an airflow control valve, and a roll of sealing film." },
    cards: [
      { id: "sugar-free-ventilated-culture-box-1", image: sugarFreeImage, imageFileName: "vented-culture-box.jpg", sourceName: "无糖透气培养盒", remark: "套装含换气泵、皮管、阀门及缠绕卷膜", fields: { productCode: "PP-BOX-VENT-240195170", capacity: "/", length: "240mm", width: "195mm", height: "170mm", material: "PP" } },
      {
        id: "sugar-free-ventilated-culture-box-accessories",
        name: { zh: "换气系统配件", en: "Air-Exchange System Accessories" },
        image: "/products/ventilated-culture-box-accessories.png",
        imageFit: "contain",
        description: { zh: "换气泵、皮管、阀门、缠绕卷膜", en: "Air Pump, Air Tubing, Airflow Control Valve, Sealing Film Roll" },
        fields: {}
      }
    ]
  },
];

export function getSpecGroupsByCategory(categorySlug: string) {
  return productSpecGroups.filter((group) => group.category === categorySlug);
}

export const knowledgeCategories = [
  {
    slug: "product-encyclopedia",
    zh: "产品资料库",
    en: "Product Library"
  },
  {
    slug: "tissue-culture-knowledge",
    zh: "组织培养知识库",
    en: "Tissue Culture Knowledge Base"
  },
  {
    slug: "faq",
    zh: "常见问题",
    en: "FAQ"
  },
  {
    slug: "industry-news-insights",
    zh: "行业资讯",
    en: "Industry Insights"
  }
] as const;

export function getCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter((product) => product.category === categorySlug);
}

export function getKnowledgeCategory(slug: string) {
  return knowledgeCategories.find((category) => category.slug === slug);
}

export function getArticlesByCategory(categorySlug: string) {
  return articles.filter((article) => article.category === categorySlug);
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function normalizePath(path: string) {
  if (path === "/") {
    return "/";
  }
  return path.replace(/\/+$/, "");
}

export function localizePath(path: string, locale: Locale) {
  const normalizedPath = normalizePath(path);
  if (locale === "en") {
    return normalizedPath === "/" ? "/en" : `/en${normalizedPath}`;
  }
  return normalizedPath;
}

export function productPath(product: Product, locale: Locale) {
  const base =
    product.category === "featured"
      ? `/products/featured/${product.slug}`
      : `/products/${product.category}/${product.slug}`;
  return localizePath(base, locale);
}
