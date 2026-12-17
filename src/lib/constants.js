export const POSTS_PER_PAGE = 6;

export const DATE_FORMAT = {
  year: "numeric",
  month: "long",
  day: "numeric",
};

export function formatDate(value) {
  return new Date(value).toLocaleDateString("ar-EG", DATE_FORMAT);
}

// أولويات اللون لكل تصنيف (الملف يعطي لوناً لكل تصنيف)
export const CATEGORY_STYLES = {
  emerald: {
    bg: "from-orange-500 to-yellow-500",
    light: "bg-orange-500/10",
    text: "text-orange-500",
    icon: "fa-solid fa-sun",
  },
  purple: {
    bg: "from-orange-600 to-orange-400",
    light: "bg-orange-500/10",
    text: "text-orange-500",
    icon: "fa-solid fa-user",
  },
  blue: {
    bg: "from-orange-500 to-yellow-500",
    light: "bg-orange-500/10",
    text: "text-orange-500",
    icon: "fa-solid fa-mountain-sun",
  },
  orange: {
    bg: "from-orange-500 to-yellow-500",
    light: "bg-orange-500/10",
    text: "text-orange-500",
    icon: "fa-solid fa-sliders",
  },
};

export function categoryStyle(color) {
  return CATEGORY_STYLES[color] ?? CATEGORY_STYLES.orange;
}
