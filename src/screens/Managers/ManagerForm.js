import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Check } from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';

const SAMPLE_TEAMS = [
  { teamId: 10, teamName: 'Thunder U14' },
  { teamId: 11, teamName: 'Elite Squad U16' },
  { teamId: 12, teamName: 'Girls Academy U12' },
  { teamId: 13, teamName: 'Premier Boys U10' },
];

const generatePassword = (len = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!';
  let out = '';
  for (let i = 0; i < len; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
};

export default function ManagerForm({
  mode = 'create', // 'create' | 'edit'
  title = 'Add Manager',
  submitLabel = 'Add Manager',
  initialManager = null,
  availableTeams = SAMPLE_TEAMS,
  onSubmit,
  navigation,
}) {
  const isEdit = mode === 'edit';

  const initialTeamIds = (initialManager?.teams || []).map((t) =>
    Number(t.teamId)
  );

  const [managerName, setManagerName] = useState(initialManager?.userName || '');
  const [managerEmail, setManagerEmail] = useState(initialManager?.email || '');
  const [managerPhone, setManagerPhone] = useState(initialManager?.phone || '');
  const [gender, setGender] = useState(initialManager?.gender || 'Male');
  const [selectedTeamIds, setSelectedTeamIds] = useState(initialTeamIds);
  const [password, setPassword] = useState(() => generatePassword(10));

  const toggleTeam = (teamId) => {
    setSelectedTeamIds((prev) =>
      prev.includes(teamId)
        ? prev.filter((id) => id !== teamId)
        : [...prev, teamId]
    );
  };

  const handleSubmit = () => {
    if (!managerName.trim()) {
      Alert.alert('Validation', 'Manager Name is required.');
      return;
    }
    if (!isEdit && !managerEmail.trim()) {
      Alert.alert('Validation', 'Manager Email is required.');
      return;
    }
    if (!managerPhone.trim()) {
      Alert.alert('Validation', 'Manager Phone is required.');
      return;
    }
    if (!gender) {
      Alert.alert('Validation', 'Please select Gender.');
      return;
    }
    if (!isEdit && !password.trim()) {
      Alert.alert('Validation', 'Manager Password is required.');
      return;
    }

    onSubmit?.({
      userId: initialManager?.userId,
      manager_name: managerName.trim(),
      manager_email: managerEmail.trim().toLowerCase(),
      manager_phone: managerPhone.trim(),
      gender,
      teams: selectedTeamIds,
      password: isEdit ? undefined : password,
    });
  };

  return (
    <View style={styles.container}>
      <AppHeader title={title} showBack navigation={navigation} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View>
            <Text style={styles.label}>MANAGER NAME *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter manager name"
              placeholderTextColor="#94A3B8"
              value={managerName}
              onChangeText={setManagerName}
            />
          </View>

          <View>
            <Text style={styles.label}>
              MANAGER EMAIL *{' '}
              {isEdit ? (
                <Text style={styles.readonlyHint}>(Read-only)</Text>
              ) : null}
            </Text>
            <TextInput
              style={[styles.input, isEdit && styles.inputReadonly]}
              placeholder="Enter manager email"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              editable={!isEdit}
              value={managerEmail}
              onChangeText={setManagerEmail}
            />
          </View>

          <View>
            <Text style={styles.label}>MANAGER PHONE *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter manager phone"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              value={managerPhone}
              onChangeText={setManagerPhone}
            />
          </View>

          <View>
            <Text style={styles.label}>MANAGER GENDER *</Text>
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

          <View>
            <Text style={styles.label}>SELECT TEAMS *</Text>
            <View style={styles.teamsWrap}>
              {availableTeams.map((team) => {
                const selected = selectedTeamIds.includes(team.teamId);
                return (
                  <TouchableOpacity
                    key={team.teamId}
                    style={[
                      styles.teamChip,
                      selected && styles.teamChipActive,
                    ]}
                    onPress={() => toggleTeam(team.teamId)}
                  >
                    {selected && <Check size={14} color="#1D5BD6" strokeWidth={2.5} />}
                    <Text
                      style={[
                        styles.teamChipText,
                        selected && styles.teamChipTextActive,
                      ]}
                    >
                      {team.teamName}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {!isEdit && (
            <View>
              <Text style={styles.label}>MANAGER PASSWORD *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter manager password"
                placeholderTextColor="#94A3B8"
                value={password}
                onChangeText={setPassword}
              />
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitBtnText}>{submitLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F6FA' },
  scrollContent: { padding: 16, paddingBottom: 30 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    padding: 16,
    gap: 14,
  },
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
  pillBtnActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#1D5BD6',
    borderWidth: 1.5,
  },
  pillText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  pillTextActive: { color: '#1D5BD6', fontWeight: '700' },
  teamsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  teamChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    backgroundColor: '#FFFFFF',
  },
  teamChipActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#1D5BD6',
    borderWidth: 1.5,
  },
  teamChipText: { fontSize: 12.5, fontWeight: '600', color: '#475569' },
  teamChipTextActive: { color: '#1D5BD6', fontWeight: '700' },
  footer: { padding: 16, backgroundColor: '#F3F6FA' },
  submitBtn: {
    height: 50,
    borderRadius: 14,
    backgroundColor: '#1D5BD6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnText: { color: '#FFFFFF', fontSize: 15.5, fontWeight: '700' },
});