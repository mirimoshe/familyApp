// הצבעים של "הדירה שלנו", מתוך העיצוב המאושר בקנבס.
// מסכים ורכיבים משתמשים רק בשמות שכאן, אף פעם לא בקוד צבע ישיר.
export const colors = {
  // הקיר הסגול עם הפסים
  wall: '#5B4889',
  wallStripe: 'rgba(255, 255, 255, 0.04)',

  // טקסט
  ink: '#2A1748',
  cream: '#FFF4DE',
  lavenderText: '#E6DCFA',
  gold: '#F4D27A',

  // משטחים
  paper: '#FFFDF4',
  lavender: '#F3E8FF',
  wood: '#8A5A36',

  // כפתורים ומבטאים
  goldButton: '#E8B931',
  goldButtonShadow: '#9C7410',
  green: '#2F5E46',
  red: '#E0573A',

  // הספה הכתומה (התפריט התחתון)
  sofa: {
    seat: '#B4460F',
    arm: '#9A3A0C',
    back: '#A63F10',
    tuft: '#7A2A06',
    base: '#6E4526',
    label: '#FFF3E6',
    activePillow: '#F3E8FF',
    activeLabel: '#2A1748',
  },
} as const;
