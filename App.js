import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {

  const [documentText, setDocumentText] = useState('');
  const [status, setStatus] = useState('Siap');

  // Load data saat aplikasi dibuka
  useEffect(() => {
    loadDocument();
  }, []);

  // Auto save setiap ada perubahan
  useEffect(() => {
    if (documentText === '') return;

    const timer = setTimeout(() => {
      saveDocument();
    }, 2000);

    return () => clearTimeout(timer);
  }, [documentText]);

  // Membaca data tersimpan
  const loadDocument = async () => {
    try {
      const savedData =
        await AsyncStorage.getItem('dokumen');

      if (savedData !== null) {
        setDocumentText(savedData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Menyimpan data otomatis
  const saveDocument = async () => {
    try {
      setStatus('Menyimpan...');

      await AsyncStorage.setItem(
        'dokumen',
        documentText
      );

      setStatus('Tersimpan ✓');
    } catch (error) {
      setStatus('Gagal Menyimpan');
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Auto Save Dokumen
      </Text>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Tulis dokumen di sini..."
        value={documentText}
        onChangeText={(text) => {
          setDocumentText(text);
          setStatus('Mengetik...');
        }}
      />

      <Text style={styles.status}>
        Status : {status}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },

  input: {
    height: 250,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 10,
    padding: 15,
    textAlignVertical: 'top'
  },

  status: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: 'bold'
  }
});