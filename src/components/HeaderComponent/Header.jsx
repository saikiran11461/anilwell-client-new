import { View, Text, StatusBar } from 'react-native'
import React from 'react'
import { useColors } from '../../contexts/ThemeContext'
import { SafeAreaView } from 'react-native-safe-area-context'

/**
 * Header component for Aniwell Interiors App
 * Uses tailwindcss-react-native for styling.
 */
const Header = ({ 
  title = "Aniwell Interiors",
  showBackButton = false,
  onBackPress
}) => {
  const colors = useColors()

  // Example stats - replace with real data if needed
  const stats = [
    { label: "Projects", value: "120+" },
    { label: "Clients", value: "98% Satisfied" },
    { label: "Rating", value: "4.9 ★" }
  ]

  return (
    <>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor={colors.white}
        translucent={false}
      />
      <SafeAreaView edges={['top']} className="bg-white">
        <View className="w-full h-[80vw] bg-white border-b border-gray-200 shadow-md rounded-b-3xl px-6 py-6 relative overflow-hidden">
          {/* Decorative background (optional) */}
          <View className="absolute right-0 top-0 w-32 h-32 bg-primary/20 rounded-full -z-10" />
          <View className="absolute left-0 bottom-0 w-28 h-28 bg-primary/10 rounded-full -z-10" />

          {/* Brand Section */}
          <View className="flex-row items-center mb-3">
            <View className="flex-1">
              <Text className="text-2xl font-extrabold text-primary tracking-wide">
                Aniwell
              </Text>
              <Text className="text-xs font-medium text-gray-500 mt-0.5">
                Interior Designs
              </Text>
            </View>
            <View className="w-10 h-10 bg-primary/20 rounded-full items-center justify-center">
              <Text className="text-primary font-bold text-lg">G</Text>
            </View>
          </View>

          {/* Title & Tagline */}
          <View className="mt-2 mb-2">
            <Text className="text-xl font-bold text-gray-800 mb-1 text-center">
              Transforming Spaces, Inspiring Lives
            </Text>
            <Text className="text-base text-gray-600 text-center">
              Discover stunning interior solutions for home & office. Make your dream space a reality with Aniwell.
            </Text>
          </View>

          {/* Stats Cards */}
          <View className="flex-row justify-between mt-6 mb-2">
            {stats.map((item, idx) => (
              <View
                key={item.label}
                // Slight elevation and colored border for card effect
                className="bg-white border-2 border-primary/20 rounded-2xl px-4 py-2 mx-1 items-center shadow-sm"
                style={{
                  elevation: 2,
                  shadowColor: '#aaa',
                  shadowOffset: { width: 1, height: 2 },
                  shadowOpacity: 0.08,
                  shadowRadius: 4
                }}
              >
                <Text className="text-lg font-bold text-primary">{item.value}</Text>
                <Text className="text-xs text-gray-500">{item.label}</Text>
              </View>
            ))}
          </View>

          {/* Tagline / Special Features */}
          <View className="flex-row flex-wrap justify-center mt-3 gap-2">
            <View className="bg-primary/10 px-3 py-1 rounded-full mr-2 mb-2">
              <Text className="text-xs text-primary font-semibold">
                Modern Designs
              </Text>
            </View>
            <View className="bg-primary/10 px-3 py-1 rounded-full mr-2 mb-2">
              <Text className="text-xs text-primary font-semibold">
                Fast Delivery
              </Text>
            </View>
            <View className="bg-primary/10 px-3 py-1 rounded-full mr-2 mb-2">
              <Text className="text-xs text-primary font-semibold">
                Personalized Consultation
              </Text>
            </View>
            <View className="bg-primary/10 px-3 py-1 rounded-full mr-2 mb-2">
              <Text className="text-xs text-primary font-semibold">
                100+ Happy Clients
              </Text>
            </View>
            <View className="bg-primary/10 px-3 py-1 rounded-full mb-2">
              <Text className="text-xs text-primary font-semibold">
                24/7 Support
              </Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  )
}

export default Header