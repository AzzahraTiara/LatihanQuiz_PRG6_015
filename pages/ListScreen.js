import React, { useState, useCallback } from 'react';
import {View, FlatList,Text, TouchableOpacity,Alert,StyleSheet, ActivityIndicator} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';


const BASE_URL = 'http://10.1.11.81:8080';

export default function ListScreen({ navigation }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/phonebooks`);
      const data = await res.json();
      setContacts(data);
    } catch (e) {
      Alert.alert('Error', 'Gagal mengambil data dari server');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchContacts();
    }, [])
  );

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('Detail Kontak', { contact: item })}>

      <Text style={styles.nomer}>{index + 1}.</Text>
      <View style={styles.info}>
        <Text style={styles.nama}>{item.firstName}</Text>
        <Text style={styles.noHp}>{item.phoneNumber}</Text>
      </View>
      <View style={[styles.badge, item.status === '1' ? styles.married : styles.single]}>
        <Text style={styles.badgeText}>{item.status === '1' ? 'M' : 'S'}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Phonebooks Apps</Text>
        <TouchableOpacity
          style={styles.btnTambah}
          onPress={() => navigation.navigate('Detail Kontak', { contact: null })}>
          <Text style={styles.btnTambahText}>+ New</Text>
        </TouchableOpacity>
      </View>
    
      {loading ? (<ActivityIndicator size="large" color="#007bff" style={{ marginTop: 40 }} />) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.idContact.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
    
  },
  btnTambah: {
    backgroundColor: '#68b1ff',
     paddingHorizontal: 12,
    paddingVertical: 6,
  },
  btnTambahText: {
    
    fontWeight: 'bold',
    fontSize: 13,
    color: '#fff',
  },
  nomer: {
    fontWeight: 'bold',
    fontSize: 16,
    width: 30,
    color: '#333',
  },
  info: {
    flex: 1,
    marginLeft: 8,
  },
  nama: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 6,
    marginHorizontal: 10,
    borderRadius: 8,
    elevation: 2,
  },
  
  noHp: {
    fontSize: 13,
    color: '#717171',
    marginTop: 2,
  },
  badge: {
    width: 50,
    height: 27,
    justifyContent: 'center',
    alignItems: 'center',
  },
  single: {
    backgroundColor: '#2db44c',
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  married: {
    backgroundColor: '#fcc00d',
  },
  
});