import { Text, TextInput, TextInputProps } from "react-native";
import { loginStyles as styles } from "../styles/auth/login.styles";

type Props = TextInputProps & {
  label: string;
};

export function Input({ label, ...props }: Props) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} {...props} />
    </>
  );
}