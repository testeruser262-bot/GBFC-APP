import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_TEAM = {
  teamId: 1,
  teamName: 'GBFC U-14 Stars',
  amount: 600.0,
};

const SAMPLE_LEDGER = [
  {
    id: 1,
    playerName: 'Liam Vance',
    planLabel: 'Full payment',
    date: '02 Dec 2026',
    amount: 600.0,
    status: 'Paid',
  },
  {
    id: 2,
    playerName: 'Noah Brooks',
    planLabel: 'Installment 1 of 3',
    date: '30 Nov 2026',
    amount: 200.0,
    status: 'Paid',
  },
  {
    id: 3,
    playerName: 'Noah Brooks',
    planLabel: 'Installment 2 of 3',
    date: '30 Dec 2026',
    amount: 200.0,
    status: 'Pending',
  },
  {
    id: 4,
    playerName: 'Ethan Cole',
    planLabel: 'Installment 1 of 3',
    date: '28 Nov 2026',
    amount: 200.0,
    status: 'Pending',
  },
];

const formatCurrency = (val) =>
  `$${Number(val || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function TeamFinancialsScreen({ navigation, route }) {
  const team = route?.params?.team || SAMPLE_TEAM;
  const ledger = route?.params?.ledger || SAMPLE_LEDGER;

  const { totalBilled, totalPaid, amountDue } = useMemo(() => {
    const billed = ledger.reduce((sum, r) => sum + Number(r.amount || 0), 0);
    const paid = ledger
      .filter((r) => (r.status || '').toLowerCase() === 'paid')
      .reduce((sum, r) => sum + Number(r.amount || 0), 0);
    return {
      totalBilled: billed,
      totalPaid: paid,
      amountDue: Math.max(0, billed - paid),
    };
  }, [ledger]);

  return (
    <View style={styles.container}>
      <AppHeader
        title="Team Financials"
        subtitle={team.teamName || 'Team Ledger'}
        showBack
        navigation={navigation}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Team Summary Card */}
        <View style={styles.summaryStrip}>
          <View style={styles.stripCol}>
            <Text style={styles.stripLabel}>Team name</Text>
            <Text style={styles.stripValue} numberOfLines={1}>
              {team.teamName || '-'}
            </Text>
          </View>
          <View style={styles.stripCol}>
            <Text style={styles.stripLabel}>Team amount</Text>
            <Text style={styles.stripValue}>
              {formatCurrency(team.amount)}
            </Text>
          </View>
          <View style={[styles.stripCol, { flex: 0.7 }]}>
            <Text style={styles.stripLabel}>Records</Text>
            <Text style={styles.stripValue}>{ledger.length}</Text>
          </View>
        </View>

        {/* 3 Pastel KPI Cards */}
        <View style={styles.kpiRow}>
          <View style={[styles.kpiCard, styles.kpiBilled]}>
            <Text style={[styles.kpiLabel, { color: '#1D4ED8' }]}>
              Total billed
            </Text>
            <Text style={[styles.kpiVal, { color: '#1E3A8A' }]}>
              ${Math.round(totalBilled).toLocaleString()}
            </Text>
          </View>

          <View style={[styles.kpiCard, styles.kpiPaid]}>
            <Text style={[styles.kpiLabel, { color: '#15803D' }]}>
              Total paid
            </Text>
            <Text style={[styles.kpiVal, { color: '#14532D' }]}>
              ${Math.round(totalPaid).toLocaleString()}
            </Text>
          </View>

          <View style={[styles.kpiCard, styles.kpiDue]}>
            <Text style={[styles.kpiLabel, { color: '#B45309' }]}>
              Amount due
            </Text>
            <Text style={[styles.kpiVal, { color: '#78350F' }]}>
              ${Math.round(amountDue).toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Ledger Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Payment ledger</Text>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>{ledger.length} records</Text>
          </View>
        </View>

        {/* Ledger Cards */}
        {ledger.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyText}>No payment records found.</Text>
          </View>
        ) : (
          ledger.map((item) => {
            const isPaid = (item.status || '').toLowerCase() === 'paid';
            return (
              <View key={item.id} style={styles.card}>
                <View style={styles.ledgerRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.playerName}>{item.playerName}</Text>
                    <Text style={styles.ledgerMeta}>
                      {item.planLabel} • {item.date}
                    </Text>
                  </View>

                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.ledgerAmount}>
                      {formatCurrency(item.amount)}
                    </Text>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: isPaid ? '#DCFCE7' : '#FEF3C7' },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: isPaid ? '#15803D' : '#B45309' },
                        ]}
                      >
                        {isPaid ? 'Paid' : 'Pending'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      <BottomNavBar activeTab="Teams" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  scrollContent: { padding: 16, gap: 12, paddingBottom: 100 },
  summaryStrip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 14,
    flexDirection: 'row',
    gap: 10,
  },
  stripCol: { flex: 1 },
  stripLabel: { fontSize: 11.5, color: '#64748B' },
  stripValue: { fontSize: 14.5, fontWeight: '700', color: '#0F172A', marginTop: 4 },
  kpiRow: { flexDirection: 'row', gap: 10 },
  kpiCard: { flex: 1, borderRadius: 15, padding: 13 },
  kpiBilled: { backgroundColor: '#EFF6FF' },
  kpiPaid: { backgroundColor: '#DCFCE7' },
  kpiDue: { backgroundColor: '#FEF3C7' },
  kpiLabel: { fontSize: 12, fontWeight: '600' },
  kpiVal: { fontSize: 20, fontWeight: '800', marginTop: 6 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: { fontSize: 15.5, fontWeight: '700', color: '#0F172A' },
  countPill: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillText: { fontSize: 11.5, fontWeight: '600', color: '#475569' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 15,
  },
  ledgerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  playerName: { fontSize: 15.5, fontWeight: '700', color: '#0F172A' },
  ledgerMeta: { fontSize: 12.5, color: '#64748B', marginTop: 3 },
  ledgerAmount: { fontSize: 15.5, fontWeight: '800', color: '#0F172A' },
  statusBadge: {
    marginTop: 5,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusText: { fontSize: 11.5, fontWeight: '700' },
  emptyText: { fontSize: 13.5, color: '#64748B', textAlign: 'center' },
});