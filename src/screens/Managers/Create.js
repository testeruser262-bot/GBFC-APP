import React from 'react';
import { Alert } from 'react-native';
import ManagerForm from './ManagerForm';

export default function AddManagerScreen({ navigation }) {
  const handleCreate = (payload) => {
    // Hook to POST /manager/store
    Alert.alert(
      'Manager Created',
      `${payload.manager_name} created successfully.`,
      [{ text: 'OK', onPress: () => navigation?.goBack?.() }]
    );
  };

  return (
    <ManagerForm
      mode="create"
      title="Add Manager"
      submitLabel="Add Manager"
      onSubmit={handleCreate}
      navigation={navigation}
    />
  );
}