import { useRouter } from "next/router";

// helper: detect modular kitchen variations
const isModularKitchen = (str: string) => {
  if (!str) return false;
  return (
    str.includes("modular-kitchen") ||
    str.includes("kitchen-island-design") ||
    str.includes("simple-kitchen-planner") ||
    str.includes("kitchen-interior-design") ||
    str.includes("kitchen-designs")
  );
};

export const usePopupData = () => {
  const router = useRouter();
  const path = router?.asPath || "";
  const slug = path?.split("/")?.pop() || "";

  // --------------------------------
  // 1️⃣ Interior Pages Check (Your conditions)
  // --------------------------------
  const isInteriorsPage =
    path.startsWith("/home-interiors") ||
    path.includes("wardrobe-designs") ||
    path.startsWith("/hinged-wardrobes") ||
    path.startsWith("/walk-in-wardrobes") ||
    path.startsWith("/modular-kitchen-cost-calculator") ||
    path.startsWith("/interior-design") ||
    path.startsWith("/modular-wardrobe-cost-calculator") ||
    path.startsWith("/home-interiors-cost-calculator") ||
    isModularKitchen(path) ||
    isModularKitchen(slug);

  // --------------------------------
  // 2️⃣ Detect CATEGORY
  // --------------------------------
  const detectCategory = (): string | null => {
    // prioritise detailed conditions
    if (isModularKitchen(path) || isModularKitchen(slug)) return "kitchen";

    if (
      path.includes("wardrobe") ||
      path.includes("wardrobe-designs") ||
      path.includes("hinged-wardrobes") ||
      path.includes("walk-in-wardrobes")
    )
      return "wardrobe";

    if (isInteriorsPage) return "home";

    return null;
  };

  // --------------------------------
  // 3️⃣ Detect CITY (Dynamic)
  // --------------------------------
  const detectCity = (): string | null => {
    const cityList = ["bangalore", "noida", "hyderabad", "mumbai", "pune", "delhi"];

    for (const city of cityList) {
      if (path.includes(city)) return city;
    }
    return null;
  };

  const category = detectCategory();
  const city = detectCity();

  // --------------------------------
  // 4️⃣ Base Category Config
  // --------------------------------
  const baseCategoryConfig: any = {
    kitchen: {
      title: "on your Kitchen Design",
      rightImg:
        "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/kitchen-design-popup.png",
      rightImgM:
        "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/kitchen-design-m.jpg",
      banner: null,
    },

    wardrobe: {
      title: "on your Wardrobe Design",
      rightImg:
        "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/wardrobe-design-popup.png",
      rightImgM:
        "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/wardrobe-design-m.jpg",
      banner: null,
    },

    home: {
      title: "on your Home Interiors",
      rightImg:
        "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/home-interior-popup.png",
      rightImgM:
        "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/home-interior-m.jpg",
      banner: null,
    },
  };

  // --------------------------------
  // 5️⃣ City Banner Mapping
  // --------------------------------
  const cityBannerConfig: any = {
    bangalore:
      "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/login-bangalore-text.png?v=2",
    noida:
      "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/login-noida-text.png?v=2",
    hyderabad:
      "https://images.woodenstreet.de/image/data/ws-nextjs/lead-modal/login-hyderabad-text.png?v=2",
  };

  // --------------------------------
  // 6️⃣ Final Merge Logic
  // --------------------------------
  if (!category) return null;

  return {
    ...baseCategoryConfig[category],
    category: category,
    banner: city ? cityBannerConfig[city] ?? null : null,
  };
};
