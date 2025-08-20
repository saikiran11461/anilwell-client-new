import React from 'react';
import { View, Text } from 'react-native';
import CustomButton from '../../atmos/components/CustomButton';

const UserCard = ({ user, onEdit, onDelete, showActions = true }) => {
  return (
    <View className="bg-white p-4 my-1 mx-3 rounded-lg shadow-sm">
      <View className="mb-3">
        <Text className="text-lg font-bold text-gray-800">{user.name}</Text>
        <Text className="text-sm text-gray-600 mt-1">{user.email}</Text>
        <Text className="text-xs text-blue-500 mt-1 capitalize">{user.role}</Text>
      </View>
      
      {showActions && (
        <View className="flex-row justify-between">
          <CustomButton 
            title="Edit" 
            onPress={() => onEdit(user)}
            className="flex-1 mr-1"
            variant="primary"
          />
          <CustomButton 
            title="Delete" 
            onPress={() => onDelete(user)}
            className="flex-1 ml-1"
            variant="secondary"
          />
        </View>
      )}
    </View>
  );
};

export default UserCard;
