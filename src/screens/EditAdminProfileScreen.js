import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StatusBar,
} from 'react-native';

import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Building2,
  Check,
  LogOut,
} from 'lucide-react-native';

import AppHeader from '../components/AppHeader';
import BottomNavBar from '../components/BottomNavBar';

const COLORS = {
  navy: '#16375E',
  navyDark: '#102B4C',
  blue: '#2563EB',
  blueLight: '#EFF6FF',
  background: '#F4F7FC',
  white: '#FFFFFF',
  border: '#E7EDF5',
  text: '#172B45',
  secondary: '#64748B',
  muted: '#94A3B8',
  green: '#059669',
  red: '#DC2626',
  redLight: '#FEF2F2',
};

export default function EditAdminProfileScreen({
  navigation,
  onOpenSidebar,
  onLogout,
}) {
  const [fullName, setFullName] = useState('Admin');
  const [roleTitle, setRoleTitle] = useState('Club Administrator');
  const [organization, setOrganization] = useState('GBFC');
  const [email, setEmail] = useState('admin@gmail.com');
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [saving, setSaving] = useState(false);

  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || '')
    .join('');

  const handleSave = () => {
    if (!fullName.trim() || !email.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter both name and email address.',
      );
      return;
    }

    setSaving(true);

    setTimeout(() => {
      setSaving(false);

      Alert.alert('Profile Updated', 'Admin profile details have been saved.', [
        {
          text: 'OK',
          onPress: () => navigation?.goBack?.(),
        },
      ]);
    }, 300);
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            if (onLogout) {
              onLogout();
            } else if (navigation?.reset) {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            } else {
              navigation?.navigate?.('Login');
            }
          },
        },
      ],
    );
  };

  const FormField = ({
    label,
    icon: Icon,
    value,
    onChangeText,
    placeholder,
    keyboardType = 'default',
    autoCapitalize = 'sentences',
  }) => (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <View style={styles.inputContainer}>
        <View style={styles.inputIcon}>
          <Icon size={18} color={COLORS.secondary} strokeWidth={2} />
        </View>

        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.muted}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

      <AppHeader
        title="My Profile"
        navigation={navigation}
        onOpenSidebar={onOpenSidebar}
        showBack
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* PROFILE HERO */}

          <View style={styles.profileHero}>
            <View style={styles.heroGlowTop} />
            <View style={styles.heroGlowBottom} />

            <View style={styles.heroTop}>
              <View style={styles.avatarWrapper}>
                <View style={styles.avatarRing}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{initials || 'AD'}</Text>
                  </View>
                </View>

                <View style={styles.verifiedBadge}>
                  <Check size={11} color={COLORS.white} strokeWidth={3.2} />
                </View>
              </View>

              <View style={styles.profileDetails}>
                <View style={styles.badgeRow}>
                  <View style={styles.adminBadge}>
                    <ShieldCheck size={12} color="#93C5FD" strokeWidth={2.3} />
                    <Text style={styles.adminBadgeText}>ADMINISTRATOR</Text>
                  </View>

                  <View style={styles.accountStatus}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>Active</Text>
                  </View>
                </View>

                <Text style={styles.profileName} numberOfLines={1}>
                  {fullName || 'Admin User'}
                </Text>

                <Text style={styles.profileRole} numberOfLines={1}>
                  {roleTitle || 'Club Administrator'}
                </Text>
              </View>
            </View>

            <View style={styles.heroMetaBar}>
              <View style={styles.heroMetaItem}>
                <View style={styles.heroMetaIcon}>
                  <Building2 size={13} color="#93C5FD" />
                </View>
                <Text style={styles.heroMetaText} numberOfLines={1}>
                  {organization || 'Your Organization'}
                </Text>
              </View>

              <View style={styles.heroMetaDivider} />

              <View style={styles.heroMetaItem}>
                <View style={styles.heroMetaIcon}>
                  <Mail size={13} color="#93C5FD" />
                </View>
                <Text style={styles.heroMetaText} numberOfLines={1}>
                  {email || 'admin@gbfc.org'}
                </Text>
              </View>
            </View>
          </View>

          {/* INTRODUCTION */}

          <View style={styles.sectionIntro}>
            <View>
              <Text style={styles.pageHeading}>Account Information</Text>
              <Text style={styles.pageSubheading}>
                Manage your personal and contact details
              </Text>
            </View>
          </View>

          {/* PERSONAL INFORMATION */}

          <View style={styles.formCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIcon}>
                <User size={19} color={COLORS.blue} />
              </View>

              <View style={styles.cardHeadingWrap}>
                <Text style={styles.cardTitle}>Personal Information</Text>
                <Text style={styles.cardSubtitle}>
                  Your basic profile details
                </Text>
              </View>
            </View>

            <View style={styles.cardDivider} />

            <FormField
              label="Full Name"
              icon={User}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
            />

            <FormField
              label="Role / Designation"
              icon={ShieldCheck}
              value={roleTitle}
              onChangeText={setRoleTitle}
              placeholder="Enter your role"
            />

            <FormField
              label="Organization"
              icon={Building2}
              value={organization}
              onChangeText={setOrganization}
              placeholder="Organization name"
            />
          </View>

          {/* CONTACT INFORMATION */}

          <View style={styles.formCard}>
            <View style={styles.cardHeader}>
              <View style={[styles.cardIcon, styles.contactIcon]}>
                <Mail size={19} color={COLORS.green} />
              </View>

              <View style={styles.cardHeadingWrap}>
                <Text style={styles.cardTitle}>Contact Information</Text>
                <Text style={styles.cardSubtitle}>
                  Update your contact details
                </Text>
              </View>
            </View>

            <View style={styles.cardDivider} />

            <FormField
              label="Email Address"
              icon={Mail}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email address"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <FormField
              label="Phone Number"
              icon={Phone}
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
            />
          </View>

          {/* SAVE BUTTON */}

          <TouchableOpacity
            style={[styles.saveButton, saving && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.85}
          >
            <Check size={19} color={COLORS.white} strokeWidth={2.5} />

            <Text style={styles.saveButtonText}>
              {saving ? 'Saving Changes...' : 'Save Changes'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.saveHint}>
            Make sure your information is correct before saving.
          </Text>

          {/* LOGOUT */}

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.85}
          >
            <LogOut size={18} color={COLORS.red} />

            <Text style={styles.logoutText}>Log Out of Account</Text>
          </TouchableOpacity>

          <View style={styles.bottomSpace} />
        </ScrollView>
      </KeyboardAvoidingView>

      <BottomNavBar activeTab="Dashboard" navigation={navigation} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 115,
  },

  // PROFILE HERO

  profileHero: {
    backgroundColor: COLORS.navyDark,
    borderRadius: 22,
    padding: 18,
    marginBottom: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.16)',
    shadowColor: COLORS.navyDark,
    shadowOffset: { width: 0, height: 8 },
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

  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatarWrapper: {
    position: 'relative',
    marginRight: 14,
  },

  avatarRing: {
    padding: 3,
    borderRadius: 24,
    backgroundColor: 'rgba(147, 197, 253, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.35)',
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navyDark,
    letterSpacing: -0.5,
  },

  verifiedBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: COLORS.navyDark,
  },

  profileDetails: {
    flex: 1,
  },

  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 7,
  },

  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
    gap: 4,
  },

  adminBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#DBEAFE',
    letterSpacing: 0.7,
  },

  profileName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: -0.3,
  },

  profileRole: {
    fontSize: 12.5,
    color: '#CBD5E1',
    fontWeight: '500',
    marginTop: 2,
  },

  accountStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },

  statusText: {
    fontSize: 10,
    color: '#A7F3D0',
    fontWeight: '700',
  },

  heroMetaBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 13,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 16,
    gap: 10,
  },

  heroMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flexShrink: 1,
  },

  heroMetaIcon: {
    width: 24,
    height: 24,
    borderRadius: 7,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heroMetaText: {
    fontSize: 11.5,
    color: '#E2E8F0',
    fontWeight: '600',
    flexShrink: 1,
  },

  heroMetaDivider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },

  // SECTION INTRO

  sectionIntro: {
    marginBottom: 15,
  },

  pageHeading: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.4,
  },

  pageSubheading: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 5,
  },

  // FORM CARD

  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  cardIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.blueLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  contactIcon: {
    backgroundColor: '#ECFDF5',
  },

  cardHeadingWrap: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
  },

  cardSubtitle: {
    fontSize: 11,
    color: COLORS.secondary,
    marginTop: 4,
  },

  cardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },

  // INPUTS

  field: {
    marginBottom: 16,
  },

  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 49,
    backgroundColor: '#F8FAFD',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 11,
  },

  inputIcon: {
    width: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },

  input: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.text,
    paddingVertical: 0,
    paddingHorizontal: 7,
  },

  // SAVE BUTTON

  saveButton: {
    height: 52,
    backgroundColor: COLORS.blue,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    elevation: 3,
    shadowColor: COLORS.blue,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
  },

  saveButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.white,
  },

  saveHint: {
    fontSize: 10,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 18,
  },

  // LOGOUT

  logoutButton: {
    height: 49,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#FECACA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  logoutText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.red,
  },

  bottomSpace: {
    height: 10,
  },
});
