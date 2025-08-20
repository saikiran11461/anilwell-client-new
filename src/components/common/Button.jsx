import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useColors } from '../../contexts/ThemeContext';

const Button = ({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  loading = false,
  icon = null,
  style,
  textStyle,
  ...props 
}) => {
  const colors = useColors();

  const getButtonStyle = () => {
    const baseStyle = {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      flexDirection: 'row',
    };

    // Size variants
    const sizeStyles = {
      small: { paddingHorizontal: 12, paddingVertical: 8, minHeight: 36 },
      medium: { paddingHorizontal: 16, paddingVertical: 12, minHeight: 44 },
      large: { paddingHorizontal: 24, paddingVertical: 16, minHeight: 52 },
    };

    // Variant styles
    const variantStyles = {
      primary: {
        backgroundColor: disabled ? colors.gray300 : colors.primary,
        borderWidth: 0,
      },
      secondary: {
        backgroundColor: disabled ? colors.gray100 : colors.backgroundSecondary,
        borderWidth: 1,
        borderColor: disabled ? colors.gray300 : colors.border,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: disabled ? colors.gray300 : colors.primary,
      },
      ghost: {
        backgroundColor: 'transparent',
        borderWidth: 0,
      },
      danger: {
        backgroundColor: disabled ? colors.gray300 : colors.error,
        borderWidth: 0,
      },
    };

    return [baseStyle, sizeStyles[size], variantStyles[variant]];
  };

  const getTextStyle = () => {
    const baseTextStyle = {
      fontWeight: '600',
      textAlign: 'center',
    };

    // Size text styles
    const sizeTextStyles = {
      small: { fontSize: 14 },
      medium: { fontSize: 16 },
      large: { fontSize: 18 },
    };

    // Variant text styles
    const variantTextStyles = {
      primary: { color: disabled ? colors.gray500 : colors.textOnPrimary },
      secondary: { color: disabled ? colors.gray400 : colors.textPrimary },
      outline: { color: disabled ? colors.gray400 : colors.primary },
      ghost: { color: disabled ? colors.gray400 : colors.primary },
      danger: { color: disabled ? colors.gray500 : colors.white },
    };

    return [baseTextStyle, sizeTextStyles[size], variantTextStyles[variant]];
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'primary' || variant === 'danger' ? colors.white : colors.primary} 
        />
      ) : (
        <>
          {icon && <Text style={{ marginRight: 8 }}>{icon}</Text>}
          <Text style={[getTextStyle(), textStyle]}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;
