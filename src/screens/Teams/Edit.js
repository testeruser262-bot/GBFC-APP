import React from 'react';
import { Alert } from 'react-native';
import TeamForm from './TeamForm';

export default function EditTeamScreen({ navigation, route }) {
  const team = route?.params?.team || {};

  const handleUpdate = (payload) => {
    // Hook to POST /club-teams/update/{team.teamId}
    Alert.alert(
      'Team Updated',
      `${payload.team_name} updated successfully.`,
      [{ text: 'OK', onPress: () => navigation?.goBack?.() }]
    );
  };

  return (
    <TeamForm
      mode="edit"
      title="Edit Team"
      submitLabel="Update Team"
      initialTeam={team}
      onSubmit={handleUpdate}
      navigation={navigation}
    />
  );
}