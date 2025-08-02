// File: components/AccountRow.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Colors from '../constants/Colors';

type Account = {
  account_name?: string;
  interest_rate?: string;      // 2.20%
  minimum_deposit?: string;    // £500
  interest_type?: string;      // Fixed
};

type Props = {
  item: Account;
};

const AccountRow = ({ item }: Props) => {
  return (
    <View style={styles.box}>
      <Text style={styles.accountName}>{item.account_name ?? 'N/A'}</Text>
      <Text style={styles.detail}>Interest rate: {item.interest_rate ?? 'N/A'}</Text>
      <Text style={styles.detail}>Minimum deposit: {item.minimum_deposit ?? 'N/A'}</Text>
      <Text style={styles.detail}>Interest type: {item.interest_type ?? 'N/A'}</Text>
      <View style={styles.navRow}>
        <TouchableOpacity>
          <Text style={styles.navLink}>&lt; Fixed Saver</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.navLink}>Offset Saver &gt;</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    padding: 16,
    marginVertical: 10,
    backgroundColor: '#fff',
  },
  accountName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  detail: {
    fontSize: 16,
    marginVertical: 4,
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  navLink: {
    fontSize: 14,
    color: Colors.primary,
  },
});

export default AccountRow;



