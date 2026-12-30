import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const registerStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl * 2,
  },

  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },

  option: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.sm,
  },

  selected: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },

  link: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
    textAlign: "center",
    color: theme.colors.primary,
  },
});