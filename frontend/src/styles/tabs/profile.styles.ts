import { StyleSheet } from "react-native";
import { theme } from "../../theme";

export const profileStyles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
    paddingTop: 64,
  },

  identity: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },

  initials: {
    fontSize: theme.typography.title,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  infos: {
    flex: 1,
  },

  name: {
    fontSize: theme.typography.title,
    fontWeight: "bold",
    color: theme.colors.text,
  },

  job: {
    marginTop: theme.spacing.xs,
    color: theme.colors.textSecondary,
  },
});