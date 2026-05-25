import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, { useState, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import DataBase from '../db/database';

const NotesList = () => {
  const navigation = useNavigation();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      allNotes();
    }, []),
  );
  const allNotes = () => {
    setLoading(true);
    try {
      const note = DataBase.getAllNotes();
      setNotes(note);
    } catch (error) {
    } finally {
      setLoading(true);
    }
  };
  console.log(notes);

  if (!loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={'#006ad4'} size={'large'} />
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.heading}>My Notes</Text>

      {notes.length === 0 ? (
        <View
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
          <Text>Click on Add button Add your Notes</Text>
        </View>
      ) : (
        <View>
          <FlatList
            data={notes}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                  </Text>

                  <Text style={styles.content} numberOfLines={2}>
                    {item.content}
                  </Text>
                </View>

                <View style={styles.actions}>
                  <Text style={{ flex: 1,fontWeight : '600' }}>
                    {item.updated_at.split('T')[0]}
                  </Text>
                  <TouchableOpacity
                    style={[styles.iconBtn, { backgroundColor: '#007cd5' }]}
                    onPress={() =>
                      navigation.navigate('SaveEdit', { note: item })
                    }
                  >
                    <Text style={styles.txt}>EDIT</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('Delete', { note: item })
                    }
                    style={[styles.iconBtn, { backgroundColor: '#f12b2b' }]}
                  >
                    <Text style={styles.txt}>DELETE</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            ListFooterComponent={<View style={{ marginTop: 50 }} />}
          />
        </View>
      )}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('SaveEdit')}
      >
        <Text style={{ fontWeight: '700', color: '#FFF' }}>ADD</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default NotesList;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  heading: {
    fontSize: 20,
    fontWeight: '400',
    textAlign: 'center',
    color: '#000',
    letterSpacing: 1,
    marginBottom: 20,
  },

  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },

  card: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },

  cardContent: {
    marginBottom: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },

  content: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
  txt: {
    fontWeight: '700',
    color: '#FFF',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
    gap: 8,
  },

  iconBtn: {
    paddingHorizontal: 4,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fab: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#006ad4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
});
