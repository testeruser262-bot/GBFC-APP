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
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone,
} from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_MANAGERS = [
  {
    userId: 1,
    userName: 'Marcus Vance',
    email: 'marcus.vance@club.com',
    phone: '+1 (512) 555-0181',
    gender: 'Male',
    status: 'Active',
    teams: [
      { teamId: 10, teamName: 'Thunder U14', ageGroup: 'U14' },
      { teamId: 11, teamName: 'Elite Squad U16', ageGroup: 'U16' },
    ],
  },
  {
    userId: 2,
    userName: 'Claire Lin',
    email: 'claire.lin@club.com',
    phone: '+1 (512) 555-0136',
    gender: 'Female',
    status: 'Active',
    teams: [{ teamId: 12, teamName: 'Girls Academy U12', ageGroup: 'U12' }],
  },
  {
    userId: 3,
    userName: 'Devon Brooks',
    email: 'devon.brooks@club.com',
    phone: '+1 (512) 555-0165',
    gender: 'Male',
    status: 'Active',
    teams: [],
  },
];

const AVATAR_PALETTES = [
  { bg: '#DBEAFE', text: '#1D4ED8' },
  { bg: '#FCE7F3', text: '#BE185D' },
  { bg: '#DCFCE7', text: '#15803D' },
  { bg: '#EDE9FE', text: '#6D28D9' },
];

export default function ManagersListingScreen({ navigation }) {
  const [managers, setManagers] = useState(SAMPLE_MANAGERS);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredManagers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return managers;
    return managers.filter(
      (m) =>
        (m.userName || '').toLowerCase().includes(q) ||
        (m.email || '').toLowerCase().includes(q) ||
        (m.phone || '').toLowerCase().includes(q)
    );
  }, [managers, search]);

  const confirmDelete = () => {
    if (!deleteTarget) return;
    // Hook to GET/DELETE /manager/delete/{userId}
    setManagers((prev) =>
      prev.filter((m) => m.userId !== deleteTarget.userId)
    );
    setDeleteTarget(null);
  };

  const renderManagerCard = ({ item, index }) => {
    const palette = AVATAR_PALETTES[index % AVATAR_PALETTES.length];
    const parts = (item.userName || 'M').trim().split(' ');
    const initials = `${parts[0]?.[0] || ''}${parts[1]?.[0] || ''}`.toUpperCase();

    return (
      <View style={styles.card}>
        {/* Top Row: Avatar, Name, Contact, Gender */}
        <View style={styles.cardTopRow}>
          <View style={styles.identityRow}>
            <View style={[styles.avatarBox, { backgroundColor: palette.bg }]}>
              <Text style={[styles.avatarText, { color: palette.text }]}>
                {initials || 'M'}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.managerName} numberOfLines={1}>
                {item.userName}
              </Text>
              <View style={styles.metaRow}>
                <Mail size={12} color="#64748B" />
                <Text style={styles.metaText} numberOfLines={1}>
                  {item.email}
                </Text>
              </View>
              <View style={styles.metaRow}>
                <Phone size={12} color="#64748B" />
                <Text style={styles.metaText}>{item.phone || '-'}</Text>
              </View>
            </View>
          </View>

          <View style={styles.genderBadge}>
            <Text style={styles.genderBadgeText}>{item.gender || '-'}</Text>
          </View>
        </View>

        {/* Assigned Teams */}
        <View style={styles.teamsRow}>
          {item.teams && item.teams.length > 0 ? (
            item.teams.map((t) => (
              <View key={t.teamId} style={styles.teamChip}>
                <Text style={styles.teamChipText}>{t.teamName}</Text>
              </View>
            ))
          ) : (
            <View style={styles.noTeamChip}>
              <Text style={styles.noTeamChipText}>No Team Assigned</Text>
            </View>
          )}
        </View>

        {/* Action Icon Tiles (Program-style: View, Edit, Delete) */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionTileWrap}
            onPress={() =>
              navigation?.navigate?.('ManagerView', {
                managerId: item.userId,
                manager: item,
              })
            }
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#DBEAFE' }]}>
              <Eye size={18} color="#1D4ED8" />
            </View>
            <Text style={styles.actionLabel}>View</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionTileWrap}
            onPress={() =>
              navigation?.navigate?.('ManagerEdit', {
                managerId: item.userId,
                manager: item,
              })
            }
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#EEF2FF' }]}>
              <Pencil size={18} color="#4F46E5" />
            </View>
            <Text style={styles.actionLabel}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionTileWrap}
            onPress={() => setDeleteTarget(item)}
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#FEE2E2' }]}>
              <Trash2 size={18} color="#DC2626" />
            </View>
            <Text style={styles.actionLabel}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Managers & Coaches" navigation={navigation} />

      <View style={styles.body}>
        <View style={styles.toolbar}>
          <View style={styles.searchWrap}>
            <Search size={17} color="#64748B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search manager name or email..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation?.navigate?.('ManagerCreate')}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.countText}>
          Showing {filteredManagers.length} of {managers.length} active managers
        </Text>

        <FlatList
          data={filteredManagers}
          keyExtractor={(item) => String(item.userId)}
          renderItem={renderManagerCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No managers found.</Text>
            </View>
          }
        />
      </View>

      {/* Program-style Delete Confirmation Modal */}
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
            <Text style={styles.modalTitle}>Delete manager?</Text>
            <Text style={styles.modalDesc}>
              <Text style={{ fontWeight: '700', color: '#0F172A' }}>
                {deleteTarget?.userName}
              </Text>{' '}
              will be marked Inactive and removed from active manager access.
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

      <BottomNavBar activeTab="Managers" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  body: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchWrap: {
    flex: 1,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#0F172A' },
  addBtn: {
    height: 44,
    paddingHorizontal: 15,
    borderRadius: 12,
    backgroundColor: '#1D5BD6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  addBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13.5 },
  countText: {
    fontSize: 12.5,
    color: '#64748B',
    marginTop: 12,
    marginBottom: 8,
  },
  listContent: { paddingBottom: 100, gap: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 14,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 10,
  },
  identityRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 11 },
  avatarBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 15, fontWeight: '700' },
  managerName: { fontSize: 15.5, fontWeight: '700', color: '#0F172A' },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  metaText: { fontSize: 12, color: '#64748B', flexShrink: 1 },
  genderBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  genderBadgeText: { fontSize: 11.5, fontWeight: '600', color: '#475569' },
  teamsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  teamChip: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  teamChipText: { fontSize: 11.5, fontWeight: '600', color: '#1D4ED8' },
  noTeamChip: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  noTeamChipText: { fontSize: 11.5, fontWeight: '600', color: '#DC2626' },
  actionsRow: {
    marginTop: 13,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionTileWrap: { alignItems: 'center', gap: 5 },
  actionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: { fontSize: 11.5, fontWeight: '600', color: '#334155' },
  emptyBox: { paddingVertical: 40, alignItems: 'center' },
  emptyText: { fontSize: 14, color: '#64748B' },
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
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
  },
  modalDesc: {
    fontSize: 13.5,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    width: '100%',
  },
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