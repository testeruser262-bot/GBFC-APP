import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import { Users, Mail, Phone } from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_PLAYER = {
  playerId: 1,
  firstName: 'Lucas',
  lastName: 'Martinez',
  dob: '14 May 2014',
  age: 12,
  gender: 'Male',
  street: '742 Oakridge Ave',
  city: 'Austin',
  state: 'TX',
  ZipCode: '78704',
  email: 'elena.martinez@email.com',
  phone: '+1 (512) 555-0194',
  status: 'Active',
  created_at: '10 Jun 2026',
  image: null,
};

const SAMPLE_TEAMS = [
  {
    id: 1,
    teamName: 'Thunder U14',
    ageGroup: 'U14',
    created_at: '10 Jun 2026',
    status: 'active',
  },
  {
    id: 2,
    teamName: 'Elite Squad',
    ageGroup: 'U16',
    created_at: '01 Aug 2026',
    status: 'active',
  },
];

export default function ViewPlayerDetailsScreen({ navigation, route }) {
  const player = route?.params?.player || SAMPLE_PLAYER;
  const teams = route?.params?.teams || SAMPLE_TEAMS;

  const fullName =
    `${player.firstName || ''} ${player.lastName || ''}`.trim() || 'Player';
  const initials = `${player.firstName?.[0] || 'P'}${
    player.lastName?.[0] || ''
  }`.toUpperCase();
  const isActive = (player.status || 'Active').toLowerCase() === 'active';
  const fullAddress = [
    player.street,
    player.city,
    [player.state, player.ZipCode].filter(Boolean).join(' '),
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <View style={styles.container}>
      <AppHeader title="Player Details" showBack navigation={navigation} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Player Info Card */}
        <View style={styles.card}>
          <View style={styles.topRow}>
            <View style={styles.identityRow}>
              {player.image ? (
                <Image source={{ uri: player.image }} style={styles.avatarImg} />
              ) : (
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>{initials}</Text>
                </View>
              )}

              <View style={{ flex: 1 }}>
                <Text style={styles.playerName}>{fullName}</Text>
                {player.email ? (
                  <View style={styles.contactRow}>
                    <Mail size={12.5} color="#64748B" />
                    <Text style={styles.contactText} numberOfLines={1}>
                      {player.email}
                    </Text>
                  </View>
                ) : null}
                {player.phone ? (
                  <View style={styles.contactRow}>
                    <Phone size={12.5} color="#64748B" />
                    <Text style={styles.contactText}>{player.phone}</Text>
                  </View>
                ) : null}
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
            <View style={styles.gridHalf}>
              <Text style={styles.gridLabel}>DATE OF BIRTH</Text>
              <Text style={styles.gridValue}>
                {player.dob || '-'}{' '}
                {player.age ? (
                  <Text style={styles.ageMuted}>({player.age} yrs)</Text>
                ) : null}
              </Text>
            </View>

            <View style={styles.gridHalf}>
              <Text style={styles.gridLabel}>GENDER</Text>
              <Text style={styles.gridValue}>{player.gender || '-'}</Text>
            </View>

            <View style={styles.gridFull}>
              <Text style={styles.gridLabel}>ADDRESS</Text>
              <Text style={styles.gridValue}>{fullAddress || '-'}</Text>
            </View>

            <View style={styles.gridHalf}>
              <Text style={styles.gridLabel}>JOINED</Text>
              <Text style={styles.gridValue}>
                {player.created_at || '10 Jun 2026'}
              </Text>
            </View>
          </View>
        </View>

        {/* Player Team Details Header */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Users size={16} color="#1D5BD6" />
            <Text style={styles.sectionTitle}>Player Team Details</Text>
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
              This player is not assigned to any team.
            </Text>
          </View>
        ) : (
          teams.map((team, idx) => {
            const teamActive =
              (team.status || '').toLowerCase() === 'active';
            return (
              <View key={team.id || idx} style={styles.teamCard}>
                <View style={{ flex: 1 }}>
                  <View style={styles.teamTitleRow}>
                    <View style={styles.teamPill}>
                      <Users size={12} color="#1D5BD6" />
                      <Text style={styles.teamPillText}>
                        {team.teamName || '-'}
                      </Text>
                    </View>
                    <Text style={styles.ageGroupText}>
                      Age Group: {team.ageGroup || '-'}
                    </Text>
                  </View>
                  <Text style={styles.joinedText}>
                    Joined: {team.created_at || '-'}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusPill,
                    { backgroundColor: teamActive ? '#ECFDF5' : '#F3F4F6' },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusLabel,
                      { color: teamActive ? '#15803D' : '#6B7280' },
                    ]}
                  >
                    {teamActive ? 'Active' : 'Inactive'}
                  </Text>
                </View>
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
  avatarImg: { width: 56, height: 56, borderRadius: 28 },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 19, fontWeight: '700', color: '#1D4ED8' },
  playerName: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  contactText: { fontSize: 12.5, color: '#64748B', flexShrink: 1 },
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
  ageMuted: { fontWeight: '400', color: '#64748B' },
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
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  teamTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  teamPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  teamPillText: { fontSize: 12.5, fontWeight: '700', color: '#1D5BD6' },
  ageGroupText: { fontSize: 12.5, fontWeight: '600', color: '#475569' },
  joinedText: { fontSize: 12, color: '#64748B', marginTop: 6 },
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