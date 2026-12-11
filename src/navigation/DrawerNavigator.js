
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Sidebar from '../components/Sidebar';

import DashboardScreen from '../screens/DashboardScreen';
import SportListing from '../screens/Sports/Index';
import ProgramListing from '../screens/Program/Index';
import PlayerListing from '../screens/Players/Index';
import ManagerListing from '../screens/Managers/Index';
import TeamListing from '../screens/Teams/Index';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <Sidebar
          activeRoute={props.state.routes[props.state.index].name}
          onSelectRoute={(routeName) => {
            props.navigation.navigate(routeName);
          }}
          onClose={() => props.navigation.closeDrawer()}
        />
      )}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: 295,
          backgroundColor: '#FFFFFF',
        },
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={DashboardScreen}
      />

      <Drawer.Screen
        name="Sports"
        component={SportListing}
      />

      <Drawer.Screen
        name="ProgramListing"
        component={ProgramListing}
      />

      <Drawer.Screen
        name="PlayerListing"
        component={PlayerListing}
      />

      <Drawer.Screen
        name="ManagerListing"
        component={ManagerListing}
      />

      <Drawer.Screen
        name="TeamListing"
        component={TeamListing}
      />
      
    </Drawer.Navigator>
  );
}
