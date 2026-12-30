'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "se-maxtaxa",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D",
    "E"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "SE",
    "jurisdiction": "SE-National",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Skolverket & Riksdagen — Förordning (2001:160) om statsbidrag till kommuner som tillämpar maxtaxa (ändrad SFS 2026:3) & Skollag (2010:800) 8 kap. 4, 16, 20 §§",
    "officialUrl": "https://www.skolverket.se/styrning-och-ansvar/regler-och-ansvar/ansvar-i-skolfragor/avgifter",
    "checkedAt": "2026-12-30",
    "timeZone": "Europe/Stockholm",
    "sources": [
      "Förordning (2001:160) om statsbidrag till kommuner som tillämpar maxtaxa inom förskolan och fritidshemmet (1 §, 3–5 §§) & SFS 2026:3 (i kraft 2026-07-01): fribelopp 10 000 kr/mån på hushållets (gifta/sambo) sammanlagda bruttoinkomst, inkomsttak 61 560 kr/mån (max avgiftsgrundande inkomst 51 560 kr/mån fr.o.m. 1 juli 2026; 61 560 kr/mån jan–jun 2026).",
      "Skolverket 2026 maxtaxa (fr.o.m. 1 juli 2026): Förskola 3%/2%/1%/0% (högst 1 547 / 1 031 / 516 / 0 kr/mån); Fritidshem 2%/1%/1%/0% (högst 1 031 / 516 / 516 / 0 kr/mån). Jan–jun 2026 före fribelopp: Förskola 1 847 / 1 231 / 616 kr; Fritidshem 1 231 / 616 / 616 kr.",
      "Skollag (2010:800) 8 kap. 4 §, 16 § & 20 §: Allmän förskola minst 525 avgiftsfria timmar/år från höstterminen det år barnet fyller 3 år; avgift får endast avse tid som överstiger 525 timmar/år.",
      "Skollag (2010:800) 14 kap. 7 § & Förordning (2001:160) 1 § & 3 § p. 3: Yngsta barnet i hushållet räknas alltid som Barn 1; fritidshem erbjuds t.o.m. vårterminen det år barnet fyller 13 år; pedagogisk omsorg följer förskole- eller fritidshemstaxa beroende på vilken verksamhet den ersätter."
    ],
    "exclusions": [
      "Indikativ lokal beräkning enligt Förordning (2001:160), SFS 2026:3 och Skollagen (2010:800) — ej bindande kommunalt avgiftsbeslut.",
      "2027 års uppräknade inkomsttak (53 920 kr avgiftsgrundande inkomst fr.o.m. 2027-01-01) ingår ej i 2026-beräkningen. Lokala särregler (t.ex. Stockholms fasta 2 %-taxa för 3–5-åringar), delad faktura vid växelvis boende samt dagsproportioniell start/slut-debitering omfattas ej."
    ],
    "assumptions": [
      "Alla belopp beräknas exakt i hela kronor med BigInt (HALF_UP-avrundning, noll flyttalsfel).",
      "Lagstadgad avgiftsfri allmän förskola avser enbart allmän förskola (≤ 525 tim/år). Vid utökad tid (> 525 tim/år) är procentsatsen för kommunal avgiftsreduktion (standard 25 %, valbar 0–40 %) samt fördelning över 9 terminsmånader (sep–maj) eller 12 månader/år en konfigurerbar kommunal konvention.",
      "Årsbeloppet redovisar både årstakt vid vald delperiod (12 mån/år) och faktisk kalenderårskostnad för 2026 (6 mån H1 jan–jun före fribelopp + 6 mån H2 jul–dec med fribelopp)."
    ]
  },
  "ruleSets": [
    {
      "id": "se-maxtaxa-2026-h1",
      "from": "2026-01-01",
      "toExclusive": "2026-07-01",
      "paramsRef": "se2026H1"
    },
    {
      "id": "se-maxtaxa-2026-h2",
      "from": "2026-07-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "se2026H2"
    }
  ],
  "format": {
    "currency": "SEK",
    "moneyDigits": 0,
    "decimal": ",",
    "group": " ",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "grossIncomeSek",
      "type": "integer",
      "min": "0",
      "max": "10000000",
      "default": "65000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "childrenCount",
      "type": "enum",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "default": "1",
      "privacy": "private",
      "required": true
    },
    {
      "id": "child1Care",
      "type": "enum",
      "options": [
        "forskola",
        "forskola_allman_525h",
        "forskola_allman_ext",
        "fritidshem"
      ],
      "default": "forskola",
      "privacy": "private",
      "required": true
    },
    {
      "id": "child2Care",
      "type": "enum",
      "options": [
        "forskola",
        "forskola_allman_525h",
        "forskola_allman_ext",
        "fritidshem"
      ],
      "default": "forskola",
      "privacy": "private",
      "required": true
    },
    {
      "id": "child3Care",
      "type": "enum",
      "options": [
        "forskola",
        "forskola_allman_525h",
        "forskola_allman_ext",
        "fritidshem"
      ],
      "default": "fritidshem",
      "privacy": "private",
      "required": true
    },
    {
      "id": "child4Care",
      "type": "enum",
      "options": [
        "forskola",
        "forskola_allman_525h",
        "forskola_allman_ext",
        "fritidshem"
      ],
      "default": "fritidshem",
      "privacy": "private",
      "required": true
    },
    {
      "id": "allmanReductionPct",
      "type": "integer",
      "min": "0",
      "max": "40",
      "default": "25",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "allmanBillingMode",
      "type": "enum",
      "options": [
        "term_9m",
        "year_12m"
      ],
      "default": "term_9m",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "maxtaxa-1-forskola",
      "kind": "official",
      "values": {
        "grossIncomeSek": "65000",
        "childrenCount": "1",
        "child1Care": "forskola",
        "child2Care": "forskola",
        "child3Care": "fritidshem",
        "child4Care": "fritidshem",
        "allmanReductionPct": "25",
        "allmanBillingMode": "term_9m"
      }
    },
    {
      "id": "below-cap-2-forskola",
      "kind": "official",
      "values": {
        "grossIncomeSek": "42000",
        "childrenCount": "2",
        "child1Care": "forskola",
        "child2Care": "forskola",
        "child3Care": "fritidshem",
        "child4Care": "fritidshem",
        "allmanReductionPct": "25",
        "allmanBillingMode": "term_9m"
      }
    },
    {
      "id": "mixed-3-children",
      "kind": "official",
      "values": {
        "grossIncomeSek": "65000",
        "childrenCount": "3",
        "child1Care": "forskola",
        "child2Care": "fritidshem",
        "child3Care": "fritidshem",
        "child4Care": "fritidshem",
        "allmanReductionPct": "25",
        "allmanBillingMode": "term_9m"
      }
    },
    {
      "id": "allman-3plus-ext",
      "kind": "official",
      "values": {
        "grossIncomeSek": "61560",
        "childrenCount": "1",
        "child1Care": "forskola_allman_ext",
        "child2Care": "forskola",
        "child3Care": "fritidshem",
        "child4Care": "fritidshem",
        "allmanReductionPct": "25",
        "allmanBillingMode": "term_9m"
      }
    }
  ],
  "params": {
    "se2026H1": {
      "maxIncomeInputSek": "10000000",
      "grossInkomsttakSek": "61560",
      "fribeloppSek": "0",
      "maxChargeableSek": "61560",
      "h1FribeloppSek": "0",
      "h1MaxChargeableSek": "61560",
      "h2FribeloppSek": "10000",
      "h2MaxChargeableSek": "51560",
      "minAllmanReductionPct": "0",
      "maxAllmanReductionPct": "40",
      "c1Rates": {
        "forskola": "3",
        "forskola_allman_525h": "3",
        "forskola_allman_ext": "3",
        "fritidshem": "2"
      },
      "c2Rates": {
        "forskola": "2",
        "forskola_allman_525h": "2",
        "forskola_allman_ext": "2",
        "fritidshem": "1"
      },
      "c3Rates": {
        "forskola": "1",
        "forskola_allman_525h": "1",
        "forskola_allman_ext": "1",
        "fritidshem": "1"
      },
      "c1Caps": {
        "forskola": "1847",
        "forskola_allman_525h": "1847",
        "forskola_allman_ext": "1847",
        "fritidshem": "1231"
      },
      "c2Caps": {
        "forskola": "1231",
        "forskola_allman_525h": "1231",
        "forskola_allman_ext": "1231",
        "fritidshem": "616"
      },
      "c3Caps": {
        "forskola": "616",
        "forskola_allman_525h": "616",
        "forskola_allman_ext": "616",
        "fritidshem": "616"
      },
      "h1_c1Rates": {
        "forskola": "3",
        "forskola_allman_525h": "3",
        "forskola_allman_ext": "3",
        "fritidshem": "2"
      },
      "h1_c2Rates": {
        "forskola": "2",
        "forskola_allman_525h": "2",
        "forskola_allman_ext": "2",
        "fritidshem": "1"
      },
      "h1_c3Rates": {
        "forskola": "1",
        "forskola_allman_525h": "1",
        "forskola_allman_ext": "1",
        "fritidshem": "1"
      },
      "h1_c1Caps": {
        "forskola": "1847",
        "forskola_allman_525h": "1847",
        "forskola_allman_ext": "1847",
        "fritidshem": "1231"
      },
      "h1_c2Caps": {
        "forskola": "1231",
        "forskola_allman_525h": "1231",
        "forskola_allman_ext": "1231",
        "fritidshem": "616"
      },
      "h1_c3Caps": {
        "forskola": "616",
        "forskola_allman_525h": "616",
        "forskola_allman_ext": "616",
        "fritidshem": "616"
      },
      "h2_c1Rates": {
        "forskola": "3",
        "forskola_allman_525h": "3",
        "forskola_allman_ext": "3",
        "fritidshem": "2"
      },
      "h2_c2Rates": {
        "forskola": "2",
        "forskola_allman_525h": "2",
        "forskola_allman_ext": "2",
        "fritidshem": "1"
      },
      "h2_c3Rates": {
        "forskola": "1",
        "forskola_allman_525h": "1",
        "forskola_allman_ext": "1",
        "fritidshem": "1"
      },
      "h2_c1Caps": {
        "forskola": "1547",
        "forskola_allman_525h": "1547",
        "forskola_allman_ext": "1547",
        "fritidshem": "1031"
      },
      "h2_c2Caps": {
        "forskola": "1031",
        "forskola_allman_525h": "1031",
        "forskola_allman_ext": "1031",
        "fritidshem": "516"
      },
      "h2_c3Caps": {
        "forskola": "516",
        "forskola_allman_525h": "516",
        "forskola_allman_ext": "516",
        "fritidshem": "516"
      }
    },
    "se2026H2": {
      "maxIncomeInputSek": "10000000",
      "grossInkomsttakSek": "61560",
      "fribeloppSek": "10000",
      "maxChargeableSek": "51560",
      "h1FribeloppSek": "0",
      "h1MaxChargeableSek": "61560",
      "h2FribeloppSek": "10000",
      "h2MaxChargeableSek": "51560",
      "minAllmanReductionPct": "0",
      "maxAllmanReductionPct": "40",
      "c1Rates": {
        "forskola": "3",
        "forskola_allman_525h": "3",
        "forskola_allman_ext": "3",
        "fritidshem": "2"
      },
      "c2Rates": {
        "forskola": "2",
        "forskola_allman_525h": "2",
        "forskola_allman_ext": "2",
        "fritidshem": "1"
      },
      "c3Rates": {
        "forskola": "1",
        "forskola_allman_525h": "1",
        "forskola_allman_ext": "1",
        "fritidshem": "1"
      },
      "c1Caps": {
        "forskola": "1547",
        "forskola_allman_525h": "1547",
        "forskola_allman_ext": "1547",
        "fritidshem": "1031"
      },
      "c2Caps": {
        "forskola": "1031",
        "forskola_allman_525h": "1031",
        "forskola_allman_ext": "1031",
        "fritidshem": "516"
      },
      "c3Caps": {
        "forskola": "516",
        "forskola_allman_525h": "516",
        "forskola_allman_ext": "516",
        "fritidshem": "516"
      },
      "h1_c1Rates": {
        "forskola": "3",
        "forskola_allman_525h": "3",
        "forskola_allman_ext": "3",
        "fritidshem": "2"
      },
      "h1_c2Rates": {
        "forskola": "2",
        "forskola_allman_525h": "2",
        "forskola_allman_ext": "2",
        "fritidshem": "1"
      },
      "h1_c3Rates": {
        "forskola": "1",
        "forskola_allman_525h": "1",
        "forskola_allman_ext": "1",
        "fritidshem": "1"
      },
      "h1_c1Caps": {
        "forskola": "1847",
        "forskola_allman_525h": "1847",
        "forskola_allman_ext": "1847",
        "fritidshem": "1231"
      },
      "h1_c2Caps": {
        "forskola": "1231",
        "forskola_allman_525h": "1231",
        "forskola_allman_ext": "1231",
        "fritidshem": "616"
      },
      "h1_c3Caps": {
        "forskola": "616",
        "forskola_allman_525h": "616",
        "forskola_allman_ext": "616",
        "fritidshem": "616"
      },
      "h2_c1Rates": {
        "forskola": "3",
        "forskola_allman_525h": "3",
        "forskola_allman_ext": "3",
        "fritidshem": "2"
      },
      "h2_c2Rates": {
        "forskola": "2",
        "forskola_allman_525h": "2",
        "forskola_allman_ext": "2",
        "fritidshem": "1"
      },
      "h2_c3Rates": {
        "forskola": "1",
        "forskola_allman_525h": "1",
        "forskola_allman_ext": "1",
        "fritidshem": "1"
      },
      "h2_c1Caps": {
        "forskola": "1547",
        "forskola_allman_525h": "1547",
        "forskola_allman_ext": "1547",
        "fritidshem": "1031"
      },
      "h2_c2Caps": {
        "forskola": "1031",
        "forskola_allman_525h": "1031",
        "forskola_allman_ext": "1031",
        "fritidshem": "516"
      },
      "h2_c3Caps": {
        "forskola": "516",
        "forskola_allman_525h": "516",
        "forskola_allman_ext": "516",
        "fritidshem": "516"
      }
    }
  },
  "nodes": [
    {
      "id": "checkedIncomeSek",
      "op": "round.clamp",
      "args": [
        "$in.grossIncomeSek"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxIncomeInputSek",
      "errorField": "grossIncomeSek"
    },
    {
      "id": "checkedAllmanPct",
      "op": "round.clamp",
      "args": [
        "$in.allmanReductionPct"
      ],
      "hardMin": "$p.minAllmanReductionPct",
      "hardMax": "$p.maxAllmanReductionPct",
      "errorField": "allmanReductionPct"
    },
    {
      "id": "allmanKeepPct",
      "op": "math.sub",
      "args": [
        {
          "int": "100"
        },
        "$n.checkedAllmanPct"
      ]
    },
    {
      "id": "isYear12m",
      "op": "logic.eq",
      "args": [
        "$in.allmanBillingMode",
        {
          "literal": "year_12m"
        }
      ]
    },
    {
      "id": "isCount2",
      "op": "logic.eq",
      "args": [
        "$in.childrenCount",
        {
          "literal": "2"
        }
      ]
    },
    {
      "id": "isCount3",
      "op": "logic.eq",
      "args": [
        "$in.childrenCount",
        {
          "literal": "3"
        }
      ]
    },
    {
      "id": "isCount4",
      "op": "logic.eq",
      "args": [
        "$in.childrenCount",
        {
          "literal": "4"
        }
      ]
    },
    {
      "id": "hasChild2",
      "op": "logic.or",
      "args": [
        "$n.isCount2",
        "$n.isCount3",
        "$n.isCount4"
      ]
    },
    {
      "id": "hasChild3",
      "op": "logic.or",
      "args": [
        "$n.isCount3",
        "$n.isCount4"
      ]
    },
    {
      "id": "hasChild4",
      "op": "logic.eq",
      "args": [
        "$in.childrenCount",
        {
          "literal": "4"
        }
      ]
    },
    {
      "id": "incomeMinusFribelopp",
      "op": "math.sub",
      "args": [
        "$n.checkedIncomeSek",
        "$p.fribeloppSek"
      ]
    },
    {
      "id": "incomeAfterFribeloppFloor",
      "op": "math.max",
      "args": [
        "$n.incomeMinusFribelopp",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "chargeableIncomeSek",
      "op": "math.min",
      "args": [
        "$n.incomeAfterFribeloppFloor",
        "$p.maxChargeableSek"
      ]
    },
    {
      "id": "aboveInkomsttak",
      "op": "logic.gte",
      "args": [
        "$n.checkedIncomeSek",
        "$p.grossInkomsttakSek"
      ]
    },
    {
      "id": "belowFribelopp",
      "op": "logic.lte",
      "args": [
        "$n.chargeableIncomeSek",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.c1Rates",
        "$in.child1Care"
      ],
      "errorField": "child1Care"
    },
    {
      "id": "c1CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.c1Caps",
        "$in.child1Care"
      ],
      "errorField": "child1Care"
    },
    {
      "id": "c1RatePct",
      "op": "logic.if",
      "args": [
        {
          "literal": true
        },
        "$n.c1RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1CapSek",
      "op": "logic.if",
      "args": [
        {
          "literal": true
        },
        "$n.c1CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c1UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.chargeableIncomeSek",
        "$n.c1RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1BaseSek",
      "op": "math.min",
      "args": [
        "$n.c1UnclampedSek",
        "$n.c1CapSek"
      ]
    },
    {
      "id": "c1Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child1Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "c1IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child1Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "c1ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.c1BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c1TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.c1Is525h",
        {
          "int": "0"
        },
        "$n.c1BaseSek"
      ]
    },
    {
      "id": "c1TermSek",
      "op": "logic.if",
      "args": [
        "$n.c1IsExt",
        "$n.c1ExtReducedSek",
        "$n.c1TermRawSek"
      ]
    },
    {
      "id": "c1SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.c1ExtReducedSek",
        "$n.c1BaseSek"
      ]
    },
    {
      "id": "c1SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.c1Is525h",
        {
          "int": "0"
        },
        "$n.c1BaseSek"
      ]
    },
    {
      "id": "c1SummerSek",
      "op": "logic.if",
      "args": [
        "$n.c1IsExt",
        "$n.c1SummerIfExt",
        "$n.c1SummerRawSek"
      ]
    },
    {
      "id": "c2RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.c2Rates",
        "$in.child2Care"
      ],
      "errorField": "child2Care"
    },
    {
      "id": "c2CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.c2Caps",
        "$in.child2Care"
      ],
      "errorField": "child2Care"
    },
    {
      "id": "c2RatePct",
      "op": "logic.if",
      "args": [
        "$n.hasChild2",
        "$n.c2RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c2CapSek",
      "op": "logic.if",
      "args": [
        "$n.hasChild2",
        "$n.c2CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c2UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.chargeableIncomeSek",
        "$n.c2RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2BaseSek",
      "op": "math.min",
      "args": [
        "$n.c2UnclampedSek",
        "$n.c2CapSek"
      ]
    },
    {
      "id": "c2Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child2Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "c2IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child2Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "c2ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.c2BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c2TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.c2Is525h",
        {
          "int": "0"
        },
        "$n.c2BaseSek"
      ]
    },
    {
      "id": "c2TermSek",
      "op": "logic.if",
      "args": [
        "$n.c2IsExt",
        "$n.c2ExtReducedSek",
        "$n.c2TermRawSek"
      ]
    },
    {
      "id": "c2SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.c2ExtReducedSek",
        "$n.c2BaseSek"
      ]
    },
    {
      "id": "c2SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.c2Is525h",
        {
          "int": "0"
        },
        "$n.c2BaseSek"
      ]
    },
    {
      "id": "c2SummerSek",
      "op": "logic.if",
      "args": [
        "$n.c2IsExt",
        "$n.c2SummerIfExt",
        "$n.c2SummerRawSek"
      ]
    },
    {
      "id": "c3RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.c3Rates",
        "$in.child3Care"
      ],
      "errorField": "child3Care"
    },
    {
      "id": "c3CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.c3Caps",
        "$in.child3Care"
      ],
      "errorField": "child3Care"
    },
    {
      "id": "c3RatePct",
      "op": "logic.if",
      "args": [
        "$n.hasChild3",
        "$n.c3RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c3CapSek",
      "op": "logic.if",
      "args": [
        "$n.hasChild3",
        "$n.c3CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c3UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.chargeableIncomeSek",
        "$n.c3RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3BaseSek",
      "op": "math.min",
      "args": [
        "$n.c3UnclampedSek",
        "$n.c3CapSek"
      ]
    },
    {
      "id": "c3Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child3Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "c3IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child3Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "c3ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.c3BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "c3TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.c3Is525h",
        {
          "int": "0"
        },
        "$n.c3BaseSek"
      ]
    },
    {
      "id": "c3TermSek",
      "op": "logic.if",
      "args": [
        "$n.c3IsExt",
        "$n.c3ExtReducedSek",
        "$n.c3TermRawSek"
      ]
    },
    {
      "id": "c3SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.c3ExtReducedSek",
        "$n.c3BaseSek"
      ]
    },
    {
      "id": "c3SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.c3Is525h",
        {
          "int": "0"
        },
        "$n.c3BaseSek"
      ]
    },
    {
      "id": "c3SummerSek",
      "op": "logic.if",
      "args": [
        "$n.c3IsExt",
        "$n.c3SummerIfExt",
        "$n.c3SummerRawSek"
      ]
    },
    {
      "id": "c4RatePct",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4CapSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4BaseSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4TermSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "c4SummerSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "termSum12",
      "op": "math.add",
      "args": [
        "$n.c1TermSek",
        "$n.c2TermSek"
      ]
    },
    {
      "id": "termSum123",
      "op": "math.add",
      "args": [
        "$n.termSum12",
        "$n.c3TermSek"
      ]
    },
    {
      "id": "termMonthlyTotalSek",
      "op": "math.add",
      "args": [
        "$n.termSum123",
        "$n.c4TermSek"
      ]
    },
    {
      "id": "summerSum12",
      "op": "math.add",
      "args": [
        "$n.c1SummerSek",
        "$n.c2SummerSek"
      ]
    },
    {
      "id": "summerSum123",
      "op": "math.add",
      "args": [
        "$n.summerSum12",
        "$n.c3SummerSek"
      ]
    },
    {
      "id": "summerMonthlyTotalSek",
      "op": "math.add",
      "args": [
        "$n.summerSum123",
        "$n.c4SummerSek"
      ]
    },
    {
      "id": "baseSum12",
      "op": "math.add",
      "args": [
        "$n.c1BaseSek",
        "$n.c2BaseSek"
      ]
    },
    {
      "id": "baseSum123",
      "op": "math.add",
      "args": [
        "$n.baseSum12",
        "$n.c3BaseSek"
      ]
    },
    {
      "id": "baseMonthlyTotalSek",
      "op": "math.add",
      "args": [
        "$n.baseSum123",
        "$n.c4BaseSek"
      ]
    },
    {
      "id": "allmanTermDiscountSek",
      "op": "math.sub",
      "args": [
        "$n.baseMonthlyTotalSek",
        "$n.termMonthlyTotalSek"
      ]
    },
    {
      "id": "annTerm9",
      "op": "math.mul",
      "args": [
        "$n.termMonthlyTotalSek",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "annSummer3",
      "op": "math.mul",
      "args": [
        "$n.summerMonthlyTotalSek",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "ann9mModeSek",
      "op": "math.add",
      "args": [
        "$n.annTerm9",
        "$n.annSummer3"
      ]
    },
    {
      "id": "ann12mModeSek",
      "op": "math.mul",
      "args": [
        "$n.termMonthlyTotalSek",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "annualizedTotalSek",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.ann12mModeSek",
        "$n.ann9mModeSek"
      ]
    },
    {
      "id": "h1ChargeableSek",
      "op": "math.min",
      "args": [
        "$n.checkedIncomeSek",
        "$p.h1MaxChargeableSek"
      ]
    },
    {
      "id": "h1_c1RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h1_c1Rates",
        "$in.child1Care"
      ],
      "errorField": "child1Care"
    },
    {
      "id": "h1_c1CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h1_c1Caps",
        "$in.child1Care"
      ],
      "errorField": "child1Care"
    },
    {
      "id": "h1_c1RatePct",
      "op": "logic.if",
      "args": [
        {
          "literal": true
        },
        "$n.h1_c1RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c1CapSek",
      "op": "logic.if",
      "args": [
        {
          "literal": true
        },
        "$n.h1_c1CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c1UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h1ChargeableSek",
        "$n.h1_c1RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h1_c1BaseSek",
      "op": "math.min",
      "args": [
        "$n.h1_c1UnclampedSek",
        "$n.h1_c1CapSek"
      ]
    },
    {
      "id": "h1_c1Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child1Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "h1_c1IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child1Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "h1_c1ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h1_c1BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h1_c1TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c1Is525h",
        {
          "int": "0"
        },
        "$n.h1_c1BaseSek"
      ]
    },
    {
      "id": "h1_c1TermSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c1IsExt",
        "$n.h1_c1ExtReducedSek",
        "$n.h1_c1TermRawSek"
      ]
    },
    {
      "id": "h1_c1SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h1_c1ExtReducedSek",
        "$n.h1_c1BaseSek"
      ]
    },
    {
      "id": "h1_c1SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c1Is525h",
        {
          "int": "0"
        },
        "$n.h1_c1BaseSek"
      ]
    },
    {
      "id": "h1_c1SummerSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c1IsExt",
        "$n.h1_c1SummerIfExt",
        "$n.h1_c1SummerRawSek"
      ]
    },
    {
      "id": "h1_c2RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h1_c2Rates",
        "$in.child2Care"
      ],
      "errorField": "child2Care"
    },
    {
      "id": "h1_c2CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h1_c2Caps",
        "$in.child2Care"
      ],
      "errorField": "child2Care"
    },
    {
      "id": "h1_c2RatePct",
      "op": "logic.if",
      "args": [
        "$n.hasChild2",
        "$n.h1_c2RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c2CapSek",
      "op": "logic.if",
      "args": [
        "$n.hasChild2",
        "$n.h1_c2CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c2UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h1ChargeableSek",
        "$n.h1_c2RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h1_c2BaseSek",
      "op": "math.min",
      "args": [
        "$n.h1_c2UnclampedSek",
        "$n.h1_c2CapSek"
      ]
    },
    {
      "id": "h1_c2Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child2Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "h1_c2IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child2Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "h1_c2ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h1_c2BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h1_c2TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c2Is525h",
        {
          "int": "0"
        },
        "$n.h1_c2BaseSek"
      ]
    },
    {
      "id": "h1_c2TermSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c2IsExt",
        "$n.h1_c2ExtReducedSek",
        "$n.h1_c2TermRawSek"
      ]
    },
    {
      "id": "h1_c2SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h1_c2ExtReducedSek",
        "$n.h1_c2BaseSek"
      ]
    },
    {
      "id": "h1_c2SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c2Is525h",
        {
          "int": "0"
        },
        "$n.h1_c2BaseSek"
      ]
    },
    {
      "id": "h1_c2SummerSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c2IsExt",
        "$n.h1_c2SummerIfExt",
        "$n.h1_c2SummerRawSek"
      ]
    },
    {
      "id": "h1_c3RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h1_c3Rates",
        "$in.child3Care"
      ],
      "errorField": "child3Care"
    },
    {
      "id": "h1_c3CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h1_c3Caps",
        "$in.child3Care"
      ],
      "errorField": "child3Care"
    },
    {
      "id": "h1_c3RatePct",
      "op": "logic.if",
      "args": [
        "$n.hasChild3",
        "$n.h1_c3RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c3CapSek",
      "op": "logic.if",
      "args": [
        "$n.hasChild3",
        "$n.h1_c3CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c3UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h1ChargeableSek",
        "$n.h1_c3RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h1_c3BaseSek",
      "op": "math.min",
      "args": [
        "$n.h1_c3UnclampedSek",
        "$n.h1_c3CapSek"
      ]
    },
    {
      "id": "h1_c3Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child3Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "h1_c3IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child3Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "h1_c3ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h1_c3BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h1_c3TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c3Is525h",
        {
          "int": "0"
        },
        "$n.h1_c3BaseSek"
      ]
    },
    {
      "id": "h1_c3TermSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c3IsExt",
        "$n.h1_c3ExtReducedSek",
        "$n.h1_c3TermRawSek"
      ]
    },
    {
      "id": "h1_c3SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h1_c3ExtReducedSek",
        "$n.h1_c3BaseSek"
      ]
    },
    {
      "id": "h1_c3SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c3Is525h",
        {
          "int": "0"
        },
        "$n.h1_c3BaseSek"
      ]
    },
    {
      "id": "h1_c3SummerSek",
      "op": "logic.if",
      "args": [
        "$n.h1_c3IsExt",
        "$n.h1_c3SummerIfExt",
        "$n.h1_c3SummerRawSek"
      ]
    },
    {
      "id": "h1_c4RatePct",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c4CapSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c4BaseSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c4TermSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1_c4SummerSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h1TermSum12",
      "op": "math.add",
      "args": [
        "$n.h1_c1TermSek",
        "$n.h1_c2TermSek"
      ]
    },
    {
      "id": "h1TermMonthlyTotalSek",
      "op": "math.add",
      "args": [
        "$n.h1TermSum12",
        "$n.h1_c3TermSek"
      ]
    },
    {
      "id": "h1SummerSum12",
      "op": "math.add",
      "args": [
        "$n.h1_c1SummerSek",
        "$n.h1_c2SummerSek"
      ]
    },
    {
      "id": "h1SummerMonthlyTotalSek",
      "op": "math.add",
      "args": [
        "$n.h1SummerSum12",
        "$n.h1_c3SummerSek"
      ]
    },
    {
      "id": "h2MinusFrib",
      "op": "math.sub",
      "args": [
        "$n.checkedIncomeSek",
        "$p.h2FribeloppSek"
      ]
    },
    {
      "id": "h2Floor",
      "op": "math.max",
      "args": [
        "$n.h2MinusFrib",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2ChargeableSek",
      "op": "math.min",
      "args": [
        "$n.h2Floor",
        "$p.h2MaxChargeableSek"
      ]
    },
    {
      "id": "h2_c1RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h2_c1Rates",
        "$in.child1Care"
      ],
      "errorField": "child1Care"
    },
    {
      "id": "h2_c1CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h2_c1Caps",
        "$in.child1Care"
      ],
      "errorField": "child1Care"
    },
    {
      "id": "h2_c1RatePct",
      "op": "logic.if",
      "args": [
        {
          "literal": true
        },
        "$n.h2_c1RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c1CapSek",
      "op": "logic.if",
      "args": [
        {
          "literal": true
        },
        "$n.h2_c1CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c1UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h2ChargeableSek",
        "$n.h2_c1RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h2_c1BaseSek",
      "op": "math.min",
      "args": [
        "$n.h2_c1UnclampedSek",
        "$n.h2_c1CapSek"
      ]
    },
    {
      "id": "h2_c1Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child1Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "h2_c1IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child1Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "h2_c1ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h2_c1BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h2_c1TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c1Is525h",
        {
          "int": "0"
        },
        "$n.h2_c1BaseSek"
      ]
    },
    {
      "id": "h2_c1TermSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c1IsExt",
        "$n.h2_c1ExtReducedSek",
        "$n.h2_c1TermRawSek"
      ]
    },
    {
      "id": "h2_c1SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h2_c1ExtReducedSek",
        "$n.h2_c1BaseSek"
      ]
    },
    {
      "id": "h2_c1SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c1Is525h",
        {
          "int": "0"
        },
        "$n.h2_c1BaseSek"
      ]
    },
    {
      "id": "h2_c1SummerSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c1IsExt",
        "$n.h2_c1SummerIfExt",
        "$n.h2_c1SummerRawSek"
      ]
    },
    {
      "id": "h2_c2RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h2_c2Rates",
        "$in.child2Care"
      ],
      "errorField": "child2Care"
    },
    {
      "id": "h2_c2CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h2_c2Caps",
        "$in.child2Care"
      ],
      "errorField": "child2Care"
    },
    {
      "id": "h2_c2RatePct",
      "op": "logic.if",
      "args": [
        "$n.hasChild2",
        "$n.h2_c2RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c2CapSek",
      "op": "logic.if",
      "args": [
        "$n.hasChild2",
        "$n.h2_c2CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c2UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h2ChargeableSek",
        "$n.h2_c2RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h2_c2BaseSek",
      "op": "math.min",
      "args": [
        "$n.h2_c2UnclampedSek",
        "$n.h2_c2CapSek"
      ]
    },
    {
      "id": "h2_c2Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child2Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "h2_c2IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child2Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "h2_c2ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h2_c2BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h2_c2TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c2Is525h",
        {
          "int": "0"
        },
        "$n.h2_c2BaseSek"
      ]
    },
    {
      "id": "h2_c2TermSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c2IsExt",
        "$n.h2_c2ExtReducedSek",
        "$n.h2_c2TermRawSek"
      ]
    },
    {
      "id": "h2_c2SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h2_c2ExtReducedSek",
        "$n.h2_c2BaseSek"
      ]
    },
    {
      "id": "h2_c2SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c2Is525h",
        {
          "int": "0"
        },
        "$n.h2_c2BaseSek"
      ]
    },
    {
      "id": "h2_c2SummerSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c2IsExt",
        "$n.h2_c2SummerIfExt",
        "$n.h2_c2SummerRawSek"
      ]
    },
    {
      "id": "h2_c3RateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h2_c3Rates",
        "$in.child3Care"
      ],
      "errorField": "child3Care"
    },
    {
      "id": "h2_c3CapRaw",
      "op": "lookup.exact",
      "args": [
        "$p.h2_c3Caps",
        "$in.child3Care"
      ],
      "errorField": "child3Care"
    },
    {
      "id": "h2_c3RatePct",
      "op": "logic.if",
      "args": [
        "$n.hasChild3",
        "$n.h2_c3RateRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c3CapSek",
      "op": "logic.if",
      "args": [
        "$n.hasChild3",
        "$n.h2_c3CapRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c3UnclampedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h2ChargeableSek",
        "$n.h2_c3RatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h2_c3BaseSek",
      "op": "math.min",
      "args": [
        "$n.h2_c3UnclampedSek",
        "$n.h2_c3CapSek"
      ]
    },
    {
      "id": "h2_c3Is525h",
      "op": "logic.eq",
      "args": [
        "$in.child3Care",
        {
          "literal": "forskola_allman_525h"
        }
      ]
    },
    {
      "id": "h2_c3IsExt",
      "op": "logic.eq",
      "args": [
        "$in.child3Care",
        {
          "literal": "forskola_allman_ext"
        }
      ]
    },
    {
      "id": "h2_c3ExtReducedSek",
      "op": "math.mulDivRound",
      "args": [
        "$n.h2_c3BaseSek",
        "$n.allmanKeepPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "h2_c3TermRawSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c3Is525h",
        {
          "int": "0"
        },
        "$n.h2_c3BaseSek"
      ]
    },
    {
      "id": "h2_c3TermSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c3IsExt",
        "$n.h2_c3ExtReducedSek",
        "$n.h2_c3TermRawSek"
      ]
    },
    {
      "id": "h2_c3SummerIfExt",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h2_c3ExtReducedSek",
        "$n.h2_c3BaseSek"
      ]
    },
    {
      "id": "h2_c3SummerRawSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c3Is525h",
        {
          "int": "0"
        },
        "$n.h2_c3BaseSek"
      ]
    },
    {
      "id": "h2_c3SummerSek",
      "op": "logic.if",
      "args": [
        "$n.h2_c3IsExt",
        "$n.h2_c3SummerIfExt",
        "$n.h2_c3SummerRawSek"
      ]
    },
    {
      "id": "h2_c4RatePct",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c4CapSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c4BaseSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c4TermSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2_c4SummerSek",
      "op": "math.add",
      "args": [
        {
          "int": "0"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "h2TermSum12",
      "op": "math.add",
      "args": [
        "$n.h2_c1TermSek",
        "$n.h2_c2TermSek"
      ]
    },
    {
      "id": "h2TermMonthlyTotalSek",
      "op": "math.add",
      "args": [
        "$n.h2TermSum12",
        "$n.h2_c3TermSek"
      ]
    },
    {
      "id": "h2SummerSum12",
      "op": "math.add",
      "args": [
        "$n.h2_c1SummerSek",
        "$n.h2_c2SummerSek"
      ]
    },
    {
      "id": "h2SummerMonthlyTotalSek",
      "op": "math.add",
      "args": [
        "$n.h2SummerSum12",
        "$n.h2_c3SummerSek"
      ]
    },
    {
      "id": "cal2026H1Term5",
      "op": "math.mul",
      "args": [
        "$n.h1TermMonthlyTotalSek",
        {
          "int": "5"
        }
      ]
    },
    {
      "id": "cal2026H1_9m",
      "op": "math.add",
      "args": [
        "$n.cal2026H1Term5",
        "$n.h1SummerMonthlyTotalSek"
      ]
    },
    {
      "id": "cal2026H2Summer2",
      "op": "math.mul",
      "args": [
        "$n.h2SummerMonthlyTotalSek",
        {
          "int": "2"
        }
      ]
    },
    {
      "id": "cal2026H2Term4",
      "op": "math.mul",
      "args": [
        "$n.h2TermMonthlyTotalSek",
        {
          "int": "4"
        }
      ]
    },
    {
      "id": "cal2026H2_9m",
      "op": "math.add",
      "args": [
        "$n.cal2026H2Summer2",
        "$n.cal2026H2Term4"
      ]
    },
    {
      "id": "cal2026Total9mSek",
      "op": "math.add",
      "args": [
        "$n.cal2026H1_9m",
        "$n.cal2026H2_9m"
      ]
    },
    {
      "id": "cal2026H1_6",
      "op": "math.mul",
      "args": [
        "$n.h1TermMonthlyTotalSek",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "cal2026H2_6",
      "op": "math.mul",
      "args": [
        "$n.h2TermMonthlyTotalSek",
        {
          "int": "6"
        }
      ]
    },
    {
      "id": "cal2026Total12mSek",
      "op": "math.add",
      "args": [
        "$n.cal2026H1_6",
        "$n.cal2026H2_6"
      ]
    },
    {
      "id": "calendarYear2026TotalSek",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.cal2026Total12mSek",
        "$n.cal2026Total9mSek"
      ]
    },
    {
      "id": "h1AnnTerm9",
      "op": "math.mul",
      "args": [
        "$n.h1TermMonthlyTotalSek",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "h1AnnSummer3",
      "op": "math.mul",
      "args": [
        "$n.h1SummerMonthlyTotalSek",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "h1Ann9mSek",
      "op": "math.add",
      "args": [
        "$n.h1AnnTerm9",
        "$n.h1AnnSummer3"
      ]
    },
    {
      "id": "h1Ann12mSek",
      "op": "math.mul",
      "args": [
        "$n.h1TermMonthlyTotalSek",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "h1AnnualizedTotalSek",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h1Ann12mSek",
        "$n.h1Ann9mSek"
      ]
    },
    {
      "id": "h2AnnTerm9",
      "op": "math.mul",
      "args": [
        "$n.h2TermMonthlyTotalSek",
        {
          "int": "9"
        }
      ]
    },
    {
      "id": "h2AnnSummer3",
      "op": "math.mul",
      "args": [
        "$n.h2SummerMonthlyTotalSek",
        {
          "int": "3"
        }
      ]
    },
    {
      "id": "h2Ann9mSek",
      "op": "math.add",
      "args": [
        "$n.h2AnnTerm9",
        "$n.h2AnnSummer3"
      ]
    },
    {
      "id": "h2Ann12mSek",
      "op": "math.mul",
      "args": [
        "$n.h2TermMonthlyTotalSek",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "h2AnnualizedTotalSek",
      "op": "logic.if",
      "args": [
        "$n.isYear12m",
        "$n.h2Ann12mSek",
        "$n.h2Ann9mSek"
      ]
    },
    {
      "id": "fribeloppMonthlySavingSek",
      "op": "math.sub",
      "args": [
        "$n.h1TermMonthlyTotalSek",
        "$n.h2TermMonthlyTotalSek"
      ]
    },
    {
      "id": "fribeloppAnnualizedSavingSek",
      "op": "math.sub",
      "args": [
        "$n.h1AnnualizedTotalSek",
        "$n.h2AnnualizedTotalSek"
      ]
    }
  ],
  "outputs": [
    {
      "id": "chargeableIncomeSek",
      "ref": "$n.chargeableIncomeSek",
      "type": "money"
    },
    {
      "id": "aboveInkomsttak",
      "ref": "$n.aboveInkomsttak",
      "type": "boolean"
    },
    {
      "id": "belowFribelopp",
      "ref": "$n.belowFribelopp",
      "type": "boolean"
    },
    {
      "id": "c1RatePct",
      "ref": "$n.c1RatePct",
      "type": "integer"
    },
    {
      "id": "c2RatePct",
      "ref": "$n.c2RatePct",
      "type": "integer"
    },
    {
      "id": "c3RatePct",
      "ref": "$n.c3RatePct",
      "type": "integer"
    },
    {
      "id": "c4RatePct",
      "ref": "$n.c4RatePct",
      "type": "integer"
    },
    {
      "id": "c1BaseSek",
      "ref": "$n.c1BaseSek",
      "type": "money"
    },
    {
      "id": "c2BaseSek",
      "ref": "$n.c2BaseSek",
      "type": "money"
    },
    {
      "id": "c3BaseSek",
      "ref": "$n.c3BaseSek",
      "type": "money"
    },
    {
      "id": "c4BaseSek",
      "ref": "$n.c4BaseSek",
      "type": "money"
    },
    {
      "id": "c1TermSek",
      "ref": "$n.c1TermSek",
      "type": "money"
    },
    {
      "id": "c2TermSek",
      "ref": "$n.c2TermSek",
      "type": "money"
    },
    {
      "id": "c3TermSek",
      "ref": "$n.c3TermSek",
      "type": "money"
    },
    {
      "id": "c4TermSek",
      "ref": "$n.c4TermSek",
      "type": "money"
    },
    {
      "id": "c1SummerSek",
      "ref": "$n.c1SummerSek",
      "type": "money"
    },
    {
      "id": "c2SummerSek",
      "ref": "$n.c2SummerSek",
      "type": "money"
    },
    {
      "id": "c3SummerSek",
      "ref": "$n.c3SummerSek",
      "type": "money"
    },
    {
      "id": "c4SummerSek",
      "ref": "$n.c4SummerSek",
      "type": "money"
    },
    {
      "id": "baseMonthlyTotalSek",
      "ref": "$n.baseMonthlyTotalSek",
      "type": "money"
    },
    {
      "id": "termMonthlyTotalSek",
      "ref": "$n.termMonthlyTotalSek",
      "type": "money"
    },
    {
      "id": "summerMonthlyTotalSek",
      "ref": "$n.summerMonthlyTotalSek",
      "type": "money"
    },
    {
      "id": "allmanTermDiscountSek",
      "ref": "$n.allmanTermDiscountSek",
      "type": "money"
    },
    {
      "id": "annualizedTotalSek",
      "ref": "$n.annualizedTotalSek",
      "type": "money"
    },
    {
      "id": "h1TermMonthlyTotalSek",
      "ref": "$n.h1TermMonthlyTotalSek",
      "type": "money"
    },
    {
      "id": "h1SummerMonthlyTotalSek",
      "ref": "$n.h1SummerMonthlyTotalSek",
      "type": "money"
    },
    {
      "id": "h2TermMonthlyTotalSek",
      "ref": "$n.h2TermMonthlyTotalSek",
      "type": "money"
    },
    {
      "id": "h2SummerMonthlyTotalSek",
      "ref": "$n.h2SummerMonthlyTotalSek",
      "type": "money"
    },
    {
      "id": "h1AnnualizedTotalSek",
      "ref": "$n.h1AnnualizedTotalSek",
      "type": "money"
    },
    {
      "id": "h2AnnualizedTotalSek",
      "ref": "$n.h2AnnualizedTotalSek",
      "type": "money"
    },
    {
      "id": "calendarYear2026TotalSek",
      "ref": "$n.calendarYear2026TotalSek",
      "type": "money"
    },
    {
      "id": "fribeloppMonthlySavingSek",
      "ref": "$n.fribeloppMonthlySavingSek",
      "type": "money"
    },
    {
      "id": "fribeloppAnnualizedSavingSek",
      "ref": "$n.fribeloppAnnualizedSavingSek",
      "type": "money"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "termMonthlyTotalSek",
          "annualizedTotalSek",
          "calendarYear2026TotalSek",
          "fribeloppMonthlySavingSek"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "local",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "r0-case1-h2-above-cap-75k-1f",
      "r0-case1-h1-above-cap-75k-1f",
      "r0-case2-h2-below-cap-42k-2f",
      "r0-case2-h1-below-cap-42k-2f",
      "r0-case3-h2-mixed-3ch-65k",
      "r0-case3-h1-mixed-3ch-65k",
      "r0-case4-h2-4ch-35k",
      "r0-case4-h1-4ch-35k",
      "r0-case5a-allman-525h-free",
      "r0-case5b-allman-ext-25pct-9m",
      "r0-case5b-allman-ext-25pct-12m",
      "boundary-fribelopp-10000-zero",
      "boundary-fribelopp-10001-min",
      "boundary-fribelopp-10016-zero-krona",
      "boundary-fribelopp-10017-first-krona",
      "boundary-zero-income-h2",
      "boundary-zero-income-h1",
      "boundary-inkomsttak-exact-61560-3f-h2",
      "boundary-inkomsttak-below-61559-h2",
      "boundary-inkomsttak-61540-h2",
      "boundary-fritidshem-only-1ch-h2",
      "boundary-fritidshem-3ch-h2",
      "boundary-fritidshem-only-1ch-h1",
      "sibling-rank-allman-525h-child1",
      "allman-ext-30pct-9m-h2",
      "allman-ext-0pct-no-discount",
      "date-switch-2026-06-30-h1",
      "date-switch-2026-07-01-h2"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
