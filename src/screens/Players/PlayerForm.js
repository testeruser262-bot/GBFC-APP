import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { ChevronUp, ChevronDown, Check, Upload } from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';

const SAMPLE_EXISTING_USERS = [
  { userId: 101, userName: 'Elena Martinez', email: 'elena.martinez@email.com' },
  { userId: 102, userName: 'David Chen', email: 'david.chen@email.com' },
  { userId: 103, userName: 'Sarah Johnson', email: 'sarah.johnson@email.com' },
];

const generatePassword = (len = 10) => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$';
  let out = '';
  for (let i = 0; i < len; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
};

export default function PlayerForm({
  mode = 'create', // 'create' | 'edit'
  title = 'Add Player',
  submitLabel = 'Save Player',
  initialPlayer = null,
  existingUsers = SAMPLE_EXISTING_USERS,
  onSubmit,
  navigation,
}) {
  const isEdit = mode === 'edit';
  const [openSection, setOpenSection] = useState(1);

  // 1. Player details
  const [firstName, setFirstName] = useState(initialPlayer?.firstName || '');
  const [lastName, setLastName] = useState(initialPlayer?.lastName || '');
  const [dob, setDob] = useState(initialPlayer?.dob || '');
  const [gender, setGender] = useState(initialPlayer?.gender || 'Male');

  // 2. Address
  const [stateName, setStateName] = useState(initialPlayer?.state || '');
  const [city, setCity] = useState(initialPlayer?.city || '');
  const [street, setStreet] = useState(initialPlayer?.street || '');
  const [zipCode, setZipCode] = useState(initialPlayer?.ZipCode || '');

  // 3. Parent & photo
  const [userType, setUserType] = useState('new'); // 'new' | 'existing'
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [parentName, setParentName] = useState(initialPlayer?.userName || '');
  const [parentPhone, setParentPhone] = useState(initialPlayer?.phone || '');
  const [email, setEmail] = useState(initialPlayer?.email || '');
  const [role, setRole] = useState(initialPlayer?.roleId || 3); // 3 = Player, 2 = Team Manager
  const [autoPassword] = useState(() => generatePassword(10));
  const [photoName, setPhotoName] = useState(initialPlayer?.image || '');

  const section1Done = !!(firstName.trim() && lastName.trim() && dob.trim() && gender);
  const section2Done = !!(stateName.trim() && city.trim() && street.trim() && zipCode.trim());
  const section3Done = useMemo(() => {
    if (!isEdit && userType === 'existing') return !!selectedUserId;
    return !!(parentName.trim() && parentPhone.trim() && email.trim());
  }, [isEdit, userType, selectedUserId, parentName, parentPhone, email]);

  const doneCount = [section1Done, section2Done, section3Done].filter(Boolean).length;
  const progressPct = Math.round((doneCount / 3) * 100);

  const handleSubmit = () => {
    if (!section1Done) {
      setOpenSection(1);
      Alert.alert('Missing Details', 'Please complete all Player Details.');
      return;
    }
    if (!section2Done) {
      setOpenSection(2);
      Alert.alert('Missing Address', 'Please complete all Address fields.');
      return;
    }
    if (!section3Done) {
      setOpenSection(3);
      Alert.alert('Missing Parent Info', 'Please complete Parent & Account details.');
      return;
    }

    const payload = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      dob: dob.trim(),
      gender,
      state: stateName.trim(),
      city: city.trim(),
      street: street.trim(),
      zipCode: zipCode.trim(),
      user_type: isEdit ? 'edit' : userType,
      userSelect: selectedUserId,
      parent_name: parentName.trim(),
      parent_contact: parentPhone.trim(),
      email: email.trim().toLowerCase(),
      role,
      password: isEdit ? undefined : autoPassword,
      image: photoName || null,
    };

    onSubmit?.(payload);
  };

  const renderSectionHeader = (num, secTitle, subtitle, isDone) => {
    const isOpen = openSection === num;
    return (
      <TouchableOpacity
        style={styles.sectionHeader}
        onPress={() => setOpenSection(isOpen ? 0 : num)}
        activeOpacity={0.75}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>{secTitle}</Text>
          {!isOpen && (
            <Text style={styles.sectionSub} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
        {isDone && !isOpen ? (
          <View style={styles.doneCircle}>
            <Check size={15} color="#FFFFFF" strokeWidth={2.8} />
          </View>
        ) : isOpen ? (
          <ChevronUp size={20} color="#1D5BD6" />
        ) : (
          <ChevronDown size={20} color="#64748B" />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader title={title} showBack navigation={navigation} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progressRow}>
          <Text style={styles.progressText}>
            <Text style={{ fontWeight: '700', color: '#0F172A' }}>
              {doneCount} of 3
            </Text>{' '}
            sections done
          </Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
          </View>
        </View>

        {/* 1. Player details */}
        <View style={[styles.card, openSection === 1 && styles.cardActive]}>
          {renderSectionHeader(
            1,
            '1. Player details',
            section1Done
              ? `${firstName} ${lastName} • ${dob} • ${gender}`
              : 'First name, last name, DOB & gender',
            section1Done
          )}
          {openSection === 1 && (
            <View style={styles.sectionBody}>
              <View style={styles.twoCol}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>FIRST NAME *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="First name"
                    placeholderTextColor="#94A3B8"
                    value={firstName}
                    onChangeText={setFirstName}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>LAST NAME *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Last name"
                    placeholderTextColor="#94A3B8"
                    value={lastName}
                    onChangeText={setLastName}
                  />
                </View>
              </View>

              <View>
                <Text style={styles.label}>DATE OF BIRTH (YYYY-MM-DD) *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="2014-05-14"
                  placeholderTextColor="#94A3B8"
                  value={dob}
                  onChangeText={setDob}
                />
              </View>

              <View>
                <Text style={styles.label}>GENDER *</Text>
                <View style={styles.pillRow}>
                  {['Male', 'Female', 'Other'].map((g) => {
                    const active = gender === g;
                    return (
                      <TouchableOpacity
                        key={g}
                        style={[styles.pillBtn, active && styles.pillBtnActive]}
                        onPress={() => setGender(g)}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            active && styles.pillTextActive,
                          ]}
                        >
                          {g}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>
          )}
        </View>

        {/* 2. Address */}
        <View style={[styles.card, openSection === 2 && styles.cardActive]}>
          {renderSectionHeader(
            2,
            '2. Address',
            section2Done
              ? `${street}, ${city}, ${stateName} ${zipCode}`
              : 'State, city, street address & zip code',
            section2Done
          )}
          {openSection === 2 && (
            <View style={styles.sectionBody}>
              <View style={styles.twoCol}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>STATE *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Texas"
                    placeholderTextColor="#94A3B8"
                    value={stateName}
                    onChangeText={setStateName}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>CITY *</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Austin"
                    placeholderTextColor="#94A3B8"
                    value={city}
                    onChangeText={setCity}
                  />
                </View>
              </View>

              <View>
                <Text style={styles.label}>STREET ADDRESS *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="742 Oakridge Ave"
                  placeholderTextColor="#94A3B8"
                  value={street}
                  onChangeText={setStreet}
                />
              </View>

              <View>
                <Text style={styles.label}>ZIP CODE *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="78704"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                  value={zipCode}
                  onChangeText={setZipCode}
                />
              </View>
            </View>
          )}
        </View>

        {/* 3. Parent & photo */}
        <View style={[styles.card, openSection === 3 && styles.cardActive]}>
          {renderSectionHeader(
            3,
            '3. Parent & photo',
            section3Done
              ? `${parentName || 'Existing user'} • ${email}`
              : 'Parent contact, role, password & photo',
            section3Done
          )}
          {openSection === 3 && (
            <View style={styles.sectionBody}>
              {!isEdit && (
                <View style={styles.segmentWrap}>
                  <TouchableOpacity
                    style={[
                      styles.segmentBtn,
                      userType === 'new' && styles.segmentBtnActive,
                    ]}
                    onPress={() => setUserType('new')}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        userType === 'new' && styles.segmentTextActive,
                      ]}
                    >
                      New User
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.segmentBtn,
                      userType === 'existing' && styles.segmentBtnActive,
                    ]}
                    onPress={() => setUserType('existing')}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        userType === 'existing' && styles.segmentTextActive,
                      ]}
                    >
                      Existing User
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {!isEdit && userType === 'existing' ? (
                <View style={{ gap: 8 }}>
                  <Text style={styles.label}>SELECT EXISTING PARENT / USER *</Text>
                  {existingUsers.map((u) => {
                    const picked = selectedUserId === u.userId;
                    return (
                      <TouchableOpacity
                        key={u.userId}
                        style={[
                          styles.userOption,
                          picked && styles.userOptionActive,
                        ]}
                        onPress={() => {
                          setSelectedUserId(u.userId);
                          setParentName(u.userName);
                          setEmail(u.email);
                        }}
                      >
                        <View>
                          <Text style={styles.userOptionName}>{u.userName}</Text>
                          <Text style={styles.userOptionEmail}>{u.email}</Text>
                        </View>
                        {picked && <Check size={18} color="#1D5BD6" />}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ) : (
                <>
                  <View style={styles.twoCol}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.label}>PARENT NAME *</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="Elena Martinez"
                        placeholderTextColor="#94A3B8"
                        value={parentName}
                        onChangeText={setParentName}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.label}>PARENT PHONE *</Text>
                      <TextInput
                        style={styles.input}
                        placeholder="(512) 555-0194"
                        placeholderTextColor="#94A3B8"
                        keyboardType="phone-pad"
                        value={parentPhone}
                        onChangeText={setParentPhone}
                      />
                    </View>
                  </View>

                  <View>
                    <Text style={styles.label}>
                      PARENT EMAIL *{' '}
                      {isEdit ? (
                        <Text style={styles.readonlyHint}>(Read-only)</Text>
                      ) : null}
                    </Text>
                    <TextInput
                      style={[styles.input, isEdit && styles.inputReadonly]}
                      placeholder="elena.martinez@email.com"
                      placeholderTextColor="#94A3B8"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      editable={!isEdit}
                      value={email}
                      onChangeText={setEmail}
                    />
                  </View>

                  <View>
                    <Text style={styles.label}>ACCOUNT ROLE *</Text>
                    <View style={styles.pillRow}>
                      {[
                        { id: 3, label: 'Player (Role 3)' },
                        { id: 2, label: 'Team Manager (Role 2)' },
                      ].map((r) => {
                        const active = role === r.id;
                        return (
                          <TouchableOpacity
                            key={r.id}
                            style={[
                              styles.pillBtn,
                              active && styles.pillBtnActive,
                            ]}
                            onPress={() => setRole(r.id)}
                          >
                            <Text
                              style={[
                                styles.pillText,
                                active && styles.pillTextActive,
                              ]}
                            >
                              {r.label}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>

                  {!isEdit && (
                    <View>
                      <Text style={styles.label}>
                        AUTO PASSWORD{' '}
                        <Text style={styles.readonlyHint}>(Read-only)</Text>
                      </Text>
                      <TextInput
                        style={[styles.input, styles.inputReadonly]}
                        value={autoPassword}
                        editable={false}
                      />
                    </View>
                  )}
                </>
              )}

              <TouchableOpacity
                style={styles.uploadBox}
                onPress={() => setPhotoName('player_photo.jpg')}
              >
                <View>
                  <Text style={styles.uploadTitle}>
                    {photoName || 'Player Photo (Optional)'}
                  </Text>
                  <Text style={styles.uploadSub}>JPG or PNG, max 2 MB</Text>
                </View>
                <View style={styles.uploadBtn}>
                  <Upload size={14} color="#1D5BD6" />
                  <Text style={styles.uploadBtnText}>
                    {isEdit ? 'Replace' : 'Choose File'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit}>
          <Text style={styles.saveBtnText}>{submitLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  scrollContent: { padding: 16, gap: 12, paddingBottom: 30 },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressText: { fontSize: 13.5, color: '#475569' },
  progressTrack: {
    width: 140,
    height: 6,
    borderRadius: 999,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#1D5BD6', borderRadius: 999 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 15,
  },
  cardActive: { borderWidth: 1.5, borderColor: '#1D5BD6' },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  sectionTitle: { fontSize: 15.5, fontWeight: '700', color: '#0F172A' },
  sectionSub: { fontSize: 12.5, color: '#64748B', marginTop: 3 },
  doneCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionBody: { marginTop: 14, gap: 12 },
  twoCol: { flexDirection: 'row', gap: 10 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
    color: '#475569',
    marginBottom: 6,
  },
  readonlyHint: { fontSize: 10.5, fontWeight: '500', color: '#64748B' },
  input: {
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 13,
    fontSize: 14.5,
    color: '#0F172A',
  },
  inputReadonly: { backgroundColor: '#F8FAFC', color: '#475569' },
  pillRow: { flexDirection: 'row', gap: 8 },
  pillBtn: {
    flex: 1,
    height: 40,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtnActive: { backgroundColor: '#EFF6FF', borderColor: '#1D5BD6', borderWidth: 1.5 },
  pillText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  pillTextActive: { color: '#1D5BD6', fontWeight: '700' },
  segmentWrap: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    padding: 4,
    borderRadius: 11,
    gap: 6,
  },
  segmentBtn: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnActive: { backgroundColor: '#FFFFFF' },
  segmentText: { fontSize: 13, fontWeight: '600', color: '#64748B' },
  segmentTextActive: { color: '#1D5BD6', fontWeight: '700' },
  userOption: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userOptionActive: { borderColor: '#1D5BD6', backgroundColor: '#EFF6FF' },
  userOptionName: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  userOptionEmail: { fontSize: 12, color: '#64748B', marginTop: 2 },
  uploadBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#F8FAFC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  uploadTitle: { fontSize: 13, fontWeight: '600', color: '#0F172A' },
  uploadSub: { fontSize: 11.5, color: '#64748B', marginTop: 2 },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE4EE',
  },
  uploadBtnText: { fontSize: 12, fontWeight: '600', color: '#1D5BD6' },
  footer: { padding: 16, backgroundColor: '#F3F6FA' },
  saveBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: '#1D5BD6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 15.5, fontWeight: '700' },
});