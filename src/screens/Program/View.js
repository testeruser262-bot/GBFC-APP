import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  ChevronUp,
  ChevronDown,
  Trash2,
  Search,
  X,
  Check,
} from 'lucide-react-native';

import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const NAVY = '#0F172A';
const NAVY_HEADER = '#0F2544';
const BLUE = '#1D5BD6';
const BORDER = '#E2E8F0';
const TEXT_MUTED = '#64748B';
const BG_PAGE = '#F3F6FA';

const AVAILABLE_TEAMS = [
  {
    teamId: 1,
    teamName: 'GBFC U-14 Stars',
    playersCount: 16,
    roster: [
      { playerId: 101, name: 'Liam Vance', gender: 'Male', dob: '14 May 2012' },
      { playerId: 102, name: 'Noah Brooks', gender: 'Male', dob: '08 Aug 2012' },
      { playerId: 103, name: 'Ethan Cole', gender: 'Male', dob: '21 Feb 2012' },
    ],
  },
  {
    teamId: 2,
    teamName: 'GBFC U-12 Blue',
    playersCount: 12,
    roster: [
      { playerId: 201, name: 'Owen Hayes', gender: 'Male', dob: '04 Nov 2014' },
      { playerId: 202, name: 'Leo Price', gender: 'Male', dob: '19 Jan 2014' },
    ],
  },
  {
    teamId: 3,
    teamName: 'GBFC U-10 Red',
    playersCount: 14,
    roster: [
      { playerId: 301, name: 'Eli Foster', gender: 'Male', dob: '12 Jun 2016' },
    ],
  },
  {
    teamId: 4,
    teamName: 'Girls U-13',
    playersCount: 11,
    roster: [
      { playerId: 401, name: 'Maya Ross', gender: 'Female', dob: '25 Sep 2013' },
    ],
  },
];

const ALL_PLAYERS = [
  {
    playerId: 501,
    name: 'Ava Reed',
    gender: 'Female',
    dob: '11 Mar 2013',
    parentName: 'Claire Reed',
    email: 'claire@mail.com',
    phone: '(607) 555-0191',
  },
  {
    playerId: 502,
    name: 'Lucas Grant',
    gender: 'Male',
    dob: '02 Jul 2012',
    parentName: 'Mark Grant',
    email: 'mark@mail.com',
    phone: '(607) 555-0144',
  },
  {
    playerId: 503,
    name: 'Mia Patel',
    gender: 'Female',
    dob: '19 Sep 2013',
    parentName: 'Neha Patel',
    email: 'neha@mail.com',
    phone: '(607) 555-0182',
  },
  {
    playerId: 504,
    name: 'Jack Turner',
    gender: 'Male',
    dob: '27 Jan 2012',
    parentName: 'Paul Turner',
    email: 'paul@mail.com',
    phone: '(607) 555-0155',
  },
];

const INITIAL_INDIVIDUAL_PLAYERS = [
  {
    relId: 11,
    playerId: 601,
    name: 'Sarah Miller',
    parentName: 'John Miller',
    email: 'john@mail.com',
    phone: '(607) 555-0178',
    paymentStatus: 'Paid',
  },
  {
    relId: 12,
    playerId: 602,
    name: 'Mason Clark',
    parentName: 'Amy Clark',
    email: 'amy@mail.com',
    phone: '(607) 555-0163',
    paymentStatus: 'Pending',
  },
];

const INITIAL_FEES = [
  {
    id: 1,
    playerName: 'Liam Vance',
    parentName: 'David Vance',
    email: 'david@mail.com',
    phone: '(607) 555-0142',
    netAmount: 150,
    pendingAmount: 0,
    date: '02 Dec 2026',
    status: 'Paid',
  },
  {
    id: 2,
    playerName: 'Sarah Miller',
    parentName: 'John Miller',
    email: 'john@mail.com',
    phone: '(607) 555-0178',
    netAmount: 150,
    pendingAmount: 0,
    date: '01 Dec 2026',
    status: 'Paid',
  },
  {
    id: 3,
    playerName: 'Noah Brooks',
    parentName: 'Emma Brooks',
    email: 'emma@mail.com',
    phone: '(607) 555-0119',
    netAmount: 150,
    pendingAmount: 100,
    date: '30 Nov 2026',
    status: 'Pending',
  },
];

export default function ProgramViewScreen({ navigation, route }) {
  const program = route?.params?.program || {
    id: 1,
    name: 'Winter Youth Soccer 2026',
    category: 'Club',
    sportName: 'Soccer',
    location: 'GBSC Dome',
    dateLabel: '05 Dec 2026 → 20 Feb 2027',
    totalPlayers: 38,
    description:
      'Indoor winter championship matches every Saturday & Sunday at GBSC Dome. Shin guards required.',
  };

  const [activeTab, setActiveTab] = useState('Overview');
  const [expandedTeamId, setExpandedTeamId] = useState(1);

  const [assignedTeamIds, setAssignedTeamIds] = useState([1, 2]);
  const [individualPlayers, setIndividualPlayers] = useState(
    INITIAL_INDIVIDUAL_PLAYERS
  );
  const [fees] = useState(INITIAL_FEES);

  // Add Player & Add Teams sheet state
  const [sheetMode, setSheetMode] = useState(null); // 'players' | 'teams' | null
  const [sheetSearch, setSheetSearch] = useState('');
  const [selectedPlayerIds, setSelectedPlayerIds] = useState([]);
  const [draftTeamIds, setDraftTeamIds] = useState([]);

  const assignedTeams = AVAILABLE_TEAMS.filter((t) =>
    assignedTeamIds.includes(t.teamId)
  );

  // Players not yet registered individually
  const unregisteredPlayers = ALL_PLAYERS.filter(
    (p) => !individualPlayers.some((reg) => reg.playerId === p.playerId)
  );

  const filteredSheetPlayers = unregisteredPlayers.filter((p) =>
    p.name.toLowerCase().includes(sheetSearch.toLowerCase().trim())
  );
  const filteredSheetTeams = AVAILABLE_TEAMS.filter((t) =>
    t.teamName.toLowerCase().includes(sheetSearch.toLowerCase().trim())
  );

  const openPlayersSheet = () => {
    setSheetSearch('');
    setSelectedPlayerIds([]);
    setSheetMode('players');
  };

  const openTeamsSheet = () => {
    setSheetSearch('');
    setDraftTeamIds(assignedTeamIds);
    setSheetMode('teams');
  };

  const closeSheet = () => {
    setSheetMode(null);
    setSheetSearch('');
  };

  const toggleId = (list, setList, id) => {
    setList(
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
    );
  };

  const handleConfirmAddPlayers = () => {
    if (selectedPlayerIds.length === 0) return;

    const toAdd = unregisteredPlayers
      .filter((p) => selectedPlayerIds.includes(p.playerId))
      .map((p) => ({
        relId: Date.now() + p.playerId,
        playerId: p.playerId,
        name: p.name,
        parentName: p.parentName,
        email: p.email,
        phone: p.phone,
        paymentStatus: 'Pending',
      }));

    setIndividualPlayers((prev) => [...toAdd, ...prev]);
    closeSheet();
    setActiveTab('Registrations');
    Alert.alert(
      'Players Added',
      `${toAdd.length} player(s) registered as Pending. Payment link email sent.`
    );
  };

  const handleConfirmSaveTeams = () => {
    setAssignedTeamIds(draftTeamIds);
    closeSheet();
    setActiveTab('Registrations');
  };

  const handleRemoveIndividual = (item) => {
    Alert.alert(
      'Remove Registration',
      `Remove ${item.name} from this program?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () =>
            setIndividualPlayers((prev) =>
              prev.filter((p) => p.relId !== item.relId)
            ),
        },
      ]
    );
  };

  const isPlayerSheet = sheetMode === 'players';

  return (
    <View style={styles.screen}>
      <AppHeader
        title={program.name}
        heading={program.name}
        subtitle={`${program.category} · ${program.sportName}`}
        navigation={navigation}
        showBack
        showGreeting={false}
      />

      {/* Sticky Action Buttons + 3-Tab Switcher */}
      <View style={styles.topControls}>
        <View style={styles.topActionsRow}>
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={openPlayersSheet}
            activeOpacity={0.8}
          >
            <Text style={styles.outlineBtnText}>+ Add Player</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.solidBtn}
            onPress={openTeamsSheet}
            activeOpacity={0.85}
          >
            <Text style={styles.solidBtnText}>+ Add Teams</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tabBar}>
          {['Overview', 'Registrations', 'Fees'].map((tab) => {
            const active = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabPill, active && styles.tabPillActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.tabText, active && styles.tabTextActive]}
                  numberOfLines={1}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* =========================================
            1. OVERVIEW TAB
        ========================================= */}
        {activeTab === 'Overview' && (
          <View>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Event name</Text>
              <Text style={styles.infoValue}>{program.name}</Text>
            </View>

            <View style={styles.twoColRow}>
              <View style={[styles.infoCard, styles.flex1]}>
                <Text style={styles.infoLabel}>Category</Text>
                <Text style={styles.infoValue}>{program.category}</Text>
              </View>
              <View style={[styles.infoCard, styles.flex1]}>
                <Text style={styles.infoLabel}>Location</Text>
                <Text style={styles.infoValue}>{program.location}</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Start – End date</Text>
              <Text style={styles.infoValue}>
                {program.dateLabel ||
                  `${program.startDate} → ${program.endDate}`}
              </Text>
            </View>

            <View style={styles.playersSummaryCard}>
              <View>
                <Text style={styles.infoLabel}>Total players</Text>
                <Text style={styles.bigBlueCount}>
                  {program.totalPlayers ?? individualPlayers.length}
                </Text>
              </View>
              <View style={styles.registeredPill}>
                <Text style={styles.registeredPillText}>Registered</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Notes</Text>
              <Text style={styles.notesText}>
                {program.description || 'No notes available for this program.'}
              </Text>
            </View>
          </View>
        )}

        {/* =========================================
            2. REGISTRATIONS TAB (TEAMS + INDIVIDUAL)
        ========================================= */}
        {activeTab === 'Registrations' && (
          <View>
            {/* Registered Teams Accordion */}
            <View style={styles.secHeader}>
              <Text style={styles.secTitle}>Registered teams</Text>
              <View style={styles.countPillBlue}>
                <Text style={styles.countPillBlueText}>
                  {assignedTeams.length}{' '}
                  {assignedTeams.length === 1 ? 'team' : 'teams'}
                </Text>
              </View>
            </View>

            {assignedTeams.length > 0 ? (
              assignedTeams.map((team) => {
                const isOpen = expandedTeamId === team.teamId;
                return (
                  <View key={team.teamId} style={styles.accordionCard}>
                    <TouchableOpacity
                      style={styles.accordionHeader}
                      onPress={() =>
                        setExpandedTeamId(isOpen ? null : team.teamId)
                      }
                      activeOpacity={0.85}
                    >
                      <Text style={styles.accordionTitle}>
                        {team.teamName} ({team.playersCount})
                      </Text>
                      {isOpen ? (
                        <ChevronUp size={17} color="#FFFFFF" strokeWidth={2.3} />
                      ) : (
                        <ChevronDown
                          size={17}
                          color="#FFFFFF"
                          strokeWidth={2.3}
                        />
                      )}
                    </TouchableOpacity>

                    {isOpen && (
                      <View style={styles.accordionBody}>
                        {team.roster.map((player, idx) => {
                          const isLast = idx === team.roster.length - 1;
                          return (
                            <View
                              key={player.playerId}
                              style={[
                                styles.rosterRow,
                                isLast && styles.rowLast,
                              ]}
                            >
                              <Text style={styles.rosterName}>
                                {player.name}
                              </Text>
                              <View style={styles.rosterMetaRight}>
                                <Text style={styles.rosterMeta}>
                                  {player.gender}
                                </Text>
                                <Text style={styles.rosterMeta}>
                                  DOB {player.dob}
                                </Text>
                              </View>
                            </View>
                          );
                        })}
                      </View>
                    )}
                  </View>
                );
              })
            ) : (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyBoxText}>
                  No teams assigned to this program yet.
                </Text>
              </View>
            )}

            {/* Individual / Unassigned Registrations */}
            <View style={[styles.secHeader, { marginTop: 18 }]}>
              <View>
                <Text style={styles.secTitle}>Individual registrations</Text>
                <Text style={styles.secSub}>
                  Players registered directly, not through a team
                </Text>
              </View>
              <View style={styles.countPillAmber}>
                <Text style={styles.countPillAmberText}>
                  {individualPlayers.length}{' '}
                  {individualPlayers.length === 1 ? 'player' : 'players'}
                </Text>
              </View>
            </View>

            {individualPlayers.length > 0 ? (
              individualPlayers.map((item) => {
                const isPaid = item.paymentStatus === 'Paid';
                return (
                  <View key={item.relId} style={styles.regCard}>
                    <View style={styles.regTop}>
                      <Text style={styles.regPlayerName}>{item.name}</Text>
                      <View
                        style={[
                          styles.statusPill,
                          isPaid ? styles.statusPaid : styles.statusPending,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            isPaid
                              ? styles.statusPaidText
                              : styles.statusPendingText,
                          ]}
                        >
                          {item.paymentStatus}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.regBottom}>
                      <View style={styles.flex1}>
                        <Text style={styles.parentInfo}>{item.parentName}</Text>
                        <Text style={styles.parentInfo}>{item.email}</Text>
                        <Text style={styles.parentInfo}>{item.phone}</Text>
                      </View>

                      <TouchableOpacity
                        style={styles.removeBtn}
                        onPress={() => handleRemoveIndividual(item)}
                        activeOpacity={0.75}
                      >
                        <Trash2 size={15} color="#DC2626" strokeWidth={2.1} />
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })
            ) : (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyBoxText}>
                  No individual registrations yet.
                </Text>
              </View>
            )}
          </View>
        )}

        {/* =========================================
            3. FEES TAB
        ========================================= */}
        {activeTab === 'Fees' && (
          <View>
            <View style={styles.secHeader}>
              <Text style={styles.secTitle}>Program fees</Text>
              <View style={styles.countPillBlue}>
                <Text style={styles.countPillBlueText}>
                  {fees.length} records
                </Text>
              </View>
            </View>

            {fees.map((fee) => {
              const isPaid = fee.status === 'Paid';
              return (
                <View key={fee.id} style={styles.feeCard}>
                  <View style={styles.regTop}>
                    <View style={styles.flex1}>
                      <Text style={styles.regPlayerName}>{fee.playerName}</Text>
                      <Text style={styles.parentInfo}>
                        {fee.parentName} · {fee.email}
                      </Text>
                      <Text style={styles.parentInfo}>{fee.phone}</Text>
                    </View>
                    <View
                      style={[
                        styles.statusPill,
                        isPaid ? styles.statusPaid : styles.statusPending,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          isPaid
                            ? styles.statusPaidText
                            : styles.statusPendingText,
                        ]}
                      >
                        {fee.status}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.feeDivider} />

                  <View style={styles.feeMetricsRow}>
                    <View style={styles.flex1}>
                      <Text style={styles.feeMetricLabel}>Net amount</Text>
                      <Text style={styles.feeMetricValue}>
                        ${fee.netAmount.toFixed(2)}
                      </Text>
                    </View>
                    <View style={styles.flex1}>
                      <Text style={styles.feeMetricLabel}>Pending amount</Text>
                      <Text
                        style={[
                          styles.feeMetricValue,
                          fee.pendingAmount > 0 && { color: '#B45309' },
                        ]}
                      >
                        ${fee.pendingAmount.toFixed(2)}
                      </Text>
                    </View>
                    <View style={styles.feeDateCol}>
                      <Text style={styles.feeMetricLabel}>Payment date</Text>
                      <Text style={styles.feeMetricValue}>{fee.date}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      <BottomNavBar activeTab="Programs" navigation={navigation} />

      {/* =========================================
          ADD PLAYERS / ADD TEAMS BOTTOM SHEET
      ========================================= */}
      <Modal
        visible={Boolean(sheetMode)}
        transparent
        animationType="slide"
        onRequestClose={closeSheet}
      >
        <KeyboardAvoidingView
          style={styles.modalBackdrop}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Pressable style={styles.backdropTap} onPress={closeSheet} />

          <View style={styles.sheetContainer}>
            <View style={styles.sheetHandle} />

            <View style={styles.sheetHeader}>
              <View style={styles.flex1}>
                <Text style={styles.sheetTitle}>
                  {isPlayerSheet ? 'Add players' : 'Add teams'}
                </Text>
                <Text style={styles.sheetSub}>
                  {isPlayerSheet
                    ? 'Active players not yet in this program'
                    : 'Active teams to assign to this program'}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={closeSheet}
                activeOpacity={0.75}
              >
                <X size={16} color={NAVY} />
              </TouchableOpacity>
            </View>

            {/* Search */}
            <View style={styles.sheetSearch}>
              <Search size={15} color="#94A3B8" />
              <TextInput
                style={styles.sheetSearchInput}
                value={sheetSearch}
                onChangeText={setSheetSearch}
                placeholder="Search"
                placeholderTextColor="#94A3B8"
              />
            </View>

            {/* Checklist */}
            <ScrollView
              style={styles.sheetList}
              showsVerticalScrollIndicator={false}
            >
              {isPlayerSheet
                ? filteredSheetPlayers.map((p) => {
                    const checked = selectedPlayerIds.includes(p.playerId);
                    return (
                      <TouchableOpacity
                        key={p.playerId}
                        style={styles.checkRow}
                        onPress={() =>
                          toggleId(
                            selectedPlayerIds,
                            setSelectedPlayerIds,
                            p.playerId
                          )
                        }
                        activeOpacity={0.75}
                      >
                        <View
                          style={[styles.checkbox, checked && styles.checkboxOn]}
                        >
                          {checked && (
                            <Check
                              size={13}
                              color="#FFFFFF"
                              strokeWidth={2.8}
                            />
                          )}
                        </View>
                        <View style={styles.flex1}>
                          <Text style={styles.checkTitle}>{p.name}</Text>
                          <Text style={styles.checkSub}>
                            {p.gender} · DOB {p.dob}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })
                : filteredSheetTeams.map((t) => {
                    const checked = draftTeamIds.includes(t.teamId);
                    return (
                      <TouchableOpacity
                        key={t.teamId}
                        style={styles.checkRow}
                        onPress={() =>
                          toggleId(draftTeamIds, setDraftTeamIds, t.teamId)
                        }
                        activeOpacity={0.75}
                      >
                        <View
                          style={[styles.checkbox, checked && styles.checkboxOn]}
                        >
                          {checked && (
                            <Check
                              size={13}
                              color="#FFFFFF"
                              strokeWidth={2.8}
                            />
                          )}
                        </View>
                        <View style={styles.flex1}>
                          <Text style={styles.checkTitle}>{t.teamName}</Text>
                          <Text style={styles.checkSub}>
                            {t.playersCount} players
                          </Text>
                        </View>
                      </TouchableOpacity>
                    );
                  })}
            </ScrollView>

            {/* Info Notice */}
            <View style={styles.noticeBox}>
              <Text style={styles.noticeText}>
                {isPlayerSheet
                  ? 'Selected players are registered as Pending, and each parent is emailed a payment link.'
                  : 'Teams already added stay selected. Their rosters appear under Registrations.'}
              </Text>
            </View>

            {/* Submit CTA */}
            <TouchableOpacity
              style={styles.sheetSubmitBtn}
              onPress={
                isPlayerSheet ? handleConfirmAddPlayers : handleConfirmSaveTeams
              }
              activeOpacity={0.85}
            >
              <Text style={styles.sheetSubmitText}>
                {isPlayerSheet
                  ? `Add ${selectedPlayerIds.length} player${
                      selectedPlayerIds.length === 1 ? '' : 's'
                    }`
                  : `Save teams (${draftTeamIds.length})`}
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG_PAGE },
  flex1: { flex: 1 },

  topControls: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  topActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  outlineBtn: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: NAVY_HEADER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: NAVY_HEADER,
  },
  solidBtn: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solidBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 4,
    gap: 4,
    marginBottom: 12,
  },
  tabPill: {
    flex: 1,
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: BLUE,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT_MUTED,
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 112,
  },

  // Overview Tab
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 14,
    marginBottom: 10,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 10,
  },
  infoLabel: {
    fontSize: 12,
    color: TEXT_MUTED,
    fontWeight: '500',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14.5,
    fontWeight: '700',
    color: NAVY,
  },
  playersSummaryCard: {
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
  bigBlueCount: {
    fontSize: 22,
    fontWeight: '800',
    color: BLUE,
  },
  registeredPill: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
  },
  registeredPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: BLUE,
  },
  notesText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 19,
  },

  // Registrations & Fees Shared Headers
  secHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  secTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: NAVY,
  },
  secSub: {
    fontSize: 11.5,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  countPillBlue: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countPillBlueText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: BLUE,
  },
  countPillAmber: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countPillAmberText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#B45309',
  },

  // Team Accordions
  accordionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    overflow: 'hidden',
    marginBottom: 10,
  },
  accordionHeader: {
    backgroundColor: NAVY_HEADER,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accordionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  accordionBody: {
    paddingHorizontal: 14,
  },
  rosterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rosterName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: NAVY,
  },
  rosterMetaRight: {
    alignItems: 'flex-end',
  },
  rosterMeta: {
    fontSize: 11.5,
    color: TEXT_MUTED,
  },

  // Individual Registration Cards
  regCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 14,
    marginBottom: 10,
  },
  regTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  regPlayerName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: NAVY,
  },
  regBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  parentInfo: {
    fontSize: 12,
    color: TEXT_MUTED,
    lineHeight: 17,
  },
  removeBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusPaid: { backgroundColor: '#DCFCE7' },
  statusPending: { backgroundColor: '#FEF3C7' },
  statusText: { fontSize: 11, fontWeight: '700' },
  statusPaidText: { color: '#15803D' },
  statusPendingText: { color: '#B45309' },

  // Fees Tab
  feeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 14,
    marginBottom: 10,
  },
  feeDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 10,
  },
  feeMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  feeMetricLabel: {
    fontSize: 11,
    color: TEXT_MUTED,
    marginBottom: 2,
  },
  feeMetricValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: NAVY,
  },
  feeDateCol: {
    flex: 1,
    alignItems: 'flex-end',
  },

  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 20,
    alignItems: 'center',
  },
  emptyBoxText: {
    fontSize: 13,
    color: TEXT_MUTED,
  },

  // Bottom Sheet Modal
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  backdropTap: { flex: 1 },
  sheetContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 30 : 22,
    maxHeight: '80%',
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
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: NAVY,
  },
  sheetSub: {
    fontSize: 12.5,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetSearch: {
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  sheetSearchInput: {
    flex: 1,
    fontSize: 13.5,
    color: NAVY,
    padding: 0,
  },
  sheetList: {
    maxHeight: 250,
    marginBottom: 10,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {
    backgroundColor: BLUE,
    borderColor: BLUE,
  },
  checkTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: NAVY,
  },
  checkSub: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginTop: 2,
  },
  noticeBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  noticeText: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
  },
  sheetSubmitBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetSubmitText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '700',
  },
});