/* Company links used across the site.
   Leave a value empty ('') and its icon/link stays hidden. */
export const site = {
  whatsapp: '212606941174',
  phone: '+212710891662',
  crmUrl: 'https://crm.mehans.space/login',
  social: {
    instagram: '',
    linkedin: '',
    facebook: '',
  },
  privacyUrl: '',
  termsUrl: '',
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
