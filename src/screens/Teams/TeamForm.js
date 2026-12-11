import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  StyleSheet,
  Alert,
} from 'react-native';
import { ChevronUp, ChevronDown, Check } from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';

const AGE_GROUPS = ['U10', 'U12', 'U14', 'U16', 'U18'];
const PLAN_MONTHS = [3, 4, 5, 6];

export default function TeamForm({
  mode = 'create', // 'create' | 'edit'
  title = 'Add Team',
  submitLabel = 'Add Team',
  initialTeam = null,
  onSubmit,
  navigation,
}) {
  const [openSection, setOpenSection] = useState(1);

  // 1. Team details
  const [teamName, setTeamName] = useState(initialTeam?.teamName || '');
  const [ageGroup, setAgeGroup] = useState(initialTeam?.ageGroup || 'U14');
  const [description, setDescription] = useState(initialTeam?.description || '');

  // 2. Payment options
  const [oneTimeOnly, setOneTimeOnly] = useState(!!initialTeam?.oneTimePayment);
  const [totalAmount, setTotalAmount] = useState(
    initialTeam?.amount ? String(initialTeam.amount) : ''
  );
  const [selectedPlans, setSelectedPlans] = useState(
    Array.isArray(initialTeam?.paymentPlan) ? initialTeam.paymentPlan : [3, 6]
  );
  const [payLater, setPayLater] = useState(!!initialTeam?.payLater);

  const section1Done = !!(teamName.trim() && ageGroup);
  const section2Done = !!(
    totalAmount.trim() &&
    Number(totalAmount) >= 0 &&
    (oneTimeOnly || selectedPlans.length > 0)
  );

  const doneCount = [section1Done, section2Done].filter(Boolean).length;
  const progressPct = Math.round((doneCount / 2) * 100);

  const togglePlan = (month) => {
    setSelectedPlans((prev) =>
      prev.includes(month) ? prev.filter((m) => m !== month) : [...prev, month]
    );
  };

  const handleSubmit = () => {
    if (!section1Done) {
      setOpenSection(1);
      Alert.alert('Missing Details', 'Please enter Team Name and Age Group.');
      return;
    }
    if (!section2Done) {
      setOpenSection(2);
      Alert.alert(
        'Missing Payment Options',
        'Please enter Total Payment and select at least one installment plan (or enable Full Payment Only).'
      );
      return;
    }

    onSubmit?.({
      teamId: initialTeam?.teamId,
      team_name: teamName.trim(),
      age_group: ageGroup,
      description: description.trim(),
      oneTimePay: oneTimeOnly ? 'Yes' : '',
      payment_options: ['payment_plan'],
      fullamount: Number(totalAmount),
      paymentPlanTeam: oneTimeOnly ? [] : selectedPlans,
      payLater: payLater ? '1' : '0',
    });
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
      <AppHeader
        title={title}
        subtitle={
          mode === 'edit'
            ? 'Update team & payment setup'
            : 'Create club team & payment setup'
        }
        showBack
        navigation={navigation}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress Header */}
        <View style={styles.progressRow}>
          <Text style={styles.progressText}>
            <Text style={{ fontWeight: '700', color: '#0F172A' }}>
              {doneCount} of 2
            </Text>{' '}
            sections done
          </Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
          </View>
        </View>

        {/* SECTION 1: TEAM DETAILS */}
        <View style={[styles.card, openSection === 1 && styles.cardActive]}>
          {renderSectionHeader(
            1,
            '1. Team details',
            section1Done
              ? `${teamName} • ${ageGroup}`
              : 'Team name, age group & description',
            section1Done
          )}
          {openSection === 1 && (
            <View style={styles.sectionBody}>
              <View>
                <Text style={styles.label}>TEAM NAME *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter team name"
                  placeholderTextColor="#94A3B8"
                  value={teamName}
                  onChangeText={setTeamName}
                />
              </View>

              <View>
                <Text style={styles.label}>AGE GROUP *</Text>
                <View style={styles.ageRow}>
                  {AGE_GROUPS.map((ag) => {
                    const active = ageGroup === ag;
                    return (
                      <TouchableOpacity
                        key={ag}
                        style={[styles.agePill, active && styles.agePillActive]}
                        onPress={() => setAgeGroup(ag)}
                      >
                        <Text
                          style={[
                            styles.agePillText,
                            active && styles.agePillTextActive,
                          ]}
                        >
                          {ag}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View>
                <Text style={styles.label}>DESCRIPTION</Text>
                <TextInput
                  style={styles.textarea}
                  placeholder="Enter description"
                  placeholderTextColor="#94A3B8"
                  multiline
                  textAlignVertical="top"
                  value={description}
                  onChangeText={setDescription}
                />
              </View>
            </View>
          )}
        </View>

        {/* SECTION 2: PAYMENT OPTIONS */}
        <View style={[styles.card, openSection === 2 && styles.cardActive]}>
          {renderSectionHeader(
            2,
            '2. Payment options',
            section2Done
              ? `$${totalAmount} • ${
                  oneTimeOnly
                    ? 'Full Payment Only'
                    : `${selectedPlans.join(', ')} Mo Plans`
                }`
              : 'Total fee, one-time, installments & pay later',
            section2Done
          )}
          {openSection === 2 && (
            <View style={styles.sectionBody}>
              <View style={styles.toggleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.toggleTitle}>
                    Full Payment Only (One-Time)
                  </Text>
                  <Text style={styles.toggleSub}>
                    Disable installment plans when enabled
                  </Text>
                </View>
                <Switch
                  value={oneTimeOnly}
                  onValueChange={setOneTimeOnly}
                  trackColor={{ false: '#CBD5E1', true: '#1D5BD6' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <View>
                <Text style={styles.label}>TOTAL PAYMENT ($) *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter full amount"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                  value={totalAmount}
                  onChangeText={setTotalAmount}
                />
              </View>

              {!oneTimeOnly && (
                <View>
                  <Text style={styles.label}>INSTALLMENT PAYMENT PLANS</Text>
                  <View style={styles.plansRow}>
                    {PLAN_MONTHS.map((m) => {
                      const active = selectedPlans.includes(m);
                      return (
                        <TouchableOpacity
                          key={m}
                          style={[
                            styles.planChip,
                            active && styles.planChipActive,
                          ]}
                          onPress={() => togglePlan(m)}
                        >
                          {active && <Check size={13} color="#1D5BD6" />}
                          <Text
                            style={[
                              styles.planChipText,
                              active && styles.planChipTextActive,
                            ]}
                          >
                            {m} Mo
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              )}

              <View style={styles.toggleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.toggleTitle}>Enable Pay Later</Text>
                  <Text style={styles.toggleSub}>
                    Allow deferred fee settlement
                  </Text>
                </View>
                <Switch
                  value={payLater}
                  onValueChange={setPayLater}
                  trackColor={{ false: '#CBD5E1', true: '#1D5BD6' }}
                  thumbColor="#FFFFFF"
                />
              </View>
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
  sectionBody: { marginTop: 14, gap: 13 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
    color: '#475569',
    marginBottom: 6,
  },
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
  textarea: {
    height: 90,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    backgroundColor: '#FFFFFF',
    padding: 12,
    fontSize: 14,
    color: '#0F172A',
  },
  ageRow: { flexDirection: 'row', gap: 6 },
  agePill: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  agePillActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#1D5BD6',
    borderWidth: 1.5,
  },
  agePillText: { fontSize: 12.5, fontWeight: '600', color: '#475569' },
  agePillTextActive: { color: '#1D5BD6', fontWeight: '700' },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  toggleTitle: { fontSize: 13.5, fontWeight: '700', color: '#0F172A' },
  toggleSub: { fontSize: 11.5, color: '#64748B', marginTop: 2 },
  plansRow: { flexDirection: 'row', gap: 6 },
  planChip: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE4EE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  planChipActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#1D5BD6',
    borderWidth: 1.5,
  },
  planChipText: { fontSize: 12, fontWeight: '600', color: '#475569' },
  planChipTextActive: { color: '#1D5BD6', fontWeight: '700' },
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