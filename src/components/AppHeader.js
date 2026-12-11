import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { Menu, ArrowLeft } from 'lucide-react-native';

const NAVY = '#0F172A';
const PRIMARY_BLUE = '#1D5BD6';

export default function AppHeader({
  title = '',
  subtitle = '',
  showLogo = true,
  navigation: navigationProp,
  onOpenSidebar,
  showBack = false,
  onBackPress,
  onRightPress,
  profileRoute = 'Edit Admin Profile',
  rightComponent = null,
}) {
  const hookNavigation = useNavigation();
  const navigation = navigationProp || hookNavigation;

  // =====================================
  // LEFT BUTTON: MENU / BACK
  // =====================================
  const handleLeftPress = () => {
    if (showBack) {
      if (onBackPress) {
        onBackPress();
      } else if (navigation?.goBack) {
        navigation.goBack();
      }

      return;
    }

    if (onOpenSidebar) {
      onOpenSidebar();
    } else if (navigation?.openDrawer) {
      navigation.openDrawer();
    } else if (navigation?.toggleDrawer) {
      navigation.toggleDrawer();
    }
  };

  // =====================================
  // RIGHT BUTTON: ADMIN PROFILE
  // =====================================
  const handleRightPress = () => {
    if (onRightPress) {
      onRightPress();
    } else if (navigation?.navigate && profileRoute) {
      navigation.navigate(profileRoute);
    }
  };

  // =====================================
  // HEADER UI
  // =====================================
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.bar}>
        {/* LEFT: MENU / BACK BUTTON */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleLeftPress}
          activeOpacity={0.75}
          accessibilityLabel={showBack ? 'Go Back' : 'Open Sidebar'}
        >
          {showBack ? (
            <ArrowLeft size={21} color={NAVY} strokeWidth={2.2} />
          ) : (
            <Menu size={21} color={NAVY} strokeWidth={2.2} />
          )}
        </TouchableOpacity>

        {/* CENTER: GBSC LOGO */}
        <View style={styles.centerSlot}>
          {showLogo && (
            <Image
              source={require('../assets/images/gbsc-logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          )}
        </View>

        {/* RIGHT: ADMIN PROFILE BUTTON */}
        {rightComponent ? (
          rightComponent
        ) : (
          <TouchableOpacity
            style={styles.profileBtn}
            onPress={handleRightPress}
            activeOpacity={0.8}
            accessibilityLabel="Edit Admin Profile"
          >
            {/* ADMIN INITIAL */}
            <Text style={styles.profileText}>A</Text>

            {/* ONLINE STATUS */}
            <View style={styles.onlineDot} />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

// =====================================
// STYLES
// =====================================
const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  // HEADER BAR
  bar: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  // MENU / BACK BUTTON
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // CENTER LOGO
  centerSlot: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    height: 36,
    width: 140,
  },

  // ADMIN PROFILE BUTTON
  profileBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: PRIMARY_BLUE,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  // ADMIN LETTER A
  profileText: {
    color: PRIMARY_BLUE,
    fontSize: 17,
    fontWeight: '800',
  },

  // ONLINE INDICATOR
  onlineDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
