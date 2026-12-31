import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const homeStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  banner: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },

  bannerTitle: {
    fontSize: 27,
    fontWeight: "900",
    color: theme.colors.text,
  },

  bannerText: {
    marginTop: theme.spacing.md,
    fontSize: theme.typography.body,
    color: theme.colors.text,
  },

  section: {
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.md,
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  message: {
    color: theme.colors.textSecondary,
  },
});