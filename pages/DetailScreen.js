import React, { useState } from 'react';

import {View, Text,TouchableOpacity,Alert,TextInput,StyleSheet, ScrollView,Platform} from 'react-native';

const BASE_URL = 'http://10.1.11.81:8080';

export default function DetailScreen({ route, navigation }) {
  const existing = route.params?.contact || null;
  const isEdit = existing !== null;

  const [firstName, setFirstName] = useState(existing?.firstName || '');
  const [lastName, setLastName] = useState(existing?.lastName || '');
  const [birthDate, setBirthDate] = useState(existing?.birthDate || '');
  const [phoneNumber, setPhoneNumber] = useState(existing?.phoneNumber || '');
  const [status, setStatus] = useState(existing?.status || '');
  const [address, setAddress] = useState(existing?.address || '');

  const handleCreate = async () => {
    if (!firstName) {
      Alert.alert('Validasi', 'Nama tidak boleh kosong!');
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/api/phonebooks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, birthDate, phoneNumber, status, address }),
      });
      if (res.ok) {
        Alert.alert('Sukses', 'Data berhasil ditambahkan!');
        navigation.goBack();
      } else {
        Alert.alert('Error', 'Gagal menambahkan data');
      }
    } catch (e) {
      Alert.alert('Error', 'Tidak dapat terhubung ke server');
    }
  };

const handleUpdate = async () => {
  if (!firstName) {
    Alert.alert('Validasi', 'Nama tidak boleh kosong!');
    return;
  }
  try {

    const res = await fetch(`${BASE_URL}/api/phonebooks/${existing.idContact}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName, lastName, birthDate, phoneNumber, status, address }),
    });
    
    console.log('Response status:', res.status);
    
    if (res.ok) {
      Alert.alert('Sukses', 'Data berhasil diupdate!');
      navigation.goBack();
    } else {
      const errorText = await res.text();
      console.log('Error response:', errorText); 
      Alert.alert('Error', `Gagal mengupdate data: ${res.status}`);
    }
  } catch (e) {
    console.log('Catch error:', e);
    Alert.alert('Error', 'Tidak dapat terhubung ke server');
  }
};


const handleDelete = () => {
  const confirmMessage = `Yakin ingin menghapus "${firstName} ${lastName}"?`;
  
  const deleteAction = async () => {
    try {
      console.log('Menghapus ID:', existing.idContact);
      
      const response = await fetch(`${BASE_URL}/api/phonebooks/${existing.idContact}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok || response.status === 204) {
        if (Platform.OS === 'web') {
          alert('Sukses! Data berhasil dihapus.');
        } else {
          Alert.alert('Sukses', 'Data berhasil dihapus!');
        }
        navigation.goBack();
      } else {
        const errorText = await response.text();
        console.log('Error:', errorText);
        if (Platform.OS === 'web') {
          alert(`Gagal menghapus: ${response.status}`);
        } else {
          Alert.alert('Error', `Gagal menghapus: ${response.status}`);
        }
      }
    } catch (error) {
      console.log('Catch error:', error);
      if (Platform.OS === 'web') {
        alert('Tidak dapat terhubung ke server: ' + error.message);
      } else {
        Alert.alert('Error', 'Tidak dapat terhubung ke server: ' + error.message);
      }
    }
  };
  
  if (Platform.OS === 'web') {
    if (window.confirm(confirmMessage)) {
      deleteAction();
    }
  } else {
    Alert.alert(
      'Konfirmasi Hapus',
      confirmMessage,
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Hapus', style: 'destructive', onPress: deleteAction },
      ]
    );
  }
};


  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.btnKembali}>
        <Text style={styles.textBtnKembali}>← Kembali</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
          placeholder="First Name"
        />

        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
          placeholder="Last Name"
        />

        <Text style={styles.label}>Birth Date</Text>
        <TextInput
          style={styles.input}
          value={birthDate}
          onChangeText={setBirthDate}
          placeholder="YYYY-MM-DD"
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={phoneNumber}
          onChangeText={(val) => setPhoneNumber(val.replace(/[^0-9]/g, ''))}
          placeholder="Phone Number"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Status</Text>
        <TextInput
          style={styles.input}
          value={status}
          onChangeText={(val) => setStatus(val.replace(/[^12]/g, ''))}
          placeholder="1 = Married, 2 = Single"
          keyboardType="numeric"
          maxLength={1}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          placeholder="Address"
        />

        {!isEdit ? (
          <TouchableOpacity style={styles.btnTambah} onPress={handleCreate}>
            <Text style={styles.btnText}>+ Add Data</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.btnUpdate} onPress={handleUpdate}>
              <Text style={styles.btnText}>Update</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnDelete} onPress={handleDelete}>
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
  },
  btnTambah: {
    backgroundColor: '#add8e6',
    alignItems: 'center',
    marginTop: 20,
    padding: 12,
    borderRadius: 8,
  
  },
  btnUpdate: {
    alignItems: 'center',
    flex: 1,
     padding: 12,
    backgroundColor: '#ffc107',
    
  },
  btnDelete: {
    flex: 1,
     padding: 12,
    backgroundColor: '#dc3545',
    alignItems: 'center',
  },
  btnText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 14,
  },
  btnKembali: {
   backgroundColor: '#000dff',
     paddingHorizontal: 12,
    paddingVertical: 6,
   
  },
  textBtnKembali: {
    color: '#ffffff',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    marginBottom: 30,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
    marginTop: 10,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fafafa',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10,
  },
});