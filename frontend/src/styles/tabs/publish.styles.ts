import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const publishStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },

  title: {
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },

  message: {
    marginTop: theme.spacing.md,
    textAlign: "center",
    color: theme.colors.text,
  },
});