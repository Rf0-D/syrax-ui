import type { SVGProps } from "react"

type Palette = Partial<Record<"base" | "face" | "crest" | "horns" | "cheeks" | "mark" | "eyes" | "nose", string>>

export type ColdDragonProps = SVGProps<SVGSVGElement> & {
  size?: number | string
  colors?: Palette
}

export default function ColdDragon({
  size = 40, colors = {}, ...props
}: ColdDragonProps) {
  const { base = "#0A1946", face = "#5159FA", horns = "#69E0FC", eyes = "#FFFFFF",
    crest = face, cheeks = horns, mark = horns, nose = base } = colors
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="27 42 1200 1200"
      width={size} height={size} role="img" aria-label="Dragón de Cold.dev" {...props}>
      <path data-cold="base" fill={base} d="M627 1176 493 1089 460 1019 389 982 303 914 206 877 258 846 135 696 290 715 210 540 139 495 268 420 320 330 303 404 470 510 470 425 552 473 627 270 702 473 784 425 784 510 951 404 934 330 986 420 1115 495 1044 540 964 715 1119 696 996 846 1048 877 951 914 865 982 794 1019 761 1089Z" />
      <path data-cold="face" fill={face} d="M627 1176 493 1089 481 994 360 894 401 841 582 960 564 851 355 708 328 616 552 732 627 854 702 732 926 616 899 708 690 851 672 960 853 841 894 894 773 994 761 1089Z" />
      <path data-cold="crest" fill={crest} d="M627 270 702 473 657 615 627 668 597 615 552 473Z" />
      <path data-cold="horns" fill={horns} d="M417 108 166 359 139 495 483 715 450 578 268 420Z M837 108 1088 359 1115 495 771 715 804 578 986 420Z" />
      <path data-cold="cheeks" fill={cheeks} d="M135 696 364 811 337 890 389 982 303 914 206 877 258 846Z M1119 696 890 811 917 890 865 982 951 914 1048 877 996 846Z" />
      <path data-cold="mark" fill={mark} d="M503 551 597 610 627 661 657 610 751 551 664 649 627 780 590 649Z" />
      <path data-cold="eyes" fill={eyes} d="M403 757 540 852 556 871 456 851Z M851 757 714 852 698 871 798 851Z" />
      <path data-cold="nose" fill={nose} d="M537 1009 579 1034 598 1098 554 1056Z M717 1009 675 1034 656 1098 700 1056Z" />
    </svg>
  )
}
