import { StyleSheet,Pressable, Text, View } from 'react-native';

export default function MenuCard({ name, price, details = 'No details yet' }) {
  return (
   <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details}</Text>
    </Pressable> 
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: 'lightgray',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { fontSize: 15, marginTop: 2 },
  details: { fontSize: 13, color: 'gray', marginTop: 4 },
});