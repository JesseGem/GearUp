import { TouchableOpacity, Text, StyleSheet, type TouchableOpacityProps } from 'react-native';

type PrimaryButtonProps = TouchableOpacityProps & {
  title: string;
};

export function PrimaryButton({ title, style, ...props }: PrimaryButtonProps) {
  return (
    <TouchableOpacity style={[styles.button, style]} activeOpacity={0.8} {...props}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1f2937',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  text: {
    color: '#f9fafb',
    fontWeight: '700',
    fontSize: 16,
  },
});
