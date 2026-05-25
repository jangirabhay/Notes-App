import { StyleSheet, Text, StatusBar, Alert } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import DataBase from '../db/database';
import { useNavigation } from '@react-navigation/native';
import ContentShow from '../conponent/ContentShow';

const NoteDelete = ({ route }) => {
  const note = route?.params?.note || '';
  console.log(note);
  const navigation = useNavigation();
  const handleDelete = () => {
    try {
      DataBase.deleteNote(note.id);
      navigation.goBack();
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Try again');
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.heading}>Delete Note</Text>
      <ContentShow
        title={note.title}
        content={note.content}
        buttonOne={handleDelete}
        buttonTwo={() => navigation.goBack()}
        txt={'Delete'}
      />
    </SafeAreaView>
  );
};

export default NoteDelete;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: '400',
    marginBottom: 20,
    alignSelf: 'center',
  },
});
