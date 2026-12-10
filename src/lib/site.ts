export const contactEmail = 'hello@momotombo.dev';

// A mailto because Biyuyo (App Store id 6740448822) is not published yet.
export const primaryAction = {
  label: 'Avísame cuando salga',
  shortLabel: 'Avísame',
  href: `mailto:${contactEmail}?subject=${encodeURIComponent(
    'Avísenme cuando salga Biyuyo',
  )}&body=${encodeURIComponent('Hola, quiero bajar Biyuyo en mi iPhone cuando esté en el App Store.')}`,
};
