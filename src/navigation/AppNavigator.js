import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import EditAdminProfileScreen from '../screens/EditAdminProfileScreen';
import DrawerNavigator from './DrawerNavigator';
import ProgramCreate from '../screens/Program/Create';
import ProgramEdit from '../screens/Program/Edit';
import ProgramView from '../screens/Program/View';
import ProgramFinancials from '../screens/Program/Financials';
import PlayerCreate from '../screens/Players/Create';
import PlayerEdit from '../screens/Players/Edit';
import PlayerView from '../screens/Players/View';
import PlayerFinancials from '../screens/Players/Financials';
import ManagerCreate from '../screens/Managers/Create';
import ManagerEdit from '../screens/Managers/Edit';
import ManagerView from '../screens/Managers/View';

import TeamCreate from '../screens/Teams/Create';
import TeamEdit from '../screens/Teams/Edit';
import TeamView from '../screens/Teams/View';
import TeamFinancials from '../screens/Teams/Financials';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (

    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
      }}
    >

      {/* LOGIN SCREEN */}

      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="ProgramCreate"
        component={ProgramCreate}
      />

      <Stack.Screen
        name="ProgramEdit"
        component={ProgramEdit}
      />

      <Stack.Screen
        name="ProgramView"
        component={ProgramView}
      />

      <Stack.Screen
        name="ProgramFinancials"
        component={ProgramFinancials}
      />

      <Stack.Screen
        name="PlayerCreate"
        component={PlayerCreate}
      />

      <Stack.Screen
        name="PlayerEdit"
        component={PlayerEdit}
      />

      <Stack.Screen
        name="PlayerView"
        component={PlayerView}
      />

      <Stack.Screen
        name="PlayerFinancials"
        component={PlayerFinancials}
      />

      <Stack.Screen
        name="ManagerCreate"
        component={ManagerCreate}
      />

      <Stack.Screen
        name="ManagerEdit"
        component={ManagerEdit}
      />

      <Stack.Screen
        name="ManagerView"
        component={ManagerView}
      />

      <Stack.Screen
        name="TeamCreate"
        component={TeamCreate}
      />

      <Stack.Screen
        name="TeamEdit"
        component={TeamEdit}
      />

      <Stack.Screen
        name="TeamView"
        component={TeamView}
      />

      <Stack.Screen
        name="TeamFinancials"
        component={TeamFinancials}
      />

      {/* AFTER LOGIN */}

      <Stack.Screen
        name="Main"
        component={DrawerNavigator}
      />

      <Stack.Screen name="Edit Admin Profile" component={EditAdminProfileScreen} />

    </Stack.Navigator>

  );

}
