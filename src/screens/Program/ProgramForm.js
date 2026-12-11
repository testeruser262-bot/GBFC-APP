import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  ChevronUp,
  ChevronDown,
  Check,
  Upload,
} from 'lucide-react-native';

import AppHeader from '../../components/AppHeader';

const NAVY = '#0F172A';
const BLUE = '#1D5BD6';
const BORDER = '#DCE4EE';
const TEXT_MUTED = '#64748B';
const BG_PAGE = '#F4F7F9';

const DEFAULT_SPORTS = [
  { sportId: 1, sportName: 'Soccer' },
  { sportId: 2, sportName: 'Basketball' },
  { sportId: 3, sportName: 'Volleyball' },
  { sportId: 4, sportName: 'Baseball' },
  { sportId: 5, sportName: 'Football' },
  { sportId: 6, sportName: 'Tennis' },
];

export default function ProgramForm({
  mode = 'create', // 'create' | 'edit'
  initialData = null,
  sports = DEFAULT_SPORTS,
  navigation,
  onSubmit,
}) {
  const isEdit = mode === 'edit';

  const [activeSection, setActiveSection] = useState(isEdit ? 1 : 1);
  const [sportPickerOpen, setSportPickerOpen] = useState(false);

  // Form fields matching tb_club_event
  const [name, setName] = useState(initialData?.name || '');
  const [category, setCategory] = useState(initialData?.category || 'Club');
  const [sportId, setSportId] = useState(initialData?.sportId || '');
  const [sportName, setSportName] = useState(initialData?.sportName || '');
  const [gender, setGender] = useState(initialData?.gender || 'Coed');
  const [location, setLocation] = useState(initialData?.location || '');

  const [startDate, setStartDate] = useState(initialData?.startDate || '');
  const [endDate, setEndDate] = useState(initialData?.endDate || '');
  const [startAge, setStartAge] = useState(
    initialData?.startAge ? String(initialData.startAge) : ''
  );
  const [endAge, setEndAge] = useState(
    initialData?.endAge ? String(initialData.endAge) : ''
  );

  const [amount, setAmount] = useState(
    initialData?.amount != null ? String(initialData.amount) : ''
  );
  const [depositAmount, setDepositAmount] = useState(
    initialData?.depositAmount != null ? String(initialData.depositAmount) : ''
  );
  const [payLater, setPayLater] = useState(Boolean(initialData?.payLater));

  const [description, setDescription] = useState(
    initialData?.description || ''
  );
  const [imageName, setImageName] = useState(initialData?.image || '');

  // Completion flags for each section
  const isDetailsDone = Boolean(
    name.trim() && category && sportId && gender && location.trim()
  );
  const isScheduleDone = Boolean(
    startDate.trim() && endDate.trim() && startAge.trim() && endAge.trim()
  );
  const isPricingDone = Boolean(amount.trim());
  const isMediaDone = Boolean(description.trim() || imageName);

  const completedCount = [
    isDetailsDone,
    isScheduleDone,
    isPricingDone,
    isMediaDone,
  ].filter(Boolean).length;

  const progressPercent = Math.max(8, (completedCount / 4) * 100);

  const toggleSection = (sectionId) => {
    setActiveSection((prev) => (prev === sectionId ? null : sectionId));
  };

  const handlePickImage = () => {
    // Wire react-native-image-picker here later
    setImageName('program-cover.jpg');
    Alert.alert('Image Selected', 'program-cover.jpg attached.');
  };

  const handleSave = () => {
    if (!isDetailsDone) {
      setActiveSection(1);
      Alert.alert(
        'Missing Details',
        'Please complete Program Name, Category, Sport, Gender, and Location.'
      );
      return;
    }
    if (!isScheduleDone) {
      setActiveSection(2);
      Alert.alert(
        'Missing Schedule',
        'Please enter Start Date, End Date, Start Age, and End Age.'
      );
      return;
    }

    const payload = {
      event_name: name.trim(),
      category,
      sportId,
      sportName,
      gender,
      location: location.trim(),
      start_date: startDate.trim(),
      end_date: endDate.trim(),
      startAge: startAge.trim(),
      endAge: endAge.trim(),
      amount: amount ? Number(amount) : 0,
      deposit_amount: depositAmount ? Number(depositAmount) : 0,
      payLater: payLater ? '1' : '0',
      description: description.trim(),
      image: imageName,
    };

    if (onSubmit) {
      onSubmit(payload);
    } else {
      Alert.alert(
        isEdit ? 'Program Updated' : 'Program Created',
        `${payload.event_name} saved successfully.`
      );
      navigation?.goBack?.();
    }
  };

  const renderSectionRight = (sectionId, isDone, isOptional = false) => {
    const isOpen = activeSection === sectionId;
    if (isOpen) {
      return <ChevronUp size={17} color={BLUE} strokeWidth={2.4} />;
    }
    if (isDone) {
      return (
        <View style={styles.doneBadge}>
          <Check size={13} color="#FFFFFF" strokeWidth={2.8} />
        </View>
      );
    }
    if (isOptional) {
      return (
        <View style={styles.optionalPill}>
          <Text style={styles.optionalText}>Optional</Text>
        </View>
      );
    }
    return <ChevronDown size={17} color={TEXT_MUTED} strokeWidth={2.2} />;
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        title={isEdit ? 'Edit Program' : 'Add Program'}
        heading={isEdit ? 'Edit Program' : 'Add Program'}
        subtitle={
          isEdit ? 'Update club or camp program' : 'Create club or camp program'
        }
        navigation={navigation}
        showBack
        showGreeting={false}
      />

      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Progress Header */}
          <View style={styles.progressRow}>
            <Text style={styles.progressText}>
              <Text style={styles.progressBold}>{completedCount} of 4</Text>{' '}
              sections done
            </Text>
            <View style={styles.progressTrack}>
              <View
                style={[styles.progressFill, { width: `${progressPercent}%` }]}
              />
            </View>
          </View>

          {/* =========================================
              1. PROGRAM DETAILS
          ========================================= */}
          <View
            style={[
              styles.accCard,
              activeSection === 1 && styles.accCardActive,
            ]}
          >
            <TouchableOpacity
              style={styles.accHeader}
              onPress={() => toggleSection(1)}
              activeOpacity={0.75}
            >
              <View style={styles.accHeaderText}>
                <Text style={styles.accTitle}>1. Program details</Text>
                {activeSection !== 1 && (
                  <Text style={styles.accSummary} numberOfLines={2}>
                    {isDetailsDone
                      ? `${name} · ${category} · ${sportName} · ${gender}`
                      : 'Name, category, sport, gender & location'}
                  </Text>
                )}
              </View>
              {renderSectionRight(1, isDetailsDone)}
            </TouchableOpacity>

            {activeSection === 1 && (
              <View style={styles.accBody}>
                <Text style={styles.fieldLabel}>PROGRAM NAME *</Text>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g. Winter Youth Soccer 2026"
                  placeholderTextColor="#94A3B8"
                />

                <View style={styles.gridRow}>
                  <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>CATEGORY *</Text>
                    <View style={styles.segmentBox}>
                      {['Club', 'Camp'].map((cat) => {
                        const selected = category === cat;
                        return (
                          <TouchableOpacity
                            key={cat}
                            style={[
                              styles.segmentBtn,
                              selected && styles.segmentBtnOn,
                            ]}
                            onPress={() => setCategory(cat)}
                            activeOpacity={0.8}
                          >
                            <Text
                              style={[
                                styles.segmentText,
                                selected && styles.segmentTextOn,
                              ]}
                            >
                              {cat}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>

                  <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>SPORT *</Text>
                    <TouchableOpacity
                      style={styles.selectInput}
                      onPress={() => setSportPickerOpen(true)}
                      activeOpacity={0.75}
                    >
                      <Text
                        style={[
                          styles.selectText,
                          !sportName && styles.placeholderText,
                        ]}
                        numberOfLines={1}
                      >
                        {sportName || 'Select'}
                      </Text>
                      <ChevronDown size={15} color={TEXT_MUTED} />
                    </TouchableOpacity>
                  </View>
                </View>

                <Text style={styles.fieldLabel}>GENDER *</Text>
                <View style={styles.genderRow}>
                  {['Male', 'Female', 'Coed'].map((g) => {
                    const selected = gender === g;
                    return (
                      <TouchableOpacity
                        key={g}
                        style={[
                          styles.genderBtn,
                          selected && styles.genderBtnOn,
                        ]}
                        onPress={() => setGender(g)}
                        activeOpacity={0.8}
                      >
                        <Text
                          style={[
                            styles.genderText,
                            selected && styles.genderTextOn,
                          ]}
                        >
                          {g}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <Text style={styles.fieldLabel}>LOCATION *</Text>
                <TextInput
                  style={[styles.input, { marginBottom: 0 }]}
                  value={location}
                  onChangeText={setLocation}
                  placeholder="e.g. GBSC Sports Dome"
                  placeholderTextColor="#94A3B8"
                />
              </View>
            )}
          </View>

          {/* =========================================
              2. SCHEDULE & AGE GROUP
          ========================================= */}
          <View
            style={[
              styles.accCard,
              activeSection === 2 && styles.accCardActive,
            ]}
          >
            <TouchableOpacity
              style={styles.accHeader}
              onPress={() => toggleSection(2)}
              activeOpacity={0.75}
            >
              <View style={styles.accHeaderText}>
                <Text style={styles.accTitle}>2. Schedule & age group</Text>
                {activeSection !== 2 && (
                  <Text style={styles.accSummary} numberOfLines={1}>
                    {isScheduleDone
                      ? `${startDate} – ${endDate} · Age ${startAge}–${endAge}`
                      : 'Start/end dates and eligible age range'}
                  </Text>
                )}
              </View>
              {renderSectionRight(2, isScheduleDone)}
            </TouchableOpacity>

            {activeSection === 2 && (
              <View style={styles.accBody}>
                <View style={styles.gridRow}>
                  <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>START DATE *</Text>
                    <TextInput
                      style={styles.input}
                      value={startDate}
                      onChangeText={setStartDate}
                      placeholder="YYYY-MM-DD"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>

                  <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>END DATE *</Text>
                    <TextInput
                      style={styles.input}
                      value={endDate}
                      onChangeText={setEndDate}
                      placeholder="YYYY-MM-DD"
                      placeholderTextColor="#94A3B8"
                    />
                  </View>
                </View>

                <View style={styles.gridRow}>
                  <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>START AGE *</Text>
                    <TextInput
                      style={[styles.input, { marginBottom: 0 }]}
                      value={startAge}
                      onChangeText={setStartAge}
                      placeholder="e.g. 8"
                      placeholderTextColor="#94A3B8"
                      keyboardType="number-pad"
                    />
                  </View>

                  <View style={styles.gridCol}>
                    <Text style={styles.fieldLabel}>END AGE *</Text>
                    <TextInput
                      style={[styles.input, { marginBottom: 0 }]}
                      value={endAge}
                      onChangeText={setEndAge}
                      placeholder="e.g. 14"
                      placeholderTextColor="#94A3B8"
                      keyboardType="number-pad"
                    />
                  </View>
                </View>
              </View>
            )}
          </View>

          {/* =========================================
              3. PRICING
          ========================================= */}
          <View
            style={[
              styles.accCard,
              activeSection === 3 && styles.accCardActive,
            ]}
          >
            <TouchableOpacity
              style={styles.accHeader}
              onPress={() => toggleSection(3)}
              activeOpacity={0.75}
            >
              <View style={styles.accHeaderText}>
                <Text style={styles.accTitle}>3. Pricing</Text>
                {activeSection !== 3 && (
                  <Text style={styles.accSummary} numberOfLines={1}>
                    {isPricingDone
                      ? `$${amount} fee · $${depositAmount || 0} deposit · ${
                          payLater ? 'Pay Later on' : 'Pay in full'
                        }`
                      : 'Program fee, deposit & pay later'}
                  </Text>
                )}
              </View>
              {renderSectionRight(3, isPricingDone)}
            </TouchableOpacity>

            {activeSection === 3 && (
              <View style={styles.accBody}>
                <Text style={styles.fieldLabel}>AMOUNT ($)</Text>
                <View style={styles.currencyInput}>
                  <Text style={styles.currencyPrefix}>$</Text>
                  <TextInput
                    style={styles.currencyField}
                    value={amount}
                    onChangeText={setAmount}
                    placeholder="150"
                    placeholderTextColor="#94A3B8"
                    keyboardType="numeric"
                  />
                </View>

                <Text style={styles.fieldLabel}>DEPOSIT AMOUNT ($)</Text>
                <View style={styles.currencyInput}>
                  <Text style={styles.currencyPrefix}>$</Text>
                  <TextInput
                    style={styles.currencyField}
                    value={depositAmount}
                    onChangeText={setDepositAmount}
                    placeholder="50"
                    placeholderTextColor="#94A3B8"
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.switchRow}>
                  <View style={styles.switchTextCol}>
                    <Text style={styles.switchTitle}>Enable Pay Later</Text>
                    <Text style={styles.switchSub}>
                      Allow deferred fee settlement
                    </Text>
                  </View>
                  <Switch
                    value={payLater}
                    onValueChange={setPayLater}
                    trackColor={{ false: '#CBD5E1', true: BLUE }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              </View>
            )}
          </View>

          {/* =========================================
              4. DESCRIPTION & IMAGE (OPTIONAL)
          ========================================= */}
          <View
            style={[
              styles.accCard,
              activeSection === 4 && styles.accCardActive,
            ]}
          >
            <TouchableOpacity
              style={styles.accHeader}
              onPress={() => toggleSection(4)}
              activeOpacity={0.75}
            >
              <View style={styles.accHeaderText}>
                <Text style={styles.accTitle}>4. Description & image</Text>
                {activeSection !== 4 && (
                  <Text style={styles.accSummary} numberOfLines={1}>
                    {isMediaDone
                      ? imageName || 'Description added'
                      : 'Add a description and photo'}
                  </Text>
                )}
              </View>
              {renderSectionRight(4, isMediaDone,)}
            </TouchableOpacity>

            {activeSection === 4 && (
              <View style={styles.accBody}>
                <Text style={styles.fieldLabel}>DESCRIPTION</Text>
                <TextInput
                  style={styles.textArea}
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Enter program description or notes..."
                  placeholderTextColor="#94A3B8"
                  multiline
                  textAlignVertical="top"
                />

                <Text style={styles.fieldLabel}>PROGRAM IMAGE</Text>
                <TouchableOpacity
                  style={styles.uploadBox}
                  onPress={handlePickImage}
                  activeOpacity={0.75}
                >
                  <View style={styles.uploadIconCircle}>
                    <Upload size={17} color={BLUE} strokeWidth={2.2} />
                  </View>
                  <Text style={styles.uploadTitle}>
                    {imageName ? imageName : 'Tap to upload image'}
                  </Text>
                  <Text style={styles.uploadSub}>JPG or PNG</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Sticky Bottom Save Button */}
        <View style={styles.footerBar}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <Text style={styles.saveButtonText}>
              {isEdit ? 'Update Program' : 'Save Program'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Sport Picker Modal */}
      <Modal
        visible={sportPickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setSportPickerOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setSportPickerOpen(false)}
        >
          <View style={styles.pickerCard}>
            <Text style={styles.pickerTitle}>Select Sport</Text>
            {sports.map((s) => {
              const selected = s.sportId === sportId;
              return (
                <TouchableOpacity
                  key={s.sportId}
                  style={[
                    styles.pickerRow,
                    selected && styles.pickerRowSelected,
                  ]}
                  onPress={() => {
                    setSportId(s.sportId);
                    setSportName(s.sportName);
                    setSportPickerOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.pickerRowText,
                      selected && styles.pickerRowTextSelected,
                    ]}
                  >
                    {s.sportName}
                  </Text>
                  {selected && <Check size={16} color={BLUE} strokeWidth={2.5} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: BG_PAGE },
  flex1: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 24,
  },

  // Progress Header
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 12.5,
    color: '#475569',
    fontWeight: '500',
  },
  progressBold: {
    fontWeight: '800',
    color: NAVY,
  },
  progressTrack: {
    width: 112,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: BLUE,
    borderRadius: 3,
  },

  // Accordion Cards
  accCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
    overflow: 'hidden',
  },
  accCardActive: {
    borderWidth: 1.5,
    borderColor: BLUE,
    elevation: 2,
    shadowColor: BLUE,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  accHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 14,
    gap: 10,
  },
  accHeaderText: {
    flex: 1,
  },
  accTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: NAVY,
  },
  accSummary: {
    fontSize: 12,
    color: TEXT_MUTED,
    marginTop: 2,
    lineHeight: 16,
  },
  accBody: {
    paddingHorizontal: 15,
    paddingBottom: 15,
  },

  doneBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#16A34A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionalPill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  optionalText: {
    fontSize: 11,
    fontWeight: '700',
    color: TEXT_MUTED,
  },

  // Inputs
  fieldLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: TEXT_MUTED,
    letterSpacing: 0.4,
    marginBottom: 5,
  },
  input: {
    height: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 12,
    fontSize: 13.5,
    color: NAVY,
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  selectInput: {
    height: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  selectText: {
    fontSize: 13.5,
    color: NAVY,
    fontWeight: '500',
    flex: 1,
  },
  placeholderText: {
    color: '#94A3B8',
  },

  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  gridCol: {
    flex: 1,
  },

  segmentBox: {
    height: 44,
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 11,
    padding: 4,
    gap: 4,
    marginBottom: 12,
  },
  segmentBtn: {
    flex: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnOn: {
    backgroundColor: BLUE,
  },
  segmentText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: TEXT_MUTED,
  },
  segmentTextOn: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  genderRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  genderBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderBtnOn: {
    backgroundColor: BLUE,
    borderColor: BLUE,
  },
  genderText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: TEXT_MUTED,
  },
  genderTextOn: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // Currency Inputs & Pay Later Switch
  currencyInput: {
    height: 46,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  currencyPrefix: {
    fontSize: 14.5,
    fontWeight: '700',
    color: NAVY,
  },
  currencyField: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '700',
    color: NAVY,
    padding: 0,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
  },
  switchTextCol: {
    flex: 1,
    paddingRight: 10,
  },
  switchTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: NAVY,
  },
  switchSub: {
    fontSize: 11.5,
    color: TEXT_MUTED,
    marginTop: 2,
  },

  // Description & Upload
  textArea: {
    minHeight: 88,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 12,
    fontSize: 13.5,
    color: NAVY,
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  uploadBox: {
    borderRadius: 12,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#93C5FD',
    backgroundColor: '#F8FAFC',
    paddingVertical: 16,
    alignItems: 'center',
  },
  uploadIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  uploadTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: BLUE,
  },
  uploadSub: {
    fontSize: 11,
    color: TEXT_MUTED,
    marginTop: 2,
  },

  // Sticky Footer
  footerBar: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 26 : 16,
    backgroundColor: BG_PAGE,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  saveButton: {
    height: 50,
    borderRadius: 14,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: BLUE,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  // Sport Picker Modal
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  pickerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
  },
  pickerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: NAVY,
    marginBottom: 10,
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  pickerRowSelected: {
    backgroundColor: '#EFF6FF',
  },
  pickerRowText: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
  },
  pickerRowTextSelected: {
    color: BLUE,
    fontWeight: '700',
  },
});