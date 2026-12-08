/**
 * NENIFIX GROUP — design tokens.
 *
 * Resend design system (DESIGN.md): pure black canvas, off-white ink, hairline
 * borders instead of shadows, one white CTA per viewport, warm accent used only
 * for marks and glows. Source: ~/.config/opencode/awesome-design-md/design-md/resend/DESIGN.md
 *
 * Token names are kept from the original Apple-flavoured build so markup does not
 * have to be rewritten; the values below are the Resend equivalents of each role.
 *
 * Type: Domaine Display -> Instrument Serif, ABC Favorit -> Geist, Inter -> Geist,
 * Geist Mono -> Geist Mono (all open source, loaded from Google Fonts).
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.html'],
  theme: {
    extend: {
      colors: {
        // Canvas + surfaces
        'apple-white': '#fcfdff', // ink: off-white text / the white CTA
        'apple-gray': '#0a0a0c', // surface-card: lifted bands, cards, form shell
        'apple-black': '#000000', // canvas: true black, never near-black
        'apple-ink': '#fcfdff', // primary text on the dark canvas
        'apple-muted': '#a1a4a5', // mute: supporting copy, inactive labels
        'apple-border': 'rgba(255,255,255,0.14)', // hairline-strong
        'apple-blue': '#3b9eff', // link / focus accent
        'apple-blue-hover': '#f1f7fe', // surface-light: pressed state of the white CTA
        'apple-dark-card': '#0a0a0c', // surface-card
        'apple-dark-border': 'rgba(255,255,255,0.14)', // hairline-strong
        'nenifix-magenta': '#C5A46D', // brand mark, tuned to the artwork's foil gold
        champagne: '#C5A46D', // single warm accent
        // Resend-native roles
        primary: '#fcfdff', // button-primary background
        'primary-on': '#000000', // label on button-primary
        'surface-card': '#0a0a0c',
        'surface-elevated': '#101012',
        'surface-deep': '#06060a',
        hairline: 'rgba(255,255,255,0.06)',
        'hairline-strong': 'rgba(255,255,255,0.14)',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['Geist', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        label: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // display-xxl / display-xl: line-height 1.0, negative tracking, weight 400
        hero: ['88px', { lineHeight: '1.0', letterSpacing: '-0.01em', fontWeight: '400' }],
        'hero-mobile': ['44px', { lineHeight: '1.0', letterSpacing: '-0.01em', fontWeight: '400' }],
        section: ['56px', { lineHeight: '1.05', letterSpacing: '-0.015em', fontWeight: '400' }],
        'section-mobile': ['34px', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '400' }],
        'card-title': ['28px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '400' }],
        'card-title-mobile': ['24px', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '400' }],
        subhead: ['20px', { lineHeight: '1.45', letterSpacing: '-0.005em', fontWeight: '400' }],
        'body-lg': ['18px', { lineHeight: '1.55', letterSpacing: '-0.005em', fontWeight: '400' }],
        'body-sm': ['15px', { lineHeight: '1.5', letterSpacing: '-0.005em', fontWeight: '400' }],
        micro: ['12px', { lineHeight: '1.4', letterSpacing: '0.08em', fontWeight: '500' }],
      },
      maxWidth: {
        shell: '1200px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
