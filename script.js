
// =====================================
// 1. STAFF ACCOUNTS
// =====================================

var staffList = [
    { id: "2024692522", password: "marsya", name: "Marsya Maisarah Bt Ali Temrin" },
    { id: "2024662628", password: "debby", name: "Debby Herlena Venson" },
    { id: "2024650528", password: "rayyan", name: "Ahmed Fathi Rayyan" },
    { id: "2024477476", password: "adli", name: "Adli Afsar" }
];


// =====================================
// 2. PRODUCT DATA
// =====================================

var meds = [
    {
        id: 1,
        name: "Paracetamol 500mg",
        category: "Medical Supplies",
        subcategory: "Fever & Pain Relief",
        condition: "Fever",
        dose: "Follow the product label.",
        price: 4.50,
        stock: 120,
        image: "paracetamol500mg.avif"

    },
          {
        id: 11,
        name: "ORS B PLUS ORAL REHYDRATING SALT (ORANGE) 1G 50S",
        category: "Medical Supplies",
        subcategory: "Digestive Health",
        condition: "Diarrhoea",
        dose: "Follow the product label.",
        price: 1.50,
        stock: 200,
        image:"oralsalt.avif"
    },
   
    // =====================================
    // SKIN CARE - ACNE & BLEMISH
    // =====================================

    {
        id: 13,
        name: "QV Gentle 2S",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Skin care",
        dose: "Follow product instructions.",
        price: 35.00,
        stock: 40,
        image: "qvgentle2s.avif"
    },
    {
        id: 14,
        name: "Cetaphil Moisturizing Cream 453g",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Skin care",
        dose: "Follow product instructions.",
        price: 45.00,
        stock: 35,
        image: "cetaphilcream453g.avif"
    },
    {
        id: 15,
        name: "Sebamed Body & Face Wash",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Skin care",
        dose: "Follow product instructions.",
        price: 30.90,
        stock: 30,
        image: "sebamed200ml.avif"
    },
    {
        id: 16,
        name: "QV Skin Lotion",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Skin care",
        dose: "Follow product instructions.",
        price: 38.00,
        stock: 45,
        image: "qvskin40g.avif"
    },
    {
        id: 17,
        name: "Ceradan Skin Barrier Cream Repair",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Skin care",
        dose: "Follow product instructions.",
        price: 55.00,
        stock: 25,
        image: "ceradan80g2s.avif"
    },
    {
        id: 18,
        name: "QV Cream",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Skin care",
        dose: "Follow product instructions.",
        price: 42.00,
        stock: 40,
        image: "qvcream1kg.avif"
    },
    {
        id: 19,
        name: "Dermatix Ultra Gel",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Skin care",
        dose: "Follow product instructions.",
        price: 65.00,
        stock: 20,
        image: "dermatixgel30g.avif"
    },
    {
        id: 20,
        name: "CERAVE HYDRATING CLEANSER 473ML 2S FOC MOISTURISING CREAM 15ML",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Facial cleanser",
        dose: "Follow product instructions.",
        price: 36.08,
        stock: 35,
        image: "cerave473ml.avif"

    },
    {
        id: 21,
        name: "CERAVE FOAMING CLEANSER 473ML",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Facial cleanser",
        dose: "Follow product instructions.",
        price: 39.48,
        stock: 30,
        image: "ceravefoaming473.avif"

    },
    {
        id: 22,
        name: "SIMPLE REFRESHING FACIAL WASH GEL 150ML 2S",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Facial cleanser",
        dose: "Follow product instructions.",
        price: 16.38,
        stock: 50,
        image: "simple150ml2s.avif"

    },
       {
        id: 24,
        name: "HADA LABO PREMIUM WHITENING FACE WASH 100G",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Facial cleanser",
        dose: "Follow product instructions.",
        price: 23.34,
        stock: 35,
        image: "hadalabo100g.avif"

    },
       {
        id: 26,
        name: "SKINTIFIC PANTHENOL GENTLE GEL CLEANSER 120ML",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Facial cleanser",
        dose: "Follow product instructions.",
        price: 27.00,
        stock: 30,
        image: "skintific120ml.avif"

    },
    {
        id: 27,
        name: "COSMODERM NIACINAMIDE SOOTHING CREAM CLEANSER 125ML",
        category: "Skin Care",
        subcategory: "Acne & Blemish",
        condition: "Facial cleanser",
        dose: "Follow product instructions.",
        price: 17.43,
        stock: 40,
        image: "cosmoderm125ml.avif"

    },

    // =====================================
    // SUPPLEMENTS - VITAMINS & GENERAL HEALTH
    // =====================================

    {
        id: 28,
        name: "BLACKMORES MULTIVITAMINS + MINERALS 120S",
        category: "Supplements",
        subcategory: "Vitamins & General Health",
        condition: "General health",
        dose: "Follow product label.",
        price: 50.00,
        stock: 40,
        image: "blackmore120s.avif"

    },
    {
        id: 29,
        name: "Blackmores Vitamin C 500mg",
        category: "Supplements",
        subcategory: "Vitamins & General Health",
        condition: "Vitamin supplement",
        dose: "Follow product label.",
        price: 35.00,
        stock: 50,
        image: "blackmore500mg.avif"

    },
    {
        id: 30,
        name: "Blackmores Vitamin D3",
        category: "Supplements",
        subcategory: "Vitamins & General Health",
        condition: "Vitamin supplement",
        dose: "Follow product label.",
        price: 35.00,
        stock: 35,
        image: "blackmored3.avif"
    },
    {
        id: 31,
        name: "Swisse Ultiboost Vitamin C",
        category: "Supplements",
        subcategory: "Vitamins & General Health",
        condition: "Vitamin supplement",
        dose: "Follow product label.",
        price: 47.50,
        stock: 40,
        image: "swisse60s.avif"
    },
    {
        id: 32,
        name: "Swisse Ultiboost Vitamin D",
        category: "Supplements",
        subcategory: "Vitamins & General Health",
        condition: "Vitamin supplement",
        dose: "Follow product label.",
        price: 45.00,
        stock: 35,
        image: "swissed3.avif"

    },
    {
        id: 33,
        name: "Neurobion",
        category: "Supplements",
        subcategory: "Vitamins & General Health",
        condition: "Vitamin supplement",
        dose: "Follow product label.",
        price: 30.00,
        stock: 45,
        image: "neurobion.avif"

    },
    {
        id: 34,
        name: "APPETON MULTIVITAMIN LYSINE WITH PREBIOTICS 60S",
        category: "Supplements",
        subcategory: "Vitamins & General Health",
        condition: "General health",
        dose: "Follow product label.",
        price: 37.50,
        stock: 40,
        image: "appeton60s.avif"

    },
   // BONE & JOINT SUPPLEMENTS
{
    id: 36,
    name: "BLACKMORES GLUCOSAMINE 1500MG 30S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 69.90,
    stock: 30,
    image: "blackmores30s.avif"

},
{
    id: 37,
    name: "KORDELS MAGNESIUM BISGLYCINATE 30S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 39.90,
    stock: 30,
    image: "kordels30s.avif"

},
{
    id: 40,
    name: "BIO-LIFE VITA D3 1000 60S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 45.90,
    stock: 30,
    image: "biolifed3.avif"

},
{
    id: 42,
    name: "KORDELS GLUCOSAMINE + CHONDROITIN 3X90S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 55.90,
    stock: 30,
    image: "kordels3x90s.avif"

},
{
    id: 43,
    name: "SWISSE ULTIBOOST GLOW COLLAGEN COMPLEX 30S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 79.90,
    stock: 30,
    image: "swiss30s.avif"

},
{
    id: 44,
    name: "BLACKMORES BIO MAGNESIUM 60S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 49.90,
    stock: 30,
    image: "blackmore60s.avif"

},
{
    id: 45,
    name: "21ST CENTURY CALCIUM CITRATE PLUS D3 120S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 32.90,
    stock: 30,
    image: "21st.avif"

},
{
    id: 46,
    name: "BLACKMORES OMEGA-3 FISH OIL 1000MG 120S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 49.90,
    stock: 30,
    image: "blackmore120s.avif"

},
{
    id: 47,
    name: "KORDELS VIT C 1000MG+ZINC10MG+VIT D3 500IU EFFERVESCENT ORANGE 30S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 29.90,
    stock: 30,
    image: "kordelvitc.avif"

},
{
    id: 48,
    name: "Bio-Life Magnesium",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 45.90,
    stock: 30,
    image: "biolife100sx2.avif"
},
{
    id: 52,
    name: "KINOHIMITSU JPAN COLLAGEN DIAMOND 5300MG DRINK 50ML 32S+PREMIUM",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 69.90,
    stock: 30,
    image: "natureway60s.avif"

},
{
    id: 53,
    name: "NATURES WAY KIDS CALCIUM + VITAMIN D GUMMIES 60S",
    category: "Supplements",
    subcategory: "Bone & Joint Supplements",
    price: 59.90,
    stock: 30,
    image: "kordels30s.avif"

},
// FOOD & BEVERAGES
{
    id: 56,
    name: "Ensure Gold Vanilla 400g",
    category: "Food & Beverage",
    subcategory: "Nutrition Drinks",
    price: 65.90,
    stock: 30,
    image: "ensuregold800g.avif"
},
{
    id: 57,
    name: "Anlene Gold 5X 800g",
    category: "Food & Beverage",
    subcategory: "Nutrition Drinks",
    price: 59.90,
    stock: 30,
    image: "anlenegold5xplain.avif"
},
{
    id: 58,
    name: "Nestlé Nutren Optimum 400g",
    category: "Food & Beverage",
    subcategory: "Nutrition Drinks",
    price: 49.90,
    stock: 30,
    image: "nutren400g.avif"

},
{
    id: 59,
    name: "Milo Activ-Go 500ml",
    category: "Food & Beverage",
    subcategory: "Malt Drinks",
    price: 24.90,
    stock: 30,
    image: "milo500ml.avif"

},
{
    id: 61,
    name: "Quaker Instant Oatmeal 800g",
    category: "Food & Beverage",
    subcategory: "Breakfast & Cereals",
    price: 18.90,
    stock: 30,
    image: "quaker800g.avif"

},
{
    id: 62,
    name: "NESTLE ENERCAL COMPLETE 850G",
    category: "Food & Beverage",
    subcategory: "Nutrition Drinks",
    price: 16.90,
    stock: 30,
    image: "nestleenercal850g.avif"
   },
{
    id: 63,
    name: "FARM FRESH FULL CREAM MILK POWDER 800G",
    category: "Food & Beverage",
    subcategory: "Milk & Dairy",
    price: 35.90,
    stock: 30,
    image: "farmfreshmilk.avif"

},
{
    id: 64,
    name: "100PLUS Original 500ml",
    category: "Food & Beverage",
    subcategory: "Sports & Isotonic Drinks",
    price: 4.90,
    stock: 30,
    image: "100plus500ml.avif"
},
{
    id: 66,
    name: "Milo UHT 200ml",
    category: "Food & Beverage",
    subcategory: "Ready-to-Drink",
    price: 2.50,
    stock: 30,
    image: "milouht200ml.avif"

},
{
    id: 67,
    name: "ENSURE GOLD VANILLA RPB 220ML",
    category: "Food & Beverage",
    subcategory: "Ready-to-Drink",
    price: 9.90,
    stock: 30,
    image: "ensurevanilla220ml.avif"

},
{
    id: 68,
    name: "QUAKER OAT COOKIES HONEY NUTS 250G 10S",
    category: "Food & Beverage",
    subcategory: "Healthy Snacks",
    price: 12.90,
    stock: 30,
    image: "quakeroatcookies250g.avif"

},
{
    id: 70,
    name: "LOHAS ORGANIC SULTANA RAISINS 200G",
    category: "Food & Beverage",
    subcategory: "Healthy Snacks",
    price: 13.90,
    stock: 30,
    image: "lohasraisins200g.avif"

},
{
    id: 71,
    name: "RADIANT NATURAL ALMOND 200G X 2 (PROMO PACK)",
    category: "Food & Beverage",
    subcategory: "Healthy Snacks",
    price: 19.90,
    stock: 30,
    image: "almond.avif"

},
{
    id: 74,
    name: "V-SOY MULTI-GRAIN SOYA BEAN MILK UHT 1L",
    category: "Food & Beverage",
    subcategory: "Milk & Dairy",
    price: 7.90,
    stock: 30,
    image: "vsoy1l.avif"

},

// MEDICAL SUPPLIES

{
    id: 76,
    name: "Ural Effervescent Granules 4g 28s",
    category: "Medical Supplies",
    subcategory: "First Aid Supplies",
    price: 14.90,
    stock: 30,
    image: "ural.avif"
},
{
    id: 77,
    name: "Panadol Actifast 10sx10",
    category: "Medical Supplies",
    subcategory: "First Aid Supplies",
    price: 12.90,
    stock: 30,
    image: "actifast10sx10.avif"

},
{
    id: 78,
    name: "Dulcolax Tab 5mg 200s",
    category: "Medical Supplies",
    subcategory: "First Aid Supplies",
    price: 19.90,
    stock: 30,
    image: "dulcolax5mg.avif"
},
{
    id: 79,
    name: "Panadol Actifast 20s",
    category: "Medical Supplies",
    subcategory: "First Aid Supplies",
    price: 9.90,
    stock: 30,
    image: "actifast20s.avif"
},
{
    id: 80,
    name: "Gaviscon Action Liquid 10ml 5s",
    category: "Medical Supplies",
    subcategory: "First Aid Supplies",
    price: 15.90,
    stock: 30,
    image: "gaviscon10ml.avif"
},
{
    id: 81,
    name: "Convatec Aquacel AG Extra 10cmx10cm 10s",
    category: "Medical Supplies",
    subcategory: "First Aid Supplies",
    price: 89.90,
    stock: 30,
    image: "convatec10s.avif"
},
{
    id: 82,
    name: "FreeStyle Libre 2 Plus Sensor",
    category: "Medical Supplies",
    subcategory: "Health Monitor & Tests",
    price: 299.90,
    stock: 30,
    image: "libre2plus.avif"
},
{
    id: 83,
    name: "Axe Medicated Oil No.6 3ml",
    category: "Medical Supplies",
    subcategory: "First Aid Supplies",
    price: 5.90,
    stock: 30,
    image: "minyakkapak.avif"
},
{
    id: 84,
    name: "OneTouch Select Strip 25s",
    category: "Medical Supplies",
    subcategory: "Health Monitor & Tests",
    price: 39.90,
    stock: 30,
    image: "onentouch25s.avif"

},
{
    id: 85,
    name: "Accu-Chek Guide Strip 100s",
    category: "Medical Supplies",
    subcategory: "Health Monitor & Tests",
    price: 149.90,
    stock: 30,
    image: "accuchek100s.avif"

},
{
    id: 86,
    name: "On Call Vivid Blood Glucose Test Strips 25s",
    category: "Medical Supplies",
    subcategory: "Health Monitor & Tests",
    price: 39.90,
    stock: 30,
    image: "oncallvivid25s.avif"

},
{
    id: 87,
    name: "OneTouch Select Strip Value Pack 25sx2",
    category: "Medical Supplies",
    subcategory: "Health Monitor & Tests",
    price: 69.90,
    stock: 30,
    image: "onetouch25sx2.avif"

},
{
    id: 90,
    name: "Hospiguard Double Bar Reciprocal Walker Dark Green (MY09151L)",
    category: "Medical Supplies",
    subcategory: "Injury & Disability Support",
    price: 189.90,
    stock: 30,
    image: "hospiguarddoublebar.avif"

},
{
    id: 91,
    name: "Futuro Sport Tennis Elbow Support Adjustable",
    category: "Medical Supplies",
    subcategory: "Injury & Disability Support",
    price: 49.90,
    stock: 30,
    image: "3mfuturosport.avif"

},
{
    id: 92,
    name: "Ebene Bio-Ray Compression Socks S/M",
    category: "Medical Supplies",
    subcategory: "Injury & Disability Support",
    price: 39.90,
    stock: 30,
    image: "ebenebioraysm.avif"

},
{
    id: 93,
    name: "AHC Wheelchair WCA7 Waterproof Small Wheel",
    category: "Medical Supplies",
    subcategory: "Injury & Disability Support",
    price: 399.90,
    stock: 30,
    image: "ahcwheelchair.avif"

},
// MOM & BABY

{
    id: 94,
    name: "Morinaga BF-1 Infant Formula 700g",
    category: "Mom & Baby",
    subcategory: "Milk Formula",
    price: 79.90,
    stock: 30,
    image: "morinagabf700g.avif"

},
{
    id: 95,
    name: "Morinaga Chil-Kid 900g (1-3 Years) No Added Sucrose",
    category: "Mom & Baby",
    subcategory: "Milk Formula",
    price: 89.90,
    stock: 30,
    image: "morinagachilkid900g.avif"

},
{
    id: 96,
    name: "Sebamed Baby Bar 100g",
    category: "Mom & Baby",
    subcategory: "Baby Care",
    price: 19.90,
    stock: 30,
    image: "sebamed100g.avif"

},
{
    id: 97,
    name: "Sebamed Baby Cream 50ml",
    category: "Mom & Baby",
    subcategory: "Baby Care",
    price: 29.90,
    stock: 30,
    image: "sebamedcream50ml.avif"

},
{
    id: 98,
    name: "Morinaga BF-2 Follow-Up Formula 700g",
    category: "Mom & Baby",
    subcategory: "Milk Formula",
    price: 79.90,
    stock: 30,
    image: "morinagabf2700g.avif"

},
{
    id: 99,
    name: "Sudocrem Nappy Rash Cream 125g",
    category: "Mom & Baby",
    subcategory: "Baby Care",
    price: 25.90,
    stock: 30,
    image: "sudocremrash125g.avif"

},
{
    id: 100,
    name: "Similac Isomil Plus DHA (1-10 Years) 850g",
    category: "Mom & Baby",
    subcategory: "Milk Formula",
    price: 99.90,
    stock: 30,
    image: "similac850g.avif"

},
{
    id: 101,
    name: "Pureen Baby Wipe Fragrance-Free 100sx2",
    category: "Mom & Baby",
    subcategory: "Baby Care",
    price: 9.90,
    stock: 30,
    image: "pureenbaby100sx2.avif"

},
{
    id: 102,
    name: "BZU BZU Baby Laundry Detergent & Softener 2in1 1L",
    category: "Mom & Baby",
    subcategory: "Baby Detergent",
    price: 19.90,
    stock: 30,
    image: "bzubzubabydetergent.avif"
},
{
    id: 103,
    name: "BZU BZU Accessories Cleansing Foam Lemon Refill 400mlx2",
    category: "Mom & Baby",
    subcategory: "Feeding & Nursing Essentials",
    price: 19.90,
    stock: 30,
    image: "bzubzufoam.avif"
},
{
    id: 104,
    name: "Drypers Wee Wee Dry S 80s",
    category: "Mom & Baby",
    subcategory: "Baby Diapers",
    price: 29.90,
    stock: 30,
    image: "dryperswee80s.avif"
},
{
    id: 105,
    name: "Merries Super Premium Pant XXL 26s",
    category: "Mom & Baby",
    subcategory: "Baby Diapers",
    price: 39.90,
    stock: 30,
    image: "merriussupxxl.avif"
},
{
    id: 106,
    name: "Merries Super Premium Pants L 44s",
    category: "Mom & Baby",
    subcategory: "Baby Diapers",
    price: 49.90,
    stock: 30,
    image: "merriessup44s.avif"
},
{
    id: 107,
    name: "Diapex Wonder Pants XXL 36s",
    category: "Mom & Baby",
    subcategory: "Baby Diapers",
    price: 29.90,
    stock: 30,
    image: "diapexwonder36s.avif"
},
{
    id: 108,
    name: "Hoppi Diapers M 48s",
    category: "Mom & Baby",
    subcategory: "Baby Diapers",
    price: 25.90,
    stock: 30,
    image: "hoppi48s.avif"
},
{
    id: 109,
    name: "Hoppi Royal Dream Tape Diapers 56s",
    category: "Mom & Baby",
    subcategory: "Baby Diapers",
    price: 29.90,
    stock: 30,
    image: "hoppi56s.avif"
},
{
    id: 110,
    name: "BZU BZU Baby Accessories Cleansing Foam Original 500ml",
    category: "Mom & Baby",
    subcategory: "Feeding & Nursing Essentials",
    price: 15.90,
    stock: 30,
    image: "bzubzufoam.avif"
},
{
    id: 111,
    name: "Pureen Liquid Cleanser No Flavour Refill 600ml",
    category: "Mom & Baby",
    subcategory: "Feeding & Nursing Essentials",
    price: 12.90,
    stock: 30,
    image: "pureenliquid600ml.avif"
},
{
    id: 112,
    name: "BZU BZU Baby Accessories Cleansing Foam Lemon 500ml",
    category: "Mom & Baby",
    subcategory: "Feeding & Nursing Essentials",
    price: 15.90,
    stock: 30,
    image: "bzubzubabyfoam500ml.avif"
},
{
    id: 113,
    name: "Hegen Fast Flow Teat 2s",
    category: "Mom & Baby",
    subcategory: "Feeding & Nursing Essentials",
    price: 29.90,
    stock: 30,
    image: "hegen2s.avif"
},
{
    id: 114,
    name: "Hegen PCTO PPSU Feeding Bottle 330ml",
    category: "Mom & Baby",
    subcategory: "Feeding & Nursing Essentials",
    price: 89.90,
    stock: 30,
    image: "hegenbottle330ml.avif"
},
{
    id: 115,
    name: "PediaSure Peptigro Plain BIB 1.65kg",
    category: "Mom & Baby",
    subcategory: "Milk Formula",
    price: 159.90,
    stock: 30,
    image: "pediasureplain1.65kg.avif"
},
{
    id: 116,
    name: "Snow Step 3 Neo Kid Plus 900g",
    category: "Mom & Baby",
    subcategory: "Milk Formula",
    price: 79.90,
    stock: 30,
    image: "snowstep3.avif"
},
{
    id: 117,
    name: "Frisolac AR (0-12M) 400g",
    category: "Mom & Baby",
    subcategory: "Milk Formula",
    price: 59.90,
    stock: 30,
    image: "frisolac400g.avif"
},
// =====================================
// PERSONAL CARE - BATH & BODY
// =====================================

{
    id: 118,
    name: "GILLETTE FOAMY LEMON LIME 50G",
    category: "Personal Care",
    subcategory: "Bath & Body",
    price: 8.50,
    stock: 30,
    image: "gillete.avif"
},
{
    id: 119,
    name: "GILLETTE FUSION 5 RAZOR 1S",
    category: "Personal Care",
    subcategory: "Bath & Body",
    price: 29.90,
    stock: 30,
    image: "gillete1s.avif"
},
{
    id: 120,
    name: "GILLETTE VENUS COMFORTGLIDE WHITE TEA 3 BLADES CARTRIDGES 4S",
    category: "Personal Care",
    subcategory: "Bath & Body",
    price: 52.00,
    stock: 30,
    image: "gillete4s.avif"
},
{
    id: 121,
    name: "NIVEA FOR MEN DEODORANT DEEP DARKWOOD MAXXTECH SPRAY 150ML 2S",
    category: "Personal Care",
    subcategory: "Bath & Body",
    price: 30.34,
    stock: 30,
    image: "nivea2s.avif"
},
{
    id: 122,
    name: "AETOS ACTIVCOOL ICE SPRAY 150ML",
    category: "Personal Care",
    subcategory: "Bath & Body",
    price: 25.99,
    stock: 30,
    image: "aetos150ml.avif"
},
{
    id: 123,
    name: "NIXODREM MEN DEODORANT ACTIVE ROLL ON 50ML 2S",
    category: "Personal Care",
    subcategory: "Bath & Body",
    price: 9.94,
    stock: 30,
    image: "deodorant.avif"
},

// =====================================
// PERSONAL CARE - BEAUTY TOOLS AND ACCESSORIES
// =====================================

{
    id: 124,
    name: "DR MIST BODY HYGIENE FLOATATION FLUID SPRAY 75ML",
    category: "Personal Care",
    subcategory: "Beauty Tools and Accessories",
    price: 14.79,
    stock: 30,
    image: "drmist.avif"
},
{
    id: 125,
    name: "UUPY NAIL CLIPPER WITH FILE (8CM)",
    category: "Personal Care",
    subcategory: "Beauty Tools and Accessories",
    price: 8.90,
    stock: 30,
    image: "uuyp8cm.avif"
},
{
    id: 126,
    name: "UUPY 2S NAIL FILE/BUFFER",
    category: "Personal Care",
    subcategory: "Beauty Tools and Accessories",
    price: 9.90,
    stock: 30,
    image: "uuyp2s.avif"
},
{
    id: 127,
    name: "UUPY SILICON EAR PLUG 2 PAIRS",
    category: "Personal Care",
    subcategory: "Beauty Tools and Accessories",
    price: 6.90,
    stock: 30,
    image: "uuypear.avif"
},
{
    id: 128,
    name: "UUPY SHOWER CAP WITH RIBBON",
    category: "Personal Care",
    subcategory: "Beauty Tools and Accessories",
    price: 15.90,
    stock: 30,
    image: "uuypribbon.avif"
},
{
    id: 129,
    name: "UUPY HAIR CLIP 2S",
    category: "Personal Care",
    subcategory: "Beauty Tools and Accessories",
    price: 4.90,
    stock: 30,
    image: "uuypclip.avif"
},
{
    id: 130,
    name: "UUPY COSMETIC SCISSORS 1S",
    category: "Personal Care",
    subcategory: "Beauty Tools and Accessories",
    price: 11.90,
    stock: 30,
    image: "uuypguntin.avif"
},


];

// =====================================
// AUTOMATIC PRODUCT ID RENUMBERING
// =====================================

meds.forEach(function(med, index) {
    med.id = index + 1;
});

var currentStaff = null;
var customerCart = [];
// =====================================
// 3. STAFF LOGIN
// =====================================

document.getElementById("login-form").addEventListener("submit", function(event) {
    event.preventDefault();

    var id = document.getElementById("staff-id").value.trim();
    var password = document.getElementById("password").value.trim();

    var found = null;

    for (var i = 0; i < staffList.length; i++) {
        if (staffList[i].id === id && staffList[i].password === password) {
            found = staffList[i];
            break;
        }
    }

    if (found === null) {
        document.getElementById("login-error").textContent =
            "Wrong staff ID or password. Try again.";
        return;
    }

    currentStaff = found;

    document.getElementById("login-error").textContent = "";
    document.getElementById("staff-name").textContent = found.name;

    document.getElementById("login-page").classList.add("hidden");
    document.getElementById("app-page").classList.remove("hidden");

    fillFilter();
    showMedicines();
});


// =====================================
// 4. STAFF LOGOUT
// =====================================

function logout() {
    currentStaff = null;

    document.getElementById("staff-id").value = "";
    document.getElementById("password").value = "";

    document.getElementById("password").type = "password";
    document.getElementById("eye-open").classList.remove("hidden");
    document.getElementById("eye-off").classList.add("hidden");

    document.getElementById("app-page").classList.add("hidden");
    document.getElementById("login-page").classList.remove("hidden");
}


// =====================================
// 5. SHOW OR HIDE PASSWORD
// =====================================

function togglePassword() {
    var box = document.getElementById("password");

    if (box.type === "password") {
        box.type = "text";
        document.getElementById("eye-open").classList.add("hidden");
        document.getElementById("eye-off").classList.remove("hidden");
    } else {
        box.type = "password";
        document.getElementById("eye-open").classList.remove("hidden");
        document.getElementById("eye-off").classList.add("hidden");
    }
}


// =====================================
// 6. FIND MEDICINE
// =====================================

function findMed(id) {
    return meds.find(function(med) {
        return med.id === id;
    });
}


// =====================================
// 7. STAFF MEDICINE FILTER
// =====================================

function fillFilter() {
    var categories = [];

    meds.forEach(function(med) {
        var category = med.category || "Other";

        if (!categories.includes(category)) {
            categories.push(category);
        }
    });

    categories.sort();

    var filter = document.getElementById("filter");
    filter.innerHTML = '<option value="">All categories</option>';

    categories.forEach(function(category) {
        filter.innerHTML +=
            '<option value="' + category + '">' + category + '</option>';
    });
}

// =====================================
// 8. DISPLAY STAFF INVENTORY
// =====================================

function showMedicines() {
    var keyword = document.getElementById("search").value.toLowerCase();
    var chosen = document.getElementById("filter").value;

    var html = "";
    var count = 0;

    meds.forEach(function(med) {
        var category = med.category || "Other";
        var subcategory = med.subcategory || "General";

        var text = (
            med.name + " " + category + " " + subcategory
        ).toLowerCase();

        if (!text.includes(keyword)) return;
        if (chosen !== "" && category !== chosen) return;

        count++;

        var status = "Available";
        var statusClass = "available";

        if (med.stock <= 0) {
            status = "Out of Stock";
            statusClass = "low";
        } else if (med.stock <= 10) {
            status = "Low Stock";
            statusClass = "low";
        }

        html += `
            <div class="med">
                <div>
                    <div class="med-name">${med.name}</div>

                    <div class="med-info">
                        <span class="tag">${category}</span>
                        ${subcategory}
                    </div>

                    <div class="stock-info">
                        Stock left: <b>${med.stock}</b>
                        <span class="stock-status ${statusClass}">
                            ${status}
                        </span>
                    </div>
                </div>

                <div>
                    <div class="stock-update">
                        <input
                            type="number"
                            id="stock-add-${med.id}"
                            min="1"
                            placeholder="Add stock"
                        >

                        <button type="button" onclick="addStock(${med.id})">
                            Update
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    document.getElementById("med-list").innerHTML = html;

    document.getElementById("no-result").classList.toggle(
        "hidden",
        count !== 0
    );
}

// =====================================
// 9. UPDATE MEDICINE STOCK
// =====================================

function addStock(id) {
    var medicine = findMed(id);
    var input = document.getElementById("stock-add-" + id);
    var amount = parseInt(input.value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid stock quantity.");
        return;
    }

    medicine.stock += amount;

    alert(
        medicine.name + " stock updated!\n\n" +
        "New stock: " + medicine.stock
    );

    showMedicines();
    showCustomerMedicines();
}


// =====================================
// 10. HOMEPAGE NAVIGATION
// =====================================

function openStaff() {
    document.getElementById("home-page").classList.add("hidden");
    document.getElementById("login-page").classList.remove("hidden");
}

var selectedCategory = "All";
var selectedSubcategory = "All";

// =====================================
// OPEN CUSTOMER PAGE
// =====================================

function openCustomer() {
    document.getElementById("home-page").classList.add("hidden");
    document.getElementById("location-page").classList.add("hidden");
    document.getElementById("customer-checkout").classList.add("hidden");
    document.getElementById("customer-page").classList.remove("hidden");

    selectedCategory = "All";
    selectedSubcategory = "All";

    showSubcategories();
    showCustomerMedicines();
    showCustomerCart();
}

// =====================================
// OPEN STORE LOCATION PAGE
// =====================================

function openLocation() {
    document.getElementById("customer-page").classList.add("hidden");
    document.getElementById("customer-checkout").classList.add("hidden");
    document.getElementById("location-page").classList.remove("hidden");
}

function filterProducts(category) {
    selectedCategory = category;
    selectedSubcategory = "All";

    showSubcategories();
    showCustomerMedicines();
}

function showSubcategories() {
    var section = document.getElementById("subcategory-section");
    var container = document.getElementById("subcategory-buttons");

    container.innerHTML = "";

    var subcategories = [];

    meds.forEach(function(med) {
        if (selectedCategory === "All" || med.category === selectedCategory) {
            if (!subcategories.includes(med.subcategory)) {
                subcategories.push(med.subcategory);
            }
        }
    });

    if (subcategories.length === 0) {
        section.style.display = "none";
        return;
    }

    section.style.display = "block";

    var allButton = document.createElement("button");
    allButton.type = "button";
    allButton.textContent = "All Types";
    allButton.onclick = function() {
        selectedSubcategory = "All";
        showCustomerMedicines();
    };
    container.appendChild(allButton);

    subcategories.forEach(function(subcategory) {
        var button = document.createElement("button");
        button.type = "button";
        button.textContent = subcategory;

        button.onclick = function() {
            selectedSubcategory = subcategory;
            showCustomerMedicines();
        };

        container.appendChild(button);
    });
}


// =====================================
// 11. DISPLAY CUSTOMER MEDICINES
// =====================================


function showCustomerMedicines() {
    var container = document.getElementById("customer-medicines");
    container.innerHTML = "";

    var filteredMeds = meds.filter(function(med) {
        var categoryMatch =
            selectedCategory === "All" ||
            med.category === selectedCategory;

        var subcategoryMatch =
            selectedSubcategory === "All" ||
            med.subcategory === selectedSubcategory;

        return categoryMatch && subcategoryMatch;
    });

    if (filteredMeds.length === 0) {
        container.innerHTML =
            "<p>No products available in this category yet.</p>";
        return;
    }

    filteredMeds.forEach(function(med) {
        var product = document.createElement("div");
        product.className = "product-card";

        // Product image
        if (med.image) {
            var image = document.createElement("img");
            image.src = med.image;
            image.alt = med.name;
            image.className = "product-image";
            product.appendChild(image);
        }

        var name = document.createElement("h3");
        name.textContent = med.name;

        var type = document.createElement("p");
        type.textContent = med.subcategory;

        var price = document.createElement("p");
        price.textContent = "RM " + med.price.toFixed(2);

        var stock = document.createElement("p");
        stock.textContent = med.stock > 0
            ? med.stock + " available"
            : "Out of Stock";

        var button = document.createElement("button");
        button.type = "button";

        if (med.stock > 0) {
            button.textContent = "Add to Cart";
            button.onclick = function() {
                addCustomerToCart(med.id);
            };
        } else {
            button.textContent = "Out of Stock";
            button.disabled = true;
        }

        product.appendChild(name);
        product.appendChild(type);
        product.appendChild(price);
        product.appendChild(stock);
        product.appendChild(button);

        container.appendChild(product);
    });
}


// =====================================
// 12. ADD CUSTOMER MEDICINE TO CART
// =====================================

function addCustomerToCart(id) {
    var medicine = findMed(id);

    var existing = customerCart.find(function(item) {
        return item.id === id;
    });

    var currentQuantity = existing ? existing.quantity : 0;

    if (currentQuantity >= medicine.stock) {
        alert("Sorry, there is not enough stock available.");
        return;
    }

    if (existing) {
        existing.quantity++;
    } else {
        customerCart.push({
            id: id,
            quantity: 1
        });
    }

    showCustomerCart();
}


// =====================================
// 13. DISPLAY CUSTOMER CART
// =====================================


function showCustomerCart() {
    var cartArea = document.getElementById("customer-cart-items");
    var total = 0;

    cartArea.innerHTML = "";

    if (customerCart.length === 0) {
        cartArea.innerHTML = "<p>Your cart is empty.</p>";
    }

    customerCart.forEach(function(item) {
        var medicine = findMed(item.id);
        var subtotal = medicine.price * item.quantity;

        total += subtotal;

        cartArea.innerHTML += `
            <div class="cart-item-row">

                <div class="cart-product-info">
                    <h4>${medicine.name}</h4>
                    <p>RM ${medicine.price.toFixed(2)} each</p>
                </div>

                <div class="cart-quantity-controls">
                    <button type="button"
                        onclick="changeCustomerQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button type="button"
                        onclick="changeCustomerQuantity(${item.id}, 1)">+</button>
                </div>

                <div class="cart-item-price">
                    RM ${subtotal.toFixed(2)}
                </div>

            </div>
        `;
    });

    document.getElementById("customer-total").textContent =
        "RM " + total.toFixed(2);
}


// =====================================
// 14. CHANGE CUSTOMER CART QUANTITY
// =====================================

function changeCustomerQuantity(id, change) {
    var item = customerCart.find(function(cartItem) {
        return cartItem.id === id;
    });

    var medicine = findMed(id);

    if (!item) return;

    if (change > 0 && item.quantity >= medicine.stock) {
        alert("Sorry, there is not enough stock available.");
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {
        customerCart = customerCart.filter(function(cartItem) {
            return cartItem.id !== id;
        });
    }

    showCustomerCart();
}


// =====================================
// 15. CUSTOMER CHECKOUT
// =====================================
var deliveryFee = 5.00;
function showCustomerCheckout() {
    if (customerCart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    var subtotal = 0;

    customerCart.forEach(function(item) {
        var medicine = findMed(item.id);
        subtotal += medicine.price * item.quantity;
    });

    var total = subtotal + deliveryFee;

    document.getElementById("checkout-total").textContent =
        "RM " + total.toFixed(2);

    document.getElementById("customer-page").classList.add("hidden");
    document.getElementById("customer-checkout").classList.remove("hidden");
}

// =====================================
// 16. BACK TO SHOPPING
// =====================================

function backToCustomerCart() {
    document.getElementById("customer-checkout").classList.add("hidden");
    document.getElementById("customer-page").classList.remove("hidden");
}


function confirmCustomerOrder() {
    var name = document.getElementById("buyer-name").value.trim();
    var phone = document.getElementById("buyer-phone").value.trim();
    var address = document.getElementById("buyer-address").value.trim();

    var paymentChoice = document.querySelector(
        'input[name="customer-payment"]:checked'
    );

    if (name === "" || phone === "" || address === "") {
        alert("Please enter your name, phone number and delivery address.");
        return;
    }

    if (!paymentChoice) {
        alert("Please select a payment method.");
        return;
    }

    // Check stock before confirming
    for (var i = 0; i < customerCart.length; i++) {
        var item = customerCart[i];
        var medicine = findMed(item.id);

        if (!medicine || item.quantity > medicine.stock) {
            alert("Insufficient stock for " +
                (medicine ? medicine.name : "a product"));
            return;
        }
    }

    // Calculate subtotal
    var subtotal = 0;
    var receiptItems = "";

    customerCart.forEach(function(item) {
        var medicine = findMed(item.id);
        var itemTotal = medicine.price * item.quantity;

        subtotal += itemTotal;

        receiptItems += `
            <div class="receipt-item">
                <span>
                    ${medicine.name}<br>
                    ${item.quantity} × RM ${medicine.price.toFixed(2)}
                </span>
                <span>RM ${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });

    // Calculate final total
    var total = subtotal + deliveryFee;

    // Create receipt number and date
   // Create receipt number, date and time
var receiptNo = "HP-" + Date.now();

var orderDate = new Date();

var receiptDate = orderDate.toLocaleDateString("en-MY", {
    timeZone: "Asia/Kuala_Lumpur",
    day: "2-digit",
    month: "long",
    year: "numeric"
});

var receiptTime = orderDate.toLocaleTimeString("en-MY", {
    timeZone: "Asia/Kuala_Lumpur",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
});

    // Deduct stock
    customerCart.forEach(function(item) {
        var medicine = findMed(item.id);
        medicine.stock -= item.quantity;
    });

    // Generate receipt
    document.getElementById("customer-receipt").innerHTML = `
        <div class="receipt-header">
            <h1>HEALORA PHARMACY</h1>
            <p>Ktk sihat kmk happy.</p>
            <p>Kuching, Sarawak, Malaysia</p>
            <p>--------------------------------</p>
            <h3>SALES RECEIPT</h3>
        </div>

        <div class="receipt-details">
<p><b>Receipt No:</b> ${receiptNo}</p>
<p><b>Date:</b> ${receiptDate}</p>
<p><b>Time:</b> ${receiptTime} (MYT)</p>
<p><b>Customer:</b> ${name}</p>
            <p><b>Phone:</b> ${phone}</p>
            <p><b>Delivery Address:</b> ${address}</p>
            <p><b>Payment:</b> ${paymentChoice.value}</p>
        </div>

        <div class="receipt-items">
            <p><b>ITEMS PURCHASED</b></p>
            ${receiptItems}
        </div>

        <div class="receipt-total">
            <p>
                <span>Subtotal</span>
                <span>RM ${subtotal.toFixed(2)}</span>
            </p>

            <p>
                <span>Delivery Fee</span>
                <span>RM ${deliveryFee.toFixed(2)}</span>
            </p>

            <p class="receipt-grand-total">
                <span>TOTAL</span>
                <span>RM ${total.toFixed(2)}</span>
            </p>
        </div>

        <div class="receipt-thanks">
            <p>Thank you for shopping with us!</p>
            <p>We appreciate your support.</p>
            <p>*** PLEASE COME AGAIN ***</p>
        </div>
    `;

    // Clear customer cart and information
    customerCart = [];

    document.getElementById("buyer-name").value = "";
    document.getElementById("buyer-phone").value = "";
    document.getElementById("buyer-address").value = "";

    showCustomerCart();
    showMedicines();
    showCustomerMedicines();

    // Display receipt
    document.getElementById("customer-checkout").classList.add("hidden");
    document.getElementById("customer-page").classList.add("hidden");
    document.getElementById("customer-receipt-page").classList.remove("hidden");
}


// BACK TO SHOPPING AFTER RECEIPT
function closeCustomerReceipt() {
    document.getElementById("customer-receipt-page").classList.add("hidden");
    document.getElementById("customer-page").classList.remove("hidden");
}

// =====================================
// 18. BACK TO HOMEPAGE
// =====================================

function goHome() {
    document.getElementById("login-page").classList.add("hidden");
    document.getElementById("customer-page").classList.add("hidden");
    document.getElementById("customer-checkout").classList.add("hidden");
    document.getElementById("app-page").classList.add("hidden");

    document.getElementById("home-page").classList.remove("hidden");

    currentStaff = null;
}
// =====================================
// 19. LIVE MALAYSIA CLOCK
// =====================================

function updateClock() {
    var now = new Date();

    var timeElement = document.getElementById("live-time");
    var dateElement = document.getElementById("live-date");

    if (timeElement && dateElement) {
        timeElement.textContent = new Intl.DateTimeFormat("en-MY", {
            timeZone: "Asia/Kuala_Lumpur",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        }).format(now);

        dateElement.textContent = new Intl.DateTimeFormat("en-MY", {
            timeZone: "Asia/Kuala_Lumpur",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(now);
    }
}

updateClock();
setInterval(updateClock, 1000);

// =====================================
// 20. CUSTOMER PAGE LIVE CLOCK
// =====================================

function updateCustomerClock() {
    var now = new Date();

    var timeElement = document.getElementById("customer-live-time");
    var dateElement = document.getElementById("customer-live-date");

    if (timeElement && dateElement) {
        timeElement.textContent = new Intl.DateTimeFormat("en-MY", {
            timeZone: "Asia/Kuala_Lumpur",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        }).format(now);

        dateElement.textContent = new Intl.DateTimeFormat("en-MY", {
            timeZone: "Asia/Kuala_Lumpur",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(now);
    }
}

// Start customer clock
updateCustomerClock();
setInterval(updateCustomerClock, 1000);

