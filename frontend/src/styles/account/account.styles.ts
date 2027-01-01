import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const accountStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },

  link: {
    textAlign: "center",
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },

  note: {
    marginVertical: theme.spacing.md,
    color: theme.colors.textSecondary,
  },
});