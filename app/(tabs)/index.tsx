import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const PRODUCTS = [{ id: '1', name: 'T-Shirt', price: '₱500' }, { id: '2', name: 'Jeans', price: '₱1200' }];

export default function ShopScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.price}</Text>
            <TouchableOpacity style={styles.btn}><Text style={{color:'#fff'}}>Add to Cart</Text></TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: { padding: 20, backgroundColor: '#eee', marginBottom: 10, borderRadius: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  btn: { backgroundColor: '#000', marginTop: 10, padding: 10, borderRadius: 5 }
});