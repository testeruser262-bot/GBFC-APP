import React from 'react';
import { Alert } from 'react-native';
import PlayerForm from './PlayerForm';

export default function AddPlayerScreen({ navigation }) {
  const handleCreate = (payload) => {
    // Hook to POST /club-players/store
    Alert.alert(
      'Player Created',
      `${payload.first_name} ${payload.last_name} created successfully.`,
      [{ text: 'OK', onPress: () => navigation?.goBack?.() }]
    );
  };

  return (
    <PlayerForm
      mode="create"
      title="Add Player"
      submitLabel="Save Player"
      onSubmit={handleCreate}
      navigation={navigation}
    />
  );
}