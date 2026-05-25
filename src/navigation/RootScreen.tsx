import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import NotesList from '../screen/NotesList';
import SaveEdit from '../screen/SaveEdit';
import Delete from '../screen/Delete';
const RootScreen = () => {
  const Stack = createStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="NotesList" component={NotesList} />
        <Stack.Screen name="SaveEdit" component={SaveEdit} />
        <Stack.Screen name="Delete" component={Delete} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootScreen;
