import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
  useWindowDimensions,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  LayoutGrid,
  Trophy,
  Layers,
  Users,
  UserCog,
  Shirt,
  Receipt,
  CreditCard,
  Wallet,
  Mail,
  X,
  ChevronRight,
  LogOut,
} from 'lucide-react-native';

const DRAWER_WIDTH = 290;

// =====================================
// COLORS
// =====================================
const NAVY_PRIMARY = '#102A4C';
const TEXT_DARK = '#1E293B';
const TEXT_MUTED = '#64748B';
const BORDER_COLOR = '#E2E8F0';
const BG_SUBTLE = '#F8FAFC';
const DANGER_RED = '#DC2626';
const DANGER_SOFT = '#FEF2F2';
const DANGER_BORDER = '#FECACA';

// =====================================
// SIDEBAR MENU ITEMS
// =====================================
const MENU_SECTIONS = [
  {
    title: 'CORE MANAGEMENT',
    items: [
      {
        key: 'Dashboard',
        label: 'Dashboard',
        Icon: LayoutGrid,
        iconColor: '#1E40AF',
        badgeBg: '#EFF6FF',
      },
      {
        key: 'Sports',
        label: 'Sports',
        Icon: Trophy,
        iconColor: '#D97706',
        badgeBg: '#FEF3C7',
      },
      {
        key: 'ProgramListing',
        label: 'Programs',
        Icon: Layers,
        iconColor: '#0F766E',
        badgeBg: '#CCFBF1',
      },
      {
        key: 'TeamListing',
        label: 'Teams',
        Icon: Users,
        iconColor: '#4338CA',
        badgeBg: '#EEF2FF',
      },
      {
        key: 'ManagerListing',
        label: 'Managers & Coaches',
        Icon: UserCog,
        iconColor: '#0369A1',
        badgeBg: '#E0F2FE',
      },
      {
        key: 'PlayerListing',
        label: 'Players',
        Icon: Shirt,
        iconColor: '#102A4C',
        badgeBg: '#E2E8F0',
      },
    ],
  },
  {
    title: 'BILLING & FINANCIALS',
    items: [
      {
        key: 'AdditionalPayments',
        label: 'Additional Payments',
        Icon: Receipt,
        iconColor: '#C2410C',
        badgeBg: '#FFEDD5',
      },
      {
        key: 'PlayerPayments',
        label: 'Player Payments',
        Icon: CreditCard,
        iconColor: '#15803D',
        badgeBg: '#DCFCE7',
      },
      {
        key: 'FinancialsHub',
        label: 'Financials Hub',
        Icon: Wallet,
        iconColor: '#1D4ED8',
        badgeBg: '#DBEAFE',
      },
    ],
  },
  {
    title: 'COMMUNICATIONS',
    items: [
      {
        key: 'GroupEmail',
        label: 'Group Email',
        Icon: Mail,
        iconColor: '#6D28D9',
        badgeBg: '#EDE9FE',
      },
    ],
  },
];

// =====================================
// COMPONENT
// =====================================
export default function Sidebar({
  activeRoute = 'Dashboard',
  headerTitle = 'GBFC ERP',
  headerSubtitle = 'CLUB ADMINISTRATION',
  onSelectRoute,
  onClose,
  onLogout,
  navigation,
}) {
  const [selected, setSelected] = useState(activeRoute);

  const { width: screenWidth } = useWindowDimensions();

  const drawerWidth = Math.min(DRAWER_WIDTH, screenWidth * 0.86);

  useEffect(() => {
    setSelected(activeRoute);
  }, [activeRoute]);

  // =====================================
  // MENU NAVIGATION
  // =====================================
  const handlePress = routeKey => {
    setSelected(routeKey);

    if (onSelectRoute) {
      onSelectRoute(routeKey);
    }

    if (onClose) {
      onClose();
    }
  };

  // =====================================
  // LOGOUT
  // =====================================
  const handleLogoutPress = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of your account?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            if (onClose) {
              onClose();
            }

            if (onLogout) {
              onLogout();
            } else if (navigation?.reset) {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            } else if (onSelectRoute) {
              onSelectRoute('Login');
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      <View style={[styles.drawerContainer, { width: drawerWidth }]}>
        {/* =====================================
            HEADER
        ===================================== */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandBadge}>
              <Text style={styles.brandBadgeText}>GB</Text>
            </View>

            <View style={styles.brandTextGroup}>
              <Text style={styles.brandTitle} numberOfLines={1}>
                {headerTitle}
              </Text>

              <Text style={styles.brandSubtitle} numberOfLines={1}>
                {headerSubtitle}
              </Text>
            </View>
          </View>

          {onClose && (
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
              activeOpacity={0.7}
              accessibilityLabel="Close Sidebar"
            >
              <X size={17} color={TEXT_MUTED} strokeWidth={2.4} />
            </TouchableOpacity>
          )}
        </View>

        {/* =====================================
            SCROLLABLE MENU
        ===================================== */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {MENU_SECTIONS.map((section, sectionIdx) => (
            <View
              key={section.title}
              style={[
                styles.section,
                sectionIdx !== 0 && styles.sectionWithDivider,
              ]}
            >
              <Text style={styles.sectionTitle}>{section.title}</Text>

              {section.items.map(item => {
                const isActive = selected === item.key;

                const { Icon, iconColor, badgeBg } = item;

                return (
                  <TouchableOpacity
                    key={item.key}
                    style={[styles.menuItem, isActive && styles.menuItemActive]}
                    onPress={() => handlePress(item.key)}
                    activeOpacity={0.75}
                  >
                    {/* Icon */}
                    <View
                      style={[
                        styles.iconBox,
                        {
                          backgroundColor: isActive
                            ? 'rgba(255,255,255,0.16)'
                            : badgeBg,
                        },
                      ]}
                    >
                      <Icon
                        size={17}
                        color={isActive ? '#FFFFFF' : iconColor}
                        strokeWidth={isActive ? 2.3 : 2}
                      />
                    </View>

                    {/* Label */}
                    <Text
                      style={[
                        styles.menuLabel,
                        isActive && styles.menuLabelActive,
                      ]}
                      numberOfLines={1}
                    >
                      {item.label}
                    </Text>

                    {/* Active Arrow */}
                    {isActive && (
                      <ChevronRight
                        size={16}
                        color="rgba(255,255,255,0.75)"
                        strokeWidth={2.2}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </ScrollView>

        {/* =====================================
            ADMIN FOOTER
        ===================================== */}
        <View style={styles.footer}>
          <View style={styles.adminCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>

              <View style={styles.onlineBadge} />
            </View>

            <View style={styles.adminInfo}>
              <Text style={styles.adminName}>Administrator</Text>

              <Text style={styles.adminRole}>Super Admin Access</Text>
            </View>

            <TouchableOpacity
              style={styles.cardLogoutButton}
              onPress={handleLogoutPress}
              activeOpacity={0.75}
              accessibilityLabel="Log Out"
              hitSlop={{
                top: 6,
                bottom: 6,
                left: 6,
                right: 6,
              }}
            >
              <LogOut size={16} color={DANGER_RED} strokeWidth={2.2} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

// =====================================
// STYLES
// =====================================
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  drawerContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRightWidth: 1,
    borderRightColor: BORDER_COLOR,
    overflow: 'hidden',
  },

  // HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,

    // SafeAreaView handles top spacing
    paddingTop: 10,
    paddingBottom: 15,

    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
    backgroundColor: '#FFFFFF',
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },

  brandBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: NAVY_PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,

    shadowColor: NAVY_PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  brandBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  brandTextGroup: {
    flex: 1,
    minWidth: 0,
  },

  brandTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: NAVY_PRIMARY,
    letterSpacing: -0.2,
  },

  brandSubtitle: {
    marginTop: 2,
    fontSize: 9.5,
    fontWeight: '700',
    color: TEXT_MUTED,
    letterSpacing: 0.8,
  },

  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: BG_SUBTLE,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  // SCROLL MENU
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingVertical: 12,
    flexGrow: 1,
  },

  section: {
    paddingHorizontal: 12,
    marginBottom: 10,
  },

  sectionWithDivider: {
    marginTop: 6,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },

  sectionTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 0.9,
    marginBottom: 6,
    paddingHorizontal: 8,
  },

  // MENU ITEM
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 11,
    borderRadius: 10,
    marginBottom: 2,
    backgroundColor: 'transparent',
  },

  menuItemActive: {
    backgroundColor: NAVY_PRIMARY,

    shadowColor: NAVY_PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  menuLabel: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    color: TEXT_DARK,
    letterSpacing: -0.1,
  },

  menuLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // FOOTER
  footer: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: BORDER_COLOR,
    backgroundColor: '#FFFFFF',
  },

  adminCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BG_SUBTLE,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    borderRadius: 12,
    padding: 10,
  },

  avatar: {
    position: 'relative',
    width: 36,
    height: 36,
    borderRadius: 9,
    backgroundColor: NAVY_PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  onlineBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },

  adminInfo: {
    flex: 1,
    minWidth: 0,
  },

  adminName: {
    fontSize: 13,
    fontWeight: '800',
    color: TEXT_DARK,
  },

  adminRole: {
    fontSize: 11,
    color: TEXT_MUTED,
    fontWeight: '500',
    marginTop: 1,
  },

  cardLogoutButton: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: DANGER_SOFT,
    borderWidth: 1,
    borderColor: DANGER_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
