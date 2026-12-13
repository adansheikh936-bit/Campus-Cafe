import { FlatList, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU = [
  { id: '1', name: 'Chicken Biryani', price: 250, details: 'Served hot and with Raita'},
  { id: '2', name: 'Chicken Sandwich', price: 120, details: 'grilled chicken with mild spices' },
  { id: '3', name: 'Samosa Plate', price: 100 },
  { id: '4', name: 'Zinger Burger', price: 350 },
  { id: '5', name: 'Doodh Patti Chai', price: 60, details: 'made with ilaichi and sugar included'},
];

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chai Point Cafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
         <MenuCard name={item.name} price={item.price} details={item.details} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'white' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 4 },
  count: { fontSize: 14, color: 'grey', marginBottom: 12 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  name: { fontSize: 16 },
  price: { fontSize: 16, fontWeight: '600' },
  empty: { fontSize: 16, textAlign: 'center', marginTop: 40, color: '#999' },
});