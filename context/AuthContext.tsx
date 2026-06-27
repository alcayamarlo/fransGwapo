import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  item: { name: string; price: string };
  onAdd: () => void;
}

export default function ProductCard({ item, onAdd }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.price}</Text>
      <TouchableOpacity style={styles.btn} onPress={onAdd}>
        <Text style={{ color: '#fff' }}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, backgroundColor: '#fff', marginBottom: 15, borderRadius: 10, borderWidth: 1, borderColor: '#eee' },
  name: { fontSize: 18, fontWeight: 'bold' },
  btn: { backgroundColor: '#2e7d32', marginTop: 10, padding: 10, borderRadius: 5, alignItems: 'center' }
});