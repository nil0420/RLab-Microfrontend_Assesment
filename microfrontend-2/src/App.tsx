import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TransactionList from './components/TransactionList';
import TransactionDetails from './components/TransactionDetails';

const App = () => {
  return (
    <View style={styles.screen}>
     

      <View style={styles.container}>
        <Text style={styles.title}>Microfrontend 2 - Transaction History</Text>
        <TransactionList />
        <TransactionDetails />
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#242424',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
  },
  container: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 8,
    marginTop: 30,
    marginBottom: 30,
    maxWidth: 800,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
});

export default App;
