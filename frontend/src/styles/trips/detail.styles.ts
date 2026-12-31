import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const detailStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  hours: {
    marginTop: theme.spacing.xl,
    fontSize: theme.typography.heading,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  card: {
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
  },

  cardTitle: {
    fontSize: theme.typography.body,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  label: {
    marginTop: theme.spacing.xs,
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