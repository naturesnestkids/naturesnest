// Theme configuration for Nature's Nest Preschool
// Using EXACT logo colors: Green #138044 and Brown #73421c

export interface Theme {
  id: number;
  name: string;
  primary: string;
  secondary: string;
  gradient: string;
  gradientHover: string;
  ring: string;
  text: string;
  textHover: string;
  border: string;
  bgGradient: string;
  iconBg: string;
  iconColor: string;
  barColor: string;
}

// Logo colors: Green #138044 (19,128,68), Brown #73421c (115,66,28)
export const themes: Theme[] = [
  {
    id: 1,
    name: "Logo Green",
    primary: "[#138044]",
    secondary: "[#73421c]",
    gradient: "from-[#138044] to-[#1aa356]",
    gradientHover: "hover:from-[#0f6636] hover:to-[#138044]",
    ring: "ring-[#138044]/50",
    text: "text-[#1aa356]",
    textHover: "hover:text-[#22c55e]",
    border: "border-[#138044]/30",
    bgGradient: "rgba(19,128,68,0.25)",
    iconBg: "bg-[#138044]/20",
    iconColor: "text-[#1aa356]",
    barColor: "bg-gradient-to-r from-[#138044] to-[#1aa356]",
  },
  {
    id: 2,
    name: "Logo Brown",
    primary: "[#73421c]",
    secondary: "[#8b5a2b]",
    gradient: "from-[#73421c] to-[#8b5a2b]",
    gradientHover: "hover:from-[#5a3416] hover:to-[#73421c]",
    ring: "ring-[#73421c]/50",
    text: "text-[#a0694d]",
    textHover: "hover:text-[#c4956c]",
    border: "border-[#73421c]/30",
    bgGradient: "rgba(115,66,28,0.25)",
    iconBg: "bg-[#73421c]/20",
    iconColor: "text-[#a0694d]",
    barColor: "bg-gradient-to-r from-[#73421c] to-[#8b5a2b]",
  },
  {
    id: 3,
    name: "Green & Brown",
    primary: "[#138044]",
    secondary: "[#73421c]",
    gradient: "from-[#138044] to-[#73421c]",
    gradientHover: "hover:from-[#0f6636] hover:to-[#5a3416]",
    ring: "ring-[#138044]/50",
    text: "text-[#1aa356]",
    textHover: "hover:text-[#22c55e]",
    border: "border-[#138044]/30",
    bgGradient: "rgba(19,128,68,0.25)",
    iconBg: "bg-[#138044]/20",
    iconColor: "text-[#1aa356]",
    barColor: "bg-gradient-to-r from-[#138044] to-[#73421c]",
  },
];

export const getTheme = (id: number): Theme => {
  return themes.find((theme) => theme.id === id) || themes[0];
};

// Default theme - Logo Green
export const defaultTheme = themes[0];
