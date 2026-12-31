import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const appHeaderStyles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.xl,
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },

  logo: {
    fontSize: 26,
    fontWeight: "900",
    color: theme.colors.text,
  },

  bar: {
    width: 6,
    height: 22,
    marginHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.accent,
  },

  name: {
    fontSize: 12,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  subtitle: {
    marginTop: theme.spacing.xs,
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});