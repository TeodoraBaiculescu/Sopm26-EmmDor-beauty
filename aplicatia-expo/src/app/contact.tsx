import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { SectionHeader } from '@/components/SectionHeader';
import { colors, fonts, radius, spacing } from '@/theme';

type FormState = {
  request: string;
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
};

const initialForm: FormState = {
  request: '',
  firstName: '',
  lastName: '',
  email: '',
  subject: '',
};

const requestOptions = [
  { value: 'Comanda mea', label: 'Comanda mea / Urmărește' },
  { value: 'Retur', label: 'Retur / Rambursare' },
  { value: 'Altele', label: 'Altele' },
];

const MAX_MESSAGE_LENGTH = 1000;

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};

  if (!form.request) {
    errors.request = 'Alege tipul solicitării.';
  }
  if (!form.firstName.trim()) {
    errors.firstName = 'Completează prenumele.';
  }
  if (!form.lastName.trim()) {
    errors.lastName = 'Completează numele.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Introdu o adresă de e-mail validă.';
  }
  if (form.subject.trim().length < 10) {
    errors.subject = 'Descrie solicitarea în cel puțin 10 caractere.';
  }

  return errors;
}

export default function ContactScreen() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = () => {
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSent(true);
    setForm(initialForm);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <SectionHeader title="Contactează-ne" />

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>RELAȚII CLIENȚI</Text>
          <Text style={styles.infoLine}>Luni – Duminică: 09:00 – 21:00</Text>
          <Pressable onPress={() => Linking.openURL('tel:+40368400900')}>
            <Text style={styles.infoLink}>📞 0368 400 900</Text>
          </Pressable>
          <Pressable onPress={() => Linking.openURL('mailto:suportclienti@emmdor.ro')}>
            <Text style={styles.infoLink}>✉️ suportclienti@emmdor.ro</Text>
          </Pressable>
          <Text style={styles.infoAddress}>
            Brașov, Cartier Coresi, Str. Zaharia Stancu Nr. 1, EmmDor Beauty Lounge
          </Text>
        </View>

        <Text style={styles.formTitle}>Ai o întrebare?</Text>

        {sent ? (
          <View style={styles.success}>
            <Ionicons name="checkmark-circle" size={26} color={colors.success} />
            <Text style={styles.successText}>
              Mulțumim! Solicitarea ta a fost trimisă. Îți răspundem în maximum 24 de ore.
            </Text>
          </View>
        ) : null}

        <Text style={styles.fieldLabel}>Solicitare *</Text>
        <View style={styles.chips}>
          {requestOptions.map((option) => {
            const active = form.request === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => setField('request', option.value)}
                style={[styles.chip, active ? styles.chipActive : null]}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
              >
                <Text style={[styles.chipText, active ? styles.chipTextActive : null]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        {errors.request ? <Text style={styles.error}>{errors.request}</Text> : null}

        <FormField
          label="Prenume *"
          value={form.firstName}
          onChangeText={(value) => setField('firstName', value)}
          error={errors.firstName}
          autoCapitalize="words"
        />
        <FormField
          label="Nume *"
          value={form.lastName}
          onChangeText={(value) => setField('lastName', value)}
          error={errors.lastName}
          autoCapitalize="words"
        />
        <FormField
          label="Email *"
          value={form.email}
          onChangeText={(value) => setField('email', value)}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FormField
          label="Subiectul solicitării *"
          value={form.subject}
          onChangeText={(value) => setField('subject', value)}
          error={errors.subject}
          placeholder="Explică solicitarea"
          multiline
          maxLength={MAX_MESSAGE_LENGTH}
        />
        <Text style={styles.charCount}>
          {MAX_MESSAGE_LENGTH - form.subject.length}/{MAX_MESSAGE_LENGTH}
        </Text>

        <Button label="Trimite solicitarea" onPress={handleSubmit} variant="gold" fullWidth />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.md,
  },
  infoCard: {
    backgroundColor: colors.black,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  infoTitle: {
    color: colors.gold,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  infoLine: {
    color: '#dddddd',
    fontSize: 12,
  },
  infoLink: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '600',
    paddingVertical: 2,
  },
  infoAddress: {
    color: '#bbbbbb',
    fontSize: 11,
    lineHeight: 16,
    marginTop: spacing.xs,
  },
  formTitle: {
    fontFamily: fonts.heading,
    fontSize: 18,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginTop: spacing.sm,
  },
  success: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.successBg,
    borderWidth: 1,
    borderColor: colors.success,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  successText: {
    flex: 1,
    color: colors.success,
    fontSize: 11.5,
    lineHeight: 17,
    fontWeight: '600',
  },
  fieldLabel: {
    color: colors.textMuted,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  chipText: {
    color: colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.gold,
  },
  error: {
    color: colors.sale,
    fontSize: 10.5,
  },
  charCount: {
    color: colors.textLight,
    fontSize: 10,
    textAlign: 'right',
    marginTop: -spacing.sm,
  },
});
