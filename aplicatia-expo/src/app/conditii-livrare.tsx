import React from 'react';

import { InfoPage } from '@/components/InfoPage';
import { InfoBold, InfoBullet, InfoHeading, InfoParagraph } from '@/components/Prose';

export default function ConditiiLivrareScreen() {
  return (
    <InfoPage
      title="Condiții de livrare"
      subtitle="Tot ce trebuie să știi despre livrarea coletelor"
    >
      <InfoHeading>Livrare standard prin curier rapid</InfoHeading>
      <InfoParagraph>
        Livrarea se face prin curier rapid în 24-48 de ore lucrătoare de la confirmarea comenzii,
        oriunde în România.
      </InfoParagraph>
      <InfoBullet>
        <InfoBold>Cost transport:</InfoBold> 19,99 Lei pentru comenzi sub 200 Lei.
      </InfoBullet>
      <InfoBullet>
        <InfoBold>Transport gratuit:</InfoBold> pentru toate comenzile care depășesc valoarea de{' '}
        <InfoBold>200 Lei</InfoBold>.
      </InfoBullet>

      <InfoHeading>Click &amp; Collect</InfoHeading>
      <InfoParagraph>
        Ridică produsele preferate direct din magazinul nostru din Brașov (Coresi) în doar 2 ore de
        la plasarea comenzii online, fără costuri de transport.
      </InfoParagraph>
    </InfoPage>
  );
}
