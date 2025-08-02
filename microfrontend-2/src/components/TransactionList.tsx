import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { request } from 'graphql-request';
import { GET_TRANSACTIONS } from '../graphql/graphql'; // remove `.ts` extension!

const endpoint = 'http://localhost:4000/graphql';

type Transaction = {
  id: string;
  type: string;
  amount: number;
  description: string;
  date: string;
};

type ResponseType = {
  allTransactions: Transaction[];
};

const TransactionList = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    request<ResponseType>(endpoint, GET_TRANSACTIONS)
      .then((data) => {
        setTransactions(data.allTransactions);
      })
      .catch((err) => {
        console.error('Error fetching transactions:', err);
      });
  }, []);

  return (
    <View style={{ padding: 10 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>All Transactions</Text>
      {transactions.map((tx) => (
        <View key={tx.id} style={{ marginBottom: 10 }}>
          <Text>Type: {tx.type}</Text>
          <Text>Amount: ₹{tx.amount}</Text>
          <Text>Description: {tx.description}</Text>
          <Text>Date: {tx.date}</Text>
        </View>
      ))}
    </View>
  );
};

export default TransactionList;
