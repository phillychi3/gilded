export const SITE_TITLE = "Gilded";
export const SITE_DESCRIPTION = "Gilded Demo Site";
export const SITE_URL = "https://yourdomain.com";
export const SITE_BACKGROUND = "VRChat_2025-04-08_23-54-06.047_3840x2160.png";
export const COPYRIGHT_HOLDER = "白雲";

export const AUTHOR = {
  name: "白雲",
  bio: "特別想睡覺",
  avatar:
    "https://1.gravatar.com/avatar/f96016a197c950b4662f44060325b40943ee84c756f3f16b98d0fb4869a07a48?size=256&d=initials", // 可以是 emoji 或圖片 URL
  email: "your-email@example.com",
  location: "Taiwan",
} as const;

export const QUOTES = [
  "世の中に不満があるなら自分を変えろ　それが嫌なら耳と目を閉じ口をつぐんで孤独に暮らせ",
  "あきらめたら　そこで試合終了だよ",
];

export interface SocialLink {
  name: string;
  link: string;
  icon: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    link: "https://github.com/phillychi3",
    icon: "mdi:github",
  },
  {
    name: "YouTube",
    link: "",
    icon: "mdi:youtube",
  },
  {
    name: "Twitter",
    link: "",
    icon: "mdi:twitter",
  },
  {
    name: "LinkedIn",
    link: "",
    icon: "mdi:linkedin",
  },
  {
    name: "Instagram",
    link: "",
    icon: "mdi:instagram",
  },
  {
    name: "Email",
    link: "",
    icon: "mdi:email",
  },
];

export interface NavItem {
  name: string;

  path: string;
  external?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { name: "首頁", path: "/" },
  { name: "關於", path: "/about" },
  { name: "歸檔", path: "/archive" },
  { name: "友鏈", path: "/friends" },
];

export interface Friend {
  name: string;
  url: string;
  avatar: string;
  desc: string;
}

export const FRIENDS: Friend[] = [
  {
    name: "github",
    url: "https://github.com",
    avatar: "https://avatars.githubusercontent.com/u/9919?v=4&s=640",
    desc: "just github",
  },
];

export const HOME_PAGE = {
  postsPerPage: 9,
} as const;

export const BLOG = {
  showTableOfContents: true,
  showReadingTime: true,
} as const;
