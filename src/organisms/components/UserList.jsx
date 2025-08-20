import React from 'react';
import { View, Text, FlatList } from 'react-native';
import UserCard from '../../modlecules/components/UserCard';

const UserList = ({ users, onEditUser, onDeleteUser, title = "Users" }) => {
  const renderUser = ({ item }) => (
    <UserCard 
      user={item} 
      onEdit={onEditUser}
      onDelete={onDeleteUser}
    />
  );

  return (
    <View className="flex-1 bg-gray-100">
      <Text className="text-2xl font-bold p-5 text-gray-800">{title}</Text>
      <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        className="pb-5"
      />
    </View>
  );
};

export default UserList;
