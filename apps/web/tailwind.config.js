/**
 * Colors read the CSS custom properties in src/index.css. `color-mix` keeps the
 * opacity modifier working (`bg-brand/10`) for any color format, OKLCH included.
 */
const token = (name) => `color-mix(in oklab, var(${name}) calc(<alpha-value> * 100%), transparent)`

/** Optical tracking per size; `--tracking-scale` is 0 for Arabic. */
const tracking = (em) => `calc(${em}em * var(--tracking-scale, 1))`
const leading = (ratio) => `calc(${ratio} * var(--leading-scale, 1))`

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    fontSize: {
      '2xs': ['0.6875rem', { lineHeight: leading(1.45), letterSpacing: tracking(0.01) }],
      xs: ['0.75rem', { lineHeight: leading(1.4), letterSpacing: tracking(0.005) }],
      sm: ['0.875rem', { lineHeight: leading(1.43), letterSpacing: tracking(-0.006) }],
      base: ['1rem', { lineHeight: leading(1.5), letterSpacing: tracking(-0.011) }],
      lg: ['1.125rem', { lineHeight: leading(1.45), letterSpacing: tracking(-0.014) }],
      xl: ['1.25rem', { lineHeight: leading(1.4), letterSpacing: tracking(-0.017) }],
      '2xl': ['1.5rem', { lineHeight: leading(1.3), letterSpacing: tracking(-0.02) }],
      '3xl': ['1.875rem', { lineHeight: leading(1.2), letterSpacing: tracking(-0.022) }],
      '4xl': ['2.25rem', { lineHeight: leading(1.15), letterSpacing: tracking(-0.025) }],
      '5xl': ['3rem', { lineHeight: leading(1.1), letterSpacing: tracking(-0.028) }],
      '6xl': ['3.75rem', { lineHeight: '1', letterSpacing: tracking(-0.03) }],
    },
    letterSpacing: {
      tighter: tracking(-0.04),
      tight: tracking(-0.02),
      normal: '0',
      wide: tracking(0.02),
      wider: tracking(0.04),
      widest: tracking(0.08),
    },
    // Geist is variable: the hierarchy runs 400 / 500 / 580, with heavier steps kept soft.
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '580',
      bold: '640',
      extrabold: '680',
      black: '700',
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      maxWidth: {
        content: 'var(--content-max)',
        'content-wide': 'var(--content-max-wide)',
        'content-focused': 'var(--content-max-focused)',
        'dialog-sm': 'var(--dialog-sm)',
        'dialog-md': 'var(--dialog-md)',
        'dialog-lg': 'var(--dialog-lg)',
        'dialog-xl': 'var(--dialog-xl)',
        'dialog-wide': 'var(--dialog-wide)',
      },
      screens: {
        xs: '375px',
      },
      colors: {
        border: token('--border'),
        input: token('--input'),
        control: token('--control-border'),
        ring: token('--ring'),
        background: token('--background'),
        foreground: token('--foreground'),
        primary: {
          DEFAULT: token('--primary'),
          foreground: token('--primary-foreground'),
        },
        secondary: {
          DEFAULT: token('--secondary'),
          foreground: token('--secondary-foreground'),
        },
        destructive: {
          DEFAULT: token('--destructive'),
          foreground: token('--destructive-foreground'),
        },
        muted: {
          DEFAULT: token('--muted'),
          foreground: token('--muted-foreground'),
        },
        accent: {
          DEFAULT: token('--accent'),
          foreground: token('--accent-foreground'),
        },
        popover: {
          DEFAULT: token('--popover'),
          foreground: token('--popover-foreground'),
        },
        card: {
          DEFAULT: token('--card'),
          foreground: token('--card-foreground'),
        },
        brand: {
          DEFAULT: token('--brand'),
          mid: token('--brand-mid'),
          light: token('--brand-light'),
          pale: token('--brand-pale'),
          ultra: token('--brand-ultra'),
          action: token('--brand-action'),
          solid: token('--brand-solid'),
          'solid-hover': token('--brand-solid-hover'),
        },
        'on-brand': token('--on-brand'),
        mint: {
          DEFAULT: token('--mint'),
          solid: token('--mint-solid'),
          dark: token('--mint-dark'),
          mid: token('--mint-mid'),
          light: token('--mint-light'),
          pale: token('--mint-pale'),
        },
        // Merged into Tailwind's amber/red palettes, so amber-500 etc. still exist.
        amber: {
          DEFAULT: token('--amber'),
          solid: token('--amber-solid'),
          mid: token('--amber-mid'),
          pale: token('--amber-pale'),
        },
        red: {
          DEFAULT: token('--red'),
          solid: token('--red-solid'),
          mid: token('--red-mid'),
          pale: token('--red-pale'),
        },
        info: {
          DEFAULT: token('--info'),
          mid: token('--info-mid'),
          pale: token('--info-pale'),
        },
        canvas: token('--bg'),
        surface: {
          DEFAULT: token('--surface'),
          mid: token('--surface-mid'),
          muted: token('--surface-muted'),
        },
        subtle: token('--app-bg-subtle'),
        line: {
          DEFAULT: token('--app-border'),
          strong: token('--app-border-mid'),
        },
        ink: {
          DEFAULT: token('--text'),
          mid: token('--text-mid'),
          muted: token('--text-muted'),
          faint: token('--text-faint'),
        },
        chart: {
          1: token('--chart-1'),
          2: token('--chart-2'),
          3: token('--chart-3'),
          4: token('--chart-4'),
          5: token('--chart-5'),
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-xs)',
        DEFAULT: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-xl)',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        'in-out': 'var(--ease-in-out)',
        drawer: 'var(--ease-drawer)',
        spring: 'var(--ease-spring)',
        'spring-soft': 'var(--ease-spring-soft)',
      },
      transitionDuration: {
        press: 'var(--duration-press)',
        exit: 'var(--duration-exit)',
        ui: 'var(--duration-ui)',
        popover: 'var(--duration-popover)',
        drawer: 'var(--duration-drawer)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 200ms var(--ease-out)',
        'accordion-up': 'accordion-up 160ms var(--ease-out)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
