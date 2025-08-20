import React from 'react';
import { View, Text } from 'react-native';

const DashboardScreen = () => {
  return (
    <View className="flex-1 justify-center items-center bg-gray-100">
      <Text className="text-2xl font-bold mb-3 text-gray-800">Dashboard</Text>
      <Text className="text-base text-gray-600">View your dashboard analytics</Text>
    </View>
  );
};

export default DashboardScreen;
