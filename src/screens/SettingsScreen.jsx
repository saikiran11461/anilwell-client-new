import React from 'react';
import { View, Text } from 'react-native';

const SettingsScreen = () => {
  return (
    <View className="flex-1 justify-center items-center bg-gray-100">
      <Text className="text-2xl font-bold mb-3 text-gray-800">Settings Screen</Text>
      <Text className="text-base text-gray-600">App settings and preferences</Text>
    </View>
  );
};

export default SettingsScreen;
