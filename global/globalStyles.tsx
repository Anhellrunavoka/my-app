import { StyleSheet } from "react-native";
export const globalStyles =StyleSheet.create({ 
    container: {
      flex: 1,
      padding:20
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      color: "tomato",
    },
    subtitle: {
      fontSize: 16,
      color: "gray",
    },
    gap:{
      height:20
    },
    link:{
      color:"blue"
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