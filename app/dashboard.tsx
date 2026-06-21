import React from 'react';
import { StyleSheet, Text, View, Image, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';

const transactions = [
  {
    id: "1",
    title: "Spotify",
    subtitle: "Music Subscription",
    amount: -9.99,
    date: "2025-12-18",
    type: "expense",
    icon: "spotify",
  },
  {
    id: "2",
    title: "Amazon",
    subtitle: "Online Shopping",
    amount: -120.0,
    date: "2025-12-17",
    type: "expense",
    icon: "cart",
  },
  {
    id: "3",
    title: "Salary",
    subtitle: "Monthly Payment",
    amount: 4500.0,
    date: "2025-12-15",
    type: "income",
    icon: "briefcase",
  },
  {
    id: "4",
    title: "Netflix",
    subtitle: "Video Subscription",
    amount: -15.99,
    date: "2025-12-14",
    type: "expense",
    icon: "television",
  },
  {
    id: "5",
    title: "Freelance",
    subtitle: "Project Payment",
    amount: 850.0,
    date: "2025-12-12",
    type: "income",
    icon: "laptop",
  },
];

export default function Dashboard() {
  
  const renderTransactionIcon = (iconName: string) => {
    switch (iconName) {
      case 'spotify':
        return <FontAwesome name="spotify" size={24} color="#1DB954" />;
      case 'cart':
        return <Ionicons name="cart" size={24} color="#e67e22" />;
      case 'briefcase':
        return <FontAwesome name="briefcase" size={24} color="#2980b9" />;
      case 'television':
        return <FontAwesome name="tv" size={24} color="#e74c3c" />;
      case 'laptop':
        return <FontAwesome name="laptop" size={24} color="#9b59b6" />;
      default:
        return <Ionicons name="cash" size={24} color="#7f8c8d" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* 1. HEADER ZONE */}
        <View style={styles.header}>
          <Image 
            source={{ uri: "https://st4.depositphotos.com/4678277/28917/i/450/depositphotos_289173464-stock-photo-close-up-photo-amazing-he.jpg" }} 
            style={styles.avatar} 
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.welcomeText}>Welcome Back!</Text>
            <Text style={styles.userName}>John Doe</Text>
          </View>
          <View style={styles.notificationContainer}>
            <Ionicons name="notifications" size={26} color="white" />
            <View style={styles.badge}><Text style={styles.badgeText}>1</Text></View>
          </View>
        </View>

        {/* 2. BALANCE CARD ZONE */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceTitle}>Total Balance</Text>
          <Text style={styles.balanceAmount}>$12,345.67</Text>
          
          <View style={styles.actionButtonsRow}>
            <Pressable style={styles.actionButton}>
              <Ionicons name="paper-plane" size={16} color="#3498db" style={styles.btnIcon} />
              <Text style={styles.actionButtonText}>Send</Text>
            </Pressable>
            <Pressable style={styles.actionButton}>
              <Ionicons name="arrow-down" size={16} color="#3498db" style={styles.btnIcon} />
              <Text style={styles.actionButtonText}>Receive</Text>
            </Pressable>
            <Pressable style={styles.actionButton}>
              <Ionicons name="time" size={16} color="#555" style={styles.btnIcon} />
              <Text style={styles.actionButtonText}>History</Text>
            </Pressable>
          </View>
        </View>

        {/* 3. STATS SECTION (Income / Expenses) */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, styles.incomeCard]}>
            <View style={[styles.statIconCircle, { backgroundColor: '#e8f8f5' }]}>
              <Ionicons name="arrow-up" size={20} color="#2ecc71" />
            </View>
            <View style={styles.statTextContainer}>
              <Text style={styles.statLabel}>Income</Text>
              <Text style={styles.incomeValue}>+$5,200</Text>
            </View>
          </View>

          <View style={[styles.statCard, styles.expenseCard]}>
            <View style={[styles.statIconCircle, { backgroundColor: '#fdebd0' }]}>
              <Ionicons name="arrow-down" size={20} color="#e74c3c" />
            </View>
            <View style={styles.statTextContainer}>
              <Text style={styles.statLabel}>Expenses</Text>
              <Text style={styles.expenseValue}>-$2,150</Text>
            </View>
          </View>
        </View>

        {/* 4. TRANSACTIONS LIST ZONE */}
        <View style={styles.transactionsContainer}>
          <Text style={styles.sectionTitle}>Transactions</Text>
          
          <FlatList
            data={transactions}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isExpense = item.type === 'expense';
              return (
                <View style={styles.transactionItem}>
                  <View style={styles.iconWrapper}>
                    {renderTransactionIcon(item.icon)}
                  </View>
                  
                  <View style={styles.transactionDetails}>
                    <Text style={styles.transTitle}>{item.title}</Text>
                    <Text style={styles.transSubtitle}>{item.subtitle}</Text>
                  </View>
                  
                  <Text style={[
                    styles.transAmount, 
                    isExpense ? styles.minusAmount : styles.plusAmount
                  ]}>
                    {isExpense ? '' : '+'}${Math.abs(item.amount).toFixed(2)}
                  </Text>
                </View>
              );
            }}
          />
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f6fa',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  /* Header Styles */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5dade2',
    padding: 15,
    borderRadius: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  welcomeText: {
    color: '#e8f4f8',
    fontSize: 14,
  },
  userName: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  notificationContainer: {
    position: 'relative',
    padding: 5,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  /* Balance Card Styles */
  balanceCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20,
  },
  balanceTitle: {
    color: '#7f8c8d',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  balanceAmount: {
    color: '#2c3e50',
    fontSize: 32,
    fontWeight: 'bold',
    backgroundColor: '#ebf5fb',
    width: '100%',
    textAlign: 'center',
    paddingVertical: 15,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9f9',
    borderWidth: 1,
    borderColor: '#e5e7e9',
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnIcon: {
    marginRight: 6,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
  },
  /* Stats Section Styles */
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    marginBottom: 25,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
  },
  incomeCard: {
    backgroundColor: '#ebf5fb', // Легкий зеленувато-блакитний відтінок
  },
  expenseCard: {
    backgroundColor: '#ffadac', // Світло-червоний під фон макета
  },
  statIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statTextContainer: {
    marginLeft: 12,
    justifyContent: 'center',
  },
  statLabel: {
    color: '#7f8c8d',
    fontSize: 12,
    fontWeight: '500',
  },
  incomeValue: {
    color: '#27ae60',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
  expenseValue: {
    color: '#c0392b',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
  /* Transactions Styles */
  transactionsContainer: {
    flex: 1, // Займає весь залишковий простір
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f4f6fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionDetails: {
    flex: 1,
    marginLeft: 15,
  },
  transTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  transSubtitle: {
    fontSize: 12,
    color: '#95a5a6',
    marginTop: 2,
  },
  transAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  minusAmount: {
    color: '#c0392b',
  },
  plusAmount: {
    color: '#27ae60',
  },
});