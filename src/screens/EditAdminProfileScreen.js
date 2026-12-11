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
  ChevronRight,
  Pencil,
  LockKeyhole,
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
  const [fullName, setFullName] = useState('Alex Morgan');
  const [roleTitle, setRoleTitle] = useState('Club Administrator');
  const [organization, setOrganization] = useState('GBSC Youth Sports');
  const [email, setEmail] = useState('admin@gbscsports.org');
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
        'Please enter both name and email address.'
      );
      return;
    }

    setSaving(true);

    setTimeout(() => {
      setSaving(false);

      Alert.alert(
        'Profile Updated',
        'Admin profile details have been saved.',
        [
          {
            text: 'OK',
            onPress: () => navigation?.goBack?.(),
          },
        ]
      );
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
      ]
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
      <StatusBar
        backgroundColor={COLORS.white}
        barStyle="dark-content"
      />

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
            <View style={styles.heroTop}>
              <View style={styles.avatarWrapper}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {initials || 'AD'}
                  </Text>
                </View>

                <View style={styles.verifiedBadge}>
                  <Check size={12} color={COLORS.white} strokeWidth={3} />
                </View>
              </View>

              <View style={styles.profileDetails}>
                <View style={styles.adminBadge}>
                  <ShieldCheck
                    size={13}
                    color="#BFDBFE"
                  />
                  <Text style={styles.adminBadgeText}>
                    ADMINISTRATOR
                  </Text>
                </View>

                <Text style={styles.profileName}>
                  {fullName || 'Admin User'}
                </Text>

                <Text style={styles.profileRole}>
                  {roleTitle || 'Club Administrator'}
                </Text>
              </View>

              <View style={styles.editIcon}>
                <Pencil size={15} color={COLORS.white} />
              </View>
            </View>

            <View style={styles.heroDivider} />

            <View style={styles.heroFooter}>
              <View style={styles.heroFooterItem}>
                <Building2 size={15} color="#BFDBFE" />
                <Text style={styles.heroFooterText}>
                  {organization || 'Your Organization'}
                </Text>
              </View>

              <View style={styles.accountStatus}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Active Account</Text>
              </View>
            </View>
          </View>

          {/* INTRODUCTION */}

          <View style={styles.sectionIntro}>
            <View>
              <Text style={styles.pageHeading}>
                Account Information
              </Text>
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
                <Text style={styles.cardTitle}>
                  Personal Information
                </Text>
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
                <Text style={styles.cardTitle}>
                  Contact Information
                </Text>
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

          {/* SECURITY INFORMATION */}

          <View style={styles.securityCard}>
            <View style={styles.securityIcon}>
              <LockKeyhole size={19} color={COLORS.blue} />
            </View>

            <View style={styles.securityTextWrap}>
              <Text style={styles.securityTitle}>
                Account Security
              </Text>
              <Text style={styles.securitySubtitle}>
                Keep your account information up to date.
              </Text>
            </View>

            <ChevronRight size={19} color={COLORS.muted} />
          </View>

          {/* SAVE BUTTON */}

          <TouchableOpacity
            style={[
              styles.saveButton,
              saving && { opacity: 0.7 },
            ]}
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

            <Text style={styles.logoutText}>
              Log Out of Account
            </Text>
          </TouchableOpacity>

          <View style={styles.bottomSpace} />

        </ScrollView>
      </KeyboardAvoidingView>

      <BottomNavBar
        activeTab="Dashboard"
        navigation={navigation}
      />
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
    backgroundColor: COLORS.navy,
    borderRadius: 20,
    padding: 18,
    marginBottom: 25,
    overflow: 'hidden',
  },

  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatarWrapper: {
    position: 'relative',
    marginRight: 13,
  },

  avatar: {
    width: 66,
    height: 66,
    borderRadius: 20,
    backgroundColor: '#E8F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  avatarText: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
  },

  verifiedBadge: {
    position: 'absolute',
    right: -5,
    bottom: -4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.navy,
  },

  profileDetails: {
    flex: 1,
  },

  adminBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
    gap: 5,
    marginBottom: 7,
  },

  adminBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#DBEAFE',
    letterSpacing: 0.7,
  },

  profileName: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.white,
  },

  profileRole: {
    fontSize: 12,
    color: '#CBD5E1',
    marginTop: 4,
  },

  editIcon: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.13)',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },

  heroDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginVertical: 16,
  },

  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },

  heroFooterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    flexShrink: 1,
  },

  heroFooterText: {
    fontSize: 11,
    color: '#E2E8F0',
    fontWeight: '600',
  },

  accountStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(16,185,129,0.15)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#34D399',
  },

  statusText: {
    fontSize: 10,
    color: '#A7F3D0',
    fontWeight: '700',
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

  // SECURITY CARD

  securityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 14,
    borderRadius: 14,
    marginBottom: 20,
  },

  securityIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  securityTextWrap: {
    flex: 1,
  },

  securityTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.navy,
  },

  securitySubtitle: {
    fontSize: 10,
    color: COLORS.secondary,
    marginTop: 4,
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