import React from 'react';
import { View, Text } from 'react-native';

const ReportsScreen = () => {
  return (
    <View className="flex-1 justify-center items-center bg-gray-100">
      <Text className="text-2xl font-bold mb-3 text-gray-800">Reports</Text>
      <Text className="text-base text-gray-600">Generate and view reports</Text>
    </View>
  );
};

export default ReportsScreen;
