import React from 'react';
import { Linking, Pressable, StyleSheet, Text } from 'react-native';

import { InfoPage } from '@/components/InfoPage';
import { InfoBold, InfoHeading, InfoHighlight, InfoParagraph } from '@/components/Prose';
import { colors } from '@/theme';

export default function CariereScreen() {
  return (
    <InfoPage
      title="Cariere la EmmDor Beauty"
      subtitle="Alătură-te echipei noastre de profesioniști în frumusețe"
    >
      <InfoHeading>Posturi disponibile – Brașov Coresi</InfoHeading>
      <InfoParagraph>
        Ești pasionat(ă) de makeup, skincare și relația cu clienții? La EmmDor Beauty și Emma
        Carabelea Beauty Lounge căutăm mereu oameni talentați și dedicați.
      </InfoParagraph>

      <InfoHighlight title="1. Beauty Advisor / Consultant Vânzări (Full-Time)">
        Locație: Showroom Coresi Brașov | Cerințe: Experiență în retail beauty, pasiune pentru
        brandurile de lux.
      </InfoHighlight>

      <InfoHighlight title="2. Tehnician Gene & Sprâncene (Colab / Angajare)">
        Locație: Emma Carabelea Beauty Lounge Brașov | Cerințe: Specializare în laminare și vopsit
        sprâncene.
      </InfoHighlight>

      <InfoParagraph>
        Trimite-ne CV-ul tău actualizat la adresa de email:{' '}
        <Text style={styles.link} onPress={() => Linking.openURL('mailto:cariere@emmdor.ro')}>
          cariere@emmdor.ro
        </Text>{' '}
        sau contactează-ne prin <InfoBold>pagina de contact</InfoBold>.
      </InfoParagraph>

      <Pressable
        style={styles.emailButton}
        onPress={() => Linking.openURL('mailto:cariere@emmdor.ro')}
      >
        <Text style={styles.emailButtonText}>Trimite CV-ul pe e-mail</Text>
      </Pressable>
    </InfoPage>
  );
}

const styles = StyleSheet.create({
  link: {
    color: colors.gold,
    fontWeight: '700',
  },
  emailButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.black,
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  emailButtonText: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});
