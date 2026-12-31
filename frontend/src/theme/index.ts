// regroupe les exports du thème pour faciliter les imports dans les autres fichiers.



export const theme = {
   colors: {
    accent: "#FBE216",
    primary: "#171719",
    primaryLight: "#E9F3EC",
    background: "#F5F5F5",
    surface: "#FFFFFF",
    text: "#171719",
    textSecondary: "#727279",
    border: "#E4E1EA",
    success: "#25784B",
    error: "#D64545",
    warning: "#E6A23C",
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },

  typography: {
    small: 13,
    body: 15,
    subtitle: 18,
    title: 24,
    heading: 32,
  },

  radius: {
    sm: 6,
    md: 10,
    lg: 16,
    xl: 24,
    full: 999,
  },

  layout: {
    screen: {
      flex: 1,
      backgroundColor: "#F5F5F5",
    },
    content: {
      flexGrow: 1,
      justifyContent: "center" as const,
      padding: 24,
    },
  },
};
