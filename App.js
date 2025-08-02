import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, ActivityIndicator, FlatList } from 'react-native';
import { fetchAccounts } from './services/api';
import AccountRow from './components/AccountRow';
import globalStyles from './styles/global';

export default function App() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const data = await fetchAccounts();
        setAccounts(data);
      } catch (error) {
        console.error("Error fetching accounts:", error);
      } finally {
        setLoading(false);
      }
    };
    loadAccounts();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={globalStyles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text>Loading accounts...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.title}>Savings Accounts</Text>
      <View style={globalStyles.header}>
        <Text style={globalStyles.headerCell}>Name</Text>
        <Text style={globalStyles.headerCell}>Number</Text>
        <Text style={globalStyles.headerCell}>Balance</Text>
        <Text style={globalStyles.headerCell}>Status</Text>
      </View>
      <FlatList
        data={accounts}
        keyExtractor={(item, index) => item.account_number || index.toString()}
        renderItem={({ item }) => <AccountRow item={item} />}
      />
    </SafeAreaView>
  );
}
