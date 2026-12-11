import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Users } from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_MANAGER = {
  userId: 1,
  userName: 'Marcus Vance',
  email: 'marcus.vance@club.com',
  phone: '+1 (512) 555-0181',
  gender: 'Male',
  status: 'Active',
  teams: [
    { teamId: 10, teamName: 'Thunder U14', ageGroup: 'U14', status: 'Active' },
    { teamId: 11, teamName: 'Elite Squad U16', ageGroup: 'U16', status: 'Active' },
  ],
};

export default function ViewManagerScreen({ navigation, route }) {
  const manager = route?.params?.manager || SAMPLE_MANAGER;
  const teams = manager.teams || [];

  const parts = (manager.userName || 'M').trim().split(' ');
  const initials = `${parts[0]?.[0] || ''}${parts[1]?.[0] || ''}`.toUpperCase();
  const isActive = (manager.status || 'Active').toLowerCase() === 'active';

  return (
    <View style={styles.container}>
      <AppHeader title="Manager Details" showBack navigation={navigation} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Manager Profile Card */}
        <View style={styles.card}>
          <View style={styles.topRow}>
            <View style={styles.identityRow}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{initials || 'M'}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.managerName}>{manager.userName}</Text>
                <View style={styles.roleBadge}>
                  <Text style={styles.roleBadgeText}>
                    Team Coach / Manager
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={[
                styles.statusPill,
                { backgroundColor: isActive ? '#ECFDF5' : '#F3F4F6' },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: isActive ? '#15803D' : '#6B7280' },
                ]}
              />
              <Text
                style={[
                  styles.statusLabel,
                  { color: isActive ? '#15803D' : '#6B7280' },
                ]}
              >
                {isActive ? 'Active' : 'Inactive'}
              </Text>
            </View>
          </View>

          <View style={styles.detailsGrid}>
            <View style={styles.gridFull}>
              <Text style={styles.gridLabel}>EMAIL ADDRESS</Text>
              <Text style={styles.gridValue}>{manager.email || '-'}</Text>
            </View>
            <View style={styles.gridHalf}>
              <Text style={styles.gridLabel}>PHONE NUMBER</Text>
              <Text style={styles.gridValue}>
                {manager.phone || 'Not provided'}
              </Text>
            </View>
            <View style={styles.gridHalf}>
              <Text style={styles.gridLabel}>GENDER</Text>
              <Text style={styles.gridValue}>
                {manager.gender || 'Not specified'}
              </Text>
            </View>
          </View>
        </View>

        {/* Assigned Teams Header */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Users size={16} color="#1D5BD6" />
            <Text style={styles.sectionTitle}>Assigned Teams</Text>
          </View>
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>
              {teams.length} {teams.length === 1 ? 'Team' : 'Teams'}
            </Text>
          </View>
        </View>

        {/* Teams List */}
        {teams.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              No teams assigned to this manager.
            </Text>
          </View>
        ) : (
          teams.map((team) => (
            <View key={team.teamId} style={styles.teamCard}>
              <View>
                <Text style={styles.teamName}>{team.teamName}</Text>
                <Text style={styles.teamMeta}>
                  Age Group: {team.ageGroup || '-'}
                </Text>
              </View>
              <View style={[styles.statusPill, { backgroundColor: '#DCFCE7' }]}>
                <Text style={[styles.statusLabel, { color: '#15803D' }]}>
                  {team.status || 'Active'}
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <BottomNavBar activeTab="Managers" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  scrollContent: { padding: 16, gap: 12, paddingBottom: 100 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  identityRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 13 },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 19, fontWeight: '700', color: '#1D4ED8' },
  managerName: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  roleBadge: {
    alignSelf: 'flex-start',
    marginTop: 5,
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  roleBadgeText: { fontSize: 11.5, fontWeight: '600', color: '#1D4ED8' },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusLabel: { fontSize: 11.5, fontWeight: '700' },
  detailsGrid: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 12,
  },
  gridHalf: { width: '50%', paddingRight: 8 },
  gridFull: { width: '100%' },
  gridLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.4,
  },
  gridValue: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  countBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countBadgeText: { fontSize: 11.5, fontWeight: '700', color: '#1D4ED8' },
  teamCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  teamMeta: { fontSize: 12.5, color: '#64748B', marginTop: 3 },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 24,
    alignItems: 'center',
  },
  emptyText: { fontSize: 13.5, color: '#64748B' },
});