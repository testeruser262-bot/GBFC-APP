import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  StyleSheet,
  Alert,
} from 'react-native';
import {
  Plus,
  Search,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Eye,
  DollarSign,
  Pencil,
  Trash2,
  Mail,
} from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import BottomNavBar from '../../components/BottomNavBar';

const SAMPLE_TEAM = {
  teamId: 1,
  teamName: 'GBFC U-14 Stars',
  ageGroup: 'U14',
  managerName: 'Daniel Reed',
  managerEmail: 'daniel@gbfc.org',
  managerPhone: '(607) 555-0111',
  amount: 600,
};

const SAMPLE_ROSTER = [
  { id: 1, name: 'Liam Vance', initials: 'LV', bg: '#DBEAFE', color: '#1D4ED8', gender: 'Male', dob: '14 May 2012', emailSent: true, accepted: true, status: 'Paid', plan: 'Full payment', amount: 600 },
  { id: 2, name: 'Noah Brooks', initials: 'NB', bg: '#DCFCE7', color: '#15803D', gender: 'Male', dob: '08 Aug 2012', emailSent: true, accepted: true, status: 'Pending', plan: '3 months', amount: 600 },
  { id: 3, name: 'Ethan Cole', initials: 'EC', bg: '#EDE9FE', color: '#6D28D9', gender: 'Male', dob: '21 Feb 2012', emailSent: false, accepted: false, status: 'Pending', plan: 'Offered: 3, 6 months', amount: 600 },
  { id: 4, name: 'Mason Clark', initials: 'MC', bg: '#FEF3C7', color: '#B45309', gender: 'Male', dob: '30 Nov 2012', emailSent: true, accepted: true, status: 'Paid', plan: 'Full payment', amount: 600 },
];

const UNASSIGNED_PLAYERS = [
  { id: 101, name: 'Ava Reed', gender: 'Female', dob: '11 Mar 2013' },
  { id: 102, name: 'Lucas Grant', gender: 'Male', dob: '02 Jul 2012' },
  { id: 103, name: 'Jack Turner', gender: 'Male', dob: '27 Jan 2012' },
  { id: 104, name: 'Owen Hall', gender: 'Male', dob: '05 Oct 2012' },
];

const SAMPLE_EVENTS = [
  {
    id: 1,
    month: 'DEC',
    day: '06',
    name: 'Practice Session',
    type: 'Practice',
    date: '06 Dec 2026',
    time: '5:00 PM – 6:30 PM',
    location: 'GBSC Dome — Field #2',
    price: 20,
    summary: '8 Going • 2 Not going • 6 Pending',
    players: [
      { id: 1, name: 'Liam Vance', attendance: 'Going', fee: 20, discount: 5, final: 15, paid: true },
      { id: 2, name: 'Noah Brooks', attendance: 'Going', fee: 20, discount: 0, final: 20, paid: false },
      { id: 3, name: 'Ethan Cole', attendance: 'Not Going', fee: 0, discount: 0, final: 0, paid: false },
      { id: 4, name: 'Mason Clark', attendance: 'Pending', fee: 20, discount: 0, final: 20, paid: false },
    ],
  },
  {
    id: 2,
    month: 'DEC',
    day: '14',
    name: 'Match vs Binghamton FC',
    type: 'Game',
    date: '14 Dec 2026',
    time: '10:00 AM – 12:00 PM',
    location: 'North Field #3',
    price: 25,
    summary: '5 Going • 1 Not going • 10 Pending',
    players: [
      { id: 1, name: 'Liam Vance', attendance: 'Going', fee: 25, discount: 0, final: 25, paid: true },
      { id: 2, name: 'Noah Brooks', attendance: 'Pending', fee: 25, discount: 0, final: 25, paid: false },
    ],
  },
  {
    id: 3,
    month: 'DEC',
    day: '20',
    name: 'Skills Session',
    type: 'Practice',
    date: '20 Dec 2026',
    time: '4:00 PM – 5:30 PM',
    location: 'Main Turf',
    price: 0,
    summary: '0 Going • 0 Not going • 16 Pending',
    players: [],
  },
];

export default function ViewTeamScreen({ navigation, route }) {
  const team = route?.params?.team || SAMPLE_TEAM;
  const [activeTab, setActiveTab] = useState(
    route?.params?.initialTab || 'roster'
  );

  // Roster & Add Players Sheet
  const [roster, setRoster] = useState(SAMPLE_ROSTER);
  const [addPlayerSheet, setAddPlayerSheet] = useState(false);
  const [playerSearch, setPlayerSearch] = useState('');
  const [pickedPlayerIds, setPickedPlayerIds] = useState([]);

  // Events
  const [events, setEvents] = useState(SAMPLE_EVENTS);

  // Fees Tab
  const [selectedFeeIds, setSelectedFeeIds] = useState([2, 3]);
  const [openEventFeeId, setOpenEventFeeId] = useState(1);
  const [groupEmailSheet, setGroupEmailSheet] = useState(false);
  const [emailSubject, setEmailSubject] = useState('Team fee reminder');
  const [emailMessage, setEmailMessage] = useState(
    'Hi everyone, a reminder to choose a payment plan for the team fee before 15 Dec.'
  );

  // Attendance Tab
  const [openAttendEventId, setOpenAttendEventId] = useState(1);

  const togglePickPlayer = (id) => {
    setPickedPlayerIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAddPlayers = () => {
    if (pickedPlayerIds.length === 0) return;
    const toAdd = UNASSIGNED_PLAYERS.filter((p) =>
      pickedPlayerIds.includes(p.id)
    ).map((p) => ({
      id: p.id,
      name: p.name,
      initials: p.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase(),
      bg: '#DBEAFE',
      color: '#1D4ED8',
      gender: p.gender,
      dob: p.dob,
      emailSent: false,
      accepted: false,
      status: 'Pending',
      plan: 'Offered: 3, 6 months',
      amount: team.amount || 600,
    }));
    setRoster((prev) => [...prev, ...toAdd]);
    setPickedPlayerIds([]);
    setAddPlayerSheet(false);
  };

  const toggleFeeSelect = (id) => {
    setSelectedFeeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAllFees = () => {
    if (selectedFeeIds.length === roster.length) {
      setSelectedFeeIds([]);
    } else {
      setSelectedFeeIds(roster.map((p) => p.id));
    }
  };

  const handleDeleteEvent = (ev) => {
    Alert.alert('Delete Event', `Delete "${ev.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setEvents((prev) => prev.filter((e) => e.id !== ev.id)),
      },
    ]);
  };

  const renderAttendanceBadge = (status) => {
    const isGoing = status === 'Going';
    const isNot = status === 'Not Going';
    const bg = isGoing ? '#DCFCE7' : isNot ? '#FEE2E2' : '#FEF3C7';
    const color = isGoing ? '#15803D' : isNot ? '#DC2626' : '#B45309';
    return (
      <View style={[styles.badge, { backgroundColor: bg }]}>
        <Text style={[styles.badgeText, { color }]}>{status}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title={team.teamName}
        subtitle="Team details"
        showBack
        navigation={navigation}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Dark Navy Hero Card (Gender removed) */}
        <View style={styles.navyHero}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroTitle}>{team.teamName}</Text>
            <View style={styles.activePill}>
              <Text style={styles.activePillText}>Active Team</Text>
            </View>
          </View>

          <View style={styles.heroMetaRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroMetaLabel}>Age group</Text>
              <Text style={styles.heroMetaVal}>{team.ageGroup || 'U14'}</Text>
            </View>
            <View style={{ flex: 1.5 }}>
              <Text style={styles.heroMetaLabel}>Manager</Text>
              <Text style={styles.heroMetaVal} numberOfLines={1}>
                {team.managerName || 'Daniel Reed'}
              </Text>
            </View>
          </View>

          <View style={styles.heroBtnRow}>
            <TouchableOpacity
              style={styles.heroGhostBtn}
              onPress={() =>
                navigation?.navigate?.('TeamEventForm', { team, mode: 'create' })
              }
            >
              <Text style={styles.heroBtnText}>+ Team Event</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.heroBlueBtn}
              onPress={() =>
                navigation?.navigate?.('TeamEdit', { teamId: team.teamId, team })
              }
            >
              <Text style={styles.heroBtnText}>Edit Team</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 4-Tab Bar */}
        <View style={styles.tabsBar}>
          {[
            { key: 'roster', label: 'Roster' },
            { key: 'calendar', label: 'Calendar' },
            { key: 'fees', label: 'Fees' },
            { key: 'attendance', label: 'Attendance' },
          ].map((t) => {
            const active = activeTab === t.key;
            return (
              <TouchableOpacity
                key={t.key}
                style={[styles.tabPill, active && styles.tabPillActive]}
                onPress={() => setActiveTab(t.key)}
              >
                <Text
                  style={[
                    styles.tabPillText,
                    active && styles.tabPillTextActive,
                  ]}
                >
                  {t.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ==================== TAB 1: CLEAN ROSTER ==================== */}
        {activeTab === 'roster' && (
          <View style={styles.tabSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Managers</Text>
              <View style={styles.countBluePill}>
                <Text style={styles.countBlueText}>1</Text>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.rowBetween}>
                <Text style={styles.itemTitle}>
                  {team.managerName || 'Daniel Reed'}
                </Text>
                <View style={styles.countBluePill}>
                  <Text style={styles.countBlueText}>Team Manager</Text>
                </View>
              </View>
              <Text style={styles.itemSub}>
                {team.managerEmail || 'daniel@gbfc.org'} •{' '}
                {team.managerPhone || '(607) 555-0111'}
              </Text>
            </View>

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Players ({roster.length})</Text>
              <TouchableOpacity
                style={styles.addSmallBtn}
                onPress={() => setAddPlayerSheet(true)}
              >
                <Plus size={14} color="#FFFFFF" />
                <Text style={styles.addSmallBtnText}>Add Player</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.card, { paddingVertical: 4 }]}>
              {roster.map((p, idx) => (
                <TouchableOpacity
                  key={p.id}
                  style={[styles.rosterRow, idx > 0 && styles.rowBorderTop]}
                  activeOpacity={0.7}
                  onPress={() =>
                    navigation?.navigate?.('TeamPlayerView', {
                      team,
                      player: p,
                    })
                  }
                >
                  <View style={styles.rosterLeft}>
                    <View
                      style={[styles.avatarBox, { backgroundColor: p.bg }]}
                    >
                      <Text style={[styles.avatarText, { color: p.color }]}>
                        {p.initials}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.itemTitle}>{p.name}</Text>
                      <Text style={styles.itemSub}>
                        {p.gender} • DOB {p.dob}
                      </Text>
                    </View>
                  </View>
                  <ChevronRight size={18} color="#94A3B8" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* ==================== TAB 2: CALENDAR / EVENTS ==================== */}
        {activeTab === 'calendar' && (
          <View style={styles.tabSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Team events</Text>
              <View style={styles.countBluePill}>
                <Text style={styles.countBlueText}>{events.length} events</Text>
              </View>
            </View>

            {events.map((ev) => (
              <View key={ev.id} style={styles.card}>
                <View style={styles.eventTopRow}>
                  <View style={styles.dateBox}>
                    <Text style={styles.dateMonth}>{ev.month}</Text>
                    <Text style={styles.dateDay}>{ev.day}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemTitle}>{ev.name}</Text>
                    <Text style={styles.itemSub}>
                      Event price:{' '}
                      <Text style={{ fontWeight: '700', color: '#0F172A' }}>
                        {ev.price > 0 ? `$${ev.price}` : 'Free'}
                      </Text>
                    </Text>
                  </View>
                </View>

                <View style={styles.eventActionsRow}>
                  <TouchableOpacity
                    style={styles.eventActionWrap}
                    onPress={() =>
                      navigation?.navigate?.('TeamEventView', { team, event: ev })
                    }
                  >
                    <View style={[styles.eventIconBox, { backgroundColor: '#DBEAFE' }]}>
                      <Eye size={17} color="#1D4ED8" />
                    </View>
                    <Text style={styles.eventActionLabel}>Details</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.eventActionWrap}
                    onPress={() =>
                      navigation?.navigate?.('TeamEventView', {
                        team,
                        event: ev,
                        openPriceSheet: true,
                      })
                    }
                  >
                    <View style={[styles.eventIconBox, { backgroundColor: '#DCFCE7' }]}>
                      <DollarSign size={17} color="#15803D" />
                    </View>
                    <Text style={styles.eventActionLabel}>Pricing</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.eventActionWrap}
                    onPress={() =>
                      navigation?.navigate?.('TeamEventForm', {
                        team,
                        event: ev,
                        mode: 'edit',
                      })
                    }
                  >
                    <View style={[styles.eventIconBox, { backgroundColor: '#EEF2FF' }]}>
                      <Pencil size={17} color="#4F46E5" />
                    </View>
                    <Text style={styles.eventActionLabel}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.eventActionWrap}
                    onPress={() => handleDeleteEvent(ev)}
                  >
                    <View style={[styles.eventIconBox, { backgroundColor: '#FEE2E2' }]}>
                      <Trash2 size={17} color="#DC2626" />
                    </View>
                    <Text style={styles.eventActionLabel}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ==================== TAB 3: FEES ==================== */}
        {activeTab === 'fees' && (
          <View style={styles.tabSection}>
            <Text style={styles.sectionTitle}>Team player fees</Text>

            <View style={styles.feeActionsBar}>
              <TouchableOpacity
                style={styles.feePrimaryBtn}
                onPress={() =>
                  Alert.alert(
                    'Send Emails',
                    `Payment email sent to ${selectedFeeIds.length} selected player(s).`
                  )
                }
              >
                <Mail size={14} color="#FFFFFF" />
                <Text style={styles.feePrimaryBtnText}>
                  Send ({selectedFeeIds.length})
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.feeOutlineBtn}
                onPress={() => setGroupEmailSheet(true)}
              >
                <Mail size={14} color="#0F172A" />
                <Text style={styles.feeOutlineBtnText}>Group email</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.selectAllRow}
              onPress={toggleSelectAllFees}
            >
              <View
                style={[
                  styles.checkbox,
                  selectedFeeIds.length === roster.length &&
                    styles.checkboxChecked,
                ]}
              >
                {selectedFeeIds.length === roster.length && (
                  <Check size={13} color="#FFFFFF" strokeWidth={2.8} />
                )}
              </View>
              <Text style={styles.selectAllText}>Select all</Text>
            </TouchableOpacity>

            {roster.map((p) => {
              const checked = selectedFeeIds.includes(p.id);
              return (
                <View key={p.id} style={styles.card}>
                  <View style={styles.rowBetween}>
                    <TouchableOpacity
                      style={styles.feePlayerLeft}
                      onPress={() => toggleFeeSelect(p.id)}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          checked && styles.checkboxChecked,
                        ]}
                      >
                        {checked && (
                          <Check size={13} color="#FFFFFF" strokeWidth={2.8} />
                        )}
                      </View>
                      <Text style={styles.itemTitle}>{p.name}</Text>
                    </TouchableOpacity>

                    {/* Amount + View Player Fees Icon Button */}
                    <View style={styles.feeRightGroup}>
                      <Text style={styles.feeAmountText}>${p.amount}</Text>
                      <TouchableOpacity
                        style={styles.viewFeeIconBtn}
                        activeOpacity={0.75}
                        accessibilityLabel="View player team fees"
                        onPress={() =>
                          navigation?.navigate?.('TeamPlayerView', {
                            team,
                            player: p,
                          })
                        }
                      >
                        <Eye size={16} color="#1D4ED8" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={styles.badgesWrap}>
                    <View
                      style={[
                        styles.badge,
                        { backgroundColor: p.emailSent ? '#DCFCE7' : '#FEF3C7' },
                      ]}
                    >
                      <Text
                        style={[
                          styles.badgeText,
                          { color: p.emailSent ? '#15803D' : '#B45309' },
                        ]}
                      >
                        {p.emailSent ? 'Email Sent' : 'Email Not Sent'}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.badge,
                        { backgroundColor: p.accepted ? '#DCFCE7' : '#FEF3C7' },
                      ]}
                    >
                      <Text
                        style={[
                          styles.badgeText,
                          { color: p.accepted ? '#15803D' : '#B45309' },
                        ]}
                      >
                        {p.accepted ? 'Accepted' : 'Pending'}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.badge,
                        {
                          backgroundColor:
                            p.status === 'Paid' ? '#DCFCE7' : '#FEF3C7',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.badgeText,
                          {
                            color: p.status === 'Paid' ? '#15803D' : '#B45309',
                          },
                        ]}
                      >
                        {p.status}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.planMeta}>Plan: {p.plan}</Text>
                </View>
              );
            })}

            {/* Team Event Fees Accordions */}
            <View style={[styles.sectionHeaderRow, { marginTop: 6 }]}>
              <Text style={styles.sectionTitle}>Team event fees</Text>
              <View style={styles.countBluePill}>
                <Text style={styles.countBlueText}>{events.length} events</Text>
              </View>
            </View>

            {events.map((ev) => {
              const isOpen = openEventFeeId === ev.id;
              return (
                <View key={ev.id} style={styles.accordionCard}>
                  <TouchableOpacity
                    style={styles.navyAccHeader}
                    onPress={() => setOpenEventFeeId(isOpen ? 0 : ev.id)}
                  >
                    <Text style={styles.navyAccTitle}>
                      {ev.name} • {ev.day} {ev.month}
                    </Text>
                    {isOpen ? (
                      <ChevronUp size={18} color="#FFFFFF" />
                    ) : (
                      <ChevronDown size={18} color="#FFFFFF" />
                    )}
                  </TouchableOpacity>

                  {isOpen && (
                    <View style={styles.accBody}>
                      {ev.players.length === 0 ? (
                        <Text style={styles.emptySub}>No event fee records.</Text>
                      ) : (
                        ev.players.map((ep, idx) => (
                          <View
                            key={ep.id}
                            style={[
                              styles.eventFeeRow,
                              idx > 0 && styles.rowBorderTop,
                            ]}
                          >
                            <View style={styles.rowBetween}>
                              <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                                <Text style={styles.itemTitle}>{ep.name}</Text>
                                {renderAttendanceBadge(ep.attendance)}
                              </View>
                              <View
                                style={[
                                  styles.badge,
                                  {
                                    backgroundColor: ep.paid
                                      ? '#DCFCE7'
                                      : '#FEF3C7',
                                  },
                                ]}
                              >
                                <Text
                                  style={[
                                    styles.badgeText,
                                    { color: ep.paid ? '#15803D' : '#B45309' },
                                  ]}
                                >
                                  {ep.paid ? 'Paid' : 'Pending'}
                                </Text>
                              </View>
                            </View>
                            <View style={styles.feeGrid3}>
                              <Text style={styles.itemSub}>
                                Fee: <Text style={styles.bold}>${ep.fee}</Text>
                              </Text>
                              <Text style={styles.itemSub}>
                                Disc: <Text style={styles.bold}>${ep.discount}</Text>
                              </Text>
                              <Text style={styles.itemSub}>
                                Final: <Text style={styles.bold}>${ep.final}</Text>
                              </Text>
                            </View>
                          </View>
                        ))
                      )}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* ==================== TAB 4: ATTENDANCE ==================== */}
        {activeTab === 'attendance' && (
          <View style={styles.tabSection}>
            <Text style={styles.sectionTitle}>Attendance by event</Text>

            {events.map((ev) => {
              const isOpen = openAttendEventId === ev.id;
              return (
                <View key={ev.id} style={styles.accordionCard}>
                  <TouchableOpacity
                    style={styles.navyAccHeader}
                    onPress={() => setOpenAttendEventId(isOpen ? 0 : ev.id)}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.navyAccTitle}>
                        {ev.name} • {ev.day} {ev.month}
                      </Text>
                      <Text style={styles.navyAccSub}>{ev.summary}</Text>
                    </View>
                    {isOpen ? (
                      <ChevronUp size={18} color="#FFFFFF" />
                    ) : (
                      <ChevronDown size={18} color="#FFFFFF" />
                    )}
                  </TouchableOpacity>

                  {isOpen && (
                    <View style={styles.accBody}>
                      {ev.players.length === 0 ? (
                        <Text style={styles.emptySub}>
                          No attendance responses yet.
                        </Text>
                      ) : (
                        ev.players.map((ep, idx) => (
                          <View
                            key={ep.id}
                            style={[
                              styles.attendRow,
                              idx > 0 && styles.rowBorderTop,
                            ]}
                          >
                            <Text style={styles.itemTitle}>{ep.name}</Text>
                            {renderAttendanceBadge(ep.attendance)}
                          </View>
                        ))
                      )}
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* ADD PLAYERS BOTTOM SHEET */}
      <Modal
        visible={addPlayerSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setAddPlayerSheet(false)}
      >
        <TouchableOpacity
          style={styles.sheetOverlay}
          activeOpacity={1}
          onPress={() => setAddPlayerSheet(false)}
        >
          <View style={styles.sheetCard}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Add players</Text>
            <Text style={styles.sheetSub}>Active players not yet on this team</Text>

            <View style={styles.sheetSearch}>
              <Search size={16} color="#64748B" />
              <TextInput
                style={{ flex: 1, fontSize: 14, color: '#0F172A' }}
                placeholder="Search players"
                placeholderTextColor="#94A3B8"
                value={playerSearch}
                onChangeText={setPlayerSearch}
              />
            </View>

            {UNASSIGNED_PLAYERS.filter((p) =>
              p.name.toLowerCase().includes(playerSearch.toLowerCase())
            ).map((p) => {
              const checked = pickedPlayerIds.includes(p.id);
              return (
                <TouchableOpacity
                  key={p.id}
                  style={styles.pickRow}
                  onPress={() => togglePickPlayer(p.id)}
                >
                  <View
                    style={[styles.checkbox, checked && styles.checkboxChecked]}
                  >
                    {checked && <Check size={13} color="#FFFFFF" strokeWidth={2.8} />}
                  </View>
                  <View>
                    <Text style={styles.itemTitle}>{p.name}</Text>
                    <Text style={styles.itemSub}>
                      {p.gender} • DOB {p.dob}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}

            <View style={styles.sheetNoteBox}>
              <Text style={styles.sheetNoteText}>
                Added players are assigned to this team and get their payment
                plan generated.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.sheetPrimaryBtn}
              onPress={handleAddPlayers}
            >
              <Text style={styles.sheetPrimaryBtnText}>
                Add {pickedPlayerIds.length} player
                {pickedPlayerIds.length === 1 ? '' : 's'}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* GROUP EMAIL BOTTOM SHEET */}
      <Modal
        visible={groupEmailSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setGroupEmailSheet(false)}
      >
        <TouchableOpacity
          style={styles.sheetOverlay}
          activeOpacity={1}
          onPress={() => setGroupEmailSheet(false)}
        >
          <View style={styles.sheetCard}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Send team group email</Text>
            <Text style={styles.sheetSub}>Sent to every parent on this team</Text>

            <View style={styles.toPill}>
              <Text style={styles.toPillText}>
                To: All players' parents on {team.teamName} ({roster.length})
              </Text>
            </View>

            <Text style={styles.fieldLabel}>SUBJECT *</Text>
            <TextInput
              style={styles.sheetInput}
              value={emailSubject}
              onChangeText={setEmailSubject}
            />

            <Text style={styles.fieldLabel}>MESSAGE *</Text>
            <TextInput
              style={styles.sheetTextarea}
              multiline
              textAlignVertical="top"
              value={emailMessage}
              onChangeText={setEmailMessage}
            />

            <TouchableOpacity
              style={styles.sheetPrimaryBtn}
              onPress={() => {
                setGroupEmailSheet(false);
                Alert.alert('Email Sent', 'Group email sent to all parents.');
              }}
            >
              <Text style={styles.sheetPrimaryBtnText}>Send email</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <BottomNavBar activeTab="Teams" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  scrollContent: { padding: 16, gap: 12, paddingBottom: 100 },
  navyHero: { backgroundColor: '#0F2342', borderRadius: 18, padding: 16 },
  heroTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroTitle: { fontSize: 18, fontWeight: '800', color: '#FFFFFF', flex: 1 },
  activePill: { backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  activePillText: { fontSize: 11, fontWeight: '700', color: '#15803D' },
  heroMetaRow: { flexDirection: 'row', marginTop: 12 },
  heroMetaLabel: { fontSize: 11, color: '#94A3B8' },
  heroMetaVal: { fontSize: 14, fontWeight: '700', color: '#FFFFFF', marginTop: 2 },
  heroBtnRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  heroGhostBtn: {
    flex: 1,
    height: 40,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBlueBtn: {
    flex: 1,
    height: 40,
    borderRadius: 11,
    backgroundColor: '#1D5BD6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  tabsBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 4,
    gap: 4,
  },
  tabPill: { flex: 1, height: 36, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  tabPillActive: { backgroundColor: '#1D5BD6' },
  tabPillText: { fontSize: 12.5, fontWeight: '600', color: '#64748B' },
  tabPillTextActive: { color: '#FFFFFF', fontWeight: '700' },
  tabSection: { gap: 10 },
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  countBluePill: { backgroundColor: '#DBEAFE', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  countBlueText: { fontSize: 11.5, fontWeight: '700', color: '#1D4ED8' },
  addSmallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#1D5BD6',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
  },
  addSmallBtnText: { color: '#FFFFFF', fontSize: 12.5, fontWeight: '700' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 14,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  rowBorderTop: { borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  itemTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  itemSub: { fontSize: 12.5, color: '#64748B', marginTop: 2 },
  bold: { fontWeight: '700', color: '#0F172A' },
  rosterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 11 },
  rosterLeft: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  avatarBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 14, fontWeight: '700' },
  eventTopRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dateBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0F2342',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateMonth: { fontSize: 10, fontWeight: '700', color: '#94A3B8' },
  dateDay: { fontSize: 17, fontWeight: '800', color: '#FFFFFF' },
  eventActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  eventActionWrap: { alignItems: 'center', gap: 4 },
  eventIconBox: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  eventActionLabel: { fontSize: 11, fontWeight: '600', color: '#334155' },
  feeActionsBar: { flexDirection: 'row', gap: 10 },
  feePrimaryBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#1D5BD6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  feePrimaryBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  feeOutlineBtn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE4EE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  feeOutlineBtnText: { color: '#0F172A', fontSize: 13, fontWeight: '600' },
  selectAllRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 2 },
  selectAllText: { fontSize: 13, fontWeight: '600', color: '#334155' },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: '#1D5BD6', borderColor: '#1D5BD6' },
  feePlayerLeft: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  feeRightGroup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  feeAmountText: { fontSize: 15.5, fontWeight: '800', color: '#0F172A' },
  viewFeeIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgesWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 9 },
  badge: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999 },
  badgeText: { fontSize: 11, fontWeight: '700' },
  planMeta: { fontSize: 12, color: '#64748B', marginTop: 8 },
  accordionCard: { borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#DCE4EE', backgroundColor: '#FFFFFF' },
  navyAccHeader: {
    backgroundColor: '#0F2342',
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navyAccTitle: { fontSize: 14.5, fontWeight: '700', color: '#FFFFFF' },
  navyAccSub: { fontSize: 11.5, color: '#CBD5E1', marginTop: 3 },
  accBody: { paddingHorizontal: 14, paddingVertical: 6 },
  eventFeeRow: { paddingVertical: 10 },
  feeGrid3: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  attendRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 11 },
  emptySub: { fontSize: 13, color: '#64748B', textAlign: 'center', paddingVertical: 12 },
  sheetOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.48)', justifyContent: 'flex-end' },
  sheetCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 26,
  },
  sheetHandle: { width: 42, height: 4, borderRadius: 2, backgroundColor: '#CBD5E1', alignSelf: 'center', marginBottom: 14 },
  sheetTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  sheetSub: { fontSize: 12.5, color: '#64748B', marginTop: 2, marginBottom: 12 },
  sheetSearch: {
    height: 44,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  pickRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  sheetNoteBox: { backgroundColor: '#F8FAFC', borderRadius: 11, padding: 11, marginTop: 12 },
  sheetNoteText: { fontSize: 12, color: '#475569', lineHeight: 17 },
  sheetPrimaryBtn: {
    height: 48,
    borderRadius: 13,
    backgroundColor: '#1D5BD6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  sheetPrimaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  toPill: { backgroundColor: '#F1F5F9', padding: 10, borderRadius: 10, marginBottom: 12 },
  toPillText: { fontSize: 12.5, fontWeight: '600', color: '#334155' },
  fieldLabel: { fontSize: 11, fontWeight: '700', color: '#475569', marginBottom: 5, marginTop: 6 },
  sheetInput: {
    height: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 8,
  },
  sheetTextarea: {
    height: 90,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 12,
    fontSize: 14,
    color: '#0F172A',
  },
});