import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import Svg, { Circle } from 'react-native-svg';

import {
  Users,
  Trophy,
  Layers,
  CreditCard,
  UserPlus,
  Calendar,
  TrendingUp,
  ChevronRight,
  ArrowUpRight,
  Bell,
  Wallet,
  Clock,
  MapPin,
  CheckCircle2,
} from 'lucide-react-native';

import AppHeader from '../components/AppHeader';
import BottomNavBar from '../components/BottomNavBar';

// ======================================================
// COLORS
// ======================================================

const COLORS = {
  navy: '#16375E',
  navyDark: '#102947',
  navyDeep: '#0B1F38',

  blue: '#1D5BD6',
  blueLight: '#EFF5FF',
  blueBorder: '#DCE8FC',

  background: '#F4F7FB',
  white: '#FFFFFF',

  text: '#14243A',
  secondary: '#64748B',
  muted: '#94A3B8',

  border: '#E6ECF3',

  green: '#10B981',
  greenLight: '#ECFDF5',

  orange: '#F59E0B',
  orangeLight: '#FFF7E8',

  purple: '#8B5CF6',
  purpleLight: '#F4F0FF',
};

// ======================================================
// DASHBOARD SCREEN
// ======================================================

export default function DashboardScreen({ navigation, onOpenSidebar }) {
  const go = route => {
    if (navigation?.navigate) {
      navigation.navigate(route);
    }
  };

  // ====================================================
  // STATISTICS
  // ====================================================

  const stats = [
    {
      label: 'Total Players',
      value: '120',
      detail: '+6 this week',
      Icon: Users,
      color: COLORS.blue,
      bg: COLORS.blueLight,
      route: 'Players',
    },
    {
      label: 'Active Teams',
      value: '08',
      detail: '3 divisions',
      Icon: Trophy,
      color: COLORS.purple,
      bg: COLORS.purpleLight,
      route: 'ManageTeams',
    },
    {
      label: 'Programs',
      value: '12',
      detail: '2 upcoming',
      Icon: Layers,
      color: COLORS.green,
      bg: COLORS.greenLight,
      route: 'ViewEvents',
    },
    {
      label: 'Monthly Revenue',
      value: '$4,850',
      detail: '94% of target',
      Icon: CreditCard,
      color: COLORS.orange,
      bg: COLORS.orangeLight,
      route: 'ManagePayment',
    },
  ];

  // ====================================================
  // QUICK ACTIONS
  // ====================================================

  const shortcuts = [
    {
      label: 'Add Player',
      Icon: UserPlus,
      route: 'PlayerListing',
      color: COLORS.blue,
    },
    {
      label: 'Programs',
      Icon: Calendar,
      route: 'ProgramListing',
      color: COLORS.green,
    },
    {
      label: 'Teams',
      Icon: Users,
      route: 'ManageTeams',
      color: COLORS.purple,
    },
    {
      label: 'Billing',
      Icon: CreditCard,
      route: 'ManagePayment',
      color: COLORS.orange,
    },
  ];

  // ====================================================
  // UPCOMING PROGRAM
  // ====================================================

  const upcomingProgram = {
    date: '09 Nov 2026 - 21 Dec 2026',
    category: 'Camp',
    venue: 'GBSC',
    title: 'Skills And Drills',
    joined: 10,
    total: 10,
    price: '$100 / player',
  };

  // ====================================================
  // RECENT PAYMENTS
  // ====================================================

  const payments = [
    {
      id: '1',
      initials: 'LS',
      name: 'Lucas Sansom',
      program: 'GBFC 2010 Boys',
      date: '10-12-2026',
      amount: '$386.25',
      paid: true,
    },
    {
      id: '2',
      initials: 'LV',
      name: 'Logan Vallet',
      program: 'GBFC 2010 Boys',
      date: '10-12-2026',
      amount: '$1,854.00',
      paid: true,
    },
    {
      id: '3',
      initials: 'EB',
      name: 'Elliot Bronson',
      program: 'GBFC 2026 2027 season',
      date: '09-12-2026',
      amount: '$51.50',
      paid: true,
    },
  ];

  return (
    <View style={styles.screen}>
      <StatusBar backgroundColor={COLORS.navy} barStyle="light-content" />

      {/* HEADER */}

      <AppHeader
        title="Dashboard"
        navigation={navigation}
        onOpenSidebar={onOpenSidebar}
        leftIconType="menu"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* =========================================
            WELCOME SECTION
        ========================================= */}

        <View style={styles.welcomeSection}>
          <View style={{ flex: 1 }}>
            <Text style={styles.welcomeSubtitle}>GBFC ADMIN PANEL</Text>

            <Text style={styles.welcomeTitle}>Welcome back, Admin</Text>

            <Text style={styles.welcomeDescription}>
              Here's what's happening with your club.
            </Text>
          </View>
        </View>

        {/* =========================================
            COMPACT FINANCIAL OVERVIEW
        ========================================= */}

        <View style={styles.financialCard}>
          <View style={styles.heroGlowTop} />
          <View style={styles.heroGlowBottom} />

          <View style={styles.financialHeader}>
            <View style={styles.financialHeaderLeft}>
              <View style={styles.financialIcon}>
                <Wallet size={15} color="#93C5FD" />
              </View>

              <Text style={styles.financialHeaderText}>FINANCIAL OVERVIEW</Text>
            </View>

            <View style={styles.monthBadge}>
              <Text style={styles.monthBadgeText}>This Season</Text>

              <ChevronRight size={13} color="#DBEAFE" />
            </View>
          </View>

          <View style={styles.financialMainRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.financialLabel}>TOTAL COLLECTED</Text>

              <Text style={styles.collectedAmount}>$48,250</Text>

              <View style={styles.growthRow}>
                <TrendingUp size={12} color="#34D399" />

                <Text style={styles.growthText}>+8.2% vs last month</Text>
              </View>
            </View>

            {/* COLLECTION PROGRESS */}

            <View style={styles.progressCircleRing}>
              <View style={styles.progressCircleContainer}>
                <Svg width={68} height={68} viewBox="0 0 68 68">
                  <Circle
                    cx="34"
                    cy="34"
                    r="28"
                    stroke="rgba(147, 197, 253, 0.18)"
                    strokeWidth="6"
                    fill="none"
                  />

                  <Circle
                    cx="34"
                    cy="34"
                    r="28"
                    stroke="#34D399"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray="139 176"
                    strokeLinecap="round"
                    rotation="-90"
                    origin="34, 34"
                  />
                </Svg>

                <View style={styles.circleTextContainer}>
                  <Text style={styles.circlePercentage}>79%</Text>

                  <Text style={styles.circleSubText}>Collected</Text>
                </View>
              </View>
            </View>
          </View>

          {/* FINANCIAL FOOTER */}

          <View style={styles.financialFooter}>
            <View style={styles.financialMetric}>
              <Text style={styles.metricLabel}>Total Billed</Text>

              <Text style={styles.metricValue}>$60,730</Text>
            </View>

            <View style={styles.metricSeparator} />

            <View style={styles.financialMetric}>
              <Text style={styles.metricLabel}>Pending Due</Text>

              <Text style={styles.pendingAmount}>$12,480</Text>
            </View>
          </View>
        </View>

        {/* =========================================
            QUICK ACTIONS
        ========================================= */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Quick Actions</Text>

            <Text style={styles.sectionSubtitle}>Manage your club easily</Text>
          </View>
        </View>

        <View style={styles.shortcutContainer}>
          {shortcuts.map(item => {
            const Icon = item.Icon;

            return (
              <TouchableOpacity
                key={item.label}
                style={styles.shortcutItem}
                onPress={() => go(item.route)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.shortcutIcon,
                    { backgroundColor: `${item.color}12` },
                  ]}
                >
                  <Icon size={21} color={item.color} strokeWidth={2} />
                </View>

                <Text style={styles.shortcutLabel}>{item.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* =========================================
            SEASON OVERVIEW
        ========================================= */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Season Overview</Text>

            <Text style={styles.sectionSubtitle}>Your club performance</Text>
          </View>

          <View style={styles.seasonBadge}>
            <View style={styles.seasonDot} />

            <Text style={styles.seasonBadgeText}>2026 Season</Text>
          </View>
        </View>

        <View style={styles.statsGrid}>
          {stats.map(item => {
            const Icon = item.Icon;

            return (
              <TouchableOpacity
                key={item.label}
                style={styles.statCard}
                onPress={() => go(item.route)}
                activeOpacity={0.75}
              >
                <View style={styles.statTop}>
                  <View style={[styles.statIcon, { backgroundColor: item.bg }]}>
                    <Icon size={19} color={item.color} strokeWidth={2} />
                  </View>

                  <ArrowUpRight size={16} color={COLORS.muted} />
                </View>

                <Text style={styles.statValue}>{item.value}</Text>

                <Text style={styles.statLabel}>{item.label}</Text>

                <View style={styles.statBottom}>
                  <View
                    style={[styles.statDot, { backgroundColor: item.color }]}
                  />

                  <Text style={styles.statDetail}>{item.detail}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* =========================================
            UPCOMING PROGRAM
        ========================================= */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Upcoming Programs</Text>

            <Text style={styles.sectionSubtitle}>
              Stay updated with club events
            </Text>
          </View>

          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={() => go('ViewEvents')}
          >
            <Text style={styles.viewAllText}>View all</Text>

            <ChevronRight size={15} color={COLORS.blue} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.upcomingCard}
          onPress={() => go('ViewEvents')}
          activeOpacity={0.8}
        >
          <View style={styles.upcomingTop}>
            <View style={styles.programTag}>
              <Calendar size={13} color={COLORS.blue} />

              <Text style={styles.programTagText}>UPCOMING PROGRAM</Text>
            </View>

            <ArrowUpRight size={18} color={COLORS.blue} />
          </View>

          <Text style={styles.upcomingTitle}>{upcomingProgram.title}</Text>

          <View style={styles.programInfo}>
            <View style={styles.programInfoItem}>
              <Calendar size={14} color={COLORS.secondary} />

              <Text style={styles.programInfoText}>{upcomingProgram.date}</Text>
            </View>

            <View style={styles.programInfoItem}>
              <Trophy size={14} color={COLORS.secondary} />

              <Text style={styles.programInfoText}>
                {upcomingProgram.category}
              </Text>
            </View>

            <View style={styles.programInfoItem}>
              <MapPin size={14} color={COLORS.secondary} />

              <Text style={styles.programInfoText}>
                {upcomingProgram.venue}
              </Text>
            </View>
          </View>

          <View style={styles.programDivider} />

          <View style={styles.programFooter}>
            <View>
              <Text style={styles.joinedText}>Registered Players</Text>

              <Text style={styles.joinedCount}>
                {upcomingProgram.joined} Total Players
              </Text>
            </View>

            <Text style={styles.programPrice}>{upcomingProgram.price}</Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${
                    (upcomingProgram.joined / upcomingProgram.total) * 100
                  }%`,
                },
              ]}
            />
          </View>
        </TouchableOpacity>

        {/* =========================================
            RECENT TRANSACTIONS
        ========================================= */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>

            <Text style={styles.sectionSubtitle}>
              Latest payment activities
            </Text>
          </View>

          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={() => go('ManagePayment')}
          >
            <Text style={styles.viewAllText}>View all</Text>

            <ChevronRight size={15} color={COLORS.blue} />
          </TouchableOpacity>
        </View>

        <View style={styles.transactionsCard}>
          {payments.map((item, index) => {
            const isLast = index === payments.length - 1;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.transactionRow,
                  isLast && styles.lastTransaction,
                ]}
                onPress={() => go('ManagePayment')}
                activeOpacity={0.7}
              >
                <View style={styles.transactionLeft}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{item.initials}</Text>
                  </View>

                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionName}>{item.name}</Text>

                    <Text style={styles.transactionSub} numberOfLines={1}>
                      {item.program} · {item.date}
                    </Text>
                  </View>
                </View>

                <View style={styles.transactionRight}>
                  <Text style={styles.transactionAmount}>{item.amount}</Text>

                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: item.paid
                          ? COLORS.greenLight
                          : COLORS.orangeLight,
                      },
                    ]}
                  >
                    {item.paid ? (
                      <CheckCircle2 size={11} color={COLORS.green} />
                    ) : (
                      <Clock size={11} color={COLORS.orange} />
                    )}

                    <Text
                      style={[
                        styles.statusText,
                        {
                          color: item.paid ? '#047857' : '#B45309',
                        },
                      ]}
                    >
                      {item.paid ? 'Paid' : 'Pending'}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: 15 }} />
      </ScrollView>

      {/* BOTTOM NAVIGATION */}

      <BottomNavBar activeTab="Dashboard" navigation={navigation} />
    </View>
  );
}

// ======================================================
// STYLES
// ======================================================

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: 17,
    paddingTop: 15,
    paddingBottom: 115,
  },

  // WELCOME SECTION

  welcomeSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  welcomeSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.blue,
    letterSpacing: 1.5,
    marginBottom: 5,
  },

  welcomeTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.6,
  },

  welcomeDescription: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 5,
  },

  // COMPACT FINANCIAL CARD

  financialCard: {
    backgroundColor: '#102B4C',
    borderRadius: 22,
    padding: 18,
    marginBottom: 23,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.16)',

    shadowColor: '#102B4C',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 6,
  },

  heroGlowTop: {
    position: 'absolute',
    top: -45,
    right: -35,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(37, 99, 235, 0.24)',
  },

  heroGlowBottom: {
    position: 'absolute',
    bottom: -55,
    left: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
  },

  financialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  financialHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  financialIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: 'rgba(59, 130, 246, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  financialHeaderText: {
    color: '#DBEAFE',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  monthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.25)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    gap: 3,
  },

  monthBadgeText: {
    color: '#DBEAFE',
    fontSize: 10,
    fontWeight: '700',
  },

  financialMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  financialLabel: {
    color: '#CBD5E1',
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1,
  },

  collectedAmount: {
    fontSize: 30,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 4,
    letterSpacing: -0.7,
    fontVariant: ['tabular-nums'],
  },

  growthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    gap: 5,
    marginTop: 8,
  },

  growthText: {
    color: '#A7F3D0',
    fontSize: 10,
    fontWeight: '700',
  },

  progressCircleRing: {
    padding: 4,
    borderRadius: 40,
    backgroundColor: 'rgba(147, 197, 253, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.28)',
    marginLeft: 8,
  },

  progressCircleContainer: {
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },

  circleTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  circlePercentage: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },

  circleSubText: {
    color: '#CBD5E1',
    fontSize: 8,
    fontWeight: '600',
  },

  financialFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 13,
    paddingVertical: 11,
    paddingHorizontal: 14,
    marginTop: 16,
  },

  financialMetric: {
    flex: 1,
  },

  metricLabel: {
    color: '#CBD5E1',
    fontSize: 10.5,
    fontWeight: '500',
    marginBottom: 4,
  },

  metricValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },

  pendingAmount: {
    color: '#FBBF24',
    fontSize: 15,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },

  metricSeparator: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    marginHorizontal: 14,
  },

  // SECTION HEADERS

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.3,
  },

  sectionSubtitle: {
    fontSize: 11,
    color: COLORS.secondary,
    marginTop: 4,
  },

  // QUICK ACTIONS

  shortcutContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 17,
    paddingVertical: 15,
    paddingHorizontal: 5,
    marginBottom: 25,
  },

  shortcutItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  shortcutIcon: {
    width: 41,
    height: 41,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },

  shortcutLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.text,
  },

  // SEASON BADGE

  seasonBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 6,
    gap: 6,
  },

  seasonDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.green,
  },

  seasonBadgeText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '700',
  },

  // STATISTICS

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  statCard: {
    width: '48.3%',
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    marginBottom: 12,

    shadowColor: '#14243A',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.035,
    shadowRadius: 7,
    elevation: 2,
  },

  statTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  statIcon: {
    width: 37,
    height: 37,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  statValue: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: -0.7,
    fontVariant: ['tabular-nums'],
  },

  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.secondary,
    marginTop: 5,
  },

  statBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 11,
    gap: 5,
  },

  statDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  statDetail: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.secondary,
  },

  // VIEW ALL

  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },

  viewAllText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.blue,
  },

  // UPCOMING PROGRAM

  upcomingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 25,

    shadowColor: COLORS.navy,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  upcomingTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  programTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blueLight,
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 6,
    gap: 5,
  },

  programTagText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.blue,
    letterSpacing: 0.5,
  },

  upcomingTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 13,
    marginBottom: 13,
  },

  programInfo: {
    gap: 10,
  },

  programInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  programInfoText: {
    fontSize: 11,
    color: COLORS.secondary,
    fontWeight: '500',
  },

  programDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  programFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  joinedText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '500',
  },

  joinedCount: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 4,
  },

  programPrice: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '800',
  },

  progressTrack: {
    height: 6,
    backgroundColor: COLORS.blueLight,
    borderRadius: 10,
    marginTop: 13,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: COLORS.blue,
    borderRadius: 10,
  },

  // RECENT TRANSACTIONS

  transactionsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 13,

    shadowColor: COLORS.navy,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.035,
    shadowRadius: 7,
    elevation: 2,
  },

  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F3F8',
  },

  lastTransaction: {
    borderBottomWidth: 0,
  },

  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 6,
  },

  avatar: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: COLORS.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  avatarText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.navy,
  },

  transactionInfo: {
    flex: 1,
  },

  transactionName: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.text,
  },

  transactionSub: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  transactionRight: {
    alignItems: 'flex-end',
  },

  transactionAmount: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.text,
    fontVariant: ['tabular-nums'],
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
    marginTop: 6,
  },

  statusText: {
    fontSize: 9,
    fontWeight: '800',
  },
});
