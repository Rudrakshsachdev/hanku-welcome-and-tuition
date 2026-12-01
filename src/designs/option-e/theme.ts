/** The logo's own gradient (blue -> indigo -> purple), used as the progression scale. */
export const stageColors = {
  intro: {
    solid: "bg-brand-blue",
    text: "text-[#1C6AAF]",
    soft: "bg-[#E8F1FA]",
    border: "border-brand-blue",
  },
  foundations: {
    solid: "bg-brand-indigo",
    text: "text-brand-indigo",
    soft: "bg-[#ECEDF9]",
    border: "border-brand-indigo",
  },
  applied: {
    solid: "bg-brand-purple",
    text: "text-brand-purple",
    soft: "bg-[#F1E9F7]",
    border: "border-brand-purple",
  },
} as const;
