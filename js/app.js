// App.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';

const App = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [shipping, setShipping] = useState('0');
    const [quantity, setQuantity] = useState(1);

    const hargaPakan = 150000;

    const hitungTotal = () => {
        const ongkosKirim = shipping ? parseInt(shipping) : 0;
        return (hargaPakan * quantity) + ongkosKirim;
    };

    const handleSubmit = () => {
        if (!name || !email || !phone || !address || shipping === '0') {
            Alert.alert('Error', 'Semua kolom wajib diisi!');
            return;
        }
        Alert.alert('Success', 'Pembayaran berhasil! Terima kasih telah berbelanja.');
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Checkout Pakan Kucing Premium</Text>
            <Text style={styles.subheader}>Berikan yang terbaik untuk si manis kesayangan Anda!</Text>

            <Text style={styles.sectionHeader}>Informasi Pengiriman</Text>
            <TextInput placeholder="Nama Lengkap" style={styles.input} value={name} onChangeText={setName} />
            <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
            <TextInput placeholder="Nomor Telepon" style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
            <TextInput placeholder="Alamat Lengkap" style={styles.input} value={address} onChangeText={setAddress} multiline />

            <Text style={styles.sectionHeader}>Metode Pengiriman</Text>
            <TextInput placeholder="Pilih Pengiriman" style={styles.input} value={shipping} onChangeText={setShipping} />

            <Text style={styles.sectionHeader}>Jumlah</Text>
            <View style={styles.quantityContainer}>
                <Button title="-" onPress={() => setQuantity(quantity > 1 ? quantity - 1 : 1)} />
                <Text style={styles.quantity}>{quantity}</Text>
                <Button title="+" onPress={() => setQuantity(quantity < 10 ? quantity + 1 : 10)} />
            </View>

            <Text style={styles.total}>Total: Rp {hitungTotal().toLocaleString('id-ID')}</Text>
            <Button title="Bayar Sekarang" onPress={handleSubmit} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#F7F5FF',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    subheader: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 15,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    quantity: {
        fontSize: 18,
        marginHorizontal: 10,
    },
    total: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 20,
        textAlign: 'center',
    },
});

export default App;
