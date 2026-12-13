import { FlatList, Button, StyleSheet, Text, View } from 'react-native';
import { useState} from 'react';
import MenuCard from '../components/MenuCard';


const MENU = [
  { id: '1', name: 'Chicken Biryani', price: 250, details: 'Served hot and with Raita'},
  { id: '2', name: 'Chicken Sandwich', price: 120, details: 'grilled chicken with mild spices' },
  { id: '3', name: 'Samosa Plate', price: 100 },
  { id: '4', name: 'Zinger Burger', price: 350 },
  { id: '5', name: 'Doodh Patti Chai', price: 60, details: 'made with ilaichi and sugar included'},
];

export default function Index() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAddItem = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chai Point Cafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddItem(item.price)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
      />

      <View style={styles.footer}>
        <Text style={styles.order}>Items: {count}</Text>
        <Text style={styles.order}>Total: Rs. {total}</Text>
        <Button title="Clear Order" onPress={handleClear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'white' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 4 },
  count: { fontSize: 14, color: 'grey', marginBottom: 12 },
  footer: { borderTopWidth: 1, borderColor: 'lightgray', paddingTop: 12 },
  order: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  name: { fontSize: 16 },
  price: { fontSize: 16, fontWeight: '600' },
  empty: { fontSize: 16, textAlign: 'center', marginTop: 40, color: '#999' },
});