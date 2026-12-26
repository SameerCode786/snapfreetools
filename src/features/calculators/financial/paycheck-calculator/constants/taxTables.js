// Proposed replacement, IRS Pub 15-T 2026 p.12 & 2027 section 1.
// https://www.irs.gov/pub/irs-prior/p15t--2026.pdf
// https://www.irs.gov/publications/p15t
export const PAY_FREQUENCIES={weekly:52,biweekly:26,semimonthly:24,monthly:12};
export const TAX_YEAR_CONFIGS={
  "2026": {
    "year": 2026,
    "federalWithholdingSupported": true,
    "socialSecurityRate": 0.062,
    "socialSecurityWageBase": 184500,
    "medicareRate": 0.0145,
    "additionalMedicareRate": 0.009,
    "additionalMedicareThreshold": 200000,
    "worksheet1AAdjustment": {
      "single": 8600,
      "married": 12900,
      "hoh": 8600
    },
    "standardSchedules": {
      "single": [
        {
          "min": 0,
          "max": 7500,
          "rate": 0,
          "base": 0
        },
        {
          "min": 7500,
          "max": 19900,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 19900,
          "max": 57900,
          "rate": 0.12,
          "base": 1240
        },
        {
          "min": 57900,
          "max": 113200,
          "rate": 0.22,
          "base": 5800
        },
        {
          "min": 113200,
          "max": 209275,
          "rate": 0.24,
          "base": 17966
        },
        {
          "min": 209275,
          "max": 263725,
          "rate": 0.32,
          "base": 41024
        },
        {
          "min": 263725,
          "max": 648100,
          "rate": 0.35,
          "base": 58448
        },
        {
          "min": 648100,
          "max": Infinity,
          "rate": 0.37,
          "base": 192979.25
        }
      ],
      "married": [
        {
          "min": 0,
          "max": 19300,
          "rate": 0,
          "base": 0
        },
        {
          "min": 19300,
          "max": 44100,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 44100,
          "max": 120100,
          "rate": 0.12,
          "base": 2480
        },
        {
          "min": 120100,
          "max": 230700,
          "rate": 0.22,
          "base": 11600
        },
        {
          "min": 230700,
          "max": 422850,
          "rate": 0.24,
          "base": 35932
        },
        {
          "min": 422850,
          "max": 531750,
          "rate": 0.32,
          "base": 82048
        },
        {
          "min": 531750,
          "max": 788000,
          "rate": 0.35,
          "base": 116896
        },
        {
          "min": 788000,
          "max": Infinity,
          "rate": 0.37,
          "base": 206583.5
        }
      ],
      "hoh": [
        {
          "min": 0,
          "max": 15550,
          "rate": 0,
          "base": 0
        },
        {
          "min": 15550,
          "max": 33250,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 33250,
          "max": 83000,
          "rate": 0.12,
          "base": 1770
        },
        {
          "min": 83000,
          "max": 121250,
          "rate": 0.22,
          "base": 7740
        },
        {
          "min": 121250,
          "max": 217300,
          "rate": 0.24,
          "base": 16155
        },
        {
          "min": 217300,
          "max": 271750,
          "rate": 0.32,
          "base": 39207
        },
        {
          "min": 271750,
          "max": 656150,
          "rate": 0.35,
          "base": 56631
        },
        {
          "min": 656150,
          "max": Infinity,
          "rate": 0.37,
          "base": 191171
        }
      ]
    },
    "step2Schedules": {
      "single": [
        {
          "min": 0,
          "max": 8050,
          "rate": 0,
          "base": 0
        },
        {
          "min": 8050,
          "max": 14250,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 14250,
          "max": 33250,
          "rate": 0.12,
          "base": 620
        },
        {
          "min": 33250,
          "max": 60900,
          "rate": 0.22,
          "base": 2900
        },
        {
          "min": 60900,
          "max": 108938,
          "rate": 0.24,
          "base": 8983
        },
        {
          "min": 108938,
          "max": 136163,
          "rate": 0.32,
          "base": 20512
        },
        {
          "min": 136163,
          "max": 328350,
          "rate": 0.35,
          "base": 29224
        },
        {
          "min": 328350,
          "max": Infinity,
          "rate": 0.37,
          "base": 96489.63
        }
      ],
      "married": [
        {
          "min": 0,
          "max": 16100,
          "rate": 0,
          "base": 0
        },
        {
          "min": 16100,
          "max": 28500,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 28500,
          "max": 66500,
          "rate": 0.12,
          "base": 1240
        },
        {
          "min": 66500,
          "max": 121800,
          "rate": 0.22,
          "base": 5800
        },
        {
          "min": 121800,
          "max": 217875,
          "rate": 0.24,
          "base": 17966
        },
        {
          "min": 217875,
          "max": 272325,
          "rate": 0.32,
          "base": 41024
        },
        {
          "min": 272325,
          "max": 400450,
          "rate": 0.35,
          "base": 58448
        },
        {
          "min": 400450,
          "max": Infinity,
          "rate": 0.37,
          "base": 103291.75
        }
      ],
      "hoh": [
        {
          "min": 0,
          "max": 12075,
          "rate": 0,
          "base": 0
        },
        {
          "min": 12075,
          "max": 20925,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 20925,
          "max": 45800,
          "rate": 0.12,
          "base": 885
        },
        {
          "min": 45800,
          "max": 64925,
          "rate": 0.22,
          "base": 3870
        },
        {
          "min": 64925,
          "max": 112950,
          "rate": 0.24,
          "base": 8077.5
        },
        {
          "min": 112950,
          "max": 140175,
          "rate": 0.32,
          "base": 19603.5
        },
        {
          "min": 140175,
          "max": 332375,
          "rate": 0.35,
          "base": 28315.5
        },
        {
          "min": 332375,
          "max": Infinity,
          "rate": 0.37,
          "base": 95585.5
        }
      ]
    }
  },
  "2027": {
    "year": 2027,
    "federalWithholdingSupported": true,
    "socialSecurityRate": 0.062,
    "socialSecurityWageBase": 192300,
    "medicareRate": 0.0145,
    "additionalMedicareRate": 0.009,
    "additionalMedicareThreshold": 200000,
    "worksheet1AAdjustment": {
      "single": 8600,
      "married": 12900,
      "hoh": 8600
    },
    "standardSchedules": {
      "single": [
        {
          "min": 0,
          "max": 8000,
          "rate": 0,
          "base": 0
        },
        {
          "min": 8000,
          "max": 20800,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 20800,
          "max": 60025,
          "rate": 0.12,
          "base": 1280
        },
        {
          "min": 60025,
          "max": 117125,
          "rate": 0.22,
          "base": 5987
        },
        {
          "min": 117125,
          "max": 216325,
          "rate": 0.24,
          "base": 18549
        },
        {
          "min": 216325,
          "max": 272550,
          "rate": 0.32,
          "base": 42357
        },
        {
          "min": 272550,
          "max": 669375,
          "rate": 0.35,
          "base": 60349
        },
        {
          "min": 669375,
          "max": Infinity,
          "rate": 0.37,
          "base": 199237.75
        }
      ],
      "married": [
        {
          "min": 0,
          "max": 20300,
          "rate": 0,
          "base": 0
        },
        {
          "min": 20300,
          "max": 45900,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 45900,
          "max": 124350,
          "rate": 0.12,
          "base": 2560
        },
        {
          "min": 124350,
          "max": 238550,
          "rate": 0.22,
          "base": 11974
        },
        {
          "min": 238550,
          "max": 436950,
          "rate": 0.24,
          "base": 37098
        },
        {
          "min": 436950,
          "max": 549400,
          "rate": 0.32,
          "base": 84714
        },
        {
          "min": 549400,
          "max": 813950,
          "rate": 0.35,
          "base": 120698
        },
        {
          "min": 813950,
          "max": Infinity,
          "rate": 0.37,
          "base": 213290.5
        }
      ],
      "hoh": [
        {
          "min": 0,
          "max": 16325,
          "rate": 0,
          "base": 0
        },
        {
          "min": 16325,
          "max": 34575,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 34575,
          "max": 85975,
          "rate": 0.12,
          "base": 1825
        },
        {
          "min": 85975,
          "max": 125425,
          "rate": 0.22,
          "base": 7993
        },
        {
          "min": 125425,
          "max": 224625,
          "rate": 0.24,
          "base": 16672
        },
        {
          "min": 224625,
          "max": 280875,
          "rate": 0.32,
          "base": 40480
        },
        {
          "min": 280875,
          "max": 677675,
          "rate": 0.35,
          "base": 58480
        },
        {
          "min": 677675,
          "max": Infinity,
          "rate": 0.37,
          "base": 197360
        }
      ]
    },
    "step2Schedules": {
      "single": [
        {
          "min": 0,
          "max": 8300,
          "rate": 0,
          "base": 0
        },
        {
          "min": 8300,
          "max": 14700,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 14700,
          "max": 34313,
          "rate": 0.12,
          "base": 640
        },
        {
          "min": 34313,
          "max": 62863,
          "rate": 0.22,
          "base": 2993.5
        },
        {
          "min": 62863,
          "max": 112463,
          "rate": 0.24,
          "base": 9274.5
        },
        {
          "min": 112463,
          "max": 140575,
          "rate": 0.32,
          "base": 21178.5
        },
        {
          "min": 140575,
          "max": 338988,
          "rate": 0.35,
          "base": 30174.5
        },
        {
          "min": 338988,
          "max": Infinity,
          "rate": 0.37,
          "base": 99618.88
        }
      ],
      "married": [
        {
          "min": 0,
          "max": 16600,
          "rate": 0,
          "base": 0
        },
        {
          "min": 16600,
          "max": 29400,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 29400,
          "max": 68625,
          "rate": 0.12,
          "base": 1280
        },
        {
          "min": 68625,
          "max": 125725,
          "rate": 0.22,
          "base": 5987
        },
        {
          "min": 125725,
          "max": 224925,
          "rate": 0.24,
          "base": 18549
        },
        {
          "min": 224925,
          "max": 281150,
          "rate": 0.32,
          "base": 42357
        },
        {
          "min": 281150,
          "max": 413425,
          "rate": 0.35,
          "base": 60349
        },
        {
          "min": 413425,
          "max": Infinity,
          "rate": 0.37,
          "base": 106645.25
        }
      ],
      "hoh": [
        {
          "min": 0,
          "max": 12463,
          "rate": 0,
          "base": 0
        },
        {
          "min": 12463,
          "max": 21588,
          "rate": 0.1,
          "base": 0
        },
        {
          "min": 21588,
          "max": 47288,
          "rate": 0.12,
          "base": 912.5
        },
        {
          "min": 47288,
          "max": 67013,
          "rate": 0.22,
          "base": 3996.5
        },
        {
          "min": 67013,
          "max": 116613,
          "rate": 0.24,
          "base": 8336
        },
        {
          "min": 116613,
          "max": 144738,
          "rate": 0.32,
          "base": 20240
        },
        {
          "min": 144738,
          "max": 343138,
          "rate": 0.35,
          "base": 29240
        },
        {
          "min": 343138,
          "max": Infinity,
          "rate": 0.37,
          "base": 98680
        }
      ]
    }
  }
};
// These entries do not implement automated state tax.
export const STATE_TAX_CONFIGS={NONE:{code:"NONE",name:"Federal-only estimate",rate:null},TX:{code:"TX",name:"Texas",rate:0},FL:{code:"FL",name:"Florida",rate:0}};
