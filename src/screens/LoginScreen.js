import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react-native';

const NAVY = '#16375E';
const NAVY_DARK = '#0F2642';
const ACCENT_BLUE = '#2B6CB0';
const BG_LIGHT = '#F4F7FB';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const handleLogin = () => {
    navigation.replace('Main');
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Reset Password',
      'Please contact your Greater Binghamton FC administrator to reset your portal credentials.',
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Full-Top Navy Header */}
          <View style={styles.topBanner}>
            <View style={styles.decorativeCircleTop} />
            <View style={styles.decorativeCircleBottom} />

            <View style={styles.logoWrapper}>
              <Image
                source={require('../assets/images/gbsc-logo-white.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.bannerTitle}>GREATER BINGHAMTON FC</Text>

            <View style={styles.badgeContainer}>
              <ShieldCheck size={13} color="#93C5FD" strokeWidth={2.2} />
              <Text style={styles.bannerSubtitle}>
                OFFICIAL CLUB & COMPLEX PORTAL
              </Text>
            </View>
          </View>

          {/* Elevated Floating Login Card */}
          <View style={styles.loginCard}>
            <View style={styles.headingContainer}>
              <Text style={styles.heading}>Welcome Back</Text>
              <Text style={styles.subHeading}>
                Sign in with your club credentials to access your dashboard
              </Text>
            </View>

            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedInput === 'email' && styles.inputWrapperFocused,
                ]}
              >
                <Mail
                  size={18}
                  color={focusedInput === 'email' ? NAVY : '#8A99AD'}
                  strokeWidth={2}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="name@gbfc.com"
                  placeholderTextColor="#9AA5B5"
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Password</Text>
                <TouchableOpacity
                  onPress={handleForgotPassword}
                  activeOpacity={0.7}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.inputWrapper,
                  focusedInput === 'password' && styles.inputWrapperFocused,
                ]}
              >
                <Lock
                  size={18}
                  color={focusedInput === 'password' ? NAVY : '#8A99AD'}
                  strokeWidth={2}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor="#9AA5B5"
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocusedInput('password')}
                  onBlur={() => setFocusedInput(null)}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  activeOpacity={0.7}
                  style={styles.eyeButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  {showPassword ? (
                    <EyeOff size={18} color="#64748B" strokeWidth={2} />
                  ) : (
                    <Eye size={18} color="#64748B" strokeWidth={2} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Login CTA Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.88}
            >
              <Text style={styles.loginButtonText}>SIGN IN</Text>
              <ArrowRight size={18} color="#FFFFFF" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footerContainer}>
            <Text style={styles.footer}>
              © {new Date().getFullYear()} Greater Binghamton FC • All Rights
              Reserved
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

// =====================================
// STYLES
// =====================================

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BG_LIGHT,
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    backgroundColor: BG_LIGHT,
    paddingBottom: 28,
  },

  // Top Header
  topBanner: {
    width: '100%',
    backgroundColor: NAVY,
    paddingTop:
      Platform.OS === 'ios' ? 75 : (StatusBar.currentHeight || 24) + 28,
    paddingBottom: 82,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  decorativeCircleTop: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },

  decorativeCircleBottom: {
    position: 'absolute',
    bottom: -70,
    left: -50,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },

  logoWrapper: {
    padding: 6,
    borderRadius: 20,
    marginBottom: 8,
  },

  logo: {
    width: 145,
    height: 86,
  },

  bannerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1.6,
    textAlign: 'center',
  },

  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 8,
    gap: 6,
  },

  bannerSubtitle: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#DCE8F8',
    letterSpacing: 0.8,
  },

  // Floating Card
  loginCard: {
    marginTop: -46,
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingHorizontal: 22,
    paddingVertical: 26,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 8,
    shadowColor: NAVY_DARK,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.12,
    shadowRadius: 18,
  },

  headingContainer: {
    marginBottom: 22,
  },

  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: NAVY,
    letterSpacing: -0.3,
    marginBottom: 4,
  },

  subHeading: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },

  // Inputs
  inputGroup: {
    marginBottom: 18,
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 7,
  },

  forgotText: {
    color: ACCENT_BLUE,
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 7,
  },

  inputWrapper: {
    height: 50,
    borderWidth: 1.2,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    backgroundColor: '#F8FAFC',
  },

  inputWrapperFocused: {
    borderColor: NAVY,
    backgroundColor: '#FFFFFF',
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    fontWeight: '500',
    color: '#0F172A',
    paddingVertical: 0,
  },

  eyeButton: {
    paddingLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Button
  loginButton: {
    height: 52,
    backgroundColor: NAVY,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
    elevation: 4,
    shadowColor: NAVY,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
    letterSpacing: 1.2,
  },

  // Footer
  footerContainer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 24,
  },

  footer: {
    color: '#94A3B8',
    fontSize: 11.5,
    fontWeight: '500',
  },
});
