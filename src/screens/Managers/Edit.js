import React from 'react';
import { Alert } from 'react-native';
import ManagerForm from './ManagerForm';

export default function EditManagerScreen({ navigation, route }) {
  const manager = route?.params?.manager || {};

  const handleUpdate = (payload) => {
    // Hook to POST /manager/update
    Alert.alert(
      'Manager Updated',
      `${payload.manager_name} updated successfully.`,
      [{ text: 'OK', onPress: () => navigation?.goBack?.() }]
    );
  };

  return (
    <ManagerForm
      mode="edit"
      title="Edit Manager"
      submitLabel="Update Manager"
      initialManager={manager}
      onSubmit={handleUpdate}
      navigation={navigation}
    />
  );
}