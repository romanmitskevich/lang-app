/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: 20
    },
    extend: {
      backgroundImage: {
        "logo": "url('../src/assets/logo.png')",
        "profile": "url('../src/assets/profile.png')",
        "translate": "url('../src/assets/translate.png')",
        "sentences": "url('../src/assets/sentences.png')",
        "find-words": "url('../src/assets/find_words.png')",
        "fillword": "url('../src/assets/fillword.png')",
        "main-photo": "url('../src/assets/main-photo.png')",
        "main-photo1": "url('../src/assets/main-photo1.png')",
        "main-photo2": "url('../src/assets/main-photo2.png')",
        "eye": "url('../src/assets/eye.png')",
        "closed-eye": "url('../src/assets/closed_eye.png')",
        "info": "url('../src/assets/info.png')",
        "score": "url('../src/assets/score.png')",
        "ban": "url('../src/assets/ban.png')",
        "unban": "url('../src/assets/unban.png')",
        "en": "url('../src/assets/en.png')",
        "ru": "url('../src/assets/ru.png')",
        "de": "url('../src/assets/de.png')",
        "pl": "url('../src/assets/pl.png')",
        "sun": "url('../src/assets/sun.png')",
        "moon": "url('../src/assets/moon.png')"
      },
      minHeight: (theme) => ({
        ...theme('spacing')
      }),
      maxHeight: (theme) => ({
        ...theme('spacing')
      }),
      minWidth: (theme) => ({
        ...theme('spacing')
      }),
      maxWidth: (theme) => ({
        ...theme('spacing')
      }),
      animation: {
        'bounce': 'bounce 1s ease-in-out 1.5'
      }
    }
  },
  plugins: [
    require('tailwind-scrollbar')({ nocompatible: true })
  ],
}