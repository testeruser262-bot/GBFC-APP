import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const NAVY = '#0F172A';
const BORDER = '#E2E8F0';
const TEXT_MUTED = '#64748B';
const BG_PAGE = '#F3F6FA';

const STATUS_STYLES = {
  Paid: { bg: '#DCFCE7', text: '#15803D' },
  Pending: { bg: '#FEF3C7', text: '#B45309' },
  Failed: { bg: '#FEE2E2', text: '#DC2626' },
};

const INITIAL_TRANSACTIONS = [
  {
    id: 1,
    playerName: 'Liam Vance',
    parentName: 'David Vance',
    email: 'david@mail.com',
    transactionId: 'txn_3Q9aK',
    date: '02 Dec 2026',
    netAmount: 150,
    status: 'Paid',
  },
  {
    id: 2,
    playerName: 'Sarah Miller',
    parentName: 'John Miller',
    email: 'john@mail.com',
    transactionId: 'txn_3Q8xL',
    date: '01 Dec 2026',
    netAmount: 150,
    status: 'Paid',
  },
  {
    id: 3,
    playerName: 'Noah Brooks',
    parentName: 'Emma Brooks',
    email: 'emma@mail.com',
    transactionId: 'txn_3Q7pM',
    date: '30 Nov 2026',
    netAmount: 50,
    status: 'Pending',
  },
  {
    id: 4,
    playerName: 'Ethan Cole',
    parentName: 'Rachel Cole',
    email: 'rachel@mail.com',
    transactionId: 'txn_3Q5rN',
    date: '28 Nov 2026',
    netAmount: 150,
    status: 'Failed',
  },
];

const PAID_STATUSES = ['paid', 'completed', 'success', 'succeeded'];

export default function ProgramFinancialsScreen({ navigation, route }) {
  const program = route?.params?.program || {
    id: 1,
    name: 'Winter Youth Soccer 2026',
    category: 'Club',
    location: 'GBSC Dome',
    amount: 150,
    totalPlayers: 38,
  };

  const transactions = route?.params?.payments || INITIAL_TRANSACTIONS;

  // Use API summary totals when provided, otherwise compute from transactions
  const computedBilled = transactions.reduce(
    (sum, p) => sum + Number(p.netAmount || 0),
    0
  );
  const computedPaid = transactions.reduce((sum, p) => {
    const normalized = String(p.status || '').trim().toLowerCase();
    return PAID_STATUSES.includes(normalized)
      ? sum + Number(p.netAmount || 0)
      : sum;
  }, 0);

  const totalBilled = route?.params?.totalBilled ?? computedBilled;
  const totalPaid = route?.params?.totalPaid ?? computedPaid;
  const totalDue =
    route?.params?.totalDue ?? Math.max(0, totalBilled - totalPaid);

  const summaryCards = [
    {
      label: 'Total billed',
      value: `$${totalBilled.toLocaleString()}`,
      bg: '#EFF6FF',
      labelColor: '#1E40AF',
      valueColor: '#1E3A8A',
    },
    {
      label: 'Total paid',
      value: `$${totalPaid.toLocaleString()}`,
      bg: '#DCF7EA',
      labelColor: '#15803D',
      valueColor: '#064E3B',
    },
    {
      label: 'Total due',
      value: `$${totalDue.toLocaleString()}`,
      bg: '#FEF3C7',
      labelColor: '#9A3412',
      valueColor: '#7C2D12',
    },
  ];

  const getStatusStyle = (status) => {
    const key = Object.keys(STATUS_STYLES).find(
      (k) => k.toLowerCase() === String(status || '').toLowerCase()
    );
    return STATUS_STYLES[key] || { bg: '#F1F5F9', text: TEXT_MUTED };
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        title="Program Financials"
        heading="Program Financials"
        subtitle={program.name}
        navigation={navigation}
        showBack
        showGreeting={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Program Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Event name</Text>
              <Text style={styles.infoValue}>{program.name}</Text>
            </View>
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Category</Text>
              <Text style={styles.infoValue}>{program.category || '-'}</Text>
            </View>
          </View>

          <View style={[styles.infoRow, { marginTop: 12 }]}>
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{program.location || '-'}</Text>
            </View>
            <View style={styles.infoCol}>
              <Text style={styles.infoLabel}>Event amount</Text>
              <Text style={styles.infoValue}>
                ${Number(program.amount || 0).toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* 3 Pastel Summary Cards */}
        <View style={styles.summaryRow}>
          {summaryCards.map((card) => (
            <View
              key={card.label}
              style={[styles.summaryCard, { backgroundColor: card.bg }]}
            >
              <Text
                style={[styles.summaryLabel, { color: card.labelColor }]}
                numberOfLines={1}
              >
                {card.label}
              </Text>
              <Text
                style={[styles.summaryValue, { color: card.valueColor }]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {card.value}
              </Text>
            </View>
          ))}
        </View>

        {/* Transactions Section Header */}
        <View style={styles.secHeader}>
          <Text style={styles.secTitle}>Transactions</Text>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>
              {transactions.length} payments
            </Text>
          </View>
        </View>

        {/* Transaction Cards */}
        {transactions.length > 0 ? (
          transactions.map((item) => {
            const pill = getStatusStyle(item.status);
            return (
              <View key={item.id} style={styles.txCard}>
                <View style={styles.txLeft}>
                  <Text style={styles.txPlayer} numberOfLines={1}>
                    {item.playerName}
                  </Text>
                  <Text style={styles.txSub} numberOfLines={1}>
                    {item.parentName} · {item.email}
                  </Text>
                  <Text style={styles.txMeta} numberOfLines={1}>
                    {item.transactionId || '-'} · {item.date}
                  </Text>
                </View>

                <View style={styles.txRight}>
                  <Text style={styles.txAmount}>
                    ${Number(item.netAmount || 0).toFixed(2)}
                  </Text>
                  <View
                    style={[styles.statusPill, { backgroundColor: pill.bg }]}
                  >
                    <Text style={[styles.statusText, { color: pill.text }]}>
                      {item.status}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No payment records found</Text>
            <Text style={styles.emptySub}>
              Payments for this program will appear here.
            </Text>
          </View>
        )}
      </ScrollView>

      <BottomNavBar activeTab="Programs" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG_PAGE,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 112,
  },

  // Info Card
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 15,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11.5,
    color: TEXT_MUTED,
    marginBottom: 3,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: NAVY,
  },

  // Summary Cards
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 13,
  },
  summaryLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    marginBottom: 6,
  },
  summaryValue: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  // Section Header
  secHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  secTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: NAVY,
  },
  countPill: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#334155',
  },

  // Transaction Card
  txCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  txLeft: {
    flex: 1,
    paddingRight: 10,
  },
  txPlayer: {
    fontSize: 14.5,
    fontWeight: '700',
    color: NAVY,
  },
  txSub: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  txMeta: {
    fontSize: 11.5,
    color: '#94A3B8',
    marginTop: 2,
  },
  txRight: {
    alignItems: 'flex-end',
  },
  txAmount: {
    fontSize: 14.5,
    fontWeight: '800',
    color: NAVY,
    marginBottom: 5,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 4,
  },
  emptySub: {
    fontSize: 12.5,
    color: TEXT_MUTED,
  },
});