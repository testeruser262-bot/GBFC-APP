import React from 'react';
import { Alert } from 'react-native';
import PlayerForm from './PlayerForm';

export default function EditPlayerScreen({ navigation, route }) {
  const player = route?.params?.player || {};

  const handleUpdate = (payload) => {
    // Hook to POST /club-players/update/{player.playerId}
    Alert.alert(
      'Player Updated',
      `${payload.first_name} ${payload.last_name} updated successfully.`,
      [{ text: 'OK', onPress: () => navigation?.goBack?.() }]
    );
  };

  return (
    <PlayerForm
      mode="edit"
      title="Edit Player"
      submitLabel="Update Player"
      initialPlayer={player}
      onSubmit={handleUpdate}
      navigation={navigation}
    />
  );
}