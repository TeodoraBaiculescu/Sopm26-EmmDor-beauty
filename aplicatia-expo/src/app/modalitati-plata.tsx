import React from 'react';

import { InfoPage } from '@/components/InfoPage';
import { InfoHeading, InfoParagraph } from '@/components/Prose';

export default function ModalitatiPlataScreen() {
  return (
    <InfoPage
      title="Modalități de plată acceptate"
      subtitle="Plăți sigure și rapide pentru cumpărăturile tale"
    >
      <InfoHeading>1. Plata online cu cardul (Visa, Mastercard, Maestro)</InfoHeading>
      <InfoParagraph>
        Tranzacțiile sunt procesate prin sistem securizat de plată online. Datele cardului tău sunt
        criptate complet și nu sunt stocate pe serverele noastre.
      </InfoParagraph>

      <InfoHeading>2. Plata ramburs la livrare</InfoHeading>
      <InfoParagraph>
        Poți achita contravaloarea comenzii în numerar, direct curierului în momentul în care
        coletul este livrat la adresa ta.
      </InfoParagraph>

      <InfoHeading>3. Click &amp; Collect (plată în magazin)</InfoHeading>
      <InfoParagraph>
        Dacă alegi ridicarea din magazinul nostru din Brașov (Coresi), poți achita direct la
        recepție cu cardul sau numerar.
      </InfoParagraph>
    </InfoPage>
  );
}
