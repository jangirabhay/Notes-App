import { StyleSheet, Text, StatusBar, Alert } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import ContentShow from '../conponent/ContentShow';
import DateBase from '../db/database';
const SaveEdit = ({ route }) => {
  const note = route?.params?.note || '';
  console.log({ Notes: note });

  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');
  const key = note.id || '';
  console.log(key);

  const navigation = useNavigation();

  const handleSubmission = () => {
    if (!title?.trim() || !content?.trim()) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    try {
      const trimmedTitle = title.trim();
      const trimmedContent = content.trim();

      if (key === '') {
        const id = Date.now();
        DateBase.addNote(id, trimmedTitle, trimmedContent);
        console.log(trimmedTitle, trimmedContent);
      } else {
        DateBase.updateNote(key, trimmedTitle, trimmedContent);
        console.log(trimmedTitle, trimmedContent);
      }
      navigation.goBack();
    } catch (error) {
      console.log('Submission Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.heading}>Create & Edit Note</Text>
      <ContentShow
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        buttonOne={handleSubmission}
        buttonTwo={() => navigation.goBack()}
        txt={'Save'}
      />
    </SafeAreaView>
  );
};

export default SaveEdit;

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
