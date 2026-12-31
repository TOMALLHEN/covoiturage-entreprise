import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const registerStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  row: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },

  half: {
    flex: 1,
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
    backgroundColor: theme.colors.surface,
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