/* Catalog AX ACCES. Textele de produs se editează aici.
   Prețurile nu stau pe site: fiecare poziție intră în solicitarea de ofertă. */
window.AX_CATS = [
  {
    id: "marcaje",
    ro: "Marcaje și plăci tactile",
    en: "Tactile guidance",
    roBlurb: "Avertizare și ghidaj pe pardoseală, la scări, praguri și traversări.",
    enBlurb: "Warning and guidance surfaces at stairs, thresholds and crossings."
  },
  {
    id: "semnalizare",
    ro: "Semnalizare tactilă și Braille",
    en: "Tactile and Braille signs",
    roBlurb: "Indicatoare de ușă, etaj, încăpere, toaletă și planuri tactile.",
    enBlurb: "Door, floor, room and toilet signs, plus tactile plans."
  },
  {
    id: "echipamente",
    ro: "Echipamente pentru accesibilitate",
    en: "Accessibility equipment",
    roBlurb: "Bare fixe și rabatabile, scaune de duș, de baie și de cadă, accesorii și alarmă.",
    enBlurb: "Fixed and hinged grab bars, shower, bath and bathtub seats, fittings and WC alarms."
  },
  {
    id: "rampe",
    ro: "Rampe și soluții de acces",
    en: "Ramps and access",
    roBlurb: "Rampe, praguri și platforme pentru diferențe de nivel.",
    enBlurb: "Ramps, threshold bridges and platforms for level changes."
  },
  {
    id: "infrastructura",
    ro: "Semnalizare și infrastructură",
    en: "Signage and infrastructure",
    roBlurb: "Parcări, direcții, trepte, semnal acustic și bucle de inducție.",
    enBlurb: "Parking, directions, stairs, audible signs and hearing loops."
  }
];

window.AX_PRODUCTS = [
  {
    id: "placa-avertizare",
    code: "ACC-TA-01",
    cat: "marcaje",
    visual: "dots",
    materials: ["poliuretan", "pvc"],
    uses: ["interior", "exterior"],
    colors: ["galben", "gri", "negru"],
    unit: "buc",
    featured: true,
    ro: {
      name: "Placă tactilă de avertizare 30 × 30 cm",
      summary: "Placă cu suprafață punctată, pentru avertizarea zonelor periculoase, a scărilor și a schimbărilor de nivel.",
      specs: [
        ["Material", "Poliuretan sau PVC"],
        ["Dimensiuni modul", "300 × 300 × 6–8 mm"],
        ["Suprafață", "Butoni de avertizare"],
        ["Culori uzuale", "Galben, gri, negru"],
        ["Utilizare", "Interior și exterior"],
        ["Rol", "Avertizare la scară, rampă, peron, traversare"]
      ]
    },
    en: {
      name: "Warning tactile tile 30 × 30 cm",
      summary: "Truncated-dome tile that warns of hazards, stairs and changes in level.",
      specs: [
        ["Material", "Polyurethane or PVC"],
        ["Module size", "300 × 300 × 6–8 mm"],
        ["Surface", "Warning domes"],
        ["Usual colours", "Yellow, grey, black"],
        ["Use", "Indoor and outdoor"],
        ["Role", "Warning at stairs, ramps, platforms, crossings"]
      ]
    }
  },
  {
    id: "placa-ghidaj",
    code: "ACC-TA-02",
    cat: "marcaje",
    visual: "bars",
    materials: ["poliuretan", "pvc"],
    uses: ["interior", "exterior"],
    colors: ["galben", "gri", "negru"],
    unit: "buc",
    featured: true,
    ro: {
      name: "Placă tactilă de ghidaj 30 × 30 cm",
      summary: "Placă cu nervuri paralele, pentru traseul de orientare către intrare, lift, rampă sau recepție.",
      specs: [
        ["Material", "Poliuretan sau PVC"],
        ["Dimensiuni modul", "300 × 300 × 6–8 mm"],
        ["Suprafață", "Nervuri de ghidaj"],
        ["Culori uzuale", "Galben, gri, negru"],
        ["Utilizare", "Interior și exterior"],
        ["Rol", "Direcție pe culoare și spații deschise"]
      ]
    },
    en: {
      name: "Guidance tactile tile 30 × 30 cm",
      summary: "Parallel-bar tile that leads toward an entrance, lift, ramp or reception.",
      specs: [
        ["Material", "Polyurethane or PVC"],
        ["Module size", "300 × 300 × 6–8 mm"],
        ["Surface", "Guidance bars"],
        ["Usual colours", "Yellow, grey, black"],
        ["Use", "Indoor and outdoor"],
        ["Role", "Direction along corridors and open floors"]
      ]
    }
  },
  {
    id: "marcaj-inox",
    code: "ACC-TA-03",
    cat: "marcaje",
    visual: "studs",
    materials: ["inox"],
    uses: ["interior", "exterior"],
    colors: ["inox"],
    unit: "set",
    ro: {
      name: "Marcaj tactil din inox",
      summary: "Butoni sau bare din inox, pentru pardoseli unde marcajul metalic trebuie să rămână discret și rezistent.",
      specs: [
        ["Material", "Oțel inoxidabil"],
        ["Forme", "Buton de avertizare sau bară de ghidaj"],
        ["Utilizare", "Interior și exterior"],
        ["Montaj", "Încastrare sau fixare mecanică, pe suport stabil"],
        ["Confirmare", "Pasul și desenul se stabilesc pe plan"]
      ]
    },
    en: {
      name: "Stainless steel tactile studs",
      summary: "Steel domes or bars for floors where the marking should stay discreet and hard-wearing.",
      specs: [
        ["Material", "Stainless steel"],
        ["Forms", "Warning stud or guidance bar"],
        ["Use", "Indoor and outdoor"],
        ["Fixing", "Recessed or mechanical, on a stable substrate"],
        ["Confirmation", "Spacing and layout are set on the drawing"]
      ]
    }
  },
  {
    id: "marcaj-poliuretan",
    code: "ACC-TA-04",
    cat: "marcaje",
    visual: "strip",
    materials: ["poliuretan", "pvc"],
    uses: ["interior", "exterior"],
    colors: ["galben", "gri", "negru"],
    unit: "ml",
    ro: {
      name: "Marcaj tactil din poliuretan sau PVC",
      summary: "Benzi și module turnate, pentru trasee continue acolo unde placa de 30 cm nu urmărește geometria.",
      specs: [
        ["Material", "Poliuretan sau PVC"],
        ["Livrare", "La metru liniar sau module"],
        ["Culori uzuale", "Galben, gri, negru"],
        ["Utilizare", "Interior și exterior"],
        ["Rol", "Avertizare sau ghidaj, după profilul ales"]
      ]
    },
    en: {
      name: "Polyurethane or PVC tactile marking",
      summary: "Cast strips and modules for continuous routes where a 30 cm tile does not follow the geometry.",
      specs: [
        ["Material", "Polyurethane or PVC"],
        ["Supply", "Linear metre or modules"],
        ["Usual colours", "Yellow, grey, black"],
        ["Use", "Indoor and outdoor"],
        ["Role", "Warning or guidance, depending on the profile"]
      ]
    }
  },
  {
    id: "benzi-tactile",
    code: "ACC-TA-05",
    cat: "marcaje",
    visual: "band",
    materials: ["poliuretan", "pvc"],
    uses: ["interior", "exterior"],
    colors: ["galben", "gri", "negru"],
    unit: "ml",
    ro: {
      name: "Benzi tactile pentru interior și exterior",
      summary: "Bandă de atenționare la marginea scării, a rampei sau a peroanelor, acolo unde nu se montează un câmp întreg de plăci.",
      specs: [
        ["Material", "Poliuretan sau PVC"],
        ["Livrare", "Metru liniar"],
        ["Culori uzuale", "Galben, gri, negru"],
        ["Utilizare", "Interior și exterior"],
        ["Rol", "Linie de atenționare, nu înlocuiește câmpul de avertizare acolo unde normativul cere suprafață"]
      ]
    },
    en: {
      name: "Indoor and outdoor tactile strips",
      summary: "Attention strip at the edge of a stair, ramp or platform, where a full tile field is not used.",
      specs: [
        ["Material", "Polyurethane or PVC"],
        ["Supply", "Linear metre"],
        ["Usual colours", "Yellow, grey, black"],
        ["Use", "Indoor and outdoor"],
        ["Role", "Attention line. It does not replace a warning field where the code requires an area"]
      ]
    }
  },
  {
    id: "braille-usa",
    code: "ACC-BR-01",
    cat: "semnalizare",
    visual: "braille",
    materials: ["acril", "inox"],
    uses: ["interior"],
    colors: ["negru", "inox", "alb"],
    unit: "buc",
    featured: true,
    ro: {
      name: "Indicator Braille pentru uși",
      summary: "Plăcuță cu text în relief și Braille, montată lângă ușă, pentru identificarea încăperii fără să se citească doar vizual.",
      specs: [
        ["Material", "Acril sau inox"],
        ["Conținut", "Denumire în relief și Braille"],
        ["Utilizare", "Interior"],
        ["Personalizare", "Textul se dă la ofertă"],
        ["Montaj", "Pe perete, pe partea mânerului, la înălțime de citire"]
      ]
    },
    en: {
      name: "Braille door sign",
      summary: "Plate with raised text and Braille, fixed beside the door so the room can be identified by touch.",
      specs: [
        ["Material", "Acrylic or stainless steel"],
        ["Content", "Raised name and Braille"],
        ["Use", "Indoor"],
        ["Custom", "Wording is confirmed in the quote"],
        ["Fixing", "On the wall, latch side, at reading height"]
      ]
    }
  },
  {
    id: "numar-etaj",
    code: "ACC-BR-02",
    cat: "semnalizare",
    visual: "floor",
    materials: ["acril", "inox"],
    uses: ["interior"],
    colors: ["negru", "inox", "alb"],
    unit: "buc",
    ro: {
      name: "Număr de etaj tactil",
      summary: "Număr de etaj în relief și Braille, pentru casa scării și holul liftului.",
      specs: [
        ["Material", "Acril sau inox"],
        ["Conținut", "Număr în relief și Braille"],
        ["Utilizare", "Interior"],
        ["Personalizare", "Numerotarea clădirii se confirmă la ofertă"],
        ["Loc", "Casa scării, paliere, hol lift"]
      ]
    },
    en: {
      name: "Tactile floor number",
      summary: "Raised floor number with Braille for the stair core and the lift lobby.",
      specs: [
        ["Material", "Acrylic or stainless steel"],
        ["Content", "Raised numeral and Braille"],
        ["Use", "Indoor"],
        ["Custom", "The building’s numbering is confirmed in the quote"],
        ["Place", "Stairs, landings, lift lobby"]
      ]
    }
  },
  {
    id: "indicator-incapere",
    code: "ACC-BR-03",
    cat: "semnalizare",
    visual: "room",
    materials: ["acril"],
    uses: ["interior"],
    colors: ["negru", "alb", "albastru"],
    unit: "buc",
    ro: {
      name: "Indicator pentru încăperi",
      summary: "Indicatoare pentru birouri, săli și cabinete, cu denumire în relief și, la cerere, Braille.",
      specs: [
        ["Material", "Acril"],
        ["Conținut", "Denumire, număr, eventual Braille"],
        ["Utilizare", "Interior"],
        ["Personalizare", "Lista de încăperi se atașează la solicitare"],
        ["Serii", "Se pot livra seturi pentru un etaj întreg"]
      ]
    },
    en: {
      name: "Room sign",
      summary: "Signs for offices, halls and cabinets, with a raised name and Braille on request.",
      specs: [
        ["Material", "Acrylic"],
        ["Content", "Name, number, Braille if required"],
        ["Use", "Indoor"],
        ["Custom", "The room schedule is attached to the enquiry"],
        ["Sets", "A full floor can be supplied as one set"]
      ]
    }
  },
  {
    id: "indicator-toaleta",
    code: "ACC-BR-04",
    cat: "semnalizare",
    visual: "wc",
    materials: ["acril", "inox"],
    uses: ["interior"],
    colors: ["albastru", "negru", "alb"],
    unit: "buc",
    ro: {
      name: "Indicator pentru toalete, inclusiv accesibile",
      summary: "Pictogramă și text pentru grupuri sanitare, cu variantă pentru cabina accesibilă.",
      specs: [
        ["Material", "Acril sau inox"],
        ["Variante", "Femei, bărbați, mixt, cabină accesibilă"],
        ["Conținut", "Pictogramă, text în relief, Braille la cerere"],
        ["Utilizare", "Interior"],
        ["Notă", "Pictograma nu ține locul echipării cabinei"]
      ]
    },
    en: {
      name: "Toilet sign, including accessible cabins",
      summary: "Pictogram and text for washrooms, with a version for the accessible cabin.",
      specs: [
        ["Material", "Acrylic or stainless steel"],
        ["Versions", "Women, men, universal, accessible cabin"],
        ["Content", "Pictogram, raised text, Braille on request"],
        ["Use", "Indoor"],
        ["Note", "The pictogram does not replace the cabin fittings"]
      ]
    }
  },
  {
    id: "harta-tactila",
    code: "ACC-BR-05",
    cat: "semnalizare",
    visual: "map",
    materials: ["acril", "pvc"],
    uses: ["interior"],
    colors: ["alb", "negru"],
    unit: "set",
    custom: true,
    ro: {
      name: "Hartă și plan tactil",
      summary: "Plan de orientare cu relief, legendă și Braille, executat după planul clădirii.",
      specs: [
        ["Material", "Acril sau PVC, în straturi"],
        ["Conținut", "Plan, legendă, punct „ești aici”, Braille"],
        ["Utilizare", "Interior, la intrare sau în nodul de circulație"],
        ["Bază", "Plan de arhitectură actualizat"],
        ["Execuție", "Pe proiect, nu din stoc"]
      ]
    },
    en: {
      name: "Tactile map and plan",
      summary: "Raised orientation plan with a legend and Braille, made from the building drawing.",
      specs: [
        ["Material", "Layered acrylic or PVC"],
        ["Content", "Plan, legend, you-are-here point, Braille"],
        ["Use", "Indoor, at the entrance or a circulation node"],
        ["Base", "Current architectural plan"],
        ["Making", "To order, not from stock"]
      ]
    }
  },
  {
    id: "bara-sprijin",
    code: "ACC-EQ-01",
    cat: "echipamente",
    visual: "grab",
    materials: ["inox"],
    uses: ["interior"],
    colors: ["inox"],
    unit: "buc",
    featured: true,
    ro: {
      name: "Bară de sprijin din inox",
      summary: "Bară dreaptă sau în L pentru vasul de closet, duș și traseul de transfer.",
      specs: [
        ["Material", "Oțel inoxidabil"],
        ["Forme", "Dreaptă sau în L"],
        ["Lungimi uzuale", "300, 400, 600 și 800 mm, alte lungimi la cerere"],
        ["Utilizare", "Interior, mediu umed"],
        ["Montaj", "Pe perete cu rezistență confirmată în proiect"],
        ["Notă", "Poziția față de vas se desenează, nu se alege din poză"]
      ]
    },
    en: {
      name: "Stainless steel grab bar",
      summary: "Straight or L-shaped bar for the WC, the shower and the transfer side.",
      specs: [
        ["Material", "Stainless steel"],
        ["Forms", "Straight or L-shaped"],
        ["Usual lengths", "300, 400, 600 and 800 mm, other lengths on request"],
        ["Use", "Indoor, wet room"],
        ["Fixing", "Into a wall whose strength is confirmed in the design"],
        ["Note", "Position relative to the pan is drawn, not picked from a photo"]
      ]
    }
  },
  {
    id: "maner-toaleta",
    code: "ACC-EQ-02",
    cat: "echipamente",
    visual: "handle",
    materials: ["inox"],
    uses: ["interior"],
    colors: ["inox"],
    unit: "buc",
    ro: {
      name: "Mâner de sprijin pentru toaletă",
      summary: "Mâner orizontal lângă vas, pentru ridicare și stabilizare, în completarea barelor de pe pereții laterali.",
      specs: [
        ["Material", "Oțel inoxidabil"],
        ["Rol", "Sprijin la closet"],
        ["Utilizare", "Interior"],
        ["Variante", "Fix, lângă vas"],
        ["Confirmare", "Lungimea se alege după cotele cabinei"]
      ]
    },
    en: {
      name: "WC support rail",
      summary: "Horizontal rail beside the pan, for standing and balance, together with the side grab bars.",
      specs: [
        ["Material", "Stainless steel"],
        ["Role", "Support at the WC"],
        ["Use", "Indoor"],
        ["Versions", "Fixed, beside the pan"],
        ["Confirmation", "Length follows the cabin dimensions"]
      ]
    }
  },
  {
    id: "scaun-dus",
    code: "ACC-EQ-03",
    cat: "echipamente",
    visual: "seat",
    materials: ["inox"],
    uses: ["interior"],
    colors: ["inox"],
    unit: "buc",
    ro: {
      name: "Scaun de duș",
      summary: "Scaun rabatabil din inox, pentru dușul accesibil, cu șezut care se ridică când cabina rămâne liberă.",
      specs: [
        ["Material", "Oțel inoxidabil, șezut rezistent la apă"],
        ["Tip", "Rabatabil"],
        ["Utilizare", "Interior, zonă udă"],
        ["Montaj", "Pe perete portant"],
        ["Confirmare", "Adâncimea și înălțimea se verifică pe planul cabinei"]
      ]
    },
    en: {
      name: "Shower seat",
      summary: "Folding stainless seat for an accessible shower, lifted clear when the cabin is empty.",
      specs: [
        ["Material", "Stainless steel, water-resistant seat"],
        ["Type", "Folding"],
        ["Use", "Indoor, wet area"],
        ["Fixing", "On a load-bearing wall"],
        ["Confirmation", "Depth and height are checked on the cabin drawing"]
      ]
    }
  },
  {
    id: "bara-rabatabila",
    code: "ACC-EQ-06",
    cat: "echipamente",
    visual: "handle",
    materials: ["inox"],
    uses: ["interior"],
    colors: ["inox", "alb"],
    unit: "buc",
    ro: {
      name: "Bară de sprijin rabatabilă",
      summary: "Bară care se ridică spre perete, ca lângă vas sau în duș să rămână loc de transfer când nu e folosită.",
      specs: [
        ["Material", "Oțel inoxidabil sau finisaj alb"],
        ["Tip", "Rabatabilă"],
        ["Utilizare", "Interior, mediu umed"],
        ["Montaj", "Pe perete a cărui rezistență se confirmă în proiect"],
        ["Confirmare", "Lungimea se alege după cabina desenată"]
      ]
    },
    en: {
      name: "Hinged grab bar",
      summary: "A bar that lifts toward the wall, so the transfer side by the pan or in the shower stays clear when it is not in use.",
      specs: [
        ["Material", "Stainless steel, or a white finish"],
        ["Type", "Hinged"],
        ["Use", "Indoor, wet room"],
        ["Fixing", "Into a wall whose strength is confirmed in the design"],
        ["Confirmation", "Length follows the drawn cabin"]
      ]
    }
  },
  {
    id: "scaun-baie-reglabil",
    code: "ACC-EQ-07",
    cat: "echipamente",
    visual: "seat",
    materials: ["aluminiu"],
    uses: ["interior"],
    colors: ["alb"],
    unit: "buc",
    ro: {
      name: "Scaun de baie reglabil",
      summary: "Scaun de sine stătător, cu înălțime reglabilă, pentru duș sau lângă cadă. Nu înlocuiește scaunul rabatabil prins pe perete.",
      specs: [
        ["Tip", "De sine stătător, înălțime reglabilă"],
        ["Variante", "Cu sau fără spătar. Șezutul poate fi fix sau rotativ"],
        ["Utilizare", "Interior, zonă udă"],
        ["Șezut", "Cu fante, ca apa să nu rămână pe el"],
        ["Confirmare", "Înălțimea și lățimea se verifică la ofertă"]
      ]
    },
    en: {
      name: "Adjustable bath seat",
      summary: "A freestanding seat with adjustable height, for the shower or beside the bath. It does not replace the wall-mounted folding seat.",
      specs: [
        ["Type", "Freestanding, height-adjustable"],
        ["Versions", "With or without a backrest. The seat can be fixed or swivel"],
        ["Use", "Indoor, wet area"],
        ["Seat", "Slotted, so water does not sit on it"],
        ["Confirmation", "Height and width are checked in the quote"]
      ]
    }
  },
  {
    id: "scaun-cada",
    code: "ACC-EQ-08",
    cat: "echipamente",
    visual: "seat",
    materials: ["aluminiu"],
    uses: ["interior"],
    colors: ["alb"],
    unit: "buc",
    ro: {
      name: "Scaun pentru cadă",
      summary: "Șezut la cadă, cu spătar, ca persoana să stea la marginea căzii. Nu este scaunul rabatabil de duș.",
      specs: [
        ["Tip", "Șezut la cadă"],
        ["Variante", "Cu sau fără spătar"],
        ["Utilizare", "Interior"],
        ["Potrivire", "Lățimea se confirmă pe cada din proiect"],
        ["Notă", "Poziția față de cadă se desenează, nu se alege din poză"]
      ]
    },
    en: {
      name: "Bathtub seat",
      summary: "A seat at the bath, with a backrest, so a person can sit at the rim. It is not the folding shower seat.",
      specs: [
        ["Type", "Seat at the bathtub"],
        ["Versions", "With or without a backrest"],
        ["Use", "Indoor"],
        ["Fit", "Width is confirmed against the bath in the design"],
        ["Note", "Position relative to the bath is drawn, not picked from a photo"]
      ]
    }
  },
  {
    id: "accesorii-baie",
    code: "ACC-EQ-04",
    cat: "echipamente",
    visual: "bath",
    materials: ["inox"],
    uses: ["interior"],
    colors: ["inox"],
    unit: "set",
    ro: {
      name: "Accesorii pentru băi accesibile",
      summary: "Set de cârlige, etajeră și suport de hârtie, la înălțime utilizabilă din scaunul rulant.",
      specs: [
        ["Material", "Oțel inoxidabil"],
        ["Conținut orientativ", "Cârlig, etajeră, port-hârtie"],
        ["Utilizare", "Interior"],
        ["Notă", "Lista exactă se potrivește cu finisajele alese de proiectant"],
        ["Montaj", "Înălțimile se cotează în proiect"]
      ]
    },
    en: {
      name: "Accessible bathroom accessories",
      summary: "Hooks, shelf and paper holder at a height that can be used from a wheelchair.",
      specs: [
        ["Material", "Stainless steel"],
        ["Typical contents", "Hook, shelf, paper holder"],
        ["Use", "Indoor"],
        ["Note", "The exact list follows the finishes chosen by the designer"],
        ["Fixing", "Heights are dimensioned in the design"]
      ]
    }
  },
  {
    id: "alarma-sanitara",
    code: "ACC-EQ-05",
    cat: "echipamente",
    visual: "alarm",
    materials: ["compozit"],
    uses: ["interior"],
    colors: ["alb"],
    unit: "set",
    ro: {
      name: "Sistem de alarmă pentru grup sanitar",
      summary: "Cordon de tragere și buton, cu semnal în afara cabinei, pentru situația în care o persoană are nevoie de ajutor.",
      specs: [
        ["Componente", "Cordon, buton de anulare, semnalizare exterioară"],
        ["Utilizare", "Cabină de toaletă accesibilă"],
        ["Alimentare", "Se stabilește cu instalația electrică a clădirii"],
        ["Montaj", "Cordonul ajunge până aproape de pardoseală"],
        ["Notă", "Traseul și resetul se coordonează cu proiectul de instalații"]
      ]
    },
    en: {
      name: "Accessible WC alarm",
      summary: "Pull cord and reset button, with a signal outside the cabin, for a person who needs help.",
      specs: [
        ["Parts", "Cord, reset button, indicator outside the room"],
        ["Use", "Accessible toilet cabin"],
        ["Supply", "Coordinated with the building electrics"],
        ["Fixing", "The cord reaches close to the floor"],
        ["Note", "Route and reset are coordinated with the services design"]
      ]
    }
  },
  {
    id: "rampa-modulara",
    code: "ACC-RA-01",
    cat: "rampe",
    visual: "ramp",
    materials: ["aluminiu"],
    uses: ["interior", "exterior"],
    colors: ["aluminiu"],
    unit: "set",
    ro: {
      name: "Rampă modulară",
      summary: "Module de rampă din aluminiu, compuse pe diferența de nivel a intrării sau a unui prag interior înalt.",
      specs: [
        ["Material", "Aluminiu"],
        ["Tip", "Module care se pot înseria"],
        ["Utilizare", "Interior și exterior"],
        ["Proiectare", "Lungimea rezultă din înălțime și din panta admisă"],
        ["Suprafață", "Rizuri antiderapante"]
      ]
    },
    en: {
      name: "Modular ramp",
      summary: "Aluminium ramp modules built up for an entrance or a high internal threshold.",
      specs: [
        ["Material", "Aluminium"],
        ["Type", "Modules that can be joined"],
        ["Use", "Indoor and outdoor"],
        ["Design", "Length follows the rise and the permitted slope"],
        ["Surface", "Anti-slip ribs"]
      ]
    }
  },
  {
    id: "rampa-aluminiu",
    code: "ACC-RA-02",
    cat: "rampe",
    visual: "alu",
    materials: ["aluminiu"],
    uses: ["interior", "exterior"],
    colors: ["aluminiu"],
    unit: "buc",
    ro: {
      name: "Rampă din aluminiu",
      summary: "Rampă dintr-o bucată, pentru o diferență de nivel cunoscută, la intrare sau între două finisaje.",
      specs: [
        ["Material", "Aluminiu"],
        ["Tip", "Element continuu"],
        ["Utilizare", "Interior și exterior"],
        ["Date necesare", "Înălțime, lățime liberă, tipul suportului"],
        ["Suprafață", "Antiderapantă"]
      ]
    },
    en: {
      name: "Aluminium ramp",
      summary: "One-piece ramp for a known change in level, at an entrance or between two finishes.",
      specs: [
        ["Material", "Aluminium"],
        ["Type", "Continuous piece"],
        ["Use", "Indoor and outdoor"],
        ["Data needed", "Rise, clear width, substrate"],
        ["Surface", "Anti-slip"]
      ]
    }
  },
  {
    id: "rampa-prag",
    code: "ACC-RA-03",
    cat: "rampe",
    visual: "threshold",
    materials: ["aluminiu", "cauciuc"],
    uses: ["interior", "exterior"],
    colors: ["negru", "aluminiu"],
    unit: "buc",
    featured: true,
    ro: {
      name: "Rampă pentru prag",
      summary: "Piesă scurtă care acoperă un prag de ușă, ca roata și bastonul să nu se oprească în muchie.",
      specs: [
        ["Material", "Aluminiu sau cauciuc"],
        ["Rol", "Racord la pragul ușii"],
        ["Utilizare", "Interior și exterior"],
        ["Date necesare", "Înălțimea pragului și lățimea ușii"],
        ["Notă", "Pragurile înalte pot cere rampă, nu doar un profil scurt"]
      ]
    },
    en: {
      name: "Threshold ramp",
      summary: "A short piece over a door threshold so a wheel or a cane does not stop on the edge.",
      specs: [
        ["Material", "Aluminium or rubber"],
        ["Role", "Bridge at the door sill"],
        ["Use", "Indoor and outdoor"],
        ["Data needed", "Sill height and door width"],
        ["Note", "A high sill may need a ramp, not only a short profile"]
      ]
    }
  },
  {
    id: "platforma-acces",
    code: "ACC-RA-04",
    cat: "rampe",
    visual: "platform",
    materials: ["aluminiu", "inox"],
    uses: ["exterior"],
    colors: ["aluminiu"],
    unit: "set",
    custom: true,
    ro: {
      name: "Platformă de acces",
      summary: "Platformă cu balustradă pentru intrarea care nu poate fi rezolvată doar cu o rampă scurtă.",
      specs: [
        ["Material", "Aluminiu, balustradă din aluminiu sau inox"],
        ["Utilizare", "Exterior, intrări și diferențe mari de nivel"],
        ["Date necesare", "Cote, fotografii, planul intrării"],
        ["Execuție", "Pe proiect"],
        ["Include", "Podină antiderapantă și balustradă, după soluția desenată"]
      ]
    },
    en: {
      name: "Access platform",
      summary: "A railed platform for an entrance that cannot be solved with a short ramp alone.",
      specs: [
        ["Material", "Aluminium, rail in aluminium or stainless steel"],
        ["Use", "Outdoor entrances and larger changes in level"],
        ["Data needed", "Levels, photos, entrance plan"],
        ["Making", "To order"],
        ["Includes", "Anti-slip deck and rail, as drawn"]
      ]
    }
  },
  {
    id: "diferenta-nivel",
    code: "ACC-RA-05",
    cat: "rampe",
    visual: "level",
    materials: ["aluminiu"],
    uses: ["interior", "exterior"],
    colors: ["aluminiu"],
    unit: "set",
    custom: true,
    ro: {
      name: "Soluție pentru diferențe de nivel",
      summary: "Combinație de rampă, podest și protecție laterală, desenată pe cotele reale ale clădirii.",
      specs: [
        ["Material", "Aluminiu"],
        ["Componente", "Rampă, podest de odihnă, bordură, după caz"],
        ["Utilizare", "Interior și exterior"],
        ["Bază", "Secțiune cu înălțimi și lățimea disponibilă"],
        ["Execuție", "Pe proiect, după verificarea pantei admise"]
      ]
    },
    en: {
      name: "Level-change solution",
      summary: "A combination of ramp, landing and side protection, drawn to the building’s real levels.",
      specs: [
        ["Material", "Aluminium"],
        ["Parts", "Ramp, rest landing, kerb, as required"],
        ["Use", "Indoor and outdoor"],
        ["Base", "A section with heights and the available width"],
        ["Making", "To order, after the permitted slope is checked"]
      ]
    }
  },
  {
    id: "indicator-parcare",
    code: "ACC-IN-01",
    cat: "infrastructura",
    visual: "parking",
    materials: ["aluminiu", "acril"],
    uses: ["exterior"],
    colors: ["albastru", "alb"],
    unit: "buc",
    featured: true,
    ro: {
      name: "Indicator pentru parcare accesibilă",
      summary: "Panou și, la cerere, marcaj de stâlp pentru locul rezervat lângă intrarea accesibilă.",
      specs: [
        ["Material", "Aluminiu sau acril"],
        ["Conținut", "Simbol de accesibilitate, săgeată dacă locul nu e în fața panoului"],
        ["Utilizare", "Exterior"],
        ["Montaj", "Pe stâlp sau pe fațadă, vizibil din fluxul de circulație"],
        ["Notă", "Panoul nu rezervă locul dacă marcajul de pardoseală lipsește din proiect"]
      ]
    },
    en: {
      name: "Accessible parking sign",
      summary: "A panel and, on request, a post sign for the reserved bay beside the accessible entrance.",
      specs: [
        ["Material", "Aluminium or acrylic"],
        ["Content", "Access symbol, arrow if the bay is not in front of the sign"],
        ["Use", "Outdoor"],
        ["Fixing", "On a post or the façade, visible from the traffic flow"],
        ["Note", "The sign does not reserve the bay if the floor marking is missing from the design"]
      ]
    }
  },
  {
    id: "semnalizare-directionala",
    code: "ACC-IN-02",
    cat: "infrastructura",
    visual: "direction",
    materials: ["aluminiu", "acril"],
    uses: ["interior", "exterior"],
    colors: ["albastru", "alb", "negru"],
    unit: "buc",
    ro: {
      name: "Semnalizare direcțională",
      summary: "Săgeți către lift, rampă și intrarea accesibilă, ca traseul să fie găsit înainte de obstacol.",
      specs: [
        ["Material", "Aluminiu sau acril"],
        ["Mesaje uzuale", "Lift, rampă, intrare accesibilă, grup sanitar"],
        ["Utilizare", "Interior și exterior"],
        ["Personalizare", "Textul și sensul săgeții se dau pe schema de traseu"],
        ["Montaj", "În nodurile de decizie, nu doar la destinație"]
      ]
    },
    en: {
      name: "Directional signage",
      summary: "Arrows to the lift, the ramp and the accessible entrance, so the route is found before the obstacle.",
      specs: [
        ["Material", "Aluminium or acrylic"],
        ["Usual messages", "Lift, ramp, accessible entrance, washroom"],
        ["Use", "Indoor and outdoor"],
        ["Custom", "Wording and arrow direction follow the route diagram"],
        ["Fixing", "At decision points, not only at the destination"]
      ]
    }
  },
  {
    id: "profil-treapta",
    code: "ACC-IN-03",
    cat: "infrastructura",
    visual: "nosing",
    materials: ["aluminiu", "pvc"],
    uses: ["interior", "exterior"],
    colors: ["galben", "gri", "negru"],
    unit: "ml",
    ro: {
      name: "Profil antiderapant pentru trepte",
      summary: "Muchie de treaptă cu contrast și aderență, ca prima și ultima treaptă să se citească la timp.",
      specs: [
        ["Material", "Aluminiu sau PVC"],
        ["Livrare", "Metru liniar"],
        ["Culori uzuale", "Galben, gri, negru"],
        ["Utilizare", "Interior și exterior"],
        ["Rol", "Contrast și aderență pe muchie. Nu înlocuiește câmpul tactil de avertizare de la capul scării"]
      ]
    },
    en: {
      name: "Anti-slip stair nosing",
      summary: "A stair edge with contrast and grip, so the first and last steps can be read in time.",
      specs: [
        ["Material", "Aluminium or PVC"],
        ["Supply", "Linear metre"],
        ["Usual colours", "Yellow, grey, black"],
        ["Use", "Indoor and outdoor"],
        ["Role", "Contrast and grip on the edge. It does not replace the warning tactile field at the head of the stair"]
      ]
    }
  },
  {
    id: "semnal-audio-vizual",
    code: "ACC-IN-04",
    cat: "infrastructura",
    visual: "signal",
    materials: ["compozit"],
    uses: ["interior"],
    colors: ["alb"],
    unit: "set",
    ro: {
      name: "Semnalizare vizuală și sonoră",
      summary: "Semnal de atenționare care nu se bazează doar pe sunet sau doar pe lumină, pentru uși, ghișee și puncte de așteptare.",
      specs: [
        ["Componente", "Semnal luminos și semnal sonor, după scenariu"],
        ["Utilizare", "Interior"],
        ["Locuri uzuale", "Ghișeu, ușă de acces, sală de așteptare"],
        ["Coordonare", "Cu proiectul electric și cu scenariul de utilizare"],
        ["Notă", "Nu înlocuiește alarma de incendiu a clădirii"]
      ]
    },
    en: {
      name: "Visual and audible signal",
      summary: "An attention signal that does not rely on sound alone or light alone, for doors, counters and waiting points.",
      specs: [
        ["Parts", "Light and sound, according to the scenario"],
        ["Use", "Indoor"],
        ["Typical places", "Counter, access door, waiting room"],
        ["Coordination", "With the electrical design and the use scenario"],
        ["Note", "It does not replace the building fire alarm"]
      ]
    }
  },
  {
    id: "bucla-inductie",
    code: "ACC-IN-05",
    cat: "infrastructura",
    visual: "loop",
    materials: ["compozit"],
    uses: ["interior"],
    colors: ["negru"],
    unit: "set",
    custom: true,
    ro: {
      name: "Sistem de inducție auditivă",
      summary: "Buclă de inducție pentru recepții, săli și ghișee, ca proteza auditivă să primească sunetul direct.",
      specs: [
        ["Tip", "Buclă de inducție (hearing loop)"],
        ["Utilizare", "Interior"],
        ["Locuri", "Recepție, ghișeu, sală de ședințe"],
        ["Date necesare", "Suprafața, sursa audio, planul încăperii"],
        ["Execuție", "Pe proiect, cu semn de informare la intrarea în zonă"]
      ]
    },
    en: {
      name: "Hearing loop",
      summary: "An induction loop for receptions, rooms and counters, so a hearing aid receives the sound directly.",
      specs: [
        ["Type", "Audio-frequency induction loop"],
        ["Use", "Indoor"],
        ["Places", "Reception, counter, meeting room"],
        ["Data needed", "Area, audio source, room plan"],
        ["Making", "To order, with an information sign at the zone entrance"]
      ]
    }
  }
];
