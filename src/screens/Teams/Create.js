import React from 'react';
import { Alert } from 'react-native';
import TeamForm from './TeamForm';

export default function AddTeamScreen({ navigation }) {
  const handleCreate = (payload) => {
    // Hook to POST /club-teams/store
    Alert.alert(
      'Team Created',
      `${payload.team_name} created successfully.`,
      [{ text: 'OK', onPress: () => navigation?.goBack?.() }]
    );
  };

  return (
    <TeamForm
      mode="create"
      title="Add Team"
      submitLabel="Add Team"
      onSubmit={handleCreate}
      navigation={navigation}
    />
  );
}