import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import {
  LayoutGrid,
  Users,
  Shirt,
  CreditCard,
} from 'lucide-react-native';

const PRIMARY_BLUE = '#1D5BD6';
const ACTIVE_PILL_BG = '#EBF2FD'; // Light blue capsule
const INACTIVE_COLOR = '#6B7280';
const BORDER_COLOR = '#E4EBF4';

const DEFAULT_TABS = [
  {
    key: 'Dashboard',
    label: 'Home',
    Icon: LayoutGrid,
  },
  {
    key: 'TeamListing',
    label: 'Teams',
    Icon: Users,
  },
  {
    key: 'PlayerListing',
    label: 'Players',
    Icon: Shirt,
  },
  {
    key: 'Payments',
    label: 'Payments',
    Icon: CreditCard,
    badge: '5', // Red notification badge
  },
];

export default function BottomNavBar({
  tabs = DEFAULT_TABS,
  activeTab,
  onSelectTab,
  navigation,
}) {
  const currentRouteName = (() => {
    const state = navigation?.getState?.();
    if (!state?.routes?.length) return null;
    const route = state.routes[state.index ?? 0];
    return route?.name || null;
  })();

  const resolvedActiveTab = activeTab || currentRouteName || 'Dashboard';

  const handlePress = (tab) => {
    if (onSelectTab) {
      onSelectTab(tab.key);
    }
    if (navigation?.navigate) {
      navigation.navigate(tab.key);
    }
  };

  return (
    <View style={styles.floatingWrapper} pointerEvents="box-none">
      <View style={styles.floatingBar}>
        {tabs.map((tab) => {
          const isActive =
            resolvedActiveTab === tab.key || resolvedActiveTab === tab.label;
          const { Icon, badge } = tab;

          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              onPress={() => handlePress(tab)}
              activeOpacity={0.72}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
            >
              <View
                style={[
                  styles.tabContent,
                  isActive && styles.activeCapsulePill,
                ]}
              >
                <View style={styles.iconContainer}>
                  <Icon
                    size={20}
                    color={isActive ? PRIMARY_BLUE : INACTIVE_COLOR}
                    strokeWidth={isActive ? 2.4 : 1.9}
                  />

                  {badge && (
                    <View style={styles.badgeContainer}>
                      <Text style={styles.badgeText}>{badge}</Text>
                    </View>
                  )}
                </View>

                <Text
                  style={[
                    styles.tabLabel,
                    isActive ? styles.tabLabelActive : styles.tabLabelInactive,
                  ]}
                  numberOfLines={1}
                >
                  {tab.label}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  floatingWrapper: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 14,
    left: 14,
    right: 14,
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  floatingBar: {
    width: '100%',
    height: 64,
    borderRadius: 26,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    shadowColor: '#0C2340',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  activeCapsulePill: {
    backgroundColor: ACTIVE_PILL_BG,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  iconContainer: {
    position: 'relative',
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  badgeContainer: {
    position: 'absolute',
    top: -5,
    right: -9,
    backgroundColor: '#EF4444',
    borderRadius: 9,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
    lineHeight: 11,
  },
  tabLabel: {
    fontSize: 10.5,
    marginTop: 2,
    letterSpacing: 0.1,
  },
  tabLabelInactive: {
    color: INACTIVE_COLOR,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: PRIMARY_BLUE,
    fontWeight: '800',
  },
});