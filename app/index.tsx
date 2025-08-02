import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function HomeScreen() {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const response = await fetch('https://srest.com/accounts.json');
        const rawData = await response.json();

        const mappedData = rawData.map((item: any) => ({
          account_name: item.product ?? 'N/A',
          interest_rate: item.interest !== undefined ? `${item.interest.toFixed(2)}%` : 'N/A',
          minimum_deposit:
            item.minimum !== undefined
              ? `£${item.minimum}`
              : item['minimum '] !== undefined
              ? `£${item['minimum ']}`
              : 'N/A',
          interest_type: item.type ?? 'N/A',
        }));

        setAccounts(mappedData);
      } catch (error) {
        console.error('Error fetching accounts:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAccounts();
  }, []);

  const nextAccount = () => {
    setCurrentIndex((prev) => (prev + 1) % accounts.length);
  };

  const prevAccount = () => {
    setCurrentIndex((prev) => (prev - 1 + accounts.length) % accounts.length);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.loadingText}>Loading accounts...</Text>
      </SafeAreaView>
    );
  }

  const currentAccount = accounts[currentIndex];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Savings accounts</Text>

      <View style={styles.table}>
        <View style={styles.row}>

          <Text style={styles.cellLabel}>Products</Text>
          <Text style={styles.cellValue}>{currentAccount.account_name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Interest rate</Text>
          <Text style={styles.cellValue}>{currentAccount.interest_rate}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Minimum Deposit</Text>
          <Text style={styles.cellValue}>{currentAccount.minimum_deposit}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cellLabel}>Interest Type</Text>
          <Text style={styles.cellValue}>{currentAccount.interest_type}</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={prevAccount}>
          <Text style={styles.button}>&lt; Fixed saver</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={nextAccount}>
          <Text style={styles.button}>Offset saver &gt;</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    // पूरे screen का container, content center में होगा
    container: {
      flex: 1,
      padding: 16,
      justifyContent: 'center', // vertically center
      backgroundColor: '#fff', // background white रखा है
    },
  
    // जब loading हो रही होगी तो center में दिखाने के लिए
    center: {
      flex: 1,
      justifyContent: 'center', // vertical center
      alignItems: 'center', // horizontal center
    },
  
    // Main Title "Savings accounts" का style
    title: {
      fontSize: 70, // font size बड़ा
      fontWeight: 'bold', // bold text
      alignSelf: 'center', // horizontally center
      marginBottom: 40, // नीचे space
      fontFamily: 'monospace', // hand-drawn जैसा feel देने के लिए
      textShadowColor: '#ccc', // हल्का सा shadow
      textShadowOffset: { width: 1, height: 1 }, // shadow की position
      textShadowRadius: 2, // shadow blur
    },
  
    // Table का outer style, border, padding, shadow वगैरह
    table: {
      borderWidth: 2, // मोटी border
      borderColor: '#000', // काली border
      borderRadius: 10, // थोड़ी rounded corners
      padding: 16, // अंदर का padding
      marginBottom: 20, // नीचे space
      backgroundColor: '#f9f9f9', // हल्का greyish background
      shadowColor: '#000', // shadow का color
      shadowOpacity: 0.2, // shadow की transparency
      shadowOffset: { width: 2, height: 2 }, // shadow की position
      shadowRadius: 4, // shadow blur
      elevation: 3, // Android के लिए shadow
      borderStyle: 'dashed', // डैश वाली border, sketch जैसा feel
    },
  
    // Table के अंदर की हर row का style
    row: {
      flexDirection: 'row', // row में content रखना
      justifyContent: 'center', // left और right के बीच space
      paddingVertical: 10, // ऊपर-नीचे padding
      borderBottomWidth: 1, // नीचे line
      borderBottomColor: '#000', // line का color
      borderBottomStyle: 'dotted', // dotted line, sketch feel
    },
  
    // Row में label वाला text (left side)
    cellLabel: {
      fontWeight: 'bold', // bold text
      fontSize: 16, // font size
      flex: 1, // पूरा space बराबर लेना
      fontFamily: 'monospace', // sketch जैसा font feel
      color: '#333', // text का dark grey color
    },
  
    // Row में value वाला text (right side)
    cellValue: {
      fontSize: 16, // font size
      flex: 1, // पूरा space बराबर लेना
      textAlign: 'right', // text को right align करना
      fontFamily: 'monospace', // sketch जैसा font feel
      color: '#555', // text का थोड़ा हल्का grey color
    },
  
    // नीचे के दो buttons (Prev, Next) को horizontally रखना
    buttonContainer: {
      flexDirection: 'row', // row में buttons
      justifyContent: 'space-between', // left और right के तरफ
    },
  
    // Button का text style
    button: {
      color: '#0066cc', // नीला color
      fontSize: 16, // font size
      textDecorationLine: 'underline', // underline करना text को
      fontFamily: 'monospace', // sketch जैसा font feel
      textShadowColor: '#ccc', // हल्का सा shadow
      textShadowOffset: { width: 1, height: 1 }, // shadow position
      textShadowRadius: 1, // shadow blur
    },
  
    // Loading time पर दिखने वाला "Loading accounts..." text का style
    loadingText: {
      fontSize: 16, // font size
      color: '#007bff', // नीला color
      marginTop: 10, // ऊपर से space
      fontFamily: 'monospace', // sketch जैसा font feel
    },
  });
  

























