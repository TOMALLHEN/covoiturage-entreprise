import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const detailStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },

  label: {
    marginTop: theme.spacing.md,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },

  value: {
    fontSize: theme.typography.subtitle,
    color: theme.colors.text,
  },

  message: {
    marginTop: theme.spacing.lg,
    textAlign: "center",
    color: theme.colors.text,
  },
});