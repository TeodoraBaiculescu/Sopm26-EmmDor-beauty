// Configurare EmailJS — completează cu datele din contul tău:
// https://dashboard.emailjs.com/admin/account  (Public Key)
// https://dashboard.emailjs.com/admin/integration (Service ID)
// https://dashboard.emailjs.com/admin/templates   (Template ID)

export const EMAILJS_SERVICE_ID = 'service_33ed8ht';
export const EMAILJS_TEMPLATE_ID = 'template_XXXXXXX';
export const EMAILJS_PUBLIC_KEY = 'XXXXXXXXXXXXXXXXXX';

// Adresa TA (a magazinului). Clientul primește mailul la adresa din formular.
export const SHOP_EMAIL = 'deliaelenanitu6@gmail.com';

// Cât timp valorile de mai sus sunt placeholder, aplicația nu încearcă să trimită mail,
// dar comanda se finalizează normal (util pentru dezvoltare / prezentare).
export const isEmailConfigured =
    !EMAILJS_SERVICE_ID.includes('XXXX') &&
    !EMAILJS_TEMPLATE_ID.includes('XXXX') &&
    !EMAILJS_PUBLIC_KEY.includes('XXXX');
