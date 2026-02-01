import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    FlatList,
    RefreshControl,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import BottomNav from "../components/BottomNav";

// Mock data untuk development - sesuai migration
const mockTransactions = [
  {
    id: 1,
    user_id: 1,
    category_id: 1,
    type: "income",
    amount: "5000000.00",
    description: "Monthly Salary",
    transaction_date: "2024-01-15",
    notes: "Salary from main job",
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-15T10:00:00Z",
    category: {
      id: 1,
      name: "Salary",
      type: "income"
    }
  },
  {
    id: 2,
    user_id: 1,
    category_id: 2,
    type: "expense",
    amount: "250000.00",
    description: "Grocery Shopping",
    transaction_date: "2024-01-14",
    notes: "Weekly groceries",
    created_at: "2024-01-14T15:30:00Z",
    updated_at: "2024-01-14T15:30:00Z",
    category: {
      id: 2,
      name: "Food & Dining",
      type: "expense"
    }
  },
  {
    id: 3,
    user_id: 1,
    category_id: 3,
    type: "expense",
    amount: "150000.00",
    description: "Electric Bill",
    transaction_date: "2024-01-13",
    notes: "Monthly electricity payment",
    created_at: "2024-01-13T09:00:00Z",
    updated_at: "2024-01-13T09:00:00Z",
    category: {
      id: 3,
      name: "Utilities",
      type: "expense"
    }
  },
  {
    id: 4,
    user_id: 1,
    category_id: 4,
    type: "income",
    amount: "2000000.00",
    description: "Freelance Project",
    transaction_date: "2024-01-12",
    notes: "Web development project",
    created_at: "2024-01-12T14:00:00Z",
    updated_at: "2024-01-12T14:00:00Z",
    category: {
      id: 4,
      name: "Freelance",
      type: "income"
    }
  },
];

export default function TransactionsScreen() {
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState("all"); // all | income | expense

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      // API call sesuai routes
      // GET /api/transactions - index
      const response = await getTransactions();
      setTransactions(response.data || response);
      setLoading(false);
    } catch (error) {
      console.error("Failed to load transactions:", error);
      // Fallback ke mock data untuk development
      setTransactions(mockTransactions);
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTransactions();
    setRefreshing(false);
  };

  const filteredTransactions = transactions.filter((transaction) => {
    if (selectedTab === "all") return true;
    return transaction.type === selectedTab;
  });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const balance = totalIncome - totalExpense;

  const renderTransaction = ({ item }) => {
    const amount = parseFloat(item.amount);
    
    return (
      <TouchableOpacity style={styles.transactionItem}>
        <View style={styles.transactionLeft}>
          <View style={[
            styles.transactionIcon,
            { backgroundColor: item.type === "income" ? "#D1FAE5" : "#FEE2E2" }
          ]}>
            <MaterialIcons
              name={item.type === "income" ? "arrow-downward" : "arrow-upward"}
              size={20}
              color={item.type === "income" ? "#059669" : "#DC2626"}
            />
          </View>
          <View style={styles.transactionDetails}>
            <Text style={styles.transactionTitle}>{item.description}</Text>
            <Text style={styles.transactionCategory}>{item.category?.name || 'Uncategorized'}</Text>
            <Text style={styles.transactionDate}>{item.transaction_date}</Text>
            {item.notes && <Text style={styles.transactionNotes}>{item.notes}</Text>}
          </View>
        </View>
        <Text style={[
          styles.transactionAmount,
          { color: item.type === "income" ? "#059669" : "#DC2626" }
        ]}>
          {item.type === "income" ? "+" : "-"}Rp{amount.toLocaleString()}
        </Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading transactions...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerIcon} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transactions</Text>
        <TouchableOpacity style={styles.headerIcon} onPress={() => console.log("Add transaction")}>
          <Ionicons name="add" size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Total Balance</Text>
        <Text style={styles.balanceAmount}>Rp{balance.toLocaleString()}</Text>
        <View style={styles.balanceDetails}>
          <View style={styles.balanceItem}>
            <Text style={styles.incomeLabel}>Income</Text>
            <Text style={styles.incomeAmount}>+Rp{totalIncome.toLocaleString()}</Text>
          </View>
          <View style={styles.balanceItem}>
            <Text style={styles.expenseLabel}>Expense</Text>
            <Text style={styles.expenseAmount}>-Rp{totalExpense.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === "all" && styles.activeTab]}
          onPress={() => setSelectedTab("all")}
        >
          <Text style={[styles.tabText, selectedTab === "all" && styles.activeTabText]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === "income" && styles.activeTab]}
          onPress={() => setSelectedTab("income")}
        >
          <Text style={[styles.tabText, selectedTab === "income" && styles.activeTabText]}>
            Income
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === "expense" && styles.activeTab]}
          onPress={() => setSelectedTab("expense")}
        >
          <Text style={[styles.tabText, selectedTab === "expense" && styles.activeTabText]}>
            Expense
          </Text>
        </TouchableOpacity>
      </View>

      {/* Transactions List */}
      <FlatList
        data={filteredTransactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="receipt-long" size={48} color="#9CA3AF" />
            <Text style={styles.emptyText}>No transactions found</Text>
            <Text style={styles.emptySubtext}>Add your first transaction to get started</Text>
          </View>
        }
      />

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={() => console.log("Add transaction - POST /api/transactions")}>
        <Ionicons name="add" size={24} color="#FFFFFF" />
      </TouchableOpacity>
      
      {/* Bottom Navigation */}
      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    fontSize: 16,
    color: "#6B7280",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  headerIcon: {
    width: 40,
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },

  balanceCard: {
    backgroundColor: "#1E3A8A",
    margin: 20,
    borderRadius: 16,
    padding: 20,
  },

  balanceLabel: {
    color: "#E0E7FF",
    fontSize: 14,
    marginBottom: 8,
  },

  balanceAmount: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 16,
  },

  balanceDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  balanceItem: {
    alignItems: "center",
  },

  incomeLabel: {
    color: "#D1FAE5",
    fontSize: 12,
    marginBottom: 4,
  },

  incomeAmount: {
    color: "#10B981",
    fontSize: 16,
    fontWeight: "600",
  },

  expenseLabel: {
    color: "#FEE2E2",
    fontSize: 12,
    marginBottom: 4,
  },

  expenseAmount: {
    color: "#F87171",
    fontSize: 16,
    fontWeight: "600",
  },

  filterTabs: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },

  activeTab: {
    backgroundColor: "#1E3A8A",
  },

  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },

  activeTabText: {
    color: "#FFFFFF",
  },

  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120, // Extra space for bottom nav
  },

  transactionItem: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  transactionDetails: {
    flex: 1,
  },

  transactionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },

  transactionCategory: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 2,
  },

  transactionDate: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  transactionNotes: {
    fontSize: 11,
    color: "#6B7280",
    fontStyle: "italic",
    marginTop: 2,
  },

  transactionAmount: {
    fontSize: 16,
    fontWeight: "700",
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6B7280",
    marginTop: 16,
    marginBottom: 8,
  },

  emptySubtext: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
  },

  fab: {
    position: "absolute",
    bottom: 100,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1E3A8A",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
