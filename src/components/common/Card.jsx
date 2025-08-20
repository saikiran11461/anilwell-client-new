import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useColors } from '../../contexts/ThemeContext';

const Card = ({ 
  children, 
  title, 
  subtitle,
  onPress,
  variant = 'default',
  padding = 'medium',
  shadow = true,
  style,
  contentStyle,
  ...props 
}) => {
  const colors = useColors();

  const getCardStyle = () => {
    const baseStyle = {
      borderRadius: 12,
      borderWidth: 1,
    };

    // Padding variants
    const paddingStyles = {
      none: { padding: 0 },
      small: { padding: 12 },
      medium: { padding: 16 },
      large: { padding: 24 },
    };

    // Variant styles
    const variantStyles = {
      default: {
        backgroundColor: colors.white,
        borderColor: colors.border,
      },
      primary: {
        backgroundColor: colors.primaryOpacity10,
        borderColor: colors.primary,
      },
      secondary: {
        backgroundColor: colors.backgroundSecondary,
        borderColor: colors.border,
      },
      outlined: {
        backgroundColor: 'transparent',
        borderColor: colors.border,
      },
      elevated: {
        backgroundColor: colors.white,
        borderColor: colors.border,
        elevation: 4,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
    };

    // Shadow styles
    const shadowStyle = shadow && variant !== 'elevated' ? {
      elevation: 2,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    } : {};

    return [baseStyle, paddingStyles[padding], variantStyles[variant], shadowStyle];
  };

  const CardContent = () => (
    <View style={[getCardStyle(), style]} {...props}>
      {title && (
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </View>
      )}
      <View style={contentStyle}>
        {children}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <CardContent />
      </TouchableOpacity>
    );
  }

  return <CardContent />;
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
  },
});

export default Card;
