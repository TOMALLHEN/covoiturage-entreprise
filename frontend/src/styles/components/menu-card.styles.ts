import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const menuCardStyles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  infos: {
    flex: 1,
  },

  title: {
    fontSize: theme.typography.body,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  text: {
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.small,
    color: theme.colors.textSecondary,
  },

  arrow: {
    fontSize: theme.typography.title,
    color: theme.colors.text,
  },
});