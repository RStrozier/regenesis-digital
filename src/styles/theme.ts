// src/styles/theme.ts
export const theme = {
    colors: {
        primary: {
            main: "#FCE07E", // yellow
            secondary: "#323232", // black
            accent: "#D4F170", // green
        },
        secondary: {
            main: "#595855", //brown
            secondary: "#f4e5b3", //beige
            accent: "#D9EA75" //green
        },
        text: {
            main: "#323232" // black
        }
    },
};

export type Theme = typeof theme;