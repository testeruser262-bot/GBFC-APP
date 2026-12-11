import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Trophy,
  Plus,
  Search,
  X,
  Pencil,
  Trash2,
  Check,
  Flame,
  CircleDot,
  Shield,
  Target,
  Award,
} from 'lucide-react-native';

import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const NAVY = '#102A4C';
const BLUE = '#1D5BD6';
const BORDER_LIGHT = '#E2E8F0';
const TEXT_DARK = '#0F172A';
const TEXT_MUTED = '#64748B';
const BG_PAGE = '#F3F6FA';

const SPORT_THEMES = {
  Soccer: { accent: '#1D5BD6', softBg: '#EFF6FF', Icon: CircleDot },
  Basketball: { accent: '#EA580C', softBg: '#FFF7ED', Icon: Flame },
  Volleyball: { accent: '#0284C7', softBg: '#F0F9FF', Icon: Award },
  Baseball: { accent: '#DC2626', softBg: '#FEF2F2', Icon: Target },
  Football: { accent: '#4F46E5', softBg: '#EEF2FF', Icon: Shield },
  Tennis: { accent: '#0D9488', softBg: '#F0FDFA', Icon: Trophy },
};

const DEFAULT_THEME = { accent: BLUE, softBg: '#EFF6FF', Icon: Trophy };

const STATUS_FILTERS = ['All', 'Active', 'Inactive'];

const INITIAL_SPORTS = [
  { id: 1, name: 'Soccer', programsCount: 3, status: 'Active' },
  { id: 2, name: 'Basketball', programsCount: 2, status: 'Active' },
  { id: 3, name: 'Volleyball', programsCount: 1, status: 'Active' },
  { id: 4, name: 'Baseball', programsCount: 1, status: 'Inactive' },
  { id: 5, name: 'Football', programsCount: 2, status: 'Active' },
  { id: 6, name: 'Tennis', programsCount: 1, status: 'Active' },
];

export default function SportsListing({ navigation, onOpenSidebar }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sports, setSports] = useState(INITIAL_SPORTS);

  // Add / Edit bottom-sheet modal state ('add' | 'edit' | null)
  const [modalMode, setModalMode] = useState(null);
  const [editingSport, setEditingSport] = useState(null);
  const [formName, setFormName] = useState('');
  const [formStatus, setFormStatus] = useState('Active');

  // Delete confirmation modal state
  const [deletingSport, setDeletingSport] = useState(null);

  const activeCount = useMemo(
    () => sports.filter((s) => s.status === 'Active').length,
    [sports]
  );
  const inactiveCount = useMemo(
    () => sports.filter((s) => s.status === 'Inactive').length,
    [sports]
  );

  const filterCounts = useMemo(
    () => ({
      All: sports.length,
      Active: activeCount,
      Inactive: inactiveCount,
    }),
    [sports.length, activeCount, inactiveCount]
  );

  const filteredSports = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return sports.filter((item) => {
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const matchesQuery = !q || item.name.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [sports, searchQuery, statusFilter]);

  const handleSportPress = (item) => {
    if (navigation?.navigate) {
      navigation.navigate('SportDetail', { sport: item });
    }
  };

  const openAddModal = () => {
    setModalMode('add');
    setEditingSport(null);
    setFormName('');
    setFormStatus('Active');
  };

  const openEditModal = (item) => {
    setModalMode('edit');
    setEditingSport(item);
    setFormName(item.name);
    setFormStatus(item.status);
  };

  const closeFormModal = () => {
    setModalMode(null);
    setEditingSport(null);
    setFormName('');
  };

  const handleSaveForm = () => {
    const trimmed = formName.trim();
    if (!trimmed) return;

    if (modalMode === 'add') {
      const newSport = {
        id: Date.now(),
        name: trimmed,
        programsCount: 0,
        status: formStatus,
      };
      setSports((prev) => [newSport, ...prev]);
    } else if (modalMode === 'edit' && editingSport) {
      setSports((prev) =>
        prev.map((s) =>
          s.id === editingSport.id
            ? { ...s, name: trimmed, status: formStatus }
            : s
        )
      );
    }

    closeFormModal();
  };

  const openDeleteModal = (item) => {
    setDeletingSport(item);
  };

  const handleConfirmDelete = () => {
    if (!deletingSport) return;
    setSports((prev) => prev.filter((s) => s.id !== deletingSport.id));
    setDeletingSport(null);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
  };

  const isAddMode = modalMode === 'add';

  return (
    <View style={styles.mainContainer}>
      <AppHeader
        title="Sports"
        navigation={navigation}
        onOpenSidebar={onOpenSidebar}
        showGreeting={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. CLUB DIRECTORY BANNER */}
        <View style={styles.heroCard}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroEyebrow}>CLUB DIRECTORY</Text>
            <Text style={styles.heroTitle}>Club Sports</Text>
            <Text style={styles.heroSubtitle}>
              Manage active sports, programs, and rosters
            </Text>
          </View>

          <View style={styles.heroStatsGroup}>
            <View style={styles.heroStatBox}>
              <Text style={styles.heroStatNumber}>{activeCount}</Text>
              <Text style={styles.heroStatLabel}>Active</Text>
            </View>
            <View style={styles.heroStatBox}>
              <Text style={styles.heroStatNumber}>{inactiveCount}</Text>
              <Text style={styles.heroStatLabel}>Inactive</Text>
            </View>
          </View>
        </View>

        {/* 2. PILL SEARCH BAR & ADD SPORT BUTTON */}
        <View style={styles.topActionsRow}>
          <View style={styles.searchBar}>
            <Search size={16} color="#94A3B8" strokeWidth={2.2} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search sports..."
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

          <TouchableOpacity
            style={styles.addButton}
            onPress={openAddModal}
            activeOpacity={0.82}
            accessibilityLabel="Add Sport"
          >
            <Plus size={16} color="#FFFFFF" strokeWidth={2.4} />
            <Text style={styles.addButtonText}>Add Sport</Text>
          </TouchableOpacity>
        </View>

        {/* 3. STATUS FILTER CHIPS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChipsRow}
        >
          {STATUS_FILTERS.map((tab) => {
            const isActive = statusFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.filterChip,
                  isActive && styles.filterChipActive,
                ]}
                onPress={() => setStatusFilter(tab)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive && styles.filterChipTextActive,
                  ]}
                >
                  {tab}
                </Text>
                <View
                  style={[
                    styles.filterCountBadge,
                    isActive && styles.filterCountBadgeActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterCountText,
                      isActive && styles.filterCountTextActive,
                    ]}
                  >
                    {filterCounts[tab]}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 4. SECTION HEADER */}
        <View style={styles.headingRow}>
          <Text style={styles.pageTitle}>
            {statusFilter === 'All' ? 'All Sports' : `${statusFilter} Sports`}
          </Text>
          <View style={styles.totalPill}>
            <Text style={styles.totalBadge}>
              {filteredSports.length}{' '}
              {filteredSports.length === 1 ? 'Sport' : 'Sports'}
            </Text>
          </View>
        </View>

        {/* 5. 2-COLUMN SPORTS GRID */}
        {filteredSports.length > 0 ? (
          <View style={styles.gridContainer}>
            {filteredSports.map((item) => {
              const isInactive = item.status === 'Inactive';
              const baseTheme = SPORT_THEMES[item.name] || DEFAULT_THEME;
              const SportIcon = baseTheme.Icon;
              const accentColor = isInactive ? '#64748B' : baseTheme.accent;
              const badgeBg = isInactive ? '#F1F5F9' : baseTheme.softBg;
              const programLabel = `${item.programsCount} ${
                item.programsCount === 1 ? 'program' : 'programs'
              }`;

              return (
                <View
                  key={item.id}
                  style={[
                    styles.sportCard,
                    isInactive && styles.sportCardInactive,
                  ]}
                >
                  {/* Top Row: Sport Icon + Edit / Delete Icons */}
                  <View style={styles.cardTopRow}>
                    <TouchableOpacity
                      style={[
                        styles.sportIconBadge,
                        { backgroundColor: badgeBg },
                      ]}
                      onPress={() => handleSportPress(item)}
                      activeOpacity={0.78}
                    >
                      <SportIcon
                        size={18}
                        color={accentColor}
                        strokeWidth={2.1}
                      />
                    </TouchableOpacity>

                    <View style={styles.cardActions}>
                      <TouchableOpacity
                        style={styles.editIconBtn}
                        onPress={() => openEditModal(item)}
                        activeOpacity={0.7}
                        hitSlop={{ top: 8, bottom: 8, left: 6, right: 4 }}
                        accessibilityLabel={`Edit ${item.name}`}
                      >
                        <Pencil size={14} color={BLUE} strokeWidth={2.2} />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.deleteIconBtn}
                        onPress={() => openDeleteModal(item)}
                        activeOpacity={0.7}
                        hitSlop={{ top: 8, bottom: 8, left: 4, right: 8 }}
                        accessibilityLabel={`Delete ${item.name}`}
                      >
                        <Trash2 size={14} color="#DC2626" strokeWidth={2.2} />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Middle: Sport Name & Program Count */}
                  <TouchableOpacity
                    onPress={() => handleSportPress(item)}
                    activeOpacity={0.78}
                  >
                    <Text
                      style={[
                        styles.sportName,
                        isInactive && styles.sportNameInactive,
                      ]}
                      numberOfLines={1}
                    >
                      {item.name}
                    </Text>
                    <Text style={styles.programCountText}>{programLabel}</Text>
                  </TouchableOpacity>

                  {/* Bottom: Active / Inactive Pill */}
                  <View
                    style={[
                      styles.statusPill,
                      isInactive
                        ? styles.statusPillInactive
                        : styles.statusPillActive,
                    ]}
                  >
                    <View
                      style={[
                        styles.statusDot,
                        isInactive
                          ? styles.statusDotInactive
                          : styles.statusDotActive,
                      ]}
                    />
                    <Text
                      style={[
                        styles.statusText,
                        isInactive
                          ? styles.statusTextInactive
                          : styles.statusTextActive,
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIconWrap}>
              <Search size={20} color={BLUE} strokeWidth={2} />
            </View>
            <Text style={styles.emptyTitle}>No sports found</Text>
            <Text style={styles.emptyText}>
              {searchQuery.trim()
                ? `Nothing matched "${searchQuery.trim()}" in ${statusFilter.toLowerCase()} sports.`
                : `No ${statusFilter.toLowerCase()} sports in your directory yet.`}
            </Text>
            <TouchableOpacity
              style={styles.clearSearchBtn}
              onPress={handleResetFilters}
              activeOpacity={0.8}
            >
              <Text style={styles.clearSearchText}>Reset Filters</Text>
            </TouchableOpacity>
          </View>
        )}

        <Text style={styles.footer}>Greater Binghamton FC</Text>
      </ScrollView>

      <BottomNavBar activeTab="Sports" navigation={navigation} />

      {/* =========================================
          ADD / EDIT SPORT BOTTOM-SHEET MODAL
      ========================================= */}
      <Modal
        visible={Boolean(modalMode)}
        transparent
        animationType="slide"
        onRequestClose={closeFormModal}
      >
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Pressable style={styles.backdropTap} onPress={closeFormModal} />

          <View style={styles.sheetContainer}>
            <View style={styles.sheetHandle} />

            {/* Header */}
            <View style={styles.sheetHeader}>
              <View>
                <Text style={styles.sheetTitle}>
                  {isAddMode ? 'Add sport' : 'Edit sport'}
                </Text>
                <Text style={styles.sheetSub}>
                  {isAddMode
                    ? 'Enter a name and choose a status'
                    : 'Change the name or status'}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.sheetCloseBtn}
                onPress={closeFormModal}
                activeOpacity={0.75}
              >
                <X size={16} color={TEXT_DARK} strokeWidth={2.2} />
              </TouchableOpacity>
            </View>

            {/* Sport Name Input */}
            <Text style={styles.fieldLabel}>Sport name</Text>
            <TextInput
              style={styles.nameInput}
              value={formName}
              onChangeText={setFormName}
              placeholder={isAddMode ? 'e.g. Cricket' : 'Enter sport name'}
              placeholderTextColor="#94A3B8"
              autoCapitalize="words"
              autoFocus={isAddMode}
            />

            {/* Status Toggle */}
            <Text style={styles.fieldLabel}>Status</Text>
            <View style={styles.statusToggleRow}>
              {['Active', 'Inactive'].map((statusOption) => {
                const selected = formStatus === statusOption;
                return (
                  <TouchableOpacity
                    key={statusOption}
                    style={[
                      styles.statusToggleBtn,
                      selected && styles.statusToggleBtnSelected,
                    ]}
                    onPress={() => setFormStatus(statusOption)}
                    activeOpacity={0.8}
                  >
                    {selected && (
                      <Check size={14} color="#FFFFFF" strokeWidth={2.6} />
                    )}
                    <Text
                      style={[
                        styles.statusToggleText,
                        selected && styles.statusToggleTextSelected,
                      ]}
                    >
                      {statusOption}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Primary CTA */}
            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleSaveForm}
              activeOpacity={0.85}
            >
              {isAddMode && (
                <Plus size={16} color="#FFFFFF" strokeWidth={2.6} />
              )}
              <Text style={styles.saveBtnText}>
                {isAddMode ? 'Add sport' : 'Save changes'}
              </Text>
            </TouchableOpacity>

            {/* Bottom Cancel Link */}
            <TouchableOpacity
              style={styles.sheetSecondaryLink}
              onPress={closeFormModal}
              activeOpacity={0.75}
            >
              <Text style={styles.sheetCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* =========================================
          DELETE CONFIRMATION MODAL
      ========================================= */}
      <Modal
        visible={Boolean(deletingSport)}
        transparent
        animationType="fade"
        onRequestClose={() => setDeletingSport(null)}
      >
        <View style={styles.centerModalBackdrop}>
          <View style={styles.confirmCard}>
            <View style={styles.confirmIconCircle}>
              <Trash2 size={22} color="#DC2626" strokeWidth={2.1} />
            </View>

            <Text style={styles.confirmTitle}>
              Delete {deletingSport?.name}?
            </Text>
            <Text style={styles.confirmMessage}>
              This sport will be removed from your club.{'\n'}
              This can't be undone.
            </Text>

            <View style={styles.confirmButtonsRow}>
              <TouchableOpacity
                style={styles.cancelConfirmBtn}
                onPress={() => setDeletingSport(null)}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelConfirmText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteConfirmBtn}
                onPress={handleConfirmDelete}
                activeOpacity={0.85}
              >
                <Text style={styles.deleteConfirmText}>Delete sport</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: BG_PAGE,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 112,
  },

  // 1. Club Directory Hero Banner
  heroCard: {
    backgroundColor: NAVY,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 4,
  },
  heroLeft: {
    flex: 1,
    paddingRight: 10,
  },
  heroEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    color: '#93C5FD',
    letterSpacing: 1,
    marginBottom: 3,
  },
  heroTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: 11.5,
    color: '#CBD5E1',
    marginTop: 3,
    fontWeight: '500',
  },
  heroStatsGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  heroStatBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    borderRadius: 13,
    paddingVertical: 9,
    paddingHorizontal: 12,
    alignItems: 'center',
    minWidth: 62,
  },
  heroStatNumber: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  heroStatLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#CBD5E1',
    marginTop: 2,
  },

  // 2. Pill Search & Add Button
  topActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  searchBar: {
    flex: 1,
    height: 46,
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    borderWidth: 1,
    borderColor: BORDER_LIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: TEXT_DARK,
    fontWeight: '500',
    padding: 0,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: BLUE,
    height: 40,
    paddingHorizontal: 13,
    borderRadius: 20,
    gap: 5,
    shadowColor: BLUE,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 2,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.1,
  },

  // 3. Status Filter Chips
  filterChipsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    paddingHorizontal: 1,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 36,
    paddingHorizontal: 13,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER_LIGHT,
  },
  filterChipActive: {
    backgroundColor: NAVY,
    borderColor: NAVY,
  },
  filterChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: TEXT_MUTED,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  filterCountBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 10,
  },
  filterCountBadgeActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  filterCountText: {
    fontSize: 11,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  filterCountTextActive: {
    color: '#FFFFFF',
  },

  // 4. Section Header
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  pageTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: NAVY,
    letterSpacing: -0.2,
  },
  totalPill: {
    backgroundColor: '#E6EEFD',
    paddingHorizontal: 11,
    paddingVertical: 4,
    borderRadius: 12,
  },
  totalBadge: {
    fontSize: 11.5,
    fontWeight: '700',
    color: BLUE,
  },

  // 5. 2-Column Sports Grid
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sportCard: {
    width: '48.2%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER_LIGHT,
    padding: 14,
    marginBottom: 12,
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  sportCardInactive: {
    backgroundColor: '#FAFBFD',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sportIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  editIconBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteIconBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sportName: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 2,
  },
  sportNameInactive: {
    color: TEXT_MUTED,
  },
  programCountText: {
    fontSize: 12,
    fontWeight: '500',
    color: TEXT_MUTED,
    marginBottom: 10,
  },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusPillActive: {
    backgroundColor: '#DCFCE7',
  },
  statusPillInactive: {
    backgroundColor: '#F1F5F9',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusDotActive: {
    backgroundColor: '#16A34A',
  },
  statusDotInactive: {
    backgroundColor: '#94A3B8',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statusTextActive: {
    color: '#15803D',
  },
  statusTextInactive: {
    color: TEXT_MUTED,
  },

  // Empty State
  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER_LIGHT,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  emptyIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: TEXT_MUTED,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 14,
  },
  clearSearchBtn: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  clearSearchText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: BLUE,
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 14,
  },

  // Add / Edit Bottom Sheet Modal
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  backdropTap: {
    flex: 1,
  },
  sheetContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 30 : 22,
  },
  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    alignSelf: 'center',
    marginBottom: 14,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: TEXT_DARK,
  },
  sheetSub: {
    fontSize: 12.5,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: TEXT_DARK,
    marginBottom: 8,
  },
  nameInput: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: BLUE,
    paddingHorizontal: 14,
    fontSize: 14.5,
    fontWeight: '500',
    color: TEXT_DARK,
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  statusToggleRow: {
    flexDirection: 'row',
    gap: 10,
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER_LIGHT,
    backgroundColor: '#F8FAFC',
    marginBottom: 20,
  },
  statusToggleBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER_LIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  statusToggleBtnSelected: {
    backgroundColor: BLUE,
    borderColor: BLUE,
  },
  statusToggleText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: TEXT_MUTED,
  },
  statusToggleTextSelected: {
    color: '#FFFFFF',
  },
  saveBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: BLUE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 14,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '700',
  },
  sheetSecondaryLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  sheetCancelText: {
    color: TEXT_MUTED,
    fontSize: 13.5,
    fontWeight: '600',
  },

  // Delete Confirmation Modal
  centerModalBackdrop: {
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
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  confirmTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: TEXT_DARK,
    textAlign: 'center',
    marginBottom: 6,
  },
  confirmMessage: {
    fontSize: 13,
    color: TEXT_MUTED,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 20,
  },
  confirmButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  cancelConfirmBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelConfirmText: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT_DARK,
  },
  deleteConfirmBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteConfirmText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});