import { Text, View, StyleSheet } from "react-native";

export default function CompletedScreen() {
  return (
    <View style={styles. container}>
      <Text style={styles.container}>
        Your completed tasks:
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
  },
  header: {

  }

});
