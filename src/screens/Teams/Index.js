import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
} from 'react-native';
import {
  Search,
  Plus,
  MoreHorizontal,
  Users,
  Calendar,
  DollarSign,
  Check,
  Pencil,
  Trash2,
} from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_TEAMS = [
  {
    teamId: 1,
    teamName: 'GBFC U-14 Stars',
    ageGroup: 'U14',
    gender: 'Male',
    managerName: 'Daniel Reed',
    amount: 600,
    playersCount: 16,
    eventsCount: 3,
    feesDue: 3200,
    oneTimePayment: false,
    paymentPlan: [3, 4, 6],
    payLater: true,
    description: 'Competitive travel boys team for regional league.',
  },
  {
    teamId: 2,
    teamName: 'GBFC U-12 Blue',
    ageGroup: 'U12',
    gender: 'Male',
    managerName: 'Marcus Vance',
    amount: 450,
    playersCount: 12,
    eventsCount: 2,
    feesDue: 1200,
    oneTimePayment: false,
    paymentPlan: [3, 6],
    payLater: true,
    description: 'Development squad for U12 boys.',
  },
  {
    teamId: 3,
    teamName: 'GBFC U-10 Red',
    ageGroup: 'U10',
    gender: 'Coed',
    managerName: 'Claire Lin',
    amount: 380,
    playersCount: 14,
    eventsCount: 1,
    feesDue: 0,
    oneTimePayment: true,
    paymentPlan: [],
    payLater: false,
    description: 'Youth foundation team.',
  },
];

export default function TeamsListingScreen({ navigation }) {
  const [teams, setTeams] = useState(SAMPLE_TEAMS);
  const [search, setSearch] = useState('');
  const [actionTeam, setActionTeam] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredTeams = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return teams;
    return teams.filter(
      (t) =>
        (t.teamName || '').toLowerCase().includes(q) ||
        (t.ageGroup || '').toLowerCase().includes(q)
    );
  }, [teams, search]);

  const openTeamTab = (team, initialTab = 'roster') => {
    navigation?.navigate?.('TeamView', {
      teamId: team.teamId,
      team,
      initialTab, // 'roster' | 'calendar' | 'fees' | 'attendance'
    });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setTeams((prev) => prev.filter((t) => t.teamId !== deleteTarget.teamId));
    setDeleteTarget(null);
  };

  const renderTeamCard = ({ item }) => {
    const isPaidUp = Number(item.feesDue || 0) <= 0;
    return (
      <View style={styles.card}>
        {/* Top Row: Clickable Team Header + 3-Horizontal-Dots Menu */}
        <View style={styles.cardTopRow}>
          <TouchableOpacity
            style={styles.identityRow}
            activeOpacity={0.75}
            onPress={() => openTeamTab(item, 'roster')}
          >
            <View style={styles.teamIconBox}>
              <Users size={19} color="#1D5BD6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.teamName} numberOfLines={1}>
                {item.teamName}
              </Text>
              <View style={styles.ageBadge}>
                <Text style={styles.ageBadgeText}>{item.ageGroup}</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dotsBtn}
            onPress={() => setActionTeam(item)}
            activeOpacity={0.75}
            accessibilityLabel="More actions"
          >
            <MoreHorizontal size={19} color="#334155" />
          </TouchableOpacity>
        </View>

        {/* Stats Strip */}
        <View style={styles.statsRow}>
          <View style={styles.statCol}>
            <Text style={styles.statVal}>{item.playersCount}</Text>
            <Text style={styles.statLabel}>Players</Text>
          </View>
          <View style={styles.statCol}>
            <Text style={styles.statVal}>{item.eventsCount}</Text>
            <Text style={styles.statLabel}>Calendar</Text>
          </View>
          <View style={styles.statCol}>
            <Text
              style={[
                styles.statVal,
                { color: isPaidUp ? '#15803D' : '#B45309' },
              ]}
            >
              {isPaidUp ? 'Paid up' : `$${Number(item.feesDue).toLocaleString()}`}
            </Text>
            <Text style={styles.statLabel}>Fees due</Text>
          </View>
        </View>

        {/* 1-Tap Multicolor Quick-Jump Shortcuts */}
        <View style={styles.shortcutsRow}>
          <TouchableOpacity
            style={[styles.shortcutTile, { backgroundColor: '#EFF6FF' }]}
            onPress={() => openTeamTab(item, 'roster')}
          >
            <Users size={16} color="#1D4ED8" />
            <Text style={[styles.shortcutText, { color: '#1D4ED8' }]}>
              Roster
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.shortcutTile, { backgroundColor: '#F3E8FF' }]}
            onPress={() => openTeamTab(item, 'calendar')}
          >
            <Calendar size={16} color="#6D28D9" />
            <Text style={[styles.shortcutText, { color: '#6D28D9' }]}>
              Calendar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.shortcutTile, { backgroundColor: '#DCFCE7' }]}
            onPress={() => openTeamTab(item, 'fees')}
          >
            <DollarSign size={16} color="#15803D" />
            <Text style={[styles.shortcutText, { color: '#15803D' }]}>
              Fees
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.shortcutTile, { backgroundColor: '#FEF3C7' }]}
            onPress={() => openTeamTab(item, 'attendance')}
          >
            <Check size={16} color="#B45309" />
            <Text style={[styles.shortcutText, { color: '#B45309' }]}>
              Attendance
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Teams"
        subtitle="Tap a shortcut to jump straight in"
        navigation={navigation}
      />

      <View style={styles.body}>
        <View style={styles.toolbar}>
          <View style={styles.searchWrap}>
            <Search size={17} color="#64748B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search team"
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation?.navigate?.('TeamCreate')}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredTeams}
          keyExtractor={(item) => String(item.teamId)}
          renderItem={renderTeamCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No teams found.</Text>
            </View>
          }
        />
      </View>

      {/* More Actions Bottom Sheet (Financials, Edit, Delete) */}
      <Modal
        visible={!!actionTeam}
        transparent
        animationType="slide"
        onRequestClose={() => setActionTeam(null)}
      >
        <TouchableOpacity
          style={styles.sheetOverlay}
          activeOpacity={1}
          onPress={() => setActionTeam(null)}
        >
          <View style={styles.sheetCard}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>{actionTeam?.teamName}</Text>
            <Text style={styles.sheetSub}>More actions</Text>

            <View style={styles.sheetDivider} />

            <TouchableOpacity
              style={styles.sheetActionRow}
              onPress={() => {
                const target = actionTeam;
                setActionTeam(null);
                navigation?.navigate?.('TeamFinancials', {
                  teamId: target.teamId,
                  team: target,
                });
              }}
            >
              <View style={[styles.sheetIconBox, { backgroundColor: '#DCFCE7' }]}>
                <DollarSign size={19} color="#15803D" />
              </View>
              <Text style={[styles.sheetActionText, { color: '#15803D' }]}>
                Team financials
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.sheetActionRow}
              onPress={() => {
                const target = actionTeam;
                setActionTeam(null);
                navigation?.navigate?.('TeamEdit', {
                  teamId: target.teamId,
                  team: target,
                });
              }}
            >
              <View style={[styles.sheetIconBox, { backgroundColor: '#EEF2FF' }]}>
                <Pencil size={19} color="#4F46E5" />
              </View>
              <Text style={[styles.sheetActionText, { color: '#4F46E5' }]}>
                Edit team
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.sheetActionRow}
              onPress={() => {
                const target = actionTeam;
                setActionTeam(null);
                setDeleteTarget(target);
              }}
            >
              <View style={[styles.sheetIconBox, { backgroundColor: '#FEE2E2' }]}>
                <Trash2 size={19} color="#DC2626" />
              </View>
              <Text style={[styles.sheetActionText, { color: '#DC2626' }]}>
                Delete team
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={!!deleteTarget}
        transparent
        animationType="fade"
        onRequestClose={() => setDeleteTarget(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIconCircle}>
              <Trash2 size={24} color="#DC2626" />
            </View>
            <Text style={styles.modalTitle}>Delete team?</Text>
            <Text style={styles.modalDesc}>
              <Text style={{ fontWeight: '700', color: '#0F172A' }}>
                {deleteTarget?.teamName}
              </Text>{' '}
              will be deactivated along with its roster assignments, team
              events, and attendance records.
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setDeleteTarget(null)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalDeleteBtn}
                onPress={confirmDelete}
              >
                <Text style={styles.modalDeleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <BottomNavBar activeTab="Teams" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  body: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  searchWrap: {
    flex: 1,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#0F172A' },
  addBtn: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: '#1D5BD6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  addBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  listContent: { paddingBottom: 100, gap: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 15,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  identityRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  teamIconBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  teamName: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  ageBadge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  ageBadgeText: { fontSize: 11, fontWeight: '700', color: '#1D4ED8' },
  dotsBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  statCol: { flex: 1 },
  statVal: { fontSize: 15, fontWeight: '800', color: '#0F172A' },
  statLabel: { fontSize: 11.5, color: '#64748B', marginTop: 1 },
  shortcutsRow: { flexDirection: 'row', gap: 7, marginTop: 12 },
  shortcutTile: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  shortcutText: { fontSize: 11, fontWeight: '700' },
  emptyBox: { paddingVertical: 40, alignItems: 'center' },
  emptyText: { fontSize: 14, color: '#64748B' },
  sheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.48)',
    justifyContent: 'flex-end',
  },
  sheetCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  sheetHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  sheetSub: { fontSize: 12.5, color: '#64748B', marginTop: 2 },
  sheetDivider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 14 },
  sheetActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 9,
  },
  sheetIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetActionText: { fontSize: 15.5, fontWeight: '700' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
  },
  modalIconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
  modalDesc: {
    fontSize: 13.5,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 20, width: '100%' },
  modalCancelBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelText: { fontSize: 14.5, fontWeight: '700', color: '#0F172A' },
  modalDeleteBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalDeleteText: { fontSize: 14.5, fontWeight: '700', color: '#FFFFFF' },
});