import React from 'react';
import ProgramForm from './ProgramForm';

export default function EditProgramScreen({ navigation, route }) {
  const program = route?.params?.program || null;

  return (
    <ProgramForm
      mode="edit"
      initialData={program}
      navigation={navigation}
    />
  );
}