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
import BottomNav from "./components/BottomNav";

// Mock data untuk development
const mockBudgets = [
  {
    id: 1,
    category: "Food & Dining",
    budget_amount: 2000000,
    spent_amount: 1500000,
    period: "monthly",
    status: "active",
  },
  {
    id: 2,
    category: "Transportation",
    budget_amount: 1000000,
    spent_amount: 800000,
    period: "monthly",
    status: "active",
  },
  {
    id: 3,
    category: "Entertainment",
    budget_amount: 500000,
    spent_amount: 600000,
    period: "monthly",
    status: "active",
  },
];

export default function BudgetScreen() {
  const router = useRouter();
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadBudgets();
  }, []);

  const loadBudgets = async () => {
    try {
      // TODO: Implement API call
      // const response = await getBudgets();
      // setBudgets(response.data);
      
      // Mock data for now
      setTimeout(() => {
        setBudgets(mockBudgets);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error("Failed to load budgets:", error);
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBudgets();
    setRefreshing(false);
  };

  const calculatePercentage = (spent, budget) => {
    return Math.min((spent / budget) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return "#DC2626";
    if (percentage >= 70) return "#F59E0B";
    return "#10B981";
  };

  const renderBudget = ({ item }) => {
    const percentage = calculatePercentage(item.spent_amount, item.budget_amount);
    const remaining = item.budget_amount - item.spent_amount;
    const isOverBudget = remaining < 0;

    return (
      <TouchableOpacity style={styles.budgetCard}>
        <View style={styles.budgetHeader}>
          <View style={styles.budgetInfo}>
            <Text style={styles.budgetCategory}>{item.category}</Text>
            <Text style={styles.budgetPeriod}>{item.period}</Text>
          </View>
          <TouchableOpacity style={styles.moreButton}>
            <MaterialIcons name="more-vert" size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <View style={styles.budgetAmounts}>
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Budget</Text>
            <Text style={styles.budgetAmount}>Rp{item.budget_amount.toLocaleString()}</Text>
          </View>
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Spent</Text>
            <Text style={[
              styles.spentAmount,
              { color: isOverBudget ? "#DC2626" : "#6B7280" }
            ]}>
              Rp{item.spent_amount.toLocaleString()}
            </Text>
          </View>
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Remaining</Text>
            <Text style={[
              styles.remainingAmount,
              { color: isOverBudget ? "#DC2626" : "#10B981" }
            ]}>
              {isOverBudget ? "-" : "+"}Rp{Math.abs(remaining).toLocaleString()}
            </Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { 
                  width: `${percentage}%`,
                  backgroundColor: getProgressColor(percentage)
                }
              ]}
            />
          </View>
          <Text style={[
            styles.percentageText,
            { color: getProgressColor(percentage) }
          ]}>
            {percentage.toFixed(0)}%
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading budgets...</Text>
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
        <Text style={styles.headerTitle}>Budget</Text>
        <TouchableOpacity style={styles.headerIcon} onPress={() => console.log("Add budget")}>
          <Ionicons name="add" size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Monthly Budget Overview</Text>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total Budget</Text>
            <Text style={styles.summaryValue}>
              Rp{budgets.reduce((sum, b) => sum + b.budget_amount, 0).toLocaleString()}
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total Spent</Text>
            <Text style={styles.summaryValue}>
              Rp{budgets.reduce((sum, b) => sum + b.spent_amount, 0).toLocaleString()}
            </Text>
          </View>
        </View>
      </View>

      {/* Budgets List */}
      <FlatList
        data={budgets}
        renderItem={renderBudget}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="pie-chart" size={48} color="#9CA3AF" />
            <Text style={styles.emptyText}>No budgets found</Text>
            <Text style={styles.emptySubtext}>Create your first budget to track spending</Text>
          </View>
        }
      />

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab} onPress={() => console.log("Add budget")}>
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

  summaryCard: {
    backgroundColor: "#1E3A8A",
    margin: 20,
    borderRadius: 16,
    padding: 20,
  },

  summaryTitle: {
    color: "#E0E7FF",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 16,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  summaryItem: {
    alignItems: "center",
  },

  summaryLabel: {
    color: "#D1FAE5",
    fontSize: 12,
    marginBottom: 4,
  },

  summaryValue: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 120, // Extra space for bottom nav
  },

  budgetCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  budgetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  budgetInfo: {
    flex: 1,
  },

  budgetCategory: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },

  budgetPeriod: {
    fontSize: 13,
    color: "#6B7280",
  },

  moreButton: {
    padding: 4,
  },

  budgetAmounts: {
    marginBottom: 16,
  },

  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  amountLabel: {
    fontSize: 14,
    color: "#6B7280",
  },

  budgetAmount: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
  },

  spentAmount: {
    fontSize: 15,
    fontWeight: "600",
  },

  remainingAmount: {
    fontSize: 15,
    fontWeight: "600",
  },

  progressContainer: {
    alignItems: "center",
  },

  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    marginBottom: 8,
  },

  progressFill: {
    height: "100%",
    borderRadius: 4,
  },

  percentageText: {
    fontSize: 14,
    fontWeight: "600",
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
