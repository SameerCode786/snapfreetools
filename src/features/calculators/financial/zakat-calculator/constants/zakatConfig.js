export const ZAKAT_CONFIG = {
  rateDate: "28 November 2026",
  rateSourceUrl: "https://www.urdupoint.com/business/gold-rates.html",
  rateSourceName: "UrduPoint Gold & Silver Rates",
  defaultGold24kPerTola: 387836,
  defaultSilverPerTola: 4851,
  tolaToGrams: 11.664,
  goldNisabTola: 7.5,
  goldNisabGrams: 87.48,
  silverNisabTola: 52.5,
  silverNisabGrams: 612.36,
  zakatRate: 0.025,
  karatOptions: [24, 22, 21, 18],
  nisabModes: [
    { id: "auto", label: "Auto (Hanafi)" },
    { id: "gold", label: "Gold (7.5 tola)" },
    { id: "silver", label: "Silver (52.5 tola)" }
  ]
};
