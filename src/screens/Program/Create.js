import React from 'react';
import ProgramForm from './ProgramForm';

export default function AddProgramScreen({ navigation }) {
  return <ProgramForm mode="create" navigation={navigation} />;
}