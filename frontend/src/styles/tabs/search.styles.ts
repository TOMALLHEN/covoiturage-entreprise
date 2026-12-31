import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const searchStyles = StyleSheet.create({
    
  title: {
    fontSize: theme.typography.subtitle,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  hint: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },

  list: {
    padding: theme.spacing.md,
  },

  filter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },

  label: {
    color: theme.colors.text,
  },

  message: {
    textAlign: "center",
    marginTop: theme.spacing.xl,
    color: theme.colors.textSecondary,
  },
});