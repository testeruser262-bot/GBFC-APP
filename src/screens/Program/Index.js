import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Share,
} from 'react-native';

import {
  Search,
  X,
  Plus,
  MapPin,
  Calendar,
  DollarSign,
  Copy,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react-native';

import AppHeader from '../../components/AppHeader';

import BottomNavBar from '../../components/BottomNavBar';

const NAVY = '#0F172A';

const BLUE = '#1D5BD6';

const BORDER = '#E2E8F0';

const TEXT_MUTED = '#64748B';

const BG_PAGE = '#F3F6FA';

const INITIAL_PROGRAMS = [
  {
    id: 1,

    name: 'Skills and Drills',

    category: 'Camp',

    sportId: 1,

    sportName: 'Soccer',

    gender: 'Coed',

    location: 'GBSC Dome',

    startDate: '2026-12-05',

    endDate: '2027-02-20',

    dateLabel: '05 Dec 2026 – 20 Feb 2027',

    startAge: '8',

    endAge: '14',

    amount: 100,

    depositAmount: 50,

    payLater: true,

    description:
      'Indoor winter championship matches every Saturday & Sunday at GBSC Dome. Shin guards required.',

    totalPlayers: 38,
  },

  {
    id: 2,

    name: 'Pink',

    category: 'Camp',

    sportId: 1,

    sportName: 'Soccer',

    gender: 'Male',

    location: 'Main Turf',

    startDate: '2027-01-14',

    endDate: '2027-03-18',

    dateLabel: '14 Jan 2027 – 18 Mar 2027',

    startAge: '10',

    endAge: '14',

    amount: 120,

    depositAmount: 25,

    payLater: false,

    description: 'Focused footwork, passing, and finishing sessions.',

    totalPlayers: 22,
  },

  {
    id: 3,

    name: 'GBFC 2026 2027 season',

    category: 'Club',

    sportId: 1,

    sportName: 'Soccer',

    gender: 'Female',

    location: 'North Field',

    startDate: '2026-09-01',

    endDate: '2026-11-15',

    dateLabel: '01 Sep 2026 – 15 Nov 2026',

    startAge: '11',

    endAge: '16',

    amount: 50,

    depositAmount: 40,

    payLater: true,

    description: 'Competitive fall league for U11 to U16 girls.',

    totalPlayers: 29,
  },
];

export default function ProgramListingScreen({ navigation, onOpenSidebar }) {
  const [programs, setPrograms] = useState(INITIAL_PROGRAMS);

  const [searchQuery, setSearchQuery] = useState('');

  const [categoryFilter, setCategoryFilter] = useState('All');

  const [deletingProgram, setDeletingProgram] = useState(null);

  const filteredPrograms = programs.filter(item => {
    const q = searchQuery.toLowerCase().trim();

    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);

    const matchesCategory =
      categoryFilter === 'All' || item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const handleCopyLink = async item => {
    const regUrl = `https://greaterbinghamtonfc.com/gbfc-program-register/?eventId=${item.id}`;

    try {
      await Share.share({
        message: `${item.name} Registration: ${regUrl}`,

        url: regUrl,
      });
    } catch (_) {
      // User dismissed share sheet
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingProgram) return;

    setPrograms(prev => prev.filter(p => p.id !== deletingProgram.id));

    setDeletingProgram(null);
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        title="Programs"
        heading="Programs"
        subtitle="Club & camp directory"
        navigation={navigation}
        onOpenSidebar={onOpenSidebar}
        showGreeting={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Search size={16} color="#94A3B8" strokeWidth={2.2} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search name, category or location"
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <X size={15} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>

        {/* Category Filter + Add Program Button */}
        <View style={styles.filterActionRow}>
          <View style={styles.filterPills}>
            {['All', 'Club', 'Camp'].map(cat => {
              const active = categoryFilter === cat;

              return (
                <TouchableOpacity
                  key={cat}
                  style={[styles.filterPill, active && styles.filterPillActive]}
                  onPress={() => setCategoryFilter(cat)}
                  activeOpacity={0.75}
                >
                  <Text
                    style={[
                      styles.filterPillText,

                      active && styles.filterPillTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation?.navigate?.('ProgramCreate')}
            activeOpacity={0.85}
          >
            <Plus size={15} color="#FFFFFF" strokeWidth={2.5} />
            <Text style={styles.addBtnText}>Add Program</Text>
          </TouchableOpacity>
        </View>

        {/* Program Cards */}

        {filteredPrograms.length > 0 ? (
          filteredPrograms.map(item => {
            const isCamp = item.category === 'Camp';

            return (
              <View key={item.id} style={styles.card}>
                {/* Category Pill + Amount */}
                <View style={styles.cardTopRow}>
                  <View
                    style={[
                      styles.categoryPill,

                      isCamp ? styles.categoryCamp : styles.categoryClub,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,

                        isCamp
                          ? styles.categoryCampText
                          : styles.categoryClubText,
                      ]}
                    >
                      {item.category}
                    </Text>
                  </View>

                  <Text style={styles.amountText}>${item.amount}</Text>
                </View>

                {/* Program Title */}
                <Text style={styles.programName} numberOfLines={2}>
                  {item.name}
                </Text>

                {/* Location & Dates */}
                <View style={styles.metaRow}>
                  <MapPin size={13} color={TEXT_MUTED} strokeWidth={2} />
                  <Text style={styles.metaText}>{item.location}</Text>
                </View>
                <View style={styles.metaRow}>
                  <Calendar size={13} color={TEXT_MUTED} strokeWidth={2} />
                  <Text style={styles.metaText}>{item.dateLabel}</Text>
                </View>

                <View style={styles.cardDivider} />

                {/* 5 Labeled ERP Actions */}
                <View style={styles.actionsGrid}>
                  <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() =>
                      navigation?.navigate?.('ProgramFinancials', {
                        program: item,
                      })
                    }
                    activeOpacity={0.75}
                  >
                    <View style={[styles.actionIconBox, styles.bgFin]}>
                      <DollarSign size={15} color="#15803D" strokeWidth={2.2} />
                    </View>
                    <Text style={styles.actionLabel}>Financials</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() =>
                      navigation?.navigate?.('ProgramView', { program: item })
                    }
                    activeOpacity={0.75}
                  >
                    <View style={[styles.actionIconBox, styles.bgView]}>
                      <Eye size={15} color={BLUE} strokeWidth={2.1} />
                    </View>
                    <Text style={styles.actionLabel}>View</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() =>
                      navigation?.navigate?.('ProgramEdit', { program: item })
                    }
                    activeOpacity={0.75}
                  >
                    <View style={[styles.actionIconBox, styles.bgEdit]}>
                      <Pencil size={14} color="#475569" strokeWidth={2.1} />
                    </View>
                    <Text style={styles.actionLabel}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() => setDeletingProgram(item)}
                    activeOpacity={0.75}
                  >
                    <View style={[styles.actionIconBox, styles.bgDel]}>
                      <Trash2 size={14} color="#DC2626" strokeWidth={2.1} />
                    </View>
                    <Text style={styles.actionLabel}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No programs found</Text>
            <Text style={styles.emptySub}>
              Try clearing your search or category filter.
            </Text>
          </View>
        )}

        <Text style={styles.paginationText}>
          Showing {filteredPrograms.length} of {programs.length} programs
        </Text>
      </ScrollView>

      <BottomNavBar activeTab="Programs" navigation={navigation} />

      {/* Delete Confirmation Modal */}
      <Modal
        visible={Boolean(deletingProgram)}
        transparent
        animationType="fade"
        onRequestClose={() => setDeletingProgram(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.confirmCard}>
            <View style={styles.confirmIconCircle}>
              <Trash2 size={22} color="#DC2626" strokeWidth={2.1} />
            </View>

            <Text style={styles.confirmTitle}>Delete program?</Text>
            <Text style={styles.confirmMessage}>
              <Text style={styles.confirmBold}>{deletingProgram?.name}</Text>{' '}
              will be deleted and all its player registrations will be marked
              Inactive.
            </Text>

            <View style={styles.confirmBtnRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setDeletingProgram(null)}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={handleConfirmDelete}
                activeOpacity={0.85}
              >
                <Text style={styles.deleteBtnText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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

  // Search

  searchBar: {
    height: 46,

    backgroundColor: '#FFFFFF',

    borderRadius: 23,

    borderWidth: 1,

    borderColor: BORDER,

    flexDirection: 'row',

    alignItems: 'center',

    paddingHorizontal: 14,

    gap: 8,

    marginBottom: 12,
  },

  searchInput: {
    flex: 1,

    fontSize: 13.5,

    color: NAVY,

    padding: 0,
  },

  // Filters & Add Button

  filterActionRow: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    marginBottom: 14,

    gap: 8,
  },

  filterPills: {
    flexDirection: 'row',

    gap: 6,
  },

  filterPill: {
    paddingHorizontal: 13,

    paddingVertical: 8,

    borderRadius: 20,

    backgroundColor: '#FFFFFF',

    borderWidth: 1,

    borderColor: BORDER,
  },

  filterPillActive: {
    backgroundColor: NAVY,

    borderColor: NAVY,
  },

  filterPillText: {
    fontSize: 12.5,

    fontWeight: '600',

    color: TEXT_MUTED,
  },

  filterPillTextActive: {
    color: '#FFFFFF',

    fontWeight: '700',
  },

  addBtn: {
    flexDirection: 'row',

    alignItems: 'center',

    backgroundColor: BLUE,

    paddingHorizontal: 14,

    paddingVertical: 9,

    borderRadius: 20,

    gap: 5,
  },

  addBtnText: {
    color: '#FFFFFF',

    fontSize: 12.5,

    fontWeight: '700',
  },

  // Program Card

  card: {
    backgroundColor: '#FFFFFF',

    borderRadius: 16,

    borderWidth: 1,

    borderColor: BORDER,

    padding: 14,

    marginBottom: 12,

    elevation: 1,

    shadowColor: NAVY,

    shadowOffset: { width: 0, height: 1 },

    shadowOpacity: 0.04,

    shadowRadius: 5,
  },

  cardTopRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginBottom: 8,
  },

  categoryPill: {
    paddingHorizontal: 10,

    paddingVertical: 3,

    borderRadius: 12,
  },

  categoryClub: {
    backgroundColor: '#EFF6FF',
  },

  categoryCamp: {
    backgroundColor: '#F3E8FF',
  },

  categoryText: {
    fontSize: 11,

    fontWeight: '700',
  },

  categoryClubText: {
    color: BLUE,
  },

  categoryCampText: {
    color: '#6D28D9',
  },

  amountText: {
    fontSize: 16,

    fontWeight: '800',

    color: '#15803D',
  },

  programName: {
    fontSize: 15.5,

    fontWeight: '800',

    color: NAVY,

    marginBottom: 8,
  },

  metaRow: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 6,

    marginBottom: 4,
  },

  metaText: {
    fontSize: 12.5,

    color: TEXT_MUTED,
  },

  cardDivider: {
    height: 1,

    backgroundColor: '#F1F5F9',

    marginVertical: 11,
  },

  // 5 Actions Row

  actionsGrid: {
    flexDirection: 'row',

    justifyContent: 'space-between',
  },

  actionItem: {
    flex: 1,

    alignItems: 'center',

    gap: 5,
  },

  actionIconBox: {
    width: 36,

    height: 36,

    borderRadius: 10,

    alignItems: 'center',

    justifyContent: 'center',
  },

  bgFin: { backgroundColor: '#DCFCE7' },

  bgCopy: { backgroundColor: '#E0F2FE' },

  bgView: { backgroundColor: '#EFF6FF' },

  bgEdit: { backgroundColor: '#F1F5F9' },

  bgDel: { backgroundColor: '#FEE2E2' },

  actionLabel: {
    fontSize: 10.5,

    fontWeight: '600',

    color: '#334155',
  },

  // Empty & Pagination

  emptyCard: {
    backgroundColor: '#FFFFFF',

    borderRadius: 16,

    borderWidth: 1,

    borderColor: BORDER,

    padding: 28,

    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 15,

    fontWeight: '700',

    color: NAVY,

    marginBottom: 4,
  },

  emptySub: {
    fontSize: 12.5,

    color: TEXT_MUTED,
  },

  paginationText: {
    textAlign: 'center',

    fontSize: 12,

    color: TEXT_MUTED,

    marginTop: 6,
  },

  // Delete Modal

  modalBackdrop: {
    flex: 1,

    backgroundColor: 'rgba(15, 23, 42, 0.45)',

    alignItems: 'center',

    justifyContent: 'center',

    paddingHorizontal: 24,
  },

  confirmCard: {
    width: '100%',

    backgroundColor: '#FFFFFF',

    borderRadius: 22,

    padding: 22,

    alignItems: 'center',
  },

  confirmIconCircle: {
    width: 50,

    height: 50,

    borderRadius: 25,

    backgroundColor: '#FEE2E2',

    alignItems: 'center',

    justifyContent: 'center',

    marginBottom: 14,
  },

  confirmTitle: {
    fontSize: 18,

    fontWeight: '800',

    color: NAVY,

    marginBottom: 8,
  },

  confirmMessage: {
    fontSize: 13,

    color: TEXT_MUTED,

    textAlign: 'center',

    lineHeight: 19,

    marginBottom: 20,
  },

  confirmBold: {
    fontWeight: '700',

    color: NAVY,
  },

  confirmBtnRow: {
    flexDirection: 'row',

    gap: 10,

    width: '100%',
  },

  cancelBtn: {
    flex: 1,

    height: 46,

    borderRadius: 12,

    backgroundColor: '#F1F5F9',

    alignItems: 'center',

    justifyContent: 'center',
  },

  cancelBtnText: {
    fontSize: 14,

    fontWeight: '700',

    color: NAVY,
  },

  deleteBtn: {
    flex: 1,

    height: 46,

    borderRadius: 12,

    backgroundColor: '#DC2626',

    alignItems: 'center',

    justifyContent: 'center',
  },

  deleteBtnText: {
    fontSize: 14,

    fontWeight: '700',

    color: '#FFFFFF',
  },
});
