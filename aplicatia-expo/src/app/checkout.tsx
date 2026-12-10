import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { FormField } from '@/components/FormField';
import { OptionRow } from '@/components/OptionRow';
import { useStore } from '@/store/store';
import { colors, fonts, radius, spacing } from '@/theme';
import { formatPrice } from '@/utils/format';

type FormState = {
  name: string;
  email: string;
  phoneCountry: string;
  phone: string;
  county: string;
  city: string;
  address: string;
  accountType: 'guest' | 'register';
  password: string;
  payment: 'cash_on_delivery' | 'card';
};

const initialForm: FormState = {
  name: '',
  email: '',
  phoneCountry: '+40',
  phone: '',
  county: '',
  city: '',
  address: '',
  accountType: 'guest',
  password: '',
  payment: 'cash_on_delivery',
};

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};

  if (form.name.trim().length < 3) {
    errors.name = 'Introdu numele și prenumele (minimum 3 caractere).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Introdu o adresă de e-mail validă.';
  }
  if (!/^[0-9]{9,10}$/.test(form.phone.replace(/\s/g, ''))) {
    errors.phone = 'Numărul de telefon trebuie să conțină 9 sau 10 cifre.';
  }
  if (!form.county.trim()) {
    errors.county = 'Completează județul.';
  }
  if (!form.city.trim()) {
    errors.city = 'Completează localitatea.';
  }
  if (form.address.trim().length < 5) {
    errors.address = 'Completează adresa completă.';
  }
  if (form.accountType === 'register' && form.password.length < 8) {
    errors.password = 'Parola trebuie să aibă cel puțin 8 caractere.';
  }

  return errors;
}

export default function CheckoutScreen() {
  const { cartItems, placeOrder } = useStore();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = cartItems.reduce((sum, line) => sum + line.product.price * line.qty, 0);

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
    placeOrder();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <ScrollView contentContainerStyle={styles.success}>
        <Ionicons name="checkmark-circle" size={62} color={colors.gold} />
        <Text style={styles.successTitle}>Comanda a fost plasată!</Text>
        <Text style={styles.successText}>
          Mulțumim, {form.name.split(' ')[0]}! Vei primi un e-mail de confirmare la {form.email}.
        </Text>
        <Text style={styles.successText}>
          Plata aleasă:{' '}
          <Text style={styles.successStrong}>
            {form.payment === 'cash_on_delivery' ? 'Ramburs la livrare' : 'Card online'}
          </Text>
        </Text>
        <Button
          label="Continuă cumpărăturile"
          onPress={() => router.push('/produse')}
          variant="gold"
          style={styles.successButton}
        />
      </ScrollView>
    );
  }

  if (cartItems.length === 0) {
    return (
      <ScrollView contentContainerStyle={styles.emptyWrap}>
        <EmptyState
          icon="bag-outline"
          title="Nu poți finaliza o comandă fără produse"
          message="Coșul tău este gol. Adaugă produse și revino la checkout."
          actionLabel="Vezi produsele"
          onAction={() => router.push('/produse')}
        />
      </ScrollView>
    );
  }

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
        <Text style={styles.heading}>EmmDor Beauty</Text>
        <Text style={styles.subheading}>Finalizează comanda ta</Text>

        <SectionTitle>Date de contact</SectionTitle>
        <FormField
          label="Nume și prenume *"
          value={form.name}
          onChangeText={(value) => setField('name', value)}
          error={errors.name}
          autoCapitalize="words"
          autoComplete="name"
        />
        <FormField
          label="Adresă de e-mail *"
          value={form.email}
          onChangeText={(value) => setField('email', value)}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <Text style={styles.fieldLabel}>Țara și prefixul telefonic *</Text>
        <View style={styles.optionsRow}>
          <View style={styles.optionHalf}>
            <OptionRow
              label="România (+40)"
              selected={form.phoneCountry === '+40'}
              onPress={() => setField('phoneCountry', '+40')}
            />
          </View>
          <View style={styles.optionHalf}>
            <OptionRow
              label="Regatul Unit (+44)"
              selected={form.phoneCountry === '+44'}
              onPress={() => setField('phoneCountry', '+44')}
            />
          </View>
        </View>

        <FormField
          label="Număr de telefon *"
          value={form.phone}
          onChangeText={(value) => setField('phone', value)}
          error={errors.phone}
          keyboardType="phone-pad"
          placeholder="Ex.: 712345678"
          autoComplete="tel"
        />

        <SectionTitle>Adresă de livrare</SectionTitle>
        <FormField
          label="Județ *"
          value={form.county}
          onChangeText={(value) => setField('county', value)}
          error={errors.county}
          autoCapitalize="words"
        />
        <FormField
          label="Localitate *"
          value={form.city}
          onChangeText={(value) => setField('city', value)}
          error={errors.city}
          autoCapitalize="words"
        />
        <FormField
          label="Stradă, număr, bloc, apartament *"
          value={form.address}
          onChangeText={(value) => setField('address', value)}
          error={errors.address}
          multiline
        />

        <SectionTitle>Cont client</SectionTitle>
        <OptionRow
          label="Comandă fără cont"
          selected={form.accountType === 'guest'}
          onPress={() => setField('accountType', 'guest')}
        />
        <OptionRow
          label="Doresc să îmi creez un cont"
          selected={form.accountType === 'register'}
          onPress={() => setField('accountType', 'register')}
        />
        {form.accountType === 'register' ? (
          <FormField
            label="Parolă pentru cont *"
            value={form.password}
            onChangeText={(value) => setField('password', value)}
            error={errors.password}
            secureTextEntry
            autoCapitalize="none"
          />
        ) : null}

        <SectionTitle>Metoda de plată</SectionTitle>
        <OptionRow
          label="Ramburs, la livrare"
          selected={form.payment === 'cash_on_delivery'}
          onPress={() => setField('payment', 'cash_on_delivery')}
        />
        <OptionRow
          label="Card online"
          selected={form.payment === 'card'}
          onPress={() => setField('payment', 'card')}
        />

        <SectionTitle>Comanda ta</SectionTitle>
        <View style={styles.orderSummary}>
          {cartItems.map((line) => (
            <View key={line.lineId} style={styles.orderLine}>
              <Text style={styles.orderLineText} numberOfLines={2}>
                {line.product.name}
                {line.shade ? ` (${line.shade})` : ''} × {line.qty}
              </Text>
              <Text style={styles.orderLinePrice}>
                {formatPrice(line.product.price * line.qty)}
              </Text>
            </View>
          ))}
          <View style={styles.summaryDivider} />
          <View style={styles.orderLine}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
          {total >= 200 ? <Text style={styles.freeShipping}>Transport gratuit inclus ✓</Text> : null}
        </View>

        <Button label="Trimite comanda" onPress={handleSubmit} variant="gold" fullWidth />
        <Button
          label="Înapoi la coș"
          onPress={() => router.back()}
          variant="outline"
          fullWidth
          style={styles.backButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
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
  heading: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.text,
    fontWeight: '700',
    letterSpacing: 1,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  subheading: {
    color: colors.textMuted,
    fontSize: 12.5,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.text,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: spacing.md,
    paddingBottom: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.gold,
    alignSelf: 'flex-start',
  },
  fieldLabel: {
    color: colors.textMuted,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  optionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  optionHalf: {
    flex: 1,
  },
  orderSummary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  orderLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  orderLineText: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 11.5,
    lineHeight: 16,
  },
  orderLinePrice: {
    color: colors.text,
    fontSize: 11.5,
    fontWeight: '600',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.border,
  },
  totalLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  totalValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  freeShipping: {
    color: colors.success,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'right',
  },
  backButton: {
    marginTop: spacing.xs,
  },
  success: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  successTitle: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
    textAlign: 'center',
    fontWeight: '700',
  },
  successText: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  successStrong: {
    color: colors.text,
    fontWeight: '700',
  },
  successButton: {
    marginTop: spacing.md,
  },
  emptyWrap: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
