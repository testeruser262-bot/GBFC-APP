import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_PLAYER = {
  playerId: 1,
  firstName: 'Lucas',
  lastName: 'Martinez',
  userName: 'Elena Martinez',
  email: 'elena.martinez@email.com',
  phone: '+1 (512) 555-0194',
};

const SAMPLE_PAYMENTS = [
  {
    paymentId: 101,
    paymentName: 'U12 Premier Boys — Fall 2026',
    paymentFor: 'Team Registration',
    transactionId: 'pi_3Qx8L2K9mP4a10Z',
    amount: 350.0,
    netAmount: 350.0,
    date: '18 Oct 2026',
    status: 'success',
  },
  {
    paymentId: 102,
    paymentName: 'Winter Futsal Cup',
    paymentFor: 'Program Event',
    transactionId: 'pi_3Qy4N7R2wT9c81M',
    amount: 150.0,
    netAmount: 150.0,
    date: '02 Nov 2026',
    status: 'pending',
  },
  {
    paymentId: 103,
    paymentName: 'Summer Training Camp 2026',
    paymentFor: 'Team Registration',
    transactionId: 'pi_3Qp1K8M4vX2d55B',
    amount: 180.0,
    netAmount: 180.0,
    date: '14 Jul 2026',
    status: 'success',
  },
];

const formatCurrency = (val) => `$${Number(val || 0).toFixed(2)}`;

export default function PlayerFinancialsScreen({ navigation, route }) {
  const player = route?.params?.player || SAMPLE_PLAYER;
  const payments = route?.params?.payments || SAMPLE_PAYMENTS;

  const { totalBilled, totalPaid, amountDue } = useMemo(() => {
    const billed = payments.reduce((sum, p) => sum + Number(p.netAmount || 0), 0);
    const paid = payments
      .filter((p) => (p.status || '').toLowerCase() === 'success')
      .reduce((sum, p) => sum + Number(p.netAmount || 0), 0);
    return {
      totalBilled: billed,
      totalPaid: paid,
      amountDue: Math.max(0, billed - paid),
    };
  }, [payments]);

  const playerFullName = `${player.firstName || ''} ${player.lastName || ''}`.trim();

  return (
    <View style={styles.container}>
      <AppHeader
        title={`Financials${playerFullName ? ` : ${playerFullName}` : ''}`}
        showBack
        navigation={navigation}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, styles.billedCard]}>
            <Text style={[styles.summaryLabel, { color: '#1D4ED8' }]}>
              Total Billed
            </Text>
            <Text style={[styles.summaryValue, { color: '#0F172A' }]}>
              {formatCurrency(totalBilled)}
            </Text>
          </View>

          <View style={[styles.summaryCard, styles.paidCard]}>
            <Text style={[styles.summaryLabel, { color: '#047857' }]}>
              Total Paid
            </Text>
            <Text style={[styles.summaryValue, { color: '#065F46' }]}>
              {formatCurrency(totalPaid)}
            </Text>
          </View>

          <View style={[styles.summaryCard, styles.dueCard]}>
            <Text style={[styles.summaryLabel, { color: '#B45309' }]}>
              Amount Due
            </Text>
            <Text style={[styles.summaryValue, { color: '#92400E' }]}>
              {formatCurrency(amountDue)}
            </Text>
          </View>
        </View>

        {/* Parent Account Card */}
        <View style={styles.card}>
          <Text style={styles.parentTitle}>Parent Account</Text>
          <Text style={styles.parentMeta}>
            {player.userName || '-'} • {player.email || '-'} •{' '}
            {player.phone || '-'}
          </Text>
        </View>

        {/* Ledger Entries */}
        <Text style={styles.sectionTitle}>Ledger Entries</Text>

        {payments.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyText}>No financial records found.</Text>
          </View>
        ) : (
          payments.map((item) => {
            const isPaid = (item.status || '').toLowerCase() === 'success';
            const isFailed = (item.status || '').toLowerCase() === 'failed';
            const badgeBg = isPaid
              ? '#DCFCE7'
              : isFailed
              ? '#FEE2E2'
              : '#FEF3C7';
            const badgeColor = isPaid
              ? '#15803D'
              : isFailed
              ? '#DC2626'
              : '#B45309';
            const badgeText = isPaid ? 'Paid' : isFailed ? 'Failed' : 'Pending';

            return (
              <View key={item.paymentId} style={styles.card}>
                <View style={styles.ledgerTopRow}>
                  <Text style={styles.ledgerTitle} numberOfLines={1}>
                    {item.paymentName || '-'}
                  </Text>
                  <View style={[styles.badge, { backgroundColor: badgeBg }]}>
                    <Text style={[styles.badgeText, { color: badgeColor }]}>
                      {badgeText}
                    </Text>
                  </View>
                </View>

                <Text style={styles.ledgerSub}>
                  For: {item.paymentFor || '-'} • {item.date || '-'}
                </Text>

                <View style={styles.amountsRow}>
                  <Text style={styles.amountMeta}>
                    Amount:{' '}
                    <Text style={styles.amountBold}>
                      {formatCurrency(item.amount)}
                    </Text>
                  </Text>
                  <Text style={styles.amountMeta}>
                    {isPaid ? 'Net:' : 'Net Paid:'}{' '}
                    <Text
                      style={[
                        styles.amountBold,
                        { color: isPaid ? '#15803D' : '#B45309' },
                      ]}
                    >
                      {formatCurrency(isPaid ? item.netAmount : 0)}
                    </Text>
                  </Text>
                </View>

                <Text style={styles.txnText}>
                  Txn: <Text style={styles.txnMono}>{item.transactionId}</Text>
                </Text>
              </View>
            );
          })
        )}
      </ScrollView>

      <BottomNavBar activeTab="Players" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  scrollContent: { padding: 16, gap: 12, paddingBottom: 100 },
  summaryRow: { flexDirection: 'row', gap: 10 },
  summaryCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
  },
  billedCard: { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' },
  paidCard: { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' },
  dueCard: { backgroundColor: '#FFFBEB', borderColor: '#FDE68A' },
  summaryLabel: { fontSize: 11.5, fontWeight: '600' },
  summaryValue: { fontSize: 17, fontWeight: '800', marginTop: 6 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 15,
  },
  parentTitle: { fontSize: 13.5, fontWeight: '700', color: '#0F172A' },
  parentMeta: { fontSize: 12.5, color: '#475569', marginTop: 4, lineHeight: 18 },
  sectionTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#475569',
    marginTop: 2,
  },
  ledgerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ledgerTitle: { flex: 1, fontSize: 15, fontWeight: '700', color: '#0F172A' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 11.5, fontWeight: '700' },
  ledgerSub: { fontSize: 12, color: '#64748B', marginTop: 4 },
  amountsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  amountMeta: { fontSize: 13, color: '#64748B' },
  amountBold: { fontWeight: '700', color: '#0F172A' },
  txnText: { fontSize: 11.5, color: '#64748B', marginTop: 5 },
  txnMono: { fontFamily: 'monospace', color: '#334155' },
  emptyText: { fontSize: 13.5, color: '#64748B', textAlign: 'center' },
});