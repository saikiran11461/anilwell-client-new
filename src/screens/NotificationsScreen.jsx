import React from 'react';
import { View, Text } from 'react-native';

const NotificationsScreen = () => {
  return (
    <View className="flex-1 justify-center items-center bg-gray-100">
      <Text className="text-2xl font-bold mb-3 text-gray-800">Notifications Screen</Text>
      <Text className="text-base text-gray-600">Your notifications appear here</Text>
    </View>
  );
};

export default NotificationsScreen;
