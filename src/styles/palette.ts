export interface Palette {
    /** #05004D */
    themeDarkest: string;

    /** #1D236D */
    themeDarker: string;

    /** #323881 */
    themeDark: string;

    /** #3E459F */
    themeDarkAlt: string;

    /** #4A52BD */
    themePrimary: string;

    /** rgb(74, 82, 189) */
    themePrimaryRGB: string;

    /** #646ECA */
    themeSecondary: string;

    /** #818DD7 */
    themeTertiary: string;

    /** #A6B0E2 */
    themeLight: string;

    /** #D4D5EF */
    themeLighter: string;

    /** #F1F1FA */
    themeLighterAlt: string;

    /** #0072D0 */
    information: string;

    /** #F5FAFF */
    informationLight: string;

    /** #E5681F */
    warning: string;

    /** #FFF4DF */
    warningLight: string;

    /** #D01B1B */
    error: string;

    /** #FDF6F6 */
    errorLight: string;

    /** #00A84E */
    successful: string;

    /** #F5FFF9 */
    successfulLight: string;

    /** #000000 */
    black: string;

    /** #171D24 */
    galaxy: string;

    /** #323E4D */
    slate: string;

    /** #1C1E22 */
    gray10: string;

    /** #252526 */
    gray9: string;

    /** #3E3F40 */
    gray8: string;

    /** #565759 */
    gray7: string;

    /** #707174 */
    gray6: string;

    /** #858587 */
    gray5: string;

    /** #A3A4A6 */
    gray4: string;

    /** #C4C6C8 */
    gray3: string;

    /** #E8E9EA */
    gray2: string;

    /** #F2F3F4 */
    gray1: string;

    /** #FFFFFF */
    white: string;

    /** linear-gradient(90deg, #0695C8, #6353D5) */
    confidenceBold: string;

    /** linear-gradient(90deg, #18E9BA, #697BD6) */
    confidenceRefined: string;

    /** linear-gradient(90deg, #EF483D, #FDCA41) */
    confidenceBright: string;

    /** 0 0 2px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.14) */
    shadow4: string;

    /** 0 0 2px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.14) */
    shadow8: string;

    /** 0 0 2px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.14) */
    shadow16: string;

    /** 0 0 8px rgba(0, 0, 0, 0.12), 0 32px 64px rgba(0, 0, 0, 0.14) */
    shadow64: string;
}

export const palette: Palette = {
    themeDarkest: "#05004D",
    themeDarker: "#1D236D",
    themeDark: "#323881",
    themeDarkAlt: "#3E459F",
    themePrimary: "#4A52BD",
    themePrimaryRGB: "rgb(74, 82, 189)",
    themeSecondary: "#646ECA",
    themeTertiary: "#818DD7",
    themeLight: "#A6B0E2",
    themeLighter: "#D4D5EF",
    themeLighterAlt: "#F1F1FA",

    information: "#0072D0",
    informationLight: "#F5FAFF",

    warning: "#E5681F",
    warningLight: "#FFF4DF",

    error: "#D01B1B",
    errorLight: "#FDF6F6",

    successful: "#00A84E",
    successfulLight: "#F5FFF9",

    black: "#000000",
    galaxy: "#171D24",
    slate: "#323E4D",

    gray10: "#1C1E22",
    gray9: "#252526",
    gray8: "#3E3F40",
    gray7: "#565759",
    gray6: "#707174",
    gray5: "#858587",
    gray4: "#A3A4A6",
    gray3: "#C4C6C8",
    gray2: "#E8E9EA",
    gray1: "#F2F3F4",

    white: "#FFFFFF",

    confidenceBold: "linear-gradient(90deg, #0695C8, #6353D5)",
    confidenceRefined: "linear-gradient(90deg, #18E9BA, #697BD6)",
    confidenceBright: "linear-gradient(90deg, #EF483D, #FDCA41)",

    shadow4: "0 0 2px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.14)",
    shadow8: "0 0 2px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.14)",
    shadow16: "0 0 2px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.14)",
    shadow64: "0 0 8px rgba(0, 0, 0, 0.12), 0 32px 64px rgba(0, 0, 0, 0.14)",
};
