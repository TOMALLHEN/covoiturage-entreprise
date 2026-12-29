import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const profileStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },

  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  title: {
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },

  text: {
    fontSize: theme.typography.body,
    color: theme.colors.textSecondary,
  },

  mine: {
    color: theme.colors.primary,
    fontWeight: "bold",
  },
});