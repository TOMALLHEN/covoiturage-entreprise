import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const chipStyles = StyleSheet.create({
  chip: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
  },

  active: {
    backgroundColor: theme.colors.primary,
  },

  label: {
    fontSize: theme.typography.small,
    color: theme.colors.text,
  },

  activeLabel: {
    color: theme.colors.surface,
  },
});