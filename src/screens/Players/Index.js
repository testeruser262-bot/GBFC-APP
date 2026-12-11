import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import {
  Search,
  Plus,
  FileSpreadsheet,
  ArrowUpDown,
  DollarSign,
  Eye,
  Pencil,
  Trash2,
  MapPin,
  User,
} from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_PLAYERS = [
  {
    playerId: 1,
    firstName: 'Lucas',
    lastName: 'Martinez',
    dob: '14 May 2014',
    gender: 'Male',
    teamName: 'Thunder U14',
    eventName: 'Winter Futsal',
    state: 'TX',
    city: 'Austin',
    street: '742 Oakridge Ave',
    ZipCode: '78704',
    userName: 'Elena Martinez',
    email: 'elena.martinez@email.com',
    phone: '+1 (512) 555-0194',
    image: null,
  },
  {
    playerId: 2,
    firstName: 'Sophia',
    lastName: 'Chen',
    dob: '03 Nov 2013',
    gender: 'Female',
    teamName: 'Elite Squad U16',
    eventName: null,
    state: 'TX',
    city: 'Round Rock',
    street: '118 Maplewood Dr',
    ZipCode: '78664',
    userName: 'David Chen',
    email: 'david.chen@email.com',
    phone: '+1 (512) 555-0148',
    image: null,
  },
  {
    playerId: 3,
    firstName: 'Noah',
    lastName: 'Johnson',
    dob: '22 Aug 2015',
    gender: 'Male',
    teamName: null,
    eventName: 'Summer Camp',
    state: 'TX',
    city: 'Cedar Park',
    street: '305 Cedar Park Blvd',
    ZipCode: '78613',
    userName: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (512) 555-0172',
    image: null,
  },
];

const AVATAR_PALETTES = [
  { bg: '#DBEAFE', text: '#1D4ED8' },
  { bg: '#FCE7F3', text: '#BE185D' },
  { bg: '#DCFCE7', text: '#15803D' },
  { bg: '#EDE9FE', text: '#6D28D9' },
];

export default function PlayersListingScreen({ navigation }) {
  const [players, setPlayers] = useState(SAMPLE_PLAYERS);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('team'); // 'name' | 'dob' | 'team'
  const [sortOrder, setSortOrder] = useState('asc');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredPlayers = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = players.filter((p) => {
      if (!q) return true;
      const fullName = `${p.firstName} ${p.lastName}`.toLowerCase();
      return (
        fullName.includes(q) ||
        (p.email || '').toLowerCase().includes(q) ||
        (p.phone || '').toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      let valA = '';
      let valB = '';
      if (sortBy === 'name') {
        valA = `${a.firstName} ${a.lastName}`.toLowerCase();
        valB = `${b.firstName} ${b.lastName}`.toLowerCase();
      } else if (sortBy === 'dob') {
        valA = a.dob || '';
        valB = b.dob || '';
      } else {
        valA = a.teamName ? '0' : '1';
        valB = b.teamName ? '0' : '1';
      }
      const cmp = valA.localeCompare(valB);
      return sortOrder === 'asc' ? cmp : -cmp;
    });
  }, [players, search, sortBy, sortOrder]);

  const cycleSort = () => {
    if (sortBy === 'team') {
      setSortBy('name');
      setSortOrder('asc');
    } else if (sortBy === 'name') {
      setSortBy('dob');
      setSortOrder('asc');
    } else {
      setSortBy('team');
      setSortOrder('asc');
    }
  };

  const handleExportExcel = () => {
    Alert.alert(
      'Export Players',
      'Download the Players Excel Sheet?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Download',
          onPress: () => {
            // Hook to /club-players/excel-download
          },
        },
      ]
    );
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    // Hook to DELETE /club-players/delete/{playerId}
    setPlayers((prev) =>
      prev.filter((item) => item.playerId !== deleteTarget.playerId)
    );
    setDeleteTarget(null);
  };

  const renderPlayerCard = ({ item, index }) => {
    const palette = AVATAR_PALETTES[index % AVATAR_PALETTES.length];
    const initials = `${item.firstName?.[0] || ''}${item.lastName?.[0] || ''}`.toUpperCase();
    const address = [item.street, item.city, item.state, item.ZipCode]
      .filter(Boolean)
      .join(', ');

    return (
      <View style={styles.card}>
        {/* Top Row: Avatar, Name, Team Status Badge */}
        <View style={styles.cardTopRow}>
          <View style={styles.playerIdentity}>
            {item.image ? (
              <Image source={{ uri: item.image }} style={styles.avatarImg} />
            ) : (
              <View style={[styles.avatarBox, { backgroundColor: palette.bg }]}>
                <Text style={[styles.avatarText, { color: palette.text }]}>
                  {initials || 'P'}
                </Text>
              </View>
            )}
            <View style={{ flex: 1 }}>
              <Text style={styles.playerName} numberOfLines={1}>
                {item.firstName} {item.lastName}
              </Text>
              <Text style={styles.playerMeta}>
                DOB: {item.dob || '-'} • {item.gender || '-'}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.statusBadge,
              item.teamName ? styles.badgeAssigned : styles.badgeUnassigned,
            ]}
          >
            <Text
              style={[
                styles.statusBadgeText,
                { color: item.teamName ? '#1D4ED8' : '#DC2626' },
              ]}
            >
              {item.teamName ? 'Assigned Team' : 'Unassigned Team'}
            </Text>
          </View>
        </View>

        {/* Team & Program Chips */}
        {(item.teamName || item.eventName) && (
          <View style={styles.chipsRow}>
            {item.teamName ? (
              <View style={styles.teamChip}>
                <Text style={styles.teamChipText}>Team: {item.teamName}</Text>
              </View>
            ) : null}
            {item.eventName ? (
              <View style={styles.programChip}>
                <Text style={styles.programChipText}>
                  Program: {item.eventName}
                </Text>
              </View>
            ) : null}
          </View>
        )}

        {/* Address & Parent Details */}
        <View style={styles.infoBlock}>
          <View style={styles.infoRow}>
            <MapPin size={14} color="#64748B" />
            <Text style={styles.infoText} numberOfLines={1}>
              {address || '-'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <User size={14} color="#64748B" />
            <Text style={styles.infoText} numberOfLines={1}>
              {item.userName || '-'} • {item.phone || '-'}
            </Text>
          </View>
          {item.email ? (
            <Text style={styles.emailText} numberOfLines={1}>
              {item.email}
            </Text>
          ) : null}
        </View>

        {/* Action Icon Tiles (Program-style: Finance, View, Edit, Delete) */}
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionTileWrap}
            onPress={() =>
              navigation?.navigate?.('PlayerFinancials', {
                playerId: item.playerId,
                player: item,
              })
            }
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#DCFCE7' }]}>
              <DollarSign size={18} color="#15803D" />
            </View>
            <Text style={styles.actionLabel}>Finance</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionTileWrap}
            onPress={() =>
              navigation?.navigate?.('PlayerView', {
                playerId: item.playerId,
                player: item,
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
              navigation?.navigate?.('PlayerEdit', {
                playerId: item.playerId,
                player: item,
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
      <AppHeader title="Players List" navigation={navigation} />

      <View style={styles.body}>
        {/* Search + Add + Excel */}
        <View style={styles.toolbar}>
          <View style={styles.searchWrap}>
            <Search size={17} color="#64748B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search name, email, phone..."
              placeholderTextColor="#94A3B8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation?.navigate?.('PlayerCreate')}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Count & Sort Row */}
        <View style={styles.metaRow}>
          <Text style={styles.countText}>
            Showing {filteredPlayers.length} of {players.length} players
          </Text>
          <TouchableOpacity style={styles.sortBtn} onPress={cycleSort}>
            <ArrowUpDown size={13} color="#1D5BD6" />
            <Text style={styles.sortText}>
              Sort:{' '}
              {sortBy === 'team'
                ? 'Team Status'
                : sortBy === 'name'
                ? 'Name'
                : 'DOB'}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredPlayers}
          keyExtractor={(item) => String(item.playerId)}
          renderItem={renderPlayerCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No players found.</Text>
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
            <Text style={styles.modalTitle}>Delete player?</Text>
            <Text style={styles.modalDesc}>
              <Text style={{ fontWeight: '700', color: '#0F172A' }}>
                {deleteTarget?.firstName} {deleteTarget?.lastName}
              </Text>{' '}
              will be deactivated and unassigned from active teams. Parent
              account stays Active if linked to other active siblings.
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

      <BottomNavBar activeTab="Players" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  body: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  toolbar: { flexDirection: 'row', alignItems: 'center', gap: 8 },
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
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#1D5BD6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  addBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13.5 },
  excelBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  countText: { fontSize: 12.5, color: '#64748B' },
  sortBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  sortText: { fontSize: 12.5, fontWeight: '600', color: '#1D5BD6' },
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
  playerIdentity: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 11 },
  avatarImg: { width: 44, height: 44, borderRadius: 13 },
  avatarBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 15, fontWeight: '700' },
  playerName: { fontSize: 15.5, fontWeight: '700', color: '#0F172A' },
  playerMeta: { fontSize: 12, color: '#64748B', marginTop: 2 },
  statusBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  badgeAssigned: { backgroundColor: '#DBEAFE' },
  badgeUnassigned: { backgroundColor: '#FEE2E2' },
  statusBadgeText: { fontSize: 11, fontWeight: '700' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  teamChip: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  teamChipText: { fontSize: 11.5, fontWeight: '600', color: '#15803D' },
  programChip: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  programChipText: { fontSize: 11.5, fontWeight: '600', color: '#B45309' },
  infoBlock: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 4,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoText: { flex: 1, fontSize: 12.5, color: '#475569' },
  emailText: { fontSize: 12, color: '#64748B', marginLeft: 20 },
  actionsRow: {
    marginTop: 14,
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