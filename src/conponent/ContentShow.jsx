import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

const ContentShow = ({
  title,
  setTitle,
  content,
  setContent,
  buttonOne,
  buttonTwo,
  txt,
}) => {
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.field}>
          <Text style={styles.label}>Title</Text>

          <TextInput
            value={title}
            placeholder="add title"
            placeholderTextColor={'gray'}
            editable={txt === 'Save' ? true : false}
            onChangeText={setTitle}
            style={[styles.input, { maxHeight: txt === 'Save' ? 80 : null }]}
            multiline
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Content</Text>

          <TextInput
            value={content}
            placeholder="add content"
            placeholderTextColor={'gray'}
            editable={txt === 'Save' ? true : false}
            onChangeText={setContent}
            multiline
            style={[styles.input, { maxHeight: txt === 'Save' ? 280 : null }]}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={buttonOne}
        >
          <Text style={styles.buttonText}>{txt}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#000' }]}
          activeOpacity={0.8}
          onPress={buttonTwo}
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ContentShow;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#000',
  },

  field: {
    marginBottom: 15,
  },

  label: {
    marginBottom: 6,
    fontSize: 15,
    fontWeight: '600',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 13,
    backgroundColor: '#f5f5f5',
    color: '#000',
    textAlign: 'justify',
  },

  button: {
    backgroundColor: '#d11a2a',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
