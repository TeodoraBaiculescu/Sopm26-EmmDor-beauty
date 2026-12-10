import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { InfoPage } from '@/components/InfoPage';
import { InfoBold, InfoBullet, InfoHeading, InfoParagraph } from '@/components/Prose';
import { colors } from '@/theme';

export default function PoliticaReturScreen() {
  return (
    <InfoPage title="Politica de retur" subtitle="Garanția returnării produselor în 14 zile">
      <InfoParagraph>
        La EmmDor Beauty îți dorim să fii pe deplin mulțumită de produsele achiziționate. Dacă
        dorești să returnezi un produs, ai la dispoziție <InfoBold>14 zile calendaristice</InfoBold>{' '}
        de la primirea coletului.
      </InfoParagraph>

      <InfoHeading>Condiții de retur</InfoHeading>
      <InfoBullet>
        Produsele trebuie să fie sigilate, în ambalajul original și să nu prezinte urme de
        utilizare (din motive de igienă specifice produselor de cosmetică și makeup).
      </InfoBullet>
      <InfoBullet>Să fie însoțite de factura fiscală primită la livrare.</InfoBullet>

      <InfoHeading>Cum procedez?</InfoHeading>
      <InfoParagraph>
        Completează formularul de pe pagina noastră de{' '}
        <Text style={styles.link} onPress={() => router.push('/contact')}>
          Contact
        </Text>{' '}
        selectând opțiunea „Comanda mea / Anulare sau rambursare”, iar echipa noastră va trimite
        curierul să ridice coletul de retur.
      </InfoParagraph>
    </InfoPage>
  );
}

const styles = StyleSheet.create({
  link: {
    color: colors.gold,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
