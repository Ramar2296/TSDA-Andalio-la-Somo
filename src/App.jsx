import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// SYLLABUS DATABASE — 100% FROM TET 2023 MUHTASARI (Project Knowledge)
// Structure: DB[somo][darasa] = { umahiriMkuu:[{ mkuu, mahususi:[{ ms, shughuli:[{ namba, maelezo, mbinu, zana, kigezo }] }] }] }
// NOTE: No 4th level — syllabus has only: UM → UMS → Shughuli(a/b/c...)
// ═══════════════════════════════════════════════════════════════════════════════

const DB = {
  "Kiswahili": {
    color:"#0d47a1", emoji:"📚", vipindi:{III:5,IV:5,V:5,VI:5},
    ref:"Massamba, D.P.B. et al. (2001). SAMIKISA. TUKI. | TET (2023). Muhtasari wa Somo la Kiswahili Elimu ya Msingi Darasa la III-VI. Wizara ya Elimu.",
    III:[
      { mkuu:"1.0 Kuwasiliana katika miktadha mbalimbali", mahususi:[
        { ms:"1.1 Kutambua matamshi ya sauti mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kutamka herufi mwambatano: ngw, ndw, njw, mbw, nzw", mbinu:"Oneshombinu; Maswali na majibu; Uchambuzi wa matini; Mchezo (kadi/vyumba vya kuchora)", zana:"Kadi za herufi, matini, manila, kalamu rashasha, chatipindu, video, tableti", kigezo:"Sauti zimetamkwa kwa usahihi", vipindi:21 },
          { n:"(b)", maelezo:"Kutamka sauti mwambatano katika silabi, maneno, sentensi, habari", mbinu:"Igizodhima; Kitanza ndimi", zana:"Kadi za herufi, matini", kigezo:"Sauti zimetamkwa kwa usahihi katika silabi, maneno, sentensi na habari" }
        ]},
        { ms:"1.2 Kuendeleza mazungumzo katika miktadha mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kutumia msamiati wa maisha ya kila siku; kuanzisha/kuendeleza mazungumzo kwa kujiamini", mbinu:"Igizodhima; Mchezo wa maneno", zana:"Picha, michoro, vitu halisi, sidii, kinasasauti, kompyuta", kigezo:"Msamiati umetumika kwa kujiamini", vipindi:22 },
          { n:"(b)", maelezo:"Kubaini maneno yenye maana sawa na kinyume", mbinu:"Hadithi; Ziara", zana:"Picha, michoro, vitu halisi", kigezo:"Yamebainishwa kwa usahihi" },
          { n:"(c)", maelezo:"Kuelezea vitu — umoja na wingi", mbinu:"Uchunguzi; Oneshombinu", zana:"Vitu halisi, picha", kigezo:"Vimeelezewa kwa usahihi" },
          { n:"(d)", maelezo:"Kuuliza na kujibu maswali", mbinu:"Majadiliano; Mkufu", zana:"Picha, vitu halisi", kigezo:"Yameulizwa/kujibiwa kwa ufasaha" },
          { n:"(e)", maelezo:"Kubadili kiimbo kulingana na hisia/muktadha", mbinu:"Masimulizi", zana:"Sidii, kinasasauti", kigezo:"Kimebadilishwa kwa usahihi" },
          { n:"(f)", maelezo:"Kuanzisha/kumalizia vitendawili, methali, nahau", mbinu:"Uchunguzi (picha/vitu); Mchezo (timu mbili)", zana:"Picha, vitu halisi", kigezo:"Vimeanzishwa/kumaliziwa kwa usahihi" }
        ]},
        { ms:"1.3 Kutumia maandishi katika mawasiliano", shughuli:[
          { n:"(a)", maelezo:"Kuandika kifungu — alama za uakifishaji: nukta (.) mshangao (!) kiulizo (?) mkato (,)", mbinu:"Imla; Mchezo", zana:"Kompyuta, tableti, kadi za alama, picha, vitu halisi", kigezo:"Kimeandikwa kwa usahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kuandika kifungu — viunganishi vya ushikamani", mbinu:"Majadiliano", zana:"Matini, kompyuta", kigezo:"Kimeandikwa kwa viunganishi" },
          { n:"(c)", maelezo:"Kutumia alama za uakifishaji kwa usahihi wakati wa imla", mbinu:"Majadiliano; Masimulizi (rekodiwa)", zana:"Matini, kompyuta", kigezo:"Zimetumika kwa usahihi" },
          { n:"(d)", maelezo:"Kutumia vihusishi: nyuma ya, mbele ya, juu ya, kando ya, chini ya, katikati ya, pembeni ya", mbinu:"Oneshombinu", zana:"Vitu halisi, picha", kigezo:"Vimetumika kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kuonesha uelewa wa jambo alilolisikiliza/kulisoma", mahususi:[
        { ms:"2.1 Kuonesha stadi za kusikiliza na kuelewa", shughuli:[
          { n:"(a)", maelezo:"Kusikiliza mazungumzo — mambo ya msingi katika miktadha mbalimbali", mbinu:"Masimulizi", zana:"Sidii, kompyuta, redio, tableti, kamusi", kigezo:"Yamesikilizwa", vipindi:22 },
          { n:"(b)", maelezo:"Kutumia maneno aliyoyasikia katika miktadha mingine", mbinu:"Oneshombinu (picha/vitu)", zana:"Picha, vitu halisi", kigezo:"Yametumika kwa usahihi" },
          { n:"(c)", maelezo:"Kutumia kamusi kupata maana ya msamiati mpya — matini fupi sahili", mbinu:"Hadithi; Kazimradi", zana:"Kamusi, matini fupi sahili", kigezo:"Kamusi imetumika" },
          { n:"(d)", maelezo:"Kujibu maswali yanayotokana na matini", mbinu:"Midia; Majadiliano", zana:"Matini, kompyuta, redio", kigezo:"Yamejibiwa kwa usahihi" }
        ]},
        { ms:"2.2 Kusoma matini kwa ufasaha na ufahamu", shughuli:[
          { n:"(a)", maelezo:"Kusoma matini fupi sahili — kasi mwafaka, matamshi sahihi", mbinu:"Oneshombinu (mwalimu anasoma kwanza)", zana:"Matini fupi sahili, saa, kinasasauti, redio, kompyuta, tableti", kigezo:"Zimesomwa kwa kasi/matamshi sahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kusoma sentensi — kupanda/kushuka kwa mawimbi ya sauti", mbinu:"Uchunguzi (TEHAMA); Maswali na majibu", zana:"Matini, TEHAMA", kigezo:"Zimesomwa kwa ufasaha" },
          { n:"(c)", maelezo:"Kueleza ujumbe mkuu wa matini fupi iliyosomwa", mbinu:"Maswali na majibu", zana:"Matini fupi sahili", kigezo:"Umeelezwa kwa ufasaha" }
        ]}
      ]},
      { mkuu:"3.0 Kuwasilisha hoja kwa mazungumzo na maandishi", mahususi:[
        { ms:"3.1 Kuandika matini mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kuandika sentensi mbalimbali kwa usahihi", mbinu:"Mchezo (kadi za maneno)", zana:"Kadi za sentensi, picha za matukio", kigezo:"Zimeandikwa kwa usahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kupanga sentensi zilizochanganywa kwa mtiririko sahihi", mbinu:"Maswali na majibu; Ziara", zana:"Kadi za sentensi, picha", kigezo:"Zimepangwa kwa usahihi" },
          { n:"(c)", maelezo:"Kuandika matini fupi — mpangilio sahihi wa maneno na alama za uakifishaji", mbinu:"Majadiliano", zana:"Matini, kompyuta, tableti", kigezo:"Imeandikwa kwa usahihi" }
        ]},
        { ms:"3.2 Kuchanganua mawazo yaliyowasilishwa katika matini mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kubainisha msamiati katika matini fupi sahili", mbinu:"Kazimradi; Hadithi", zana:"Matini fupi sahili, redio, kamusi, televisheni", kigezo:"Umebainishwa", vipindi:22 },
          { n:"(b)", maelezo:"Kuchambua mawazo makuu katika matini fupi sahili", mbinu:"Changanyakete", zana:"Matini fupi sahili", kigezo:"Yamechambuliwa kwa ufanisi" }
        ]},
        { ms:"3.3 Kuonesha stadi za awali za ubunifu wa kazi za Kiswahili", shughuli:[
          { n:"(a)", maelezo:"Kusimulia hadithi fupi sahili", mbinu:"Masimulizi", zana:"Michoro, hadithi fupi sahili, vielelezo, picha", kigezo:"Zimesimuliwa kwa usahihi", vipindi:22 }
        ]}
      ]}
    ],
    IV:[
      { mkuu:"1.0 Kuwasiliana katika miktadha mbalimbali", mahususi:[
        { ms:"1.1 Kuendeleza mazungumzo katika miktadha mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kulinganisha vitu — maneno: kuliko, zaidi ya, kama, mithili ya, mfano wa", mbinu:"Oneshombinu; Maswali na majibu (jedwali)", zana:"Orodha ya nahau/methali, vitu halisi, michoro, picha", kigezo:"Vimelinganishwa kwa ufasaha", vipindi:38 },
          { n:"(b)", maelezo:"Kusimulia matukio — njeo: uliopo (-na-), uliopita (-li-), ujao (-ta-), timilifu (-me-), mazoea (hu-)", mbinu:"Ramani ya dhana; Maswali na majibu", zana:"Orodha ya methali/nahau, picha", kigezo:"Yamesimuliwa kwa usahihi" },
          { n:"(c)", maelezo:"Kujieleza kwa kujiamini", mbinu:"Mdahalo; Igizo", zana:"Vitu halisi, picha", kigezo:"Kumefanyika kwa ufasaha" },
          { n:"(d)", maelezo:"Kuunga mkono/kupinga wazo kwa hoja na mifano", mbinu:"Ngonjera", zana:"Matini, kamusi", kigezo:"Wazo limeungwa mkono/kupingwa" },
          { n:"(e)", maelezo:"Kutumia nahau na methali katika mazungumzo", mbinu:"Picha na maelezo; Hadithi", zana:"Orodha ya nahau/methali, picha", kigezo:"Zimetumiwa vizuri" }
        ]},
        { ms:"1.2 Kutumia maandishi katika mawasiliano kulingana na miktadha", shughuli:[
          { n:"(a)", maelezo:"Kutunga matini sahili — alama: kistari kifupi (-), mkwaju (/), mabano (), funga/fungua semi (\" \")", mbinu:"Majadiliano", zana:"Barua za kirafiki, bahasha, stempu, kompyuta, tableti, kadi za alama", kigezo:"Zimetungwa kwa usahihi", vipindi:30 },
          { n:"(b)", maelezo:"Kutumia nyakati na hali kwa usahihi — kifungu cha habari", mbinu:"Kusoma matini (kubaini na kupiga mstari)", zana:"Matini, kompyuta", kigezo:"Vimetumika kwa usahihi" },
          { n:"(c)", maelezo:"Kuandika matini sahili — mtiririko sahihi wa mawazo", mbinu:"Masimulizi (picha zinazojenga habari)", zana:"Picha, kompyuta", kigezo:"Imeandikwa kwa usahihi" },
          { n:"(d)", maelezo:"Kuandika barua ya kirafiki — muundo sahihi", mbinu:"Majadiliano (kujadili vipengele); Majigambo", zana:"Barua za kirafiki, bahasha, stempu, kompyuta", kigezo:"Imeandikwa kwa muundo sahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kuonesha uelewa wa jambo alilolisikiliza/kulisoma", mahususi:[
        { ms:"2.1 Kuonesha stadi za kusikiliza na kuelewa", shughuli:[
          { n:"(a)", maelezo:"Kusikiliza hadithi", mbinu:"Hadithi (redio/TV/kinasasauti); Masimulizi", zana:"Hadithi, kinasasauti, sidii, kompyuta, tableti, redio", kigezo:"Imesikilizwa kwa umakini", vipindi:30 },
          { n:"(b)", maelezo:"Kubaini hisia za msimuliaji — kupanda/kushuka kwa mawimbi", mbinu:"Hadithi (mwalimu anasimuliana na mhusika)", zana:"Hadithi, kinasasauti", kigezo:"Zimebainishwa kwa usahihi" },
          { n:"(c)", maelezo:"Kubaini ujumbe mkuu kutoka hadithi", mbinu:"Majadiliano (vikundi)", zana:"Hadithi, matini", kigezo:"Umebainishwa" }
        ]},
        { ms:"2.2 Kusoma matini kwa ufasaha na ufahamu", shughuli:[
          { n:"(a)", maelezo:"Kusoma matini fupi sahili kwa ufasaha", mbinu:"Ziara (maktaba); Kusoma kwa sauti", zana:"Matini fupi sahili, kamusi", kigezo:"Imesomwa kwa ufasaha", vipindi:22 },
          { n:"(b)", maelezo:"Kujibu maswali kutoka matini fupi", mbinu:"Maswali na majibu; Karatasi tembezi", zana:"Matini fupi sahili, kamusi", kigezo:"Yamejibiwa kwa usahihi" },
          { n:"(c)", maelezo:"Kutumia msamiati na semi mpya", mbinu:"Kusoma matini; Maswali na majibu", zana:"Matini, kamusi", kigezo:"Vimetumiwa kwa usahihi" }
        ]}
      ]},
      { mkuu:"3.0 Kuwasilisha hoja kwa mazungumzo na maandishi", mahususi:[
        { ms:"3.1 Kuwasilisha hoja kwa mazungumzo katika miktadha mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kubaini msamiati/vifungu — kujenga/kupinga hoja (mf. hoja yako ni nzuri lakini...)", mbinu:"Majadiliano; Mdahalo", zana:"Kamusi, matini mbalimbali", kigezo:"Vimebainishwa kwa usahihi", vipindi:20 },
          { n:"(b)", maelezo:"Kutoa maoni kwa msamiati wa kujenga/kupinga hoja", mbinu:"Mdahalo; Mchezo (igizo la kikao cha darasa)", zana:"Kamusi, matini", kigezo:"Yametolewa kwa staha" },
          { n:"(c)", maelezo:"Kujenga hoja kwa mfuatano na ushikamani wa kimantiki", mbinu:"Mchezo (kadi za sentensi); Maswali na majibu (kuoanisha)", zana:"Kadi za sentensi, kamusi", kigezo:"Zimejengwa kwa ushikamani" }
        ]},
        { ms:"3.2 Kuandika matini mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kusoma matini fupi sahili", mbinu:"Usomaji wa matini (sauti na kimya); Ziara (maktaba)", zana:"Matini fupi sahili, kamusi", kigezo:"Zimesomwa", vipindi:22 },
          { n:"(b)", maelezo:"Kueleza maana ya semi mpya", mbinu:"Usomaji wa matini; Kazimradi; Maswali na majibu", zana:"Matini, kamusi", kigezo:"Zimeelezwa kwa usahihi" },
          { n:"(c)", maelezo:"Kuwasilisha mawazo makuu", mbinu:"Usomaji wa matini (kufupisha); Mchezo (safu mbili)", zana:"Matini fupi sahili", kigezo:"Yamewasilishwa kwa usahihi" }
        ]},
        { ms:"3.3 Kuonesha stadi za awali za ubunifu wa kazi za Kiswahili", shughuli:[
          { n:"(a)", maelezo:"Kutunga hadithi fupi sahili", mbinu:"Majadiliano; Masimulizi; Igizo", zana:"Picha, vielelezo, michoro, hadithi fupi sahili", kigezo:"Zimetungwa vizuri", vipindi:15 }
        ]}
      ]}
    ],
    V:[
      { mkuu:"1.0 Kuwasiliana katika miktadha mbalimbali", mahususi:[
        { ms:"1.1 Kuendeleza mazungumzo katika miktadha mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kutumia msamiati kusimulia matukio/habari/vitu kwa kujiamini", mbinu:"Oneshombinu (picha za mfuatano)", zana:"Kamusi, orodha ya methali na nahau", kigezo:"Msamiati umetumika kwa kujiamini", vipindi:21 },
          { n:"(b)", maelezo:"Kubainisha nafsi (umoja na wingi) katika mazungumzo", mbinu:"Picha na maelezo; Mchezo (sentensi katika nafsi zote)", zana:"Picha, matini", kigezo:"Nafsi tatu zimebainishwa" },
          { n:"(c)", maelezo:"Kutumia nahau na methali", mbinu:"Masimulizi", zana:"Orodha ya methali na nahau", kigezo:"Zimetumiwa kwa usahihi" }
        ]},
        { ms:"1.2 Kutumia maandishi katika mawasiliano kulingana na miktadha", shughuli:[
          { n:"(a)", maelezo:"Kuandika kifungu — alama: nuktapacha (:), nuktamkato (;), ritifaa ('), nuktakatishi (...)", mbinu:"Majadiliano; Imla", zana:"Barua za kiofisi, kompyuta, kamusi, kadi za alama", kigezo:"Kimeandikwa kwa usahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kutumia msamiati sahihi katika uandishi wa insha", mbinu:"Majadiliano (wazo la kila aya)", zana:"Insha mbalimbali, kamusi", kigezo:"Msamiati sahihi umetumika" },
          { n:"(c)", maelezo:"Kuandika barua ya kiofisi — muundo sahihi", mbinu:"Majigambo; Maswali na majibu", zana:"Barua za kiofisi, kompyuta, tableti", kigezo:"Imeandikwa kwa muundo wake" }
        ]}
      ]},
      { mkuu:"2.0 Kuonesha uelewa wa jambo alilolisikiliza/kulisoma", mahususi:[
        { ms:"2.1 Kuonesha stadi za kusikiliza na kuelewa", shughuli:[
          { n:"(a)", maelezo:"Kusimulia hadithi aliyoisikiliza kwa usahihi", mbinu:"Majadiliano; Masimulizi (maisha wakati wa likizo)", zana:"Hadithi, redio, kamusi, tableti, sidii, kompyuta", kigezo:"Imesimuliwa kwa usahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kutafsiri ujumbe mkuu wa hadithi kwa mazingira halisi", mbinu:"Maswali na majibu; Bakuli la samaki", zana:"Hadithi, matini", kigezo:"Umetafsiriwa kwa usahihi" },
          { n:"(c)", maelezo:"Kuhusianisha mienendo ya wahusika na mazingira halisi", mbinu:"Majadiliano; Uchunguzi (wasifu wa mhusika)", zana:"Hadithi, matini", kigezo:"Imehusianishwa kwa usahihi" },
          { n:"(d)", maelezo:"Kufafanua maana ya nahau na methali kutoka hadithi", mbinu:"Mchezo (kadi za nahau/methali); Mchezo (timu mbili)", zana:"Kadi za nahau/methali, hadithi", kigezo:"Zimefafanuliwa kwa usahihi" }
        ]},
        { ms:"2.2 Kusoma matini kwa ufasaha na ufahamu", shughuli:[
          { n:"(a)", maelezo:"Kusoma matini ndefu sahili", mbinu:"Maswali na majibu; Kazimradi (maktaba)", zana:"Matini bunifu na zisizo bunifu ndefu sahili", kigezo:"Zimesomwa kwa ufahamu", vipindi:22 },
          { n:"(b)", maelezo:"Kuwasilisha mawazo makuu ya matini ndefu", mbinu:"Maswali na majibu; Majadiliano", zana:"Matini ndefu sahili", kigezo:"Yamewasilishwa kwa usahihi" }
        ]}
      ]},
      { mkuu:"3.0 Kuwasilisha hoja kwa mazungumzo na maandishi", mahususi:[
        { ms:"3.1 Kuwasilisha hoja kwa mazungumzo katika miktadha mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kutoa hoja — msamiati unaoendana na muktadha", mbinu:"Igizo (serikali ya wanafunzi); Kualika mgeni", zana:"Vitu halisi, tableti, kompyuta, sidii, picha, redio", kigezo:"Hoja zimetolewa kwa usahihi", vipindi:22 }
        ]},
        { ms:"3.2 Kuandika matini mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kuandika insha fupi — vipengele vya insha", mbinu:"Ramani ya dhana; Oneshombinu (insha ya mfano)", zana:"Insha mbalimbali, barua za kiofisi, kompyuta, tableti", kigezo:"Imeandikwa kwa vipengele", vipindi:22 },
          { n:"(b)", maelezo:"Kujibu barua ya kirafiki", mbinu:"Maswali na majibu", zana:"Barua za kirafiki, kompyuta", kigezo:"Imejibiwa kwa usahihi" }
        ]},
        { ms:"3.3 Kuchanganua mawazo yaliyowasilishwa katika matini mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kuchambua mawazo ya matini fupi sahili", mbinu:"Kazimradi (maktaba)", zana:"Matini fupi sahili", kigezo:"Yamechambuliwa kwa ufasaha", vipindi:22 },
          { n:"(b)", maelezo:"Kueleza mawazo ya matini fupi kwa kuzungumza", mbinu:"Kusoma matini (vikundi)", zana:"Matini fupi sahili", kigezo:"Yameelezwa kwa usahihi" },
          { n:"(c)", maelezo:"Kufupisha habari — matini fupi sahili", mbinu:"Maswali na majibu", zana:"Matini fupi sahili", kigezo:"Zimefupishwa kwa usahihi" }
        ]},
        { ms:"3.4 Kuonesha stadi za awali za ubunifu wa kazi za Kiswahili", shughuli:[
          { n:"(a)", maelezo:"Kutunga maigizo rahisi na mafupi — kuzingatia kanuni", mbinu:"Uchunguzi (TV/redio); Mchezo (kuigiza)", zana:"Vitu halisi", kigezo:"Yametungwa kwa usahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kuigiza michezo sahili", mbinu:"Uchunguzi; Mchezo", zana:"Vitu halisi", kigezo:"Imeigizwa kwa ufanisi" }
        ]}
      ]}
    ],
    VI:[
      { mkuu:"1.0 Kuwasiliana katika miktadha mbalimbali", mahususi:[
        { ms:"1.1 Kuendeleza mazungumzo katika miktadha mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kutumia msamiati katika mijadala mbalimbali kwa kujiamini", mbinu:"Mdahalo", zana:"Televisheni, sidii, redio", kigezo:"Msamiati umetumika kwa kujiamini", vipindi:30 }
        ]},
        { ms:"1.2 Kutumia maandishi katika mawasiliano kulingana na miktadha", shughuli:[
          { n:"(a)", maelezo:"Kubaini makosa ya kiuandishi", mbinu:"Uchunguzi (kusoma kwa umakini)", zana:"Risala, hotuba, kompyuta, tableti, matini mbalimbali", kigezo:"Yamebainishwa", vipindi:30 },
          { n:"(b)", maelezo:"Kusahihisha makosa ya kiuandishi", mbinu:"Majadiliano", zana:"Risala, hotuba, matini", kigezo:"Yamesahihishwa" },
          { n:"(c)", maelezo:"Kuandika risala na hotuba — muundo na muktadha", mbinu:"Kusoma matini; Majigambo (timu: risala vs hotuba); Majadiliano", zana:"Risala, hotuba, kompyuta, tableti", kigezo:"Zimeandikwa kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kuonesha uelewa wa jambo alilolisikiliza/kulisoma", mahususi:[
        { ms:"2.1 Kuonesha stadi za kusikiliza na kuelewa", shughuli:[
          { n:"(a)", maelezo:"Kusikiliza habari mbalimbali na kunukuu mawazo makuu", mbinu:"Masimulizi; Uchunguzi (redio/TV/kompyuta)", zana:"Kinasasauti, redio, televisheni", kigezo:"Yamesikilizwa na mawazo yamenukuliwa", vipindi:25 },
          { n:"(b)", maelezo:"Kufupisha habari — mawazo makuu", mbinu:"Maswali na majibu (wazo kuu kwa kila aya, kisha kuunganisha)", zana:"Matini, redio, televisheni", kigezo:"Zimefupishwa kwa mawazo makuu" }
        ]}
      ]},
      { mkuu:"3.0 Kuwasilisha hoja kwa mazungumzo na maandishi", mahususi:[
        { ms:"3.1 Kuwasilisha hoja kwa mazungumzo katika miktadha mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kutumia msamiati mwafaka — kupinga/kutetea hoja kwa mifano thabiti", mbinu:"Mdahalo (upande mmoja upinge, mwingine utetee)", zana:"Kamusi, televisheni, sidii, redio, kinasasauti", kigezo:"Msamiati umetumika kwa ufasaha", vipindi:30 },
          { n:"(b)", maelezo:"Kutumia lugha ya mvuto (tamathali za semi, nahau, methali, misemo)", mbinu:"Uwasilishaji", zana:"Matini, kamusi", kigezo:"Imetumika kwa usahihi" },
          { n:"(c)", maelezo:"Kuhutubia kwa lugha fasaha — miktadha ya shuleni", mbinu:"Majadiliano; Igizo (kampeni za uongozi)", zana:"Vitu halisi, matini", kigezo:"Kumefanyika" }
        ]},
        { ms:"3.2 Kuchanganua mawazo yaliyowasilishwa katika matini mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kusoma mashairi na ngonjera mbalimbali", mbinu:"Kusoma matini; Uchunguzi (rekodiwa); Maswali na majibu", zana:"Mashairi na ngonjera", kigezo:"Zimesomwa kwa ufasaha", vipindi:30 },
          { n:"(b)", maelezo:"Kuchambua mawazo katika ngonjera na mashairi", mbinu:"Kazimradi (maktaba); Majadiliano", zana:"Mashairi, ngonjera", kigezo:"Yamechambuliwa kwa usahihi" },
          { n:"(c)", maelezo:"Kusimulia mawazo ya ngonjera na mashairi", mbinu:"Majadiliano; Maswali na majibu", zana:"Mashairi, ngonjera", kigezo:"Yamesimuliwa kwa ufasaha" }
        ]},
        { ms:"3.3 Kuonesha stadi za awali za ubunifu wa kazi za Kiswahili", shughuli:[
          { n:"(a)", maelezo:"Kutunga shairi na ngonjera (mizani nne x 2 = nane; miishio inayofanana)", mbinu:"Majadiliano (kuandika maneno yenye miishio inayofanana, mizani nne, kutunga)", zana:"Ngonjera, mashairi, vitu halisi", kigezo:"Vimetungwa kwa usahihi", vipindi:30 },
          { n:"(b)", maelezo:"Kutamba ngonjera na kughani mashairi", mbinu:"Uchunguzi (TV/redio); Mchezo", zana:"Ngonjera, mashairi", kigezo:"Zimetambwa/yameghaniwa kwa usahihi" }
        ]}
      ]}
    ]
  },

  "English": {
    color:"#1b5e20", emoji:"🇬🇧", vipindi:{III:7,IV:7,V:6,VI:6},
    ref:"TET (2023). English Language Syllabus Primary Education Standard III-VI. Ministry of Education. | Murphy, R. (2019). English Grammar in Use (5th ed.). Vivar Printing.",
    III:[
      { mkuu:"1.0 Demonstrate mastery of basic English language skills", mahususi:[
        { ms:"1.1 Develop listening and speaking skills", shughuli:[
          { n:"(a)", maelezo:"Write dictated words (use already-learned words only)", mbinu:"Dictation", zana:"Texts and audio/audiovisual materials", kigezo:"Dictated words written correctly", vipindi:30 },
          { n:"(b)", maelezo:"Listen and respond to questions on simple stories (home, school)", mbinu:"Prediction (book cover); Storytelling (expressions, voices, gestures)", zana:"Texts and audio/audiovisual materials", kigezo:"Questions on simple stories responded to correctly" }
        ]},
        { ms:"1.2 Develop phonemic awareness and pronunciation", shughuli:[
          { n:"(a)", maelezo:"Read aloud simple short stories", mbinu:"Discussion (pronounce familiar words); Songs (targeted words)", zana:"Manila paper, cards, texts, audio/audiovisual with phonemes", kigezo:"Simple/short texts read aloud fluently", vipindi:64 },
          { n:"(b)", maelezo:"Read short simple texts for comprehension", mbinu:"Demonstration (read + questions); Scanning (pick/combine words for general idea)", zana:"Manila paper, cards, texts, audio/audiovisual", kigezo:"Short texts read for comprehension" }
        ]},
        { ms:"1.3 Use appropriate grammar and vocabulary", shughuli:[
          { n:"(a)", maelezo:"Use personal pronouns: him, her, it, them, you", mbinu:"Matching (pictures + pronouns); Songs", zana:"Texts and audio/audiovisual with grammar and vocabulary", kigezo:"Personal pronouns used correctly", vipindi:38 },
          { n:"(b)", maelezo:"Express possession using have/has", mbinu:"Describing; Draw and Describe", zana:"Texts, pictures, charts", kigezo:"Possessions expressed using have/has" },
          { n:"(c)", maelezo:"Express routines and ongoing activities (Simple present; present continuous)", mbinu:"Demonstration; Chart (-s/-es/-ies); Pictures with sentences", zana:"Charts, texts, audio/audiovisual", kigezo:"Routines and ongoing activities expressed correctly" },
          { n:"(d)", maelezo:"Use conjunctions: and, but", mbinu:"Songs (identify conjunctions); Explanation (paired sentences)", zana:"Texts, charts", kigezo:"Conjunctions used in oral and written contexts" }
        ]}
      ]},
      { mkuu:"2.0 Comprehend oral and written information", mahususi:[
        { ms:"2.1 Read a variety of simple texts appropriately", shughuli:[
          { n:"(a)", maelezo:"Read two-syllable and grade-appropriate words", mbinu:"Explain and demonstrate syllable structure; Syllable Match-Ups", zana:"Various reading texts", kigezo:"Two-syllable words read correctly", vipindi:56 },
          { n:"(b)", maelezo:"Read multi-syllable and grade-appropriate words", mbinu:"Clapping Games; Jumping syllables; Songs; Using pictures", zana:"Various reading texts", kigezo:"Multi-syllable words read correctly" },
          { n:"(c)", maelezo:"Read aloud a variety of grade-level texts", mbinu:"Modelling (teacher reads first); Q&A before/during/after", zana:"Various reading texts", kigezo:"Grade-level texts read aloud" }
        ]}
      ]},
      { mkuu:"3.0 Communicate effectively in different contexts", mahususi:[
        { ms:"3.1 Demonstrate knowledge of basic features of spoken language", shughuli:[
          { n:"(a)", maelezo:"Identify words with short and long vowels (e.g., ship/sheep, full/fool, to/too)", mbinu:"Read and write; Sort the words", zana:"Wallcharts, texts, audio/audiovisual", kigezo:"Short and long vowels identified", vipindi:56 },
          { n:"(b)", maelezo:"Pronounce words with long vowel sounds with speed and fluency", mbinu:"Discussion (circle correct spellings)", zana:"Wallcharts, texts, audio/audiovisual", kigezo:"Words with long vowels pronounced with speed and fluency" },
          { n:"(c)", maelezo:"Read short phrases and simple sentences with short and long vowels", mbinu:"Instructional routines (touch and say)", zana:"Wallcharts, texts", kigezo:"Phrases and sentences with short/long vowels read correctly" }
        ]}
      ]}
    ],
    IV:[
      { mkuu:"1.0 Demonstrate mastery of basic English language skills", mahususi:[
        { ms:"1.1 Develop vocabulary by relating words with objects in the environment", shughuli:[
          { n:"(a)", maelezo:"Associate words with objects in different contexts (home, hospital, market, bus station)", mbinu:"Direct/explicit instruction; Repetition and multiple exposures", zana:"Realia, word lists, charts, audio/audiovisual with environmental vocabulary", kigezo:"Words associated with objects in different contexts", vipindi:22 },
          { n:"(b)", maelezo:"Match objects with their respective characteristics", mbinu:"Vocabulary 7-up game", zana:"Realia, word lists, charts", kigezo:"Words matched with characteristics" },
          { n:"(c)", maelezo:"Construct short sentences using vocabulary for objects in different settings", mbinu:"Word walls", zana:"Word lists, charts", kigezo:"Short sentences constructed" }
        ]},
        { ms:"1.2 Use appropriate grammar and vocabulary", shughuli:[
          { n:"(a)", maelezo:"Talk about quantity: some, many, any, much", mbinu:"Explanation; Role play (sellers/buyers: How much/How many)", zana:"Charts, texts, audio/audiovisual with grammar and vocabulary", kigezo:"Quantities expressed using appropriate words", vipindi:40 },
          { n:"(b)", maelezo:"Express location using prepositions: in, at, on, under, inside, outside, over, near", mbinu:"Games (Simon Says); Preposition race", zana:"Charts, texts, classroom objects", kigezo:"Location expressed using appropriate prepositions" },
          { n:"(c)", maelezo:"Express past events using simple past and past continuous", mbinu:"Game (change irregular verbs to past tense)", zana:"Charts, texts", kigezo:"Past events expressed correctly" },
          { n:"(d)", maelezo:"Use conjunctions: so, because", mbinu:"Link-Up Game; SLAP-IT Game", zana:"Charts, texts", kigezo:"Conjunctions used in oral and written contexts" }
        ]}
      ]},
      { mkuu:"2.0 Comprehend oral and written information", mahususi:[
        { ms:"2.1 Respond appropriately in a familiar communicative context", shughuli:[
          { n:"(a)", maelezo:"Participate in simple dialogues (school, market, home)", mbinu:"Dialogue (appropriate vocabulary); Roleplay (teacher-pupil conversation)", zana:"Wallcharts, texts, audio/audiovisual with communicative contexts", kigezo:"Simple dialogues produced on school, market and home contexts", vipindi:42 }
        ]},
        { ms:"2.2 Read appropriately a variety of simple texts", shughuli:[
          { n:"(a)", maelezo:"Read aloud grade-level simple texts with appropriate intonation", mbinu:"Demonstration; Reader's Theatre (group turns with intonation)", zana:"Simple texts with a variety of issues", kigezo:"Grade-level texts read aloud with appropriate intonation", vipindi:30 },
          { n:"(b)", maelezo:"Read grade-level simple texts of different natures fluently", mbinu:"Modelling (group reading)", zana:"Simple texts with a variety of issues", kigezo:"Grade-level texts of different natures read fluently" }
        ]}
      ]},
      { mkuu:"3.0 Communicate effectively in different contexts", mahususi:[
        { ms:"3.1 Demonstrate knowledge of basic features of spoken language", shughuli:[
          { n:"(a)", maelezo:"Pronounce words with similar sounds (e.g., see/sea, by/bye/buy, right/write)", mbinu:"Listen and Repeat; Tongue twisters", zana:"Wallcharts, texts, audio/audiovisual", kigezo:"Words with same sound pronounced correctly", vipindi:35 },
          { n:"(b)", maelezo:"Convey simple ideas using words with similar sounds", mbinu:"Modelling (sentences with same-sound words); Discussion", zana:"Wallcharts, texts", kigezo:"Simple ideas conveyed using same-sound words" },
          { n:"(c)", maelezo:"Use words with opposite meanings (antonyms) in spoken contexts", mbinu:"Brainstorming; Matching; Complete the list; Memory games", zana:"Wallcharts, word cards", kigezo:"Words with opposite meanings used in spoken contexts" }
        ]},
        { ms:"3.2 Produce short written messages using appropriate grammar and vocabulary", shughuli:[
          { n:"(a)", maelezo:"Identify form and content of wishes and messages", mbinu:"Task-based learning (identify form/content from sample cards)", zana:"Realia, word lists, charts, calendars, cards, audio/audiovisual", kigezo:"Form and content of wishes and messages identified", vipindi:30 },
          { n:"(b)", maelezo:"Write wishes and messages to parents, teachers and friends", mbinu:"Guided writing; Association game", zana:"Cards, calendars, charts", kigezo:"Wishes and messages written correctly" },
          { n:"(c)", maelezo:"Prepare a schedule of daily routines", mbinu:"Match up (times of day + routines); Composing", zana:"Calendars, charts, cards", kigezo:"Schedules of daily routines prepared correctly" }
        ]},
        { ms:"3.3 Demonstrate basic skills in creative writing", shughuli:[
          { n:"(a)", maelezo:"Write simple sentences using visual/audiovisual stimuli (pictures, charts, diagrams)", mbinu:"Pictures; Mix and fix sentences; What's missing?", zana:"Pictures, charts, diagrams, simple texts", kigezo:"Simple sentences written using visual/audiovisual stimuli", vipindi:35 },
          { n:"(b)", maelezo:"Write simple guided paragraphs using conjunctions and punctuation marks (and, but, comma, full stop, question marks)", mbinu:"Brainstorming; Hook-On Sentences", zana:"Pictures, charts, simple texts", kigezo:"Simple guided paragraphs written using appropriate conjunctions and punctuation" }
        ]}
      ]}
    ],
    V:[
      { mkuu:"1.0 Demonstrate mastery of basic English language skills", mahususi:[
        { ms:"1.1 Develop vocabulary by relating words with objects in the environment", shughuli:[
          { n:"(a)", maelezo:"Find synonyms and antonyms of targeted words in different texts", mbinu:"Matching (sticky notes); Word Pairs Game; Rewriting History", zana:"Realia, word lists, charts, audio/audiovisual with environmental vocabulary", kigezo:"Synonyms and antonyms found in different texts", vipindi:22 },
          { n:"(b)", maelezo:"Solve word puzzles from various media", mbinu:"Modelling; Collaborative puzzle-solving", zana:"Word lists, charts, various media", kigezo:"Word puzzles solved" },
          { n:"(c)", maelezo:"Construct short passages using vocabulary referring to objects in different settings", mbinu:"Sing or rhyme it; Use song/poem to write", zana:"Word lists, charts", kigezo:"Short passages constructed using appropriate vocabulary" }
        ]},
        { ms:"1.2 Use appropriate grammar and vocabulary", shughuli:[
          { n:"(a)", maelezo:"Compare things (size, quality, quantity): big-bigger-biggest; much-more-most", mbinu:"Defining concept; Brainstorming; Word chart; Fill in the blanks game; Observation", zana:"Charts, texts, audio/audiovisual with grammar and vocabulary", kigezo:"Things compared based on size, quality and quantity", vipindi:24 },
          { n:"(b)", maelezo:"Express location using prepositions of direction: towards, between, beside, from, into, onto, through, across", mbinu:"Descriptive passage; Do As I Say Game; List Challenger", zana:"Charts, texts", kigezo:"Location expressed using prepositions of direction" },
          { n:"(c)", maelezo:"Express possession: my, mine, yours, his, her, hers, their, theirs", mbinu:"Songs; Stop me drills; Hot-chair games", zana:"Charts, texts", kigezo:"Possessions expressed using adjectives and pronouns" },
          { n:"(d)", maelezo:"Express completed and unfinished actions using present perfect and past perfect", mbinu:"Dialogue (practice); I know What You Will Say Game", zana:"Charts, texts", kigezo:"Completed and unfinished actions expressed correctly" },
          { n:"(e)", maelezo:"Use conjunctions: too...to; either...or; neither...nor", mbinu:"Songs (Conjunction Junction); Describing; Discussion", zana:"Charts, texts", kigezo:"Conjunctions used in oral and written contexts" },
          { n:"(f)", maelezo:"Use active and passive voices", mbinu:"Active Approach; Brainstorming; Construction; Transformation", zana:"Charts, texts", kigezo:"Active and passive voices used appropriately" }
        ]}
      ]},
      { mkuu:"2.0 Comprehend oral and written information", mahususi:[
        { ms:"2.1 Comprehend information presented orally", shughuli:[
          { n:"(a)", maelezo:"Follow oral instructions to accomplish a task (operating equipment, making objects)", mbinu:"Demonstration (pre-built structure); Building Blocks; Scavenger Hunt Game", zana:"Realia, audio/audiovisual materials, special pencils, stickers, texts", kigezo:"Oral instructions followed to accomplish tasks", vipindi:30 },
          { n:"(b)", maelezo:"Listen to grade-appropriate myths, fairy tales and fables; respond accordingly", mbinu:"Brainstorming; Storytelling; Dramatising", zana:"Realia, audio/audiovisual", kigezo:"Myths, fairy tales and fables listened to and understood" },
          { n:"(c)", maelezo:"Identify major and minor ideas in a story", mbinu:"Play a Game (team facts competition)", zana:"Audio/audiovisual, texts", kigezo:"Major and minor ideas identified" },
          { n:"(d)", maelezo:"Summarise issues found in texts heard", mbinu:"Summarisation (central idea identification)", zana:"Audio/audiovisual, texts", kigezo:"Issues summarised" },
          { n:"(e)", maelezo:"Retell oral texts", mbinu:"Modelling; Using pictures/props; Sequence retelling", zana:"Audio/audiovisual, props, pictures", kigezo:"Oral texts retold correctly" }
        ]},
        { ms:"2.2 Construct meaning from simple texts", shughuli:[
          { n:"(a)", maelezo:"Read grade-appropriate texts to identify basic components and contents", mbinu:"Sentence completion; Discussion (groups read + questions)", zana:"Pictures, charts, diagrams, simple texts", kigezo:"Basic components and contents identified correctly", vipindi:22 },
          { n:"(b)", maelezo:"Deduce general meaning of a text", mbinu:"Prediction (read paragraph then predict next)", zana:"Simple texts", kigezo:"General meaning deduced" },
          { n:"(c)", maelezo:"Summarise issues found in texts read", mbinu:"Direct explanation; Modelling (thinking aloud); Wh-Questions", zana:"Simple texts, charts", kigezo:"Issues summarised from texts read" }
        ]},
        { ms:"2.3 Respond appropriately in a familiar communicative context", shughuli:[
          { n:"(a)", maelezo:"Identify main points in conversations", mbinu:"Open-ended questions (Why do you think that happened?)", zana:"Wall charts, texts, audio/audiovisual", kigezo:"Main points identified", vipindi:24 },
          { n:"(b)", maelezo:"Respond to compliments, apologies, wishes and sympathy messages", mbinu:"Explanation; Brainstorming; Roleplay", zana:"Wallcharts, texts, audio/audiovisual", kigezo:"Compliments, apologies, wishes and sympathetic messages responded to appropriately" }
        ]},
        { ms:"2.4 Read appropriately a variety of simple texts", shughuli:[
          { n:"(a)", maelezo:"Read aloud grade-level simple texts with correct rhythm", mbinu:"Discussion (groups explore text before reading); K-W-L", zana:"Simple texts with a variety of issues", kigezo:"Grade-level texts read aloud with correct rhythm", vipindi:24 },
          { n:"(b)", maelezo:"Read grade-level prose and poetry with accuracy and appropriate speed", mbinu:"Ordering (cut/mix/reorder poem verses); Watch Poetry Videos; Plant a poetree", zana:"Simple texts, poetry", kigezo:"Grade-level prose and poetry read with accuracy and appropriate speed" }
        ]}
      ]},
      { mkuu:"3.0 Communicate effectively in different contexts", mahususi:[
        { ms:"3.1 Demonstrate knowledge of basic features of spoken language", shughuli:[
          { n:"(a)", maelezo:"Practise connected speech by linking words (e.g., they'll, won't, there's)", mbinu:"Tongue Twisters; Catenation/linking; Intrusion (/i/,/w/,/r/ sounds); Assimilation; Using podcasts", zana:"Wallcharts, texts, audio/audiovisual", kigezo:"Words linked in connected speech", vipindi:34 },
          { n:"(b)", maelezo:"Practise connected speech by deleting sounds (e.g., next door, used to)", mbinu:"Elision (deleting sounds from words orally)", zana:"Wallcharts, texts", kigezo:"Utterances produced with deleted sounds" },
          { n:"(c)", maelezo:"Use question tags", mbinu:"How much can you remember game (pairs ask/answer)", zana:"Wallcharts, texts", kigezo:"Question tags used correctly" }
        ]},
        { ms:"3.2 Produce short and basic oral messages", shughuli:[
          { n:"(a)", maelezo:"Make statements about objects and ideas (true or false)", mbinu:"Brainstorming; Describing objects", zana:"Realia, word lists, charts, calendars, cards, audio/audiovisual", kigezo:"Statements judged true or false made", vipindi:10 },
          { n:"(b)", maelezo:"Present simple speeches about self and family members on familiar topics (pet, brother, birthday party, wedding)", mbinu:"Modelling/demonstration (pairs prepare + present); Family Photos", zana:"Realia, cards, audio/audiovisual", kigezo:"Simple speeches about self and family presented" }
        ]},
        { ms:"3.3 Produce short written messages", shughuli:[
          { n:"(a)", maelezo:"Identify form and content of appreciation, thanks and apology notes", mbinu:"Explanation (distinguish between types); Dramatising (short scripts)", zana:"Realia, word lists, charts, calendars, cards, audio/audiovisual", kigezo:"Form and content of appreciation, thanks and apology notes identified", vipindi:20 },
          { n:"(b)", maelezo:"Write appreciation, thanks and apology notes to teachers, friends and parents", mbinu:"Brainstorming; Dialogue (pairs practise); Recite a poem (five magic words: please, thank you, excuse me)", zana:"Cards, charts", kigezo:"Appreciation, thanks and apology notes written" }
        ]},
        { ms:"3.4 Demonstrate basic skills in creative writing", shughuli:[
          { n:"(a)", maelezo:"Create a journal to record inspiring things (home, school, TV, radio)", mbinu:"Personalised journal entry; Reflective learning; Character writing; Happiness diary; Vocabulary stories", zana:"Pictures, charts, diagrams, simple texts", kigezo:"Journal created to record inspiring things", vipindi:14 },
          { n:"(b)", maelezo:"Devise a topic for a poem from journal ideas", mbinu:"Gallery Walk (groups find one-word titles for poems)", zana:"Pictures, charts", kigezo:"Topic for a poem developed from journal ideas" },
          { n:"(c)", maelezo:"Use basic figures of speech (simile, metaphor, personification) to write a four-line stanza", mbinu:"Explanation; Paper Bag Poetry Activity; Collaborative Poetry (strips of paper)", zana:"Pictures, charts, diagrams, simple texts", kigezo:"Basic figures of speech used correctly to write a four-line stanza" }
        ]}
      ]}
    ],
    VI:[
      { mkuu:"1.0 Demonstrate mastery of basic English language skills", mahususi:[
        { ms:"1.1 Develop vocabulary by relating words with objects in the environment", shughuli:[
          { n:"(a)", maelezo:"Compose a dialogue using vocabulary referring to objects in different settings", mbinu:"Brainstorming (pictures of objects); Dialogue; Composing; Acting", zana:"Realia, word lists, charts, audio/audiovisual with environmental vocabulary", kigezo:"Dialogue composed using vocabulary for objects in different settings", vipindi:20 },
          { n:"(b)", maelezo:"Compose a story using vocabulary referring to objects in different settings", mbinu:"Finding target word; Guided composition; Composing", zana:"Realia, word lists, charts", kigezo:"Story composed using vocabulary for objects in different settings" }
        ]},
        { ms:"1.2 Use appropriate grammar and vocabulary", shughuli:[
          { n:"(a)", maelezo:"Express nationalities using nationality adjectives (Tanzanian, Japanese, Norwegian)", mbinu:"Brainstorming (pictures of people); Spot the word; Dialogue; Role play; Self-introduction", zana:"Charts, texts, audio/audiovisual with grammar and vocabulary", kigezo:"Nationalities expressed using appropriate adjectives", vipindi:24 },
          { n:"(b)", maelezo:"Use relative pronouns: who, whose, whom", mbinu:"Reading (passages with relative pronouns); Sentence construction; Storytelling", zana:"Charts, texts", kigezo:"Relative pronouns used in appropriate contexts" },
          { n:"(c)", maelezo:"Express future actions using will, shall, going to", mbinu:"Brainstorming; Description (pictures); Sentence construction", zana:"Charts, texts", kigezo:"Future actions expressed correctly" },
          { n:"(d)", maelezo:"Use conjunctions: yet, despite, in spite of, so...that", mbinu:"Finding target grammar; Sentence re-construction; Sentence construction", zana:"Charts, texts", kigezo:"Conjunctions used in oral and written contexts" },
          { n:"(e)", maelezo:"Express concession using although, though", mbinu:"Finding target grammar; Sentence re-construction; Grammar Challenge", zana:"Charts, texts", kigezo:"Concessions expressed correctly" }
        ]}
      ]},
      { mkuu:"2.0 Comprehend oral and written information", mahususi:[
        { ms:"2.1 Comprehend information presented orally", shughuli:[
          { n:"(a)", maelezo:"Report information heard from a speech", mbinu:"Presentation (listen then report main ideas orally); Summary", zana:"Realia, audio/audiovisual materials, special pencils, stickers, texts", kigezo:"Information heard reported correctly", vipindi:18 },
          { n:"(b)", maelezo:"Participate in dialogues on grade-appropriate topical issues", mbinu:"Dialogue (read topical issue and act it out)", zana:"Realia, audio/audiovisual, texts", kigezo:"Dialogues made on grade-appropriate topical issues" },
          { n:"(c)", maelezo:"Engage in oral discussions on topical issues (environment, gender, corruption)", mbinu:"Brainstorming (pictures + vocabulary); Debate; Chain discussion", zana:"Audio/audiovisual, texts", kigezo:"Topical issues discussed orally" }
        ]},
        { ms:"2.2 Construct meaning from simple texts", shughuli:[
          { n:"(a)", maelezo:"Interpret figurative and idiomatic language (idioms, riddles, proverbs)", mbinu:"Finding target words; Sentence re-construction; Q&A (meanings of expressions)", zana:"Pictures, charts, diagrams, simple texts", kigezo:"Figurative and idiomatic language properly interpreted", vipindi:20 },
          { n:"(b)", maelezo:"Infer meaning from a text", mbinu:"Think aloud; Brainstorming (what do pupils know about the ideas)", zana:"Simple texts", kigezo:"Meaning inferred from a text meaningfully" },
          { n:"(c)", maelezo:"Relate content of a text with real life", mbinu:"Brainstorming (real-life experiences); Reading; Q&A (relate text to real life)", zana:"Simple texts", kigezo:"Content of text related to real life" }
        ]},
        { ms:"2.3 Respond appropriately in a familiar communicative context", shughuli:[
          { n:"(a)", maelezo:"Give appropriate and logical conclusion to a conversation", mbinu:"Spot the conclusion; Dialogue (conclude a conversation); Conversation (environmental pollution to conclusions)", zana:"Wallcharts, texts, audio/audiovisual", kigezo:"Conclusion to conversation given appropriately and logically", vipindi:20 },
          { n:"(b)", maelezo:"Debate on topical issues (gender, entrepreneurship, corruption, education)", mbinu:"Debate (teams on selected issues)", zana:"Wallcharts, texts", kigezo:"Topical issues debated" },
          { n:"(c)", maelezo:"Give appropriate responses to riddles", mbinu:"Brainstorming (procedures of riddle game); Riddle list; Riddle game; Code break", zana:"Wallcharts, texts", kigezo:"Appropriate responses made to riddles" }
        ]}
      ]},
      { mkuu:"3.0 Communicate effectively in different contexts", mahususi:[
        { ms:"3.1 Demonstrate knowledge of basic features of spoken language", shughuli:[
          { n:"(a)", maelezo:"Express feelings using appropriate intonation patterns (surprise, shock, happiness, sadness)", mbinu:"Spot it (identify feeling-words in text); Description (emojis); Role play", zana:"Pictures, charts, diagrams, simple texts", kigezo:"Feelings expressed using appropriate intonation patterns", vipindi:30 },
          { n:"(b)", maelezo:"Use appropriate backchannels in conversations (e.g., so, well, right, uh-huh, wow, yeah, really)", mbinu:"Dialogue (with backchannels); Conversation (making reservations/bookings)", zana:"Pictures, charts, texts", kigezo:"Backchannels used in conversations" },
          { n:"(c)", maelezo:"Report messages received orally (virtually and face to face)", mbinu:"Whispering/Telephone exercise; Announcement (oral)", zana:"Pictures, charts, texts", kigezo:"Messages received orally reported correctly" }
        ]},
        { ms:"3.2 Produce short and basic oral messages", shughuli:[
          { n:"(a)", maelezo:"Engage in discussions on a variety of topical issues and defend arguments", mbinu:"Modelling; Brainstorming; Discussion; Library search; Round table; Discussion Leader", zana:"Realia, word lists, charts, calendars, cards, audio/audiovisual", kigezo:"Discussions and defences made on a variety of topical issues", vipindi:20 }
        ]},
        { ms:"3.3 Produce short written messages", shughuli:[
          { n:"(a)", maelezo:"Develop skills for taking notes from oral presentations", mbinu:"Modelling (audio/audiovisual); Discussion (note-taking skills)", zana:"Realia, word lists, charts, calendars, cards, audio/audiovisual", kigezo:"Skills for taking notes developed", vipindi:28 },
          { n:"(b)", maelezo:"Take notes from various oral presentations (speech, lecture, discussion, audio/audiovisual)", mbinu:"Note taking (from oral speech/audio materials)", zana:"Audio/audiovisual, texts", kigezo:"Notes taken from various oral presentations" }
        ]},
        { ms:"3.4 Demonstrate basic skills in creative writing", shughuli:[
          { n:"(a)", maelezo:"Develop a plan for a story (setting and plot)", mbinu:"Brainstorming (settings); Discussion (issue/story to write about); Story map (key story parts)", zana:"Pictures, charts, diagrams, simple texts", kigezo:"Plan for a story developed correctly", vipindi:30 }
        ]}
      ]}
    ]
  },

  "Hisabati": {
    color:"#6a1b9a", emoji:"🔢", vipindi:{III:6,IV:6,V:6,VI:6},
    ref:"TET (2023). Muhtasari wa Somo la Hisabati Elimu ya Msingi Darasa la III-VI. Wizara ya Elimu. | TET (2016). Mwongozo wa Mwalimu wa Kufundishia Somo la Hisabati. TET.",
    III:[
      { mkuu:"1.0 Kumudu misingi ya awali ya kihisabati", mahususi:[
        { ms:"1.1 Dhana ya namba", shughuli:[
          { n:"(a)", maelezo:"Kubaini thamani ya tarakimu katika namba nzima zenye tarakimu zaidi ya moja", mbinu:"Mfano wa nyenzo: Tumia vibao vya kujifunzia (tarakimu 0-9). Maswali na majadiliano", zana:"Kadi za tarakimu 0-9, abakasi, sinia la namba, chati ya thamani, programu za mtandaoni", kigezo:"Thamani ya tarakimu zimebainishwa kwa usahihi", vipindi:52 },
          { n:"(b)", maelezo:"Kusoma na kuandika namba nzima zenye tarakimu zaidi ya moja", mbinu:"Majadiliano ya vikundi: Waongoze kusoma na kuandika namba kwa kujadiliana", zana:"Kadi za tarakimu 0-9, abakasi, sinia la namba, orodha hakiki", kigezo:"Namba zimesomwa na kuandikwa kwa ufasaha" },
          { n:"(c)", maelezo:"Kulinganisha namba nzima kwa alama =, < na >", mbinu:"Mfano wa vitu halisi: Tumia mifano ya vitu halisi kulinganisha namba", zana:"Kadi za namba, kadi za manila, abakasi, sinia la namba, orodha hakiki", kigezo:"Namba zimelinganishwa kwa usahihi" },
          { n:"(d)", maelezo:"Kubaini mfuatano katika namba nzima", mbinu:"Majadiliano ya vikundi: Toa mifano ya mfuatano kutoka maisha halisi", zana:"Kadi za namba, abakasi, sinia la namba, orodha hakiki, programu za mtandaoni", kigezo:"Mfuatano umebainishwa kwa usahihi" }
        ]},
        { ms:"1.2 Matendo ya namba", shughuli:[
          { n:"(a)", maelezo:"Kujumlisha na kutoa namba nzima", mbinu:"Majadiliano ya vikundi: Tumia mifano ya maisha halisi", zana:"Vihesabio, abakasi, sinia la namba, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi", vipindi:30 }
        ]},
        { ms:"1.3 Vipimo", shughuli:[
          { n:"(a)", maelezo:"Kubaini vipimo vya urefu, uzani na ujazo", mbinu:"Mazoezi ya vitendo: Wapime wanafunzi vitu tofauti kwa makundi, kisha washirikishe darasa", zana:"Chati ya vipimo, rula, futikamba, mzani, chupa, bika, silinda kipimo, kamba, jagi, kikombe, ndoo", kigezo:"Vipimo vimebainishwa kwa usahihi", vipindi:22 }
        ]},
        { ms:"1.4 Stadi za maumbo", shughuli:[
          { n:"(a)", maelezo:"Kufafanua dhana ya maumbo", mbinu:"Majadiliano ya vikundi: Tambua maumbo kwenye picha/michoro, yalinganishe na maumbo halisi, jadili sifa zake. Kazi za mikono: Chora na tengeneza maumbo mbalimbali", zana:"Maumbo halisi na picha, kadi za maumbo, vitambaa vya maumbo, programu za mtandaoni", kigezo:"Dhana ya maumbo imefafanuliwa kwa usahihi", vipindi:30 },
          { n:"(b)", maelezo:"Kueleza dhana ya nukta, mstari, kipande cha mstari na mwale", mbinu:"Mfano wa vitu halisi: Eleza dhana hizi katika vitu halisi", zana:"Michoro ya maumbo, picha, vitu halisi, mkebe, rula, kadi za manila, kalamu rashasha", kigezo:"Dhana zimeelezwa kwa usahihi" },
          { n:"(c)", maelezo:"Kuunda maumbo bapa kwa nukta, mstari na kipande cha mstari", mbinu:"Michoro ya vitu: Kwa makundi, unda maumbo bapa", zana:"Maumbo halisi/picha, mkebe, rula, kadi za manila, kalamu rashasha, boksi", kigezo:"Maumbo yameundwa kwa usahihi" }
        ]},
        { ms:"1.5 Stadi za awali za namba", shughuli:[
          { n:"(a)", maelezo:"Kutumia mgawanyo wa vitu kueleza dhana ya sehemu", mbinu:"Michoro ya vitu: Tumia michoro rahisi. Mazoezi ya vitendo: Tumia vitu halisi (matunda, keki, muwa)", zana:"Vitu halisi, kadi za manila, programu za mtandaoni", kigezo:"Dhana ya sehemu imeelezwa kwa ufasaha", vipindi:26 },
          { n:"(b)", maelezo:"Kujumlisha na kutoa sehemu zenye asili moja", mbinu:"Majadiliano ya vikundi: Ongoza kujumlisha na kutoa sehemu zenye asili moja", zana:"Vitu halisi, kadi za manila, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kumudu matumizi ya stadi za kihisabati", mahususi:[
        { ms:"2.1 Hesabu za muda", shughuli:[
          { n:"(a)", maelezo:"Kueleza vipimo vya muda", mbinu:"Majadiliano ya vikundi: Jadili vipimo vya muda kwa mifano ya maisha ya kila siku", zana:"Kalenda, saa, chati ya vipimo vya muda, programu za mtandaoni", kigezo:"Vipimo vya muda vimeelezwa kwa ufasaha", vipindi:36 },
          { n:"(b)", maelezo:"Kusoma muda katika mtindo wa saa 12", mbinu:"Mfano wa vitu halisi: Tumia saa na chati. Michezo ya ujifunzaji: Soma muda kwa michezo", zana:"Saa, mifano ya saa, chati ya vipimo, programu za mtandaoni", kigezo:"Muda wa saa 12 umesomwa kwa usahihi" },
          { n:"(c)", maelezo:"Kusoma muda katika mtindo wa saa 24", mbinu:"Mfano wa vitu halisi: Tumia saa na chati ya vipimo", zana:"Saa za mtindo wa saa 24, mifano ya saa, programu za mtandaoni", kigezo:"Muda wa saa 24 umesomwa kwa usahihi" },
          { n:"(d)", maelezo:"Kutambua idadi ya saa/siku/wiki/miezi katika vipimo vya muda", mbinu:"Mfano wa vitu halisi: Tumia kalenda na saa", zana:"Kalenda, saa, chati zinazoonesha uhusiano wa vipimo", kigezo:"Idadi imetambuliwa kwa usahihi" }
        ]},
        { ms:"2.2 Hesabu za fedha", shughuli:[
          { n:"(a)", maelezo:"Kubaini fedha ya Tanzania katika shilingi na senti", mbinu:"Mfano wa vitu halisi: Tumia fedha halisi", zana:"Fedha halisi (sarafu na noti), picha, mfano wa noti za karatasi, chati ya vipimo vya fedha", kigezo:"Fedha ya Tanzania imebainishwa kwa usahihi", vipindi:38 },
          { n:"(b)", maelezo:"Kujumlisha na kutoa fedha", mbinu:"Majadiliano na mifano halisi: Tumia fedha halisi. Michezo ya ujifunzaji: Fanya shughuli za kujumlisha/kutoa fedha", zana:"Fedha halisi, mifano ya fedha za karatasi, kadi za thamani, chati ya vipimo", kigezo:"Matendo yamefanyika kwa usahihi katika shilingi na senti" }
        ]}
      ]}
    ],
    IV:[
      { mkuu:"1.0 Kumudu misingi ya awali ya kihisabati", mahususi:[
        { ms:"1.1 Dhana ya namba", shughuli:[
          { n:"(a)", maelezo:"Kutambua namba za kirumi (hadi M)", mbinu:"Mifano ya vitu halisi: Tumia saa na vitabu kuonesha matumizi ya namba za kirumi", zana:"Kadi za namba, chati ya namba za kirumi hadi M, saa yenye namba za kirumi", kigezo:"Namba za kirumi zimetambuliwa kwa usahihi", vipindi:12 }
        ]},
        { ms:"1.2 Matendo ya namba", shughuli:[
          { n:"(a)", maelezo:"Kuzidisha na kugawanya namba nzima", mbinu:"Programu za mtandaoni: Tumia programu kuzidisha/kugawanya. Mafumbo halisia: Fanya maswali ya kuzidisha/kugawanya", zana:"Chati ya kuzidisha, sinia la namba, programu, kikokotoo, abakasi", kigezo:"Matendo yamefanyika kwa usahihi", vipindi:26 }
        ]},
        { ms:"1.3 Vipimo", shughuli:[
          { n:"(a)", maelezo:"Kubadili vipimo vya urefu, uzani na ujazo (mm-km, mg-tani, ml-lita)", mbinu:"Mifano ya vitu halisi: Jadili na badili vipimo; tumia mizani za kidigiti. Majadiliano ya vikundi: Tatua shughuli za kubadili vipimo", zana:"Chati ya vipimo, rula, futikamba, mzani, chupa, bika, silinda kipimo, mkebe, programu", kigezo:"Vipimo vimebadilishwa kwa ufasaha", vipindi:38 },
          { n:"(b)", maelezo:"Kujumlisha na kutoa vipimo vya urefu, uzani na ujazo", mbinu:"Mifano ya vitu halisi: Jumlisha na toa vipimo vya vitu halisi", zana:"Chati ya vipimo, rula, futikamba, mzani, chupa, bika, silinda kipimo, kamba, mkebe", kigezo:"Kujumlisha na kutoa kumefanyika kwa usahihi" }
        ]},
        { ms:"1.4 Stadi za awali za maumbo", shughuli:[
          { n:"(a)", maelezo:"Kutafuta mzingo na maeneo ya maumbo bapa (mstatili, mraba, pembetatu)", mbinu:"Mifano ya vitu halisi: Tafuta mzingo na maeneo; fanya maswali ya kukokotoa", zana:"Maumbo halisi (ubao, meza), kadi za manila, picha, programu za mtandaoni", kigezo:"Mzingo na maeneo yametafutwa kwa usahihi", vipindi:32 }
        ]},
        { ms:"1.5 Stadi za awali za namba", shughuli:[
          { n:"(a)", maelezo:"Kulinganisha sehemu kwa alama =, < na >", mbinu:"Maswali na majadiliano: Fanya maswali ya kulinganisha sehemu", zana:"Vitu halisi, vitu vya rangi, chati za alama =,<,>, programu za mtandaoni", kigezo:"Ulinganifu umefanyika kwa usahihi", vipindi:66 },
          { n:"(b)", maelezo:"Kuzidisha na kugawanya sehemu", mbinu:"Maswali na majadiliano: Ongoza kuzidisha na kugawanya sehemu", zana:"Vitu halisi (matunda, pipi), karatasi za michoro, kadi za namba za sehemu, programu", kigezo:"Matendo yamefanyika kwa usahihi" },
          { n:"(c)", maelezo:"Kueleza dhana ya desimali", mbinu:"Maswali na majadiliano: Jadili na fanya maswali ya dhana ya desimali", zana:"Chati za namba za desimali, vitu halisi, programu za mtandaoni", kigezo:"Dhana ya desimali imeelezwa kwa ufasaha" },
          { n:"(d)", maelezo:"Kujumlisha na kutoa desimali", mbinu:"Maswali na majadiliano: Fanya maswali ya kujumlisha na kutoa desimali", zana:"Chati ya namba za desimali, vitu halisi, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kumudu matumizi ya stadi za kihisabati", mahususi:[
        { ms:"2.1 Hesabu za muda", shughuli:[
          { n:"(a)", maelezo:"Kubadili vipimo vya muda katika vijenzi vyake (sekunde-saa)", mbinu:"Mifano ya vitu halisi: Tumia saa za kidigiti kubadili vipimo", zana:"Saa, mfano wa saa, chati ya vipimo, programu za mtandaoni", kigezo:"Vipimo vimebadilishwa kwa usahihi", vipindi:34 },
          { n:"(b)", maelezo:"Kujumlisha na kutoa muda katika saa", mbinu:"Maswali na majadiliano: Fanya maswali ya kujumlisha na kutoa muda", zana:"Saa, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi" }
        ]},
        { ms:"2.2 Hesabu za fedha", shughuli:[
          { n:"(a)", maelezo:"Kuzidisha na kugawanya fedha za kitanzania", mbinu:"Maswali na majadiliano: Fanya maswali ya kuzidisha na kugawanya fedha", zana:"Fedha halisi, chati ya fedha, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi", vipindi:26 }
        ]}
      ]}
    ],
    V:[
      { mkuu:"1.0 Kumudu misingi ya awali ya kihisabati", mahususi:[
        { ms:"1.1 Vipimo", shughuli:[
          { n:"(a)", maelezo:"Kuzidisha vipimo vya urefu, uzani na ujazo", mbinu:"Majadiliano ya vikundi: Ongoza kuzidisha vipimo", zana:"Chati ya vipimo, programu za mtandaoni", kigezo:"Tendo limefanyika kwa usahihi", vipindi:44 },
          { n:"(b)", maelezo:"Kugawanya vipimo vya urefu, uzani na ujazo", mbinu:"Majadiliano ya vikundi: Tumia mifano kugawanya vipimo", zana:"Chati ya vipimo, chati ya namba, programu za mtandaoni", kigezo:"Tendo limefanyika kwa usahihi" }
        ]},
        { ms:"1.2 Stadi za awali za maumbo", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya pai", mbinu:"Mfano wa vitu halisi: Eleza dhana ya pai kwa vitu vya duara. Kazimradi: Tafuta thamani ya pai kwa vitu halisi", zana:"Maumbo ya duara, kamba, rula, kadi za manila, kalamu rashasha, mkebe", kigezo:"Dhana ya pai imeelezwa kwa ufasaha", vipindi:62 },
          { n:"(b)", maelezo:"Kutafuta mzingo wa duara", mbinu:"Mfano wa vitu halisi + Majadiliano ya vikundi: Tafuta mzingo kwa vitu halisi na mifano", zana:"Maumbo ya duara, kamba, rula, kadi za manila, mkasi, mkebe", kigezo:"Mzingo wa duara umetafutwa kwa usahihi" },
          { n:"(c)", maelezo:"Kutafuta eneo la duara", mbinu:"Mfano wa vitu halisi: Tafuta eneo kwa vitu vya duara. Programu za mtandaoni: Tumia programu za chemsha bongo", zana:"Maumbo ya duara, kamba, rula, kadi za manila, mkasi, mkebe, programu", kigezo:"Eneo la duara limetafutwa kwa usahihi" }
        ]},
        { ms:"1.3 Stadi za awali za namba", shughuli:[
          { n:"(a)", maelezo:"Kubaini namba shufwa, witiri na tasa", mbinu:"Maswali na majadiliano + Programu za mtandaoni: Baini namba shufwa, witiri na tasa", zana:"Kadi za namba, programu za mtandaoni", kigezo:"Namba zimebainishwa kwa usahihi", vipindi:68 },
          { n:"(b)", maelezo:"Kutafuta vigawo na vigawe vya namba zisizozidi tatu", mbinu:"Maswali na majadiliano: Tafuta vigawo na vigawe", zana:"Kadi za namba, sinia la namba, programu za mtandaoni", kigezo:"Vigawo na vigawe vimetafutwa kwa usahihi" },
          { n:"(c)", maelezo:"Kutafuta KKS na KDS cha namba nzima", mbinu:"Maswali na majadiliano: Tafuta KKS na KDS", zana:"Kadi za namba, sinia la namba, programu za mtandaoni", kigezo:"KKS na KDS vimetafutwa kwa usahihi" },
          { n:"(d)", maelezo:"Kujumlisha na kutoa sehemu zenye asili tofauti", mbinu:"Maswali na majadiliano + Programu: Jadili na fanya maswali", zana:"Vitu halisi, chati ya mifano, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi" },
          { n:"(e)", maelezo:"Kujumlisha na kutoa sehemu mchanganyiko", mbinu:"Mfano wa vitu halisi + Programu: Tumia vitu halisi na programu", zana:"Kadi za namba za asili tofauti, vitu halisi, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi" },
          { n:"(f)", maelezo:"Kuzidisha desimali", mbinu:"Maswali na majadiliano: Ongoza kuzidisha desimali", zana:"Vitu halisi, programu za mtandaoni", kigezo:"Tendo limefanyika kwa usahihi" },
          { n:"(g)", maelezo:"Kugawanya namba kupata jawabu lenye nafasi za desimali zisizozidi tatu", mbinu:"Mfano wa vitu halisi + Maswali: Gawanya kwa zana na vitu halisi; jadili maswali", zana:"Chati yenye mifano, abakasi, programu za mtandaoni", kigezo:"Tendo limefanyika kwa usahihi" },
          { n:"(h)", maelezo:"Kubadili asilimia katika sehemu au desimali", mbinu:"Mifano ya vitu halisi + Maswali: Badili asilimia kwa vitu halisi; jadili maswali", zana:"Kadi za asilimia, abakasi, programu za mtandaoni", kigezo:"Asilimia imebadilishwa kwa usahihi" }
        ]},
        { ms:"1.4 Aljebra ya awali", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya aljebra", mbinu:"Mfano wa vitu halisi: Eleza dhana ya aljebra", zana:"Chati ya herufi, kadi za herufi, programu za mtandaoni", kigezo:"Dhana imeelezwa kwa ufasaha", vipindi:54 },
          { n:"(b)", maelezo:"Kubaini vigeu na vizigeu katika mitajo", mbinu:"Maswali na majadiliano: Baini mitajo, vigeu na vizigeu", zana:"Chati ya vigeu/vizigeu/mitajo, kadi za herufi, programu", kigezo:"Vimebainishwa kwa usahihi" },
          { n:"(c)", maelezo:"Kuunda sentensi za aljebra", mbinu:"Maswali na majadiliano: Ongoza kuunda sentensi za aljebra", zana:"Chati ya sentensi za aljebra, chati ya herufi, programu", kigezo:"Sentensi zimeundwa kwa usahihi" },
          { n:"(d)", maelezo:"Kurahisisha milinganyo ya kialjebra kwa mpangilio sahihi", mbinu:"Maswali na majadiliano: Rahisisha milinganyo yenye muktadha wa maisha halisi", zana:"Chati ya herufi, abakasi, sinia la namba, programu", kigezo:"Milinganyo imerahisishwa kwa usahihi" },
          { n:"(e)", maelezo:"Kukokotoa milinganyo sahili", mbinu:"Mifano ya vitu halisi: Tumia vitu halisi kukokotoa milinganyo sahili", zana:"Chati ya namba/herufi, vijiti, kadi, abakasi, sinia la namba, programu", kigezo:"Milinganyo imekokotolewa kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kumudu matumizi ya stadi za kihisabati", mahususi:[
        { ms:"2.1 Hesabu za fedha", shughuli:[
          { n:"(a)", maelezo:"Kutatua mafumbo ya mauzo na manunuzi", mbinu:"Michezo ya ujifunzaji: Tatua mafumbo kwa fedha/kadi za mchezo. Majadiliano ya vikundi: Vikundi vitatue mafumbo, kisha viwasilishe", zana:"Vifani vya fedha, fedha halisi, vitu mbalimbali, programu", kigezo:"Mafumbo yametatuliwa kwa ufasaha", vipindi:12 }
        ]}
      ]}
    ],
    VI:[
      { mkuu:"1.0 Kumudu misingi ya awali ya kihisabati", mahususi:[
        { ms:"1.1 Vipimo", shughuli:[
          { n:"(a)", maelezo:"Kukokotoa mafumbo yanayohusu umbali na muda", mbinu:"Mifano ya vitu halisi + Majadiliano ya vikundi: Tumia vitu halisi kukokotoa muda na umbali; jadili maswali", zana:"Saa, ramani ndogo, futikamba, programu za mtandaoni", kigezo:"Mafumbo yamekokotolewa kwa usahihi", vipindi:18 }
        ]},
        { ms:"1.2 Stadi za awali za maumbo", shughuli:[
          { n:"(a)", maelezo:"Kutafuta eneo na ujazo wa maumbo ya ukumbi (mche mstatili, mche mraba, mche duara)", mbinu:"Michoro ya vitu: Tumia michoro katika ubao na kadi za manila kutafuta maeneo ya nyuso na ujazo", zana:"Maumbo halisi/picha, rula, kadi za manila, kalamu rashasha, programu za mtandaoni", kigezo:"Eneo na ujazo vimetafutwa kwa usahihi", vipindi:102 },
          { n:"(b)", maelezo:"Kutafuta nyuzi katika maumbo bapa (pembetatu, mstatili, duara)", mbinu:"Michoro ya vitu: Tumia michoro katika ubao na kadi za manila", zana:"Kipimo cha nyuzi (protractor), kadi za manila, programu za mtandaoni", kigezo:"Nyuzi zimetafutwa kwa ufasaha" },
          { n:"(c)", maelezo:"Kueleza aina za pembetatu na kanuni ya Pythagoras", mbinu:"Michoro ya vitu: Tumia michoro ya maumbo ya pembetatu", zana:"Protractor, kadi za manila, kalamu rashasha, programu za mtandaoni", kigezo:"Aina za pembetatu na kanuni ya Pythagoras zimeelezwa kwa usahihi" }
        ]},
        { ms:"1.3 Stadi za awali za namba", shughuli:[
          { n:"(a)", maelezo:"Kutafuta kipeo cha pili cha namba", mbinu:"Majadiliano ya vikundi: Tafuta kipeo cha pili", zana:"Chati ya namba na alama za kipeo, programu za mtandaoni", kigezo:"Kipeo cha pili kimetafutwa kwa usahihi", vipindi:52 },
          { n:"(b)", maelezo:"Kutafuta kipeuo cha pili cha namba", mbinu:"Majadiliano ya vikundi: Tafuta kipeuo cha pili", zana:"Chati ya namba na alama ya kipeuo, programu za mtandaoni", kigezo:"Kipeuo cha pili kimetafutwa kwa usahihi" },
          { n:"(c)", maelezo:"Kufafanua dhana ya namba kamili", mbinu:"Mifano halisi: Fafanua namba kamili kwa mifano", zana:"Karatasi za rangi, vibao vya rangi, pesa, vitabu, kalamu, vihesabio", kigezo:"Dhana ya namba kamili imefafanuliwa kwa ufasaha" },
          { n:"(d)", maelezo:"Kufanya matendo katika namba kamili", mbinu:"Michezo ya ujifunzaji: Tumia kadi za rangi kucheza mchezo wa matendo ya namba kamili (kuzingatia jozi ya sifuri). Maswali na majadiliano", zana:"Sinia la namba, abakasi, chati ya namba, programu za mtandaoni", kigezo:"Matendo yamefanyika kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kumudu matumizi ya awali ya hisabati", mahususi:[
        { ms:"2.1 Takwimu na matumizi yake", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya takwimu", mbinu:"Majadiliano ya vikundi: Kusanya na orodhesha vitu kwa mpangilio. Mazoezi ya vitendo: Chora grafu za takwimu", zana:"Makundi ya vitu, ramani za takwimu halisi, michoro ya kijiografia, picha na video", kigezo:"Dhana ya takwimu imeelezwa kwa ufasaha", vipindi:62 },
          { n:"(b)", maelezo:"Kutafuta wastani, mediani na modi kwenye data zisizo katika makundi", mbinu:"Mfano wa vitu halisi: Tumia taarifa za vitu halisi. Programu za mtandaoni: Tafuta wastani, mediani, modi", zana:"Makundi ya vitu mchanganyiko, programu za mtandaoni", kigezo:"Wastani, mediani na modi vimetafutwa kwa usahihi" },
          { n:"(c)", maelezo:"Kubaini matumizi ya takwimu (duara na mihimili) kuwasilisha taarifa", mbinu:"Mifano halisi: Baini matumizi ya takwimu kwa data halisi. Kazimradi: Kusanya taarifa za jamii; wasilisha kwa mihimili na duara", zana:"Chati za duara na mihimili, programu za kutengeneza grafu, michoro ya kijiografia", kigezo:"Matumizi ya takwimu yamebainishwa kwa usahihi" }
        ]}
      ]}
    ]
  },

  "Sayansi": {
    color:"#e65100", emoji:"🔬", vipindi:{III:5,IV:5,V:5,VI:5},
    ref:"TET (2023). Muhtasari wa Somo la Sayansi Elimu ya Msingi Darasa la III-VI. Wizara ya Elimu. | TET (2016). Mwongozo wa Mwalimu wa Kufundishia Somo la Sayansi na Teknolojia. TET.",
    III:[
      { mkuu:"1.0 Kumudu nadharia za kisayansi", mahususi:[
        { ms:"1.1 Kuonesha uelewa wa nadharia za kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya sayansi (maana na matawi)", mbinu:"Bunguabongo, Majadiliano, Maswali na majibu, Kisa mafunzo", zana:"Seti ya sayansi, video na picha mjongeo za matawi ya sayansi", kigezo:"Dhana ya sayansi imeelezwa kwa usahihi", vipindi:44 },
          { n:"(b)", maelezo:"Kueleza milango ya fahamu ya binadamu", mbinu:"Bunguabongo, Majadiliano", zana:"Chati, modeli/vifani vya milango ya fahamu", kigezo:"Milango ya fahamu imeelezwa kwa usahihi" }
        ]},
        { ms:"1.2 Kufanya uchunguzi sahili wa kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kubaini vitu vilivyomo katika mazingira kwa kutumia milango ya fahamu", mbinu:"Majaribio (vikundi)", zana:"Seti ya sayansi; vitu kama udongo, mawe, chanzo cha joto/harufu/sauti, wanyama, wadudu, mimea, video", kigezo:"Vitu vimebainishwa kwa usahihi kwa kutumia milango ya fahamu", vipindi:44 },
          { n:"(b)", maelezo:"Kubaini viumbehai na vitu visivyo hai", mbinu:"Majadiliano, Majaribio, Maswali na majibu", zana:"Video, picha mjongeo, viumbehai na vitu halisi: wadudu, wanyama, mimea, mawe, udongo", kigezo:"Viumbehai na vitu visivyo hai vimebainishwa kwa usahihi" },
          { n:"(c)", maelezo:"Kubaini makundi makuu ya viumbehai (mimea na wanyama)", mbinu:"Maswali na majibu, Uchunguzi", zana:"Chati yenye viumbehai: mimea, wanyama, wadudu", kigezo:"Makundi makuu ya viumbehai yamebainishwa kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kumudu stadi za awali za kisayansi", mahususi:[
        { ms:"2.1 Kufanya majaribio sahili ya kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kuaridhia hatua za kufanya uchunguzi wa kisayansi", mbinu:"Maswali na majibu, Majadiliano, Uchunguzi", zana:"Rula, mizani, stopwatch, futikamba, bilauri, bakuli, penseli, daftari, kopo, tenga", kigezo:"Hatua za uchunguzi wa kisayansi zimeelezwa kwa usahihi", vipindi:43 },
          { n:"(b)", maelezo:"Kufanya majaribio sahili kuhusu viumbehai na vitu visivyo hai", mbinu:"Majaribio", zana:"Wanyama, mimea, mawe, vitabu, mchanga", kigezo:"Majaribio yamefanywa kwa usahihi" },
          { n:"(c)", maelezo:"Kutunza viumbehai katika mazingira", mbinu:"Bunguabongo, Majadiliano, Matembezi ya galari, Kazimradi", zana:"Bustani ya maua, mboga, miti na wanyama mbalimbali", kigezo:"Viumbehai vimetunzwa kwa usahihi" }
        ]}
      ]},
      { mkuu:"3.0 Kumudu matumizi ya TEHAMA", mahususi:[
        { ms:"3.1 Kutumia TEHAMA katika ujifunzaji", shughuli:[
          { n:"(a)", maelezo:"Kutumia TEHAMA kucheza michezo sahili inayokuza uwezo wa kueleza matukio na dhana za kisayansi", mbinu:"Majadiliano, Oneshombinu, Kazi za vitendo", zana:"Simu, kompyuta, tableti, Runinga, kamera, printa, skana", kigezo:"TEHAMA imetumika kucheza michezo sahili inayokuza uwezo wa kueleza matukio na dhana za kisayansi", vipindi:44 }
        ]}
      ]}
    ],
    IV:[
      { mkuu:"1.0 Kumudu nadharia za kisayansi", mahususi:[
        { ms:"1.1 Kuonesha uelewa wa nadharia za kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kueleza kanuni za afya (mlo kamili, mazoezi, usafi wa mwili na mazingira, alama na taarifa muhimu)", mbinu:"Bunguabongo, Majadiliano, Kualika mgeni (mtaalamu wa afya), Maswali na majibu, Kisa mafunzo", zana:"Video/picha mjongeo za mlo kamili, mazoezi, usafi; picha za alama muhimu; vifaa vya usafi wa mwili na mazingira", kigezo:"Kanuni za afya zimeelezwa kwa usahihi", vipindi:30 },
          { n:"(b)", maelezo:"Kueleza magonjwa makuu ya binadamu (maambukizi, visababishi, kudhibiti na kujikinga)", mbinu:"Majadiliano, Kualika mgeni, Kisa mafunzo", zana:"Video/picha mjongeo, vitabu vya kielektroniki, chati na vipeperushi vya magonjwa", kigezo:"Aina za magonjwa zimefafanuliwa kwa usahihi" },
          { n:"(c)", maelezo:"Kueleza dhana ya maada (aina na sifa)", mbinu:"Maswali na majibu, Majadiliano", zana:"Vitu katika hali yabisi, kimiminika na gesi; picha mjongeo", kigezo:"Dhana ya maada imeelezwa kwa usahihi" },
          { n:"(d)", maelezo:"Kueleza kitendo cha uunguaji (maana, visababishi, matokeo)", mbinu:"Maswali na majibu, Uchunguzi, Majadiliano, Majaribio", zana:"Picha mjongeo, kiberiti/kiwashio, karatasi, vibanzi", kigezo:"Kitendo cha uunguaji kimeelezwa kwa usahihi", vipindi:30 }
        ]},
        { ms:"1.2 Kufanya uchunguzi sahili wa kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kuchunguza hatua za ukuaji wa wadudu wanaoeneza magonjwa (nzi, mende, mbu)", mbinu:"Uchunguzi, Ziara, Majadiliano", zana:"Seti ya sayansi; nzi, mende, mbu; chati ya hatua za ukuaji wa wadudu", kigezo:"Uchunguzi wa hatua za ukuaji wa wadudu umefanywa kwa usahihi", vipindi:30 }
        ]},
        { ms:"1.3 Kuonesha uelewa wa aina za nishati", shughuli:[
          { n:"(a)", maelezo:"Kuaridhia aina za nishati (joto, mwanga na sauti) na matumizi yake", mbinu:"Bunguabongo, Uchunguzi, Majadiliano, Oneshombinu", zana:"Nyaya za umeme, kipimajoto, heater, betri, glopu, kengele, radio, vipaza sauti, spika, video/picha mjongeo", kigezo:"Aina za nishati na matumizi yake yameelezwa kwa usahihi", vipindi:30 }
        ]}
      ]},
      { mkuu:"2.0 Kumudu stadi za awali za kisayansi", mahususi:[
        { ms:"2.1 Kufanya majaribio sahili ya kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kufanya majaribio sahili ya kuchunguza hali za maada", mbinu:"Kisa mafunzo, Majaribio (vikundi)", zana:"Vitu vyenye hali yabisi, kimiminika na gesi; chanzo cha moto; barafu", kigezo:"Majaribio ya hali za maada yamefanywa kwa usahihi", vipindi:30 },
          { n:"(b)", maelezo:"Kufanya majaribio sahili ya kubaini umuhimu wa hewa katika uunguaji", mbinu:"Majadiliano, Majaribio (vikundi)", zana:"Seti ya sayansi, chanzo cha moto, vitu vinavyoungua, kopo", kigezo:"Majaribio yamefanywa kwa usahihi" },
          { n:"(c)", maelezo:"Kufanya majaribio sahili kuhusu nishati ya joto, mwanga na sauti", mbinu:"Majadiliano, Majaribio (vikundi)", zana:"Seti ya sayansi, kasha, chanzo cha mwanga/joto/sauti", kigezo:"Majaribio ya nishati yamefanywa kwa usahihi" }
        ]}
      ]},
      { mkuu:"3.0 Kumudu matumizi ya TEHAMA", mahususi:[
        { ms:"3.1 Kutumia TEHAMA katika ujifunzaji", shughuli:[
          { n:"(a)", maelezo:"Kutumia TEHAMA kuchora na kupangilia maumbo mbalimbali kimantiki", mbinu:"Majadiliano, Oneshombinu", zana:"Simu, kompyuta, tableti, programu sahili ya kuchora", kigezo:"TEHAMA imetumiwa kwa usahihi kuchora na kupangilia maumbo", vipindi:25 }
        ]}
      ]},
      { mkuu:"4.0 Kubuni programu sahili za kompyuta", mahususi:[
        { ms:"4.1 Kubuni programu sahili za kompyuta", shughuli:[
          { n:"(a)", maelezo:"Kutumia zana inayoigiza lugha ya kompyuta (block-based programming) kuunda michezo sahili inayotumia umbo moja", mbinu:"Kazimradi, Oneshombinu", zana:"Programu ya kompyuta, kompyuta, tableti, projekta", kigezo:"Zana imetumika kuunda michezo sahili inayotumia umbo moja", vipindi:30 }
        ]}
      ]}
    ],
    V:[
      { mkuu:"1.0 Kumudu nadharia za kisayansi", mahususi:[
        { ms:"1.1 Kuonesha uelewa wa nadharia za kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kueleza mfumo wa mmeng'enyo wa chakula wa binadamu (maana, sehemu na kazi zake)", mbinu:"Bunguabongo, Majadiliano, Ujifunzaji unaozingatia TEHAMA (simulation)", zana:"Modeli/vifani, picha mjongeo za mfumo wa mmeng'enyo", kigezo:"Mfumo wa mmeng'enyo wa chakula umeelezwa kwa usahihi", vipindi:45 },
          { n:"(b)", maelezo:"Kueleza mifumo ya uzazi wa binadamu", mbinu:"Majadiliano, Ujifunzaji unaozingatia TEHAMA (simulation)", zana:"Modeli/vifani, picha mjongeo, michezo ya kompyuta, video", kigezo:"Mifumo ya uzazi imeelezwa kwa usahihi" },
          { n:"(c)", maelezo:"Kueleza ukuaji katika wanyama na mimea", mbinu:"Bunguabongo, Majadiliano", zana:"Modeli, picha mjongeo, video, seti ya sayansi", kigezo:"Ukuaji umeelezwa kwa usahihi" },
          { n:"(d)", maelezo:"Kueleza hatua za makuzi za mwili wa binadamu", mbinu:"Majadiliano, Maswali na majibu", zana:"Picha mjongeo, video, chati/vipeperushi", kigezo:"Hatua za makuzi zimeelezwa kwa usahihi" }
        ]},
        { ms:"1.2 Kuonesha uelewa wa aina za nishati", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya usumaku (maana, tabia na matumizi)", mbinu:"Maswali na majibu, Ujifunzaji unaozingatia TEHAMA (video), Majadiliano, Matembezi ya galari", zana:"Sumaku, picha mjongeo, video, seti ya sayansi, vitu vyenye asili ya chuma", kigezo:"Dhana ya usumaku imeelezwa kwa usahihi", vipindi:45 }
        ]}
      ]},
      { mkuu:"2.0 Kumudu stadi za awali za kisayansi", mahususi:[
        { ms:"2.1 Kufanya majaribio sahili ya kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kufanya majaribio sahili ya ukuaji katika wanyama na mimea", mbinu:"Maswali na majibu, Majaribio", zana:"Seti ya sayansi, wanyama wadogo, picha/video/chati za ukuaji, mbegu, futikamba/rula", kigezo:"Majaribio yamefanywa kwa usahihi", vipindi:45 },
          { n:"(b)", maelezo:"Kufanya majaribio sahili ya kubaini tabia za sumaku", mbinu:"Majaribio (vikundi)", zana:"Sumaku, picha mjongeo, video, seti ya sayansi, vitu vyenye asili ya chuma", kigezo:"Majaribio yamefanywa kwa ukamilifu" }
        ]}
      ]},
      { mkuu:"3.0 Kubuni programu sahili za kompyuta", mahususi:[
        { ms:"3.1 Kubuni programu sahili za kompyuta", shughuli:[
          { n:"(a)", maelezo:"Kutumia zana inayoigiza lugha ya kompyuta (block-based programming) kuunda michezo sahili inayounganisha maumbo mawili", mbinu:"Majadiliano, Oneshombinu, Kazi za vitendo", zana:"Kompyuta, programu ya kompyuta, projekta", kigezo:"Zana imetumika kuunda michezo sahili inayounganisha maumbo mawili", vipindi:40 }
        ]}
      ]}
    ],
    VI:[
      { mkuu:"1.0 Kumudu nadharia za kisayansi", mahususi:[
        { ms:"1.1 Kuonesha uelewa wa nadharia za kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kueleza mfumo wa upumuaji katika wanyama na mimea (maana, sehemu na namna unavyofanyika)", mbinu:"Bunguabongo, Majadiliano, Ujifunzaji unaozingatia TEHAMA (simulation)", zana:"Picha, michoro, modeli ya mfumo wa upumuaji", kigezo:"Mfumo wa upumuaji umeelezwa kwa usahihi", vipindi:45 },
          { n:"(b)", maelezo:"Kueleza dhana ya tindikali na nyongo (maana, tabia, vyanzo na matumizi)", mbinu:"Majadiliano, Kazi za vitendo", zana:"Vitu halisi vyenye tindikali au nyongo, karatasi za litimasi", kigezo:"Dhana ya tindikali na nyongo imeelezwa kwa usahihi" },
          { n:"(c)", maelezo:"Kueleza dhana ya mashine (maana, aina na matumizi)", mbinu:"Maswali na majibu, Majadiliano, Ziara, Kazi za vitendo", zana:"Mashine sahili na tata", kigezo:"Dhana ya mashine imeelezwa kwa ufasaha" },
          { n:"(d)", maelezo:"Kueleza dhana ya kuelea na kuzama", mbinu:"Majadiliano, Maswali na majibu", zana:"Vitu halisi: maji, kipande cha ubao, sarafu", kigezo:"Dhana ya kuelea na kuzama imeelezwa kwa usahihi" }
        ]},
        { ms:"1.2 Kuonesha uelewa wa aina za nishati", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya umeme (maana, vyanzo na matumizi)", mbinu:"Majadiliano, Matembezi ya galari, Bunguabongo, Maswali na majibu", zana:"Waya, glopu, swichi, amita, voltimita, betri", kigezo:"Dhana ya umeme imeelezwa kwa usahihi", vipindi:40 },
          { n:"(b)", maelezo:"Kuaridhia sakiti sahili ya umeme (sehemu, aina, alama na muunganiko)", mbinu:"Maswali na majibu, Majadiliano, Oneshombinu", zana:"Waya, balbu, glopu, swichi, amita, voltimita, betri", kigezo:"Dhana ya sakiti sahili ya umeme imeelezwa kwa usahihi" }
        ]}
      ]},
      { mkuu:"2.0 Kumudu stadi za awali za kisayansi", mahususi:[
        { ms:"2.1 Kufanya majaribio sahili ya kisayansi", shughuli:[
          { n:"(a)", maelezo:"Kufanya majaribio sahili ya kubaini vitu vyenye tindikali au nyongo katika mazingira", mbinu:"Bunguabongo, Majaribio", zana:"Vitu halisi vyenye tindikali au nyongo, karatasi za litimasi", kigezo:"Majaribio yamefanywa kwa usahihi", vipindi:45 },
          { n:"(b)", maelezo:"Kufanya majaribio sahili kuhusu mashine", mbinu:"Majaribio, Kazimradi (kutengeneza mashine sahili)", zana:"Vitu halisi, mashine sahili na tata", kigezo:"Majaribio yamefanywa kwa usahihi" },
          { n:"(c)", maelezo:"Kufanya majaribio sahili kuhusu kuelea na kuzama", mbinu:"Majaribio, Ziara (ufukweni), Kazi za vitendo (kutengeneza vifani)", zana:"Maji, kipande cha ubao, sarafu, puto lenye hewa, picha za vitu vinavyozama/kuelea", kigezo:"Majaribio yamefanywa kwa ufanisi" },
          { n:"(d)", maelezo:"Kufanya majaribio kuhusu sakiti sahili za umeme", mbinu:"Kazimradi (kutengeneza sakiti), Kazi za vitendo", zana:"Betri, nyaya za umeme, glopu, swichi", kigezo:"Majaribio yamefanywa kwa usahihi" }
        ]}
      ]},
      { mkuu:"3.0 Kubuni programu sahili za kompyuta", mahususi:[
        { ms:"3.1 Kubuni programu sahili za kompyuta", shughuli:[
          { n:"(a)", maelezo:"Kutumia zana inayoigiza lugha ya kompyuta (block-based programming) kuunda michezo sahili inayounganisha maumbo zaidi ya mawili", mbinu:"Majadiliano, Oneshombinu, Majaribio", zana:"Vifaa vya TEHAMA: kompyuta, projekta, programu ya kompyuta", kigezo:"Zana imetumika kuunda michezo sahili inayounganisha maumbo zaidi ya mawili", vipindi:35 }
        ]}
      ]}
    ]
  },

  "Historia": {
    color:"#4e342e", emoji:"📜", vipindi:{III:5,IV:5,V:5,VI:5},
    ref:"TET (2023). Muhtasari wa Somo la Historia ya Tanzania na Maadili Elimu ya Msingi Darasa la III-VI. Wizara ya Elimu. | Kimambo, I., Maddox, G. & Nyanto, S. (2017). A New History of Tanzania. Mkuki na Nyota.",
    III:[
      { mkuu:"1.0 Kulinda historia ya Tanzania, urithi na maadili ya Taifa", mahususi:[
        { ms:"1.1 Dhana ya Historia, Urithi na Maadili", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana (maana, umuhimu)", mbinu:"Bunguabongo; Changanyakete (vikundi); TEHAMA (filamu)", zana:"Matini; picha za historia; filamu za vitendo vya kimaadili", kigezo:"Dhana imeelezwa", vipindi:10 },
          { n:"(b)", maelezo:"Kubaini vitendo vya kimaadili na umuhimu", mbinu:"Kisamafunzo; Igizodhima; TEHAMA", zana:"Matini; michoro; filamu", kigezo:"Vitendo vimebainishwa" }
        ]},
        { ms:"1.2 Maarifa ya Jamii Inayomzunguka", shughuli:[
          { n:"(a)", maelezo:"Kubaini wajibu na haki (familia, shule)", mbinu:"Utafiti mdogo; Changanyakete", zana:"Matini; chati ya wajibu wa mtoto", kigezo:"Amebainisha wajibu na haki", vipindi:50 },
          { n:"(b)", maelezo:"Kuonesha matendo ya kuheshimu, kutii sheria, kujali, kushirikiana", mbinu:"Igizodhima; Maswali na Majibu; Majadiliano", zana:"Matini; picha; sheria za shule", kigezo:"Matendo yameoneshwa" },
          { n:"(c)", maelezo:"Kueleza maarifa na ujuzi wa asili (kilimo, mazingira, dawa, dini)", mbinu:"Utafiti mdogo; Matembezi ya galari", zana:"Mazao; picha za kilimo/dawa/mazingira; filamu", kigezo:"Maarifa yameelezwa" }
        ]},
        { ms:"1.3 Kutumia Maarifa ya Jamii Kusimulia Asili, Urithi na Maadili", shughuli:[
          { n:"(a)", maelezo:"Kubaini asili za jamii (tamaduni, mavazi, chakula, ngoma, michezo, nyimbo)", mbinu:"Igizodhima; Utafiti mdogo; TEHAMA", zana:"Michoro ya ngoma; mavazi ya makabila; picha za vyakula; filamu", kigezo:"Asili zimebainishwa", vipindi:55 },
          { n:"(b)", maelezo:"Kufafanua umuhimu wa maarifa/ujuzi wa asili na urithi kwa maendeleo", mbinu:"Mtaalamu mwalikwa; Maswali na majibu", zana:"Picha/video za urithi; matini", kigezo:"Umuhimu umefafanuliwa" },
          { n:"(c)", maelezo:"Kubaini mbinu za kutumia maarifa ya asili (kilimo, mazingira, dawa, dini)", mbinu:"Utafiti mdogo; Changanyakete", zana:"Picha/michoro za kilimo; video za mazingira", kigezo:"Mbinu zimebainishwa" },
          { n:"(d)", maelezo:"Kusimulia maarifa ya asili, asili za jamii na urithi (nyumba, shule)", mbinu:"Fikiri-Andika-Jozisha-Shirikisha; Maswali na majibu", zana:"Matini; picha za vitu vya asili; filamu", kigezo:"Anasimulia vizuri" },
          { n:"(e)", maelezo:"Kueleza thamani ya asili na urithi wa kihistoria", mbinu:"Ziara za kimasomo; Mgeni mwalikwa; Maswali na majibu", zana:"Matini; vitu vya asili; picha za maeneo ya urithi", kigezo:"Thamani imeelezwa" }
        ]},
        { ms:"1.4 Kutathmini Ushirikiano wa Jamii (Kijamii na Kiuchumi)", shughuli:[
          { n:"(a)", maelezo:"Kueleza uhusiano wake na jamii (nyumba, shule)", mbinu:"Uhalisishaji wa tukio", zana:"Picha/michoro za matendo ya kuhusiana", kigezo:"Uhusiano umeelezwa", vipindi:30 },
          { n:"(b)", maelezo:"Kubaini umuhimu wa uhusiano na ushirikiano wa familia na rafiki", mbinu:"Kisamafunzo; Maswali na majibu", zana:"Picha/michoro; matini", kigezo:"Umuhimu umebainishwa" },
          { n:"(c)", maelezo:"Kueleza matendo ya kijamii na kiuchumi yanayojenga ushirikiano", mbinu:"Utafiti mdogo (soko, shule, uzalishaji); Mtaalamu mwalikwa", zana:"Picha za shughuli za kijamii/kiuchumi; matini", kigezo:"Matendo yameelezwa" }
        ]}
      ]},
      { mkuu:"2.0 Kumudu historia na maadili kabla ya ukoloni", mahususi:[
        { ms:"2.1 Mifumo ya Utunzaji na Ukuzaji wa Maadili", shughuli:[
          { n:"(a)", maelezo:"Kueleza mifumo ya uongozi (familia, ukoo, shule)", mbinu:"Igizodhima; Utafiti mdogo; TEHAMA", zana:"Chati ya mifumo ya uongozi; matini; makala ya midia", kigezo:"Mifumo imeelezwa", vipindi:30 },
          { n:"(b)", maelezo:"Kueleza misingi ya ukuzaji na utunzaji wa maadili", mbinu:"Changanyakete; Snowball; Nyimbo", zana:"Picha/michoro; matini; nyimbo za maadili", kigezo:"Misingi imeelezwa" },
          { n:"(c)", maelezo:"Kueleza mchango wa uongozi wa ukoo katika utunzaji wa maadili kabla ya ukoloni", mbinu:"Utafiti mdogo; Mtaalamu mwalikwa", zana:"Chati ya mifumo ya familia/ukoo; matini", kigezo:"Michango imeelezwa" },
          { n:"(d)", maelezo:"Kubaini wajibu wa jamii katika ujenzi wa maadili ya familia", mbinu:"Bunguabongo; Igizodhima; Maswali na majibu", zana:"Matini; chati ya wajibu wa jamii", kigezo:"Wajibu umebainishwa" }
        ]}
      ]}
    ],
    IV:[
      { mkuu:"1.0 Kulinda historia, urithi na maadili ya Taifa", mahususi:[
        { ms:"1.1 Maarifa ya Jamii Inayomzunguka", shughuli:[
          { n:"(a)", maelezo:"Kutambua wajibu na haki (jamii na Taifa)", mbinu:"Utafiti mdogo; Kisamafunzo; Majadiliano; TEHAMA", zana:"Chatipindu/manila za haki/wajibu; filamu", kigezo:"Ametambua wajibu na haki", vipindi:10 }
        ]}
      ]},
      { mkuu:"2.0 Kumudu historia na maadili kabla ya ukoloni", mahususi:[
        { ms:"2.1 Mifumo ya Utunzaji na Ukuzaji wa Maadili", shughuli:[
          { n:"(a)", maelezo:"Kueleza mamlaka za kijadi (uchifu, usultani, utemi n.k.)", mbinu:"Mtaalamu mwalikwa; Oneshombinu (igizo wa viongozi wa jadi)", zana:"Matini za matukio ya kihistoria; picha za mamlaka za kijadi", kigezo:"Mamlaka zimeelezwa", vipindi:56 },
          { n:"(b)", maelezo:"Kueleza michango ya mamlaka za kijadi katika utunzaji wa maadili na maendeleo", mbinu:"Bunguabongo; Majadiliano; Matembezi ya galari", zana:"Chati za mamlaka za kijadi; matini za viongozi wa jadi", kigezo:"Michango imeelezwa" },
          { n:"(c)", maelezo:"Kufafanua wajibu wake katika utunzaji na ukuzaji wa maadili", mbinu:"Utafiti mdogo; Maswali na majibu", zana:"Matini/chati za wajibu wa mwanafunzi", kigezo:"Amefafanua wajibu" }
        ]},
        { ms:"2.2 Maendeleo ya Jamii na Maadili Kabla ya Ukoloni", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya maendeleo ya jamii (maana, viashiria, umuhimu)", mbinu:"Bunguabongo; TEHAMA", zana:"Matini; filamu za maendeleo ya jamii", kigezo:"Dhana imeelezwa", vipindi:99 },
          { n:"(b)", maelezo:"Kueleza shughuli za maendeleo/uchumi (kilimo, ufugaji, uhunzi, ususi, ufinyanzi, uvuvi, makazi) na maadili", mbinu:"Ziara ya kimasomo; Mtaalamu mwalikwa; Maswali na majibu", zana:"Picha/filamu za shughuli za uchumi", kigezo:"Shughuli zimeelezwa" },
          { n:"(c)", maelezo:"Kubaini michango ya shughuli za uchumi kabla ya ukoloni", mbinu:"Fikiri-Andika-Jozisha-Shirikisha; TEHAMA", zana:"Picha/chati; filamu za uchumi kabla ya ukoloni", kigezo:"Michango imebainishwa" },
          { n:"(d)", maelezo:"Kubaini ushirikiano na uhusiano wa kiuchumi/kijamii baina ya jamii", mbinu:"Mgeni mtaalamu; TEHAMA", zana:"Makala za filamu za ushirikiano", kigezo:"Ushirikiano umebainishwa" },
          { n:"(e)", maelezo:"Kubaini mchango wa sayansi na teknolojia ya asili katika uchumi", mbinu:"Ziara mafunzo; TEHAMA", zana:"Picha/chatipindu za teknolojia; makala za filamu", kigezo:"Mchango umebainishwa" },
          { n:"(f)", maelezo:"Kubaini wajibu wa jamii katika kuendeleza uchumi na maadili kwa sasa", mbinu:"Igizodhima; Maswali na majibu", zana:"Picha/filamu za shughuli za uchumi", kigezo:"Wajibu umebainishwa" }
        ]}
      ]},
      { mkuu:"3.0 Kumudu historia ya ujenzi wa Taifa na maadili 1961-1966", mahususi:[
        { ms:"3.1 Kutumia Alama za Taifa kama Utambulisho", shughuli:[
          { n:"(a)", maelezo:"Kueleza matumizi ya Alama za Taifa", mbinu:"Ziara za mafunzo (ofisi ya umma); Maswali na Majibu", zana:"Picha/michoro za Alama za Taifa", kigezo:"Matumizi yameelezwa", vipindi:10 },
          { n:"(b)", maelezo:"Kuthamini Alama za Taifa (kitaifa na kimataifa)", mbinu:"Igizodhima; Maswali na majibu", zana:"Picha/michoro za Alama za Taifa", kigezo:"Ana thamani Alama za Taifa" }
        ]}
      ]}
    ],
    V:[
      { mkuu:"1.0 Kumudu historia na maadili wakati wa ukoloni 1890-1960", mahususi:[
        { ms:"1.1 Historia ya Tanzania na Urithi Wakati wa Ukoloni", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya ukoloni (maana, chimbuko)", mbinu:"Bunguabongo; Kisamafunzo; Fikiri-Andika-Jozisha-Shirikisha", zana:"Matini za matukio ya ukoloni; picha", kigezo:"Dhana imeelezwa", vipindi:73 },
          { n:"(b)", maelezo:"Kufafanua mifumo ya kiutawala na kijamii wakati wa ukoloni (mahakama, ulinzi, uongozi, afya, elimu)", mbinu:"Fikiri-Andika-Jozisha-Shirikisha; TEHAMA", zana:"Nakala za visa mafunzo; chati", kigezo:"Mifumo imefafanuliwa" },
          { n:"(c)", maelezo:"Kufafanua athari za mifumo ya kikoloni katika maadili na urithi wa Kitanzania", mbinu:"Maswali na majibu; Majadiliano", zana:"Chati/kisamafunzo; filamu za ukoloni", kigezo:"Athari zimefafanuliwa" },
          { n:"(d)", maelezo:"Kutathmini athari za ukoloni katika mifumo ya mamlaka za kijadi", mbinu:"Bunguabongo; Maswali na majibu; Utafiti mdogo", zana:"Nakala za visa mafunzo; machapisho", kigezo:"Amatathmini" }
        ]},
        { ms:"1.2 Kulinganisha Mabadiliko na Mwendelezo wa Maadili", shughuli:[
          { n:"(a)", maelezo:"Kufafanua mabadiliko na mwendelezo wa maadili ya Kitanzania kabla na wakati wa ukoloni", mbinu:"Bunguabongo; Majadiliano", zana:"Picha/michoro; matini ya matukio", kigezo:"Yamefafanuliwa", vipindi:32 },
          { n:"(b)", maelezo:"Kutathmini nafasi ya ukoloni katika kuleta mabadiliko ya maadili", mbinu:"Kisamafunzo; Majadiliano; TEHAMA", zana:"Picha/michoro; matini ya kipindi cha ukoloni", kigezo:"Ametathmini" }
        ]},
        { ms:"1.3 Jitihada za Kulinda Maadili ya Kitanzania", shughuli:[
          { n:"(a)", maelezo:"Kubaini jitihada zilizotumika kulinda maadili ya Kitanzania dhidi ya maadili ya kigeni", mbinu:"Bunguabongo; Majadiliano", zana:"Picha/michoro; matini ya Historia ya Tanzania", kigezo:"Amebainisha", vipindi:20 }
        ]}
      ]},
      { mkuu:"2.0 Kumudu historia ya ujenzi wa Taifa na maadili 1961-1966", mahususi:[
        { ms:"2.1 Mchango wa Tunu na Alama za Taifa", shughuli:[
          { n:"(a)", maelezo:"Kufafanua historia ya Tunu za Taifa (utu, uzalendo, uadilifu, umoja, uwazi, uwajibikaji, lugha ya Taifa)", mbinu:"Bunguabongo; Utafiti mdogo; Majadiliano", zana:"Chati/matini ya Tunu; picha za matendo ya Tunu", kigezo:"Historia imefafanuliwa", vipindi:50 },
          { n:"(b)", maelezo:"Kueleza umuhimu wa kuenzi Tunu za Taifa", mbinu:"Kisamafunzo; Fikiri-Andika-Jozisha-Shirikisha; Majadiliano", zana:"Chati/matini; picha", kigezo:"Umuhimu umeelezwa" },
          { n:"(c)", maelezo:"Kueleza matendo ya kutetea, kulinda na kudumisha Tunu, Alama za Taifa, umoja na uzalendo", mbinu:"Bunguabongo; Matembezi ya Galari; Igizodhima", zana:"Picha/michoro; matini ya Tunu/Alama/uzalendo", kigezo:"Ameeleza matendo" }
        ]}
      ]}
    ],
    VI:[
      { mkuu:"1.0 Kumudu historia ya ujenzi wa Taifa na maadili 1961-1966", mahususi:[
        { ms:"1.1 Historia ya Ujenzi wa Taifa Baada ya Uhuru", shughuli:[
          { n:"(a)", maelezo:"Kueleza historia ya ujenzi wa Taifa na maadili 1961-1966 (kiuchumi, kisiasa, kijamii)", mbinu:"Bunguabongo; Changanyakete; Maswali na majibu", zana:"Matini/picha za matukio 1961-1966; picha za maendeleo", kigezo:"Historia imeelezwa", vipindi:34 },
          { n:"(b)", maelezo:"Kubaini mafanikio katika ujenzi wa Taifa na maadili", mbinu:"Fikiri-Andika-Jozisha-Shirikisha; TEHAMA (filamu)", zana:"Makala za filamu; matini/picha za kiuchumi/kisiasa/kijamii", kigezo:"Amebainisha mafanikio" },
          { n:"(c)", maelezo:"Kuelezea changamoto wakati wa ujenzi wa Taifa na maadili baada ya uhuru", mbinu:"Maswali na Majibu; Majadiliano", zana:"Makala za filamu; picha za historia", kigezo:"Changamoto zimeelezwa" }
        ]}
      ]},
      { mkuu:"2.0 Kutathmini ujenzi wa Taifa na maadili wakati wa Azimio la Arusha 1967-1985", mahususi:[
        { ms:"2.1 Misingi na Maadili ya Azimio la Arusha", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya Azimio la Arusha na Siasa ya Ujamaa na Kujitegemea (lengo, umuhimu)", mbinu:"Bunguabongo; Changanyakete", zana:"Matini za Azimio; picha za matukio ya Azimio", kigezo:"Dhana imeelezwa", vipindi:42 },
          { n:"(b)", maelezo:"Kufafanua misingi ya Azimio la Arusha (ushirikiano, haki, usawa, heshima, utu, uwajibikaji, miiko ya uongozi, umoja, uzalendo)", mbinu:"Kisamafunzo; Majadiliano; TEHAMA", zana:"Matini za Azimio; picha/filamu za hotuba", kigezo:"Misingi imefafanuliwa" },
          { n:"(c)", maelezo:"Kueleza mchango wa Azimio la Arusha katika mapambano dhidi ya rushwa", mbinu:"Maswali na majibu; Changanyakete; Kisamafunzo", zana:"Matini za historia; visa mafunzo ya rushwa; hotuba", kigezo:"Mchango umeelezwa" },
          { n:"(d)", maelezo:"Kutathmini harakati za ujenzi wa Taifa na maadili 1967-1985", mbinu:"Utafiti mdogo; Changanyakete", zana:"Matini/hotuba za harakati 1967-1985", kigezo:"Ametathmini" }
        ]},
        { ms:"2.2 Mchango wa Tanzania Dhidi ya Ukoloni na Ukandamizaji", shughuli:[
          { n:"(a)", maelezo:"Kueleza mchango wa Tanzania katika ukombozi wa Afrika (lengo na umuhimu)", mbinu:"Mgeni mtaalamu; Kisamafunzo", zana:"Visa mafunzo; hotuba/matini za mapambano", kigezo:"Mchango umeelezwa", vipindi:23 },
          { n:"(b)", maelezo:"Kubaini mchango wa Tanzania katika mapambano dhidi ya ukoloni na ukandamizaji", mbinu:"Majadiliano; Maswali na Majibu", zana:"Hotuba za mapambano; matini za ukombozi wa Afrika", kigezo:"Amebainisha" }
        ]}
      ]},
      { mkuu:"3.0 Kutathmini historia na maadili wakati wa uliberali 1986-sasa", mahususi:[
        { ms:"3.1 Dhana ya Uliberali na Maadili ya Kitanzania", shughuli:[
          { n:"(a)", maelezo:"Kuelezea dhana ya uliberali (maana, sifa)", mbinu:"Changanyakete; Bunguabongo", zana:"Matini za uliberali", kigezo:"Dhana imeelezwa", vipindi:38 },
          { n:"(b)", maelezo:"Kubaini athari za uliberali katika maadili na ujenzi wa Taifa", mbinu:"Utafiti mdogo; TEHAMA; Mdahalo (utandawazi na maadili)", zana:"Matini; filamu za uliberali na maadili", kigezo:"Athari zimebainishwa" },
          { n:"(c)", maelezo:"Kutathmini mikakati ya kukabiliana na changamoto za kimaadili (uliberali na wakati uliopo)", mbinu:"Igizodhima; Mdahalo", zana:"Matini/filamu za athari za uliberali", kigezo:"Ametathmini mikakati" }
        ]},
        { ms:"3.2 Kutumia Maarifa ya Historia na Maadili Kufanya Uamuzi Sahihi", shughuli:[
          { n:"(a)", maelezo:"Kubaini mkinzano wa maadili nyakati za uliberali", mbinu:"Mtaalamu mwalikwa; Utafiti mdogo; Mdahalo", zana:"Matini za utandawazi; filamu za mkinzano wa maadili", kigezo:"Amebainisha mkinzano", vipindi:38 },
          { n:"(b)", maelezo:"Kueleza athari za uliberali kwa Taifa katika kufanya uamuzi sahihi", mbinu:"Mdahalo; Maswali na majibu", zana:"Matini/filamu za uliberali, ujenzi wa Taifa, maadili", kigezo:"Athari zimeelezwa" },
          { n:"(c)", maelezo:"Kubaini mbinu za kukabili mkinzano wa maadili katika ujenzi wa Taifa", mbinu:"Ziara mafunzo (ofisi za ustawi/serikali za mitaa); Mdahalo", zana:"Matini/filamu za uliberali na maadili", kigezo:"Mbinu zimebainishwa" }
        ]}
      ]}
    ]
  },

  "Jiografia": {
    color:"#00695c", emoji:"🌍", vipindi:{III:4,IV:4,V:4,VI:4},
    ref:"TET (2023). Muhtasari wa Somo la Jiografia na Mazingira Elimu ya Msingi Darasa la III-VI. Wizara ya Elimu.",
    III:[
      { mkuu:"1.0 Kumudu stadi za awali za ramani na mfumo wa jua", mahususi:[
        { ms:"1.1 Kutumia ramani katika maisha ya kila siku", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya jiografia na mazingira (maana, uhusiano, umuhimu)", mbinu:"Bunguabongo (maana ya Jiografia na Mazingira); Kisamafunzo (uhusiano wa jiografia na mazingira); Maswali na majibu (umuhimu kwa jamii); Mtandao/maktaba", zana:"Mchoro wa dhana ya jiografia; video", kigezo:"Dhana ya Jiografia na Mazingira imeelezwa kwa usahihi", vipindi:30 }
        ]}
      ]},
      { mkuu:"2.0 Kumudu stadi za awali za sura ya nchi na rasilimali", mahususi:[
        { ms:"2.1 Kuonesha uelewa wa awali wa sura ya nchi", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya sura ya nchi (maana, maumbo: milima, vilima, tambarare, mabonde, uwanda wa juu, basini; mtawanyiko)", mbinu:"Maswali na majibu (maana na maumbo); Majadiliano kwa ramani (mtawanyiko); Uchunguzi wa maeneo ya jirani", zana:"Ramani za topografia; picha na michoro ya maumbo", kigezo:"Dhana ya sura ya nchi imeelezwa kwa usahihi", vipindi:42 }
        ]}
      ]},
      { mkuu:"4.0 Kumudu misingi ya kutunza mazingira", mahususi:[
        { ms:"4.1 Kuonesha uelewa wa awali wa elimu ya kutunza mazingira", shughuli:[
          { n:"(a)", maelezo:"Kueleza uhusiano wa shughuli za kibinadamu na utunzaji wa mazingira (ufugaji, uchimbaji madini, uvuvi, uchanaji mbao, viwanda, kilimo)", mbinu:"Maswali na majibu (maana ya mazingira na shughuli za kibinadamu); Majadiliano ya makundi; Uchunguzi wa maeneo ya shuleni/nyumbani", zana:"Video fupi; makala za mifano halisi; mazingira halisi", kigezo:"Uhusiano wa shughuli za kibinadamu na utunzaji wa mazingira umeelezwa kwa usahihi", vipindi:36 },
          { n:"(b)", maelezo:"Kueleza njia za kutunza mazingira (kupanda miti/maua/ukoka; udhibiti wa taka)", mbinu:"Maswali na majibu; Mtandao/maktaba; Uchunguzi wa maeneo yaliyotunzwa; Kazi ya vitendo (kupanda miti, uhifadhi wa taka)", zana:"Video fupi; makala za mifano halisi; mazingira halisi", kigezo:"Njia za kutunza mazingira zimeelezwa kwa usahihi", vipindi:34 }
        ]}
      ]}
    ],
    IV:[
      { mkuu:"1.0 Kumudu stadi za awali za ramani na mfumo wa jua", mahususi:[
        { ms:"1.1 Kutumia ramani katika maisha ya kila siku", shughuli:[
          { n:"(a)", maelezo:"Kuonesha uelekeo kwa pande kuu nne na nane za dunia (kutambua, kuchora, kutumia)", mbinu:"Maswali na majibu (kutambua pande); Kazi ya vitendo: kuchora pande nne/nane; kutumia pande kuonesha vitu/maeneo ya shule na jamii", zana:"Dira; michoro ya ramani rahisi; tufe", kigezo:"Uelekeo umeoneshwa kwa pande kuu nne na nane", vipindi:30 },
          { n:"(b)", maelezo:"Kueleza dhana ya ramani (maana, sifa, umuhimu)", mbinu:"Maswali na majibu (maana); Kazi kwa vikundi (sifa na umuhimu, kuwasilisha darasani)", zana:"Ramani sahili; chati ya alama za ramani", kigezo:"Dhana ya ramani imeelezwa kwa usahihi", vipindi:13 },
          { n:"(c)", maelezo:"Kuchora ramani sahili ya mazingira ya darasani", mbinu:"Maswali na majibu (kubainisha vitu darasani); Kazi ya vitendo (kuchora ramani)", zana:"Karatasi, kalamu, ufutio, rula, kadi za manila", kigezo:"Ramani sahili ya darasa imechorwa kwa usahihi", vipindi:21 },
          { n:"(d)", maelezo:"Kuchora ramani sahili ya shule, kata, wilaya, Tanzania", mbinu:"Majadiliano (namna ya kuchora); Kazi ya vitendo (kuchora mmoja mmoja)", zana:"Michoro ya ramani", kigezo:"Ramani sahili ya shule/kata/wilaya/Tanzania imechorwa kwa usahihi", vipindi:34 },
          { n:"(e)", maelezo:"Kutumia ramani sahili kubaini uelekeo, umbali; kutoa na kufuata maelekezo", mbinu:"Maswali na majibu (matumizi ya ramani); Kazi ya vitendo kwa ramani ya darasa/shule/kijiji", zana:"Dira; futikamba; michoro ya ramani", kigezo:"Ramani sahili imetumika kwa usahihi kubaini uelekeo/umbali/maelekezo", vipindi:34 },
          { n:"(f)", maelezo:"Kutumia ramani kuonesha mipaka ya kiutawala (mikoa) na sura ya nchi (milima, mabonde, mito, maziwa, bahari)", mbinu:"Maswali na majibu (mipaka na maumbo); Wasilisho kwa ramani ya Tanzania; Kazi ya vitendo (kuchora ramani ya Tanzania)", zana:"Ramani ya mipaka ya kiutawala na sura ya nchi", kigezo:"Ramani ya mipaka ya kiutawala na sura ya nchi imetumiwa kwa usahihi", vipindi:33 }
        ]}
      ]}
    ],
    V:[
      { mkuu:"2.0 Kumudu stadi za awali za sura ya nchi na rasilimali", mahususi:[
        { ms:"1.1 Kuonesha uelewa wa rasilimali asilia kuu za Tanzania", shughuli:[
          { n:"(a)", maelezo:"Kueleza mtawanyiko wa rasilimali asilia kuu za Tanzania", mbinu:"Uchunguzi (rasilimali za jamii); Mtandao/maktaba (taarifa za rasilimali); Majadiliano (mtawanyiko)", zana:"Ramani za mtawanyiko wa rasilimali asilia", kigezo:"Mtawanyiko wa rasilimali asilia kuu umeelezwa kwa usahihi", vipindi:22 }
        ]},
        { ms:"1.2 Kuonesha uelewa wa uhusiano kati ya rasilimali asilia na maendeleo", shughuli:[
          { n:"(a)", maelezo:"Kueleza uhusiano wa mtawanyiko wa rasilimali na maendeleo (misitu-utalii/ufugaji nyuki; mito/maziwa/bahari-uvuvi/usafirishaji/kilimo; ardhi-kilimo/ufugaji/uchimbaji madini)", mbinu:"Maswali na majibu; Kisamafunzo (visa vya rasilimali na maendeleo); Majadiliano", zana:"Matini za uhusiano wa rasilimali na maendeleo", kigezo:"Uhusiano wa rasilimali asilia na maendeleo umeelezwa kwa usahihi", vipindi:22 }
        ]}
      ]},
      { mkuu:"3.0 Kumudu stadi za awali za Jiografia ya binadamu", mahususi:[
        { ms:"3.1 Kuonesha uelewa wa vyanzo vya taarifa za idadi ya watu na makazi", shughuli:[
          { n:"(a)", maelezo:"Kueleza visababishi vya kijiografia vya mtawanyiko wa watu", mbinu:"Maswali na majibu", zana:"Chati za idadi ya watu", kigezo:"Visababishi vya mtawanyiko wa watu vimeelezwa kwa usahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kueleza uhusiano wa mtawanyiko wa watu, matumizi ya rasilimali na utunzaji wa mazingira", mbinu:"Majadiliano", zana:"Video na chati za uhusiano", kigezo:"Uhusiano wa mtawanyiko wa watu/rasilimali/mazingira umeelezwa kwa usahihi", vipindi:22 }
        ]}
      ]},
      { mkuu:"4.0 Kumudu misingi ya kutunza mazingira", mahususi:[
        { ms:"4.2 Kuonesha uelewa wa dhana ya tabianchi na uhusiano wake na shughuli za kiuchumi", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya hali ya hewa (maana, vipengele, vifaa vya kupima na kurekodi)", mbinu:"Bunguabongo (maana na vipengele); Majadiliano (vifaa vya kupimia)", zana:"Video ya hali ya hewa; vifaa vya kupimia", kigezo:"Dhana ya hali ya hewa imeelezwa kwa usahihi", vipindi:22 },
          { n:"(b)", maelezo:"Kupima na kurekodi jotoridi, unyevuanga, mvua, upepo, mgandamizo wa hewa", mbinu:"Ziara ya mafunzo (kituo cha kupimia hali ya hewa)", zana:"Vifaa vya kupimia hali ya hewa", kigezo:"Vipengele vimepimwa na kurekodiwa kwa usahihi", vipindi:22 },
          { n:"(c)", maelezo:"Kueleza uhusiano wa hali ya hewa na shughuli za kiuchumi", mbinu:"Maswali na majibu; Majadiliano", zana:"Matini za uhusiano wa hewa na kiuchumi", kigezo:"Uhusiano wa hali ya hewa na shughuli za kiuchumi umeelezwa kwa usahihi", vipindi:22 }
        ]}
      ]}
    ],
    VI:[
      { mkuu:"1.0 Kumudu stadi za awali za ramani na mfumo wa jua", mahususi:[
        { ms:"1.2 Kuonesha uelewa wa awali wa mfumo wa jua", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya mfumo wa jua (maana, umuhimu, sayari na mpangilio, magimba mengine)", mbinu:"Maswali na majibu (maana na umuhimu); Kuongoza kwa vitendo (kuchora mchoro mmoja mmoja); Majadiliano ya vikundi (mpangilio wa sayari); Mtandao/maktaba", zana:"Vifani na michoro ya mfumo wa jua; kurunzi; tufe; katuni/picha mjongeo", kigezo:"Dhana ya mfumo wa jua imeelezwa kwa usahihi", vipindi:36 }
        ]}
      ]},
      { mkuu:"2.0 Kumudu stadi za awali za sura ya nchi na rasilimali", mahususi:[
        { ms:"2.1 Kuonesha uelewa wa awali wa sura ya nchi", shughuli:[
          { n:"(a)", maelezo:"Kueleza uhusiano kati ya sura ya nchi na uoto wa asili", mbinu:"Maswali na majibu; Majadiliano (maumbo na uoto); Ziara ya mafunzo (mazingira asilia)", zana:"Ramani za sura/uoto; picha mjongeo", kigezo:"Uhusiano wa sura ya nchi na uoto wa asili umeelezwa kwa usahihi", vipindi:24 }
        ]}
      ]},
      { mkuu:"3.0 Kumudu stadi za awali za Jiografia ya binadamu", mahususi:[
        { ms:"3.1 Kuonesha uelewa wa vyanzo vya taarifa za idadi ya watu na makazi", shughuli:[
          { n:"(a)", maelezo:"Kueleza umuhimu wa taarifa za idadi ya watu na makazi", mbinu:"Maswali na majibu", zana:"Matini za idadi ya watu na makazi", kigezo:"Umuhimu wa taarifa za idadi ya watu na makazi umeelezwa kwa usahihi", vipindi:20 },
          { n:"(b)", maelezo:"Kueleza vyanzo vya taarifa: sensa (maana, aina, sifa, umuhimu), usajili wa vizazi/vifo, rekodi za uhamiaji", mbinu:"Majadiliano ya vikundi (kuwasilisha darasani); Kualika mgeni mwenye maarifa", zana:"Matini za idadi ya watu na makazi", kigezo:"Vyanzo vya taarifa za idadi ya watu na makazi vimeelezwa kwa usahihi", vipindi:16 }
        ]}
      ]},
      { mkuu:"4.0 Kumudu misingi ya kutunza mazingira", mahususi:[
        { ms:"4.2 Kuonesha uelewa wa dhana ya tabianchi na uhusiano wake na shughuli za kiuchumi", shughuli:[
          { n:"(a)", maelezo:"Kueleza dhana ya tabianchi na mambo yanayoiathiri", mbinu:"Maswali na majibu; Kisamafunzo (visa vya jamii/mazingira); Majadiliano (shughuli za kibinadamu zinazoathiri tabianchi)", zana:"Ramani, takwimu na chati za tabianchi", kigezo:"Dhana ya tabianchi na mambo yanayoiathiri vimeelezwa kwa usahihi", vipindi:20 },
          { n:"(b)", maelezo:"Kueleza uhusiano wa tabianchi, mtawanyiko wa watu na shughuli za kiuchumi", mbinu:"Bunguabongo; Kisamafunzo (visa vya uhusiano); Ziara ya mafunzo; Majadiliano ya vikundi", zana:"Ramani, takwimu, chati na video za tabianchi", kigezo:"Uhusiano wa tabianchi/mtawanyiko/shughuli za kiuchumi umeelezwa kwa usahihi", vipindi:20 }
        ]}
      ]}
    ]
  },

  "Sanaa na Michezo": {
    color:"#ad1457", emoji:"🎨", vipindi:{III:4,IV:4,V:5,VI:5},
    ref:"TET (2023). Muhtasari wa Somo la Sanaa na Michezo Elimu ya Msingi Darasa la III-VI. Wizara ya Elimu. | Wizara ya Elimu Sayansi na Teknolojia. (2018). Michezo na Sanaa: Kitabu cha Mwalimu Darasa la pili. TET.",
    III:[
      { mkuu:"1.0 Kubuni kazi za sanaa", mahususi:[
        { ms:"1.1 Kumudu misingi ya uimbaji na uigizaji", shughuli:[
          { n:"(a)", maelezo:"Kuigiza sauti za viumbe vilivyo hai na visivyo hai", mbinu:"Fikiri-Andika-Jozisha-Shirikisha; Ufaraguzi na Maonesho; Ujifunzaji rika", zana:"Rekodi za sauti, barakoa, maleba, matini za michezo ya kuigiza", kigezo:"Stadi za uigizaji zimebainishwa kwa usahihi", vipindi:20 },
          { n:"(b)", maelezo:"Kuimba kwa sauti moja (unison singing) kwa mkao na upumuaji sahihi", mbinu:"Nyimbo za hadithi; Igizodhima; Ujifunzaji rika", zana:"Matini za nyimbo fupi, nyimbo zilizorekodiwa, ala za muziki, vipaza sauti", kigezo:"Uimbaji wa sauti moja umefanyika kwa usahihi" },
          { n:"(c)", maelezo:"Kutumia ala za muziki za mazingira kusindikiza nyimbo fupi", mbinu:"Udadisi; Oneshombinu", zana:"Matini za nyimbo fupi, nyimbo zilizorekodiwa, ala za muziki za mazingira", kigezo:"Ala zimetumika kwa usahihi kusindikiza nyimbo fupi" }
        ]},
        { ms:"1.2 Kuchora picha", shughuli:[
          { n:"(a)", maelezo:"Kuchora picha sahili kwa penseli", mbinu:"Maswali na Majibu; Kazimradi", zana:"Picha za mfano, matini na maumbo ya vitu yenye maelezo ya uchoraji", kigezo:"Uchoraji kwa penseli umefanyika kwa usahihi", vipindi:20 }
        ]},
        { ms:"1.3 Kufinyanga maumbo mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kufinyanga maumbo sahili", mbinu:"Oneshombinu; Kazimradi", zana:"Udongo, vifaa vya kutayarisha/kuhifadhi udongo, karatasi, gundi ya maji, matini za ufinyanzi", kigezo:"Maumbo yamefinyangwa kwa usahihi", vipindi:20 }
        ]}
      ]},
      { mkuu:"2.0 Kuimarisha afya, stadi na ushindani", mahususi:[
        { ms:"2.1 Kumudu mazoezi ya viungo", shughuli:[
          { n:"(a)", maelezo:"Kufanya mazoezi ya wepesi na msawazo (agility and balance)", mbinu:"Oneshombinu: Onesha hatua za mazoezi ya wepesi na msawazo; ongoza wanafunzi", zana:"Vifaa vya mazoezi: koni, kamba, ubao wa usawazo", kigezo:"Mazoezi yamefanyika kwa usahihi", vipindi:20 }
        ]},
        { ms:"2.2 Kucheza michezo ya asili", shughuli:[
          { n:"(a)", maelezo:"Kucheza rede, kukimbia na chupa kichwani, kukimbia na kijiko", mbinu:"Mazoezi yanayoratibiwa: Ongoza michezo ya kukimbia na chupa kichwani na kukimbia na kijiko", zana:"Mpira wa rede, kijiko, limao/yai, chupa", kigezo:"Michezo imechezwa kwa usahihi", vipindi:30 }
        ]}
      ]},
      { mkuu:"3.0 Kumudu kazi za sanaa na michezo", mahususi:[
        { ms:"3.1 Kushiriki maonesho ya kazi za sanaa na michezo", shughuli:[
          { n:"(a)", maelezo:"Kufanya maonesho ya sanaa katika ngazi ya darasa", mbinu:"Kazimradi: Vikundi vishiriki maonesho ya kazi za sanaa", zana:"Video za maigizo, nyimbo mbalimbali, vifaa vya sanaa", kigezo:"Maonesho yamefanyika kwa usahihi", vipindi:10 },
          { n:"(b)", maelezo:"Kushiriki mashindano ya michezo katika ngazi ya darasa", mbinu:"Kazimradi: Vikundi vishiriki mashindano ya michezo", zana:"Vifaa vya michezo", kigezo:"Mashindano yamefanyika kwa usahihi", vipindi:10 }
        ]}
      ]}
    ],
    IV:[
      { mkuu:"1.0 Kubuni kazi za sanaa", mahususi:[
        { ms:"1.1 Kumudu misingi ya uimbaji na uigizaji", shughuli:[
          { n:"(a)", maelezo:"Kufanya mazoezi ya mwili kwa kuigiza viumbe hai na visivyo hai", mbinu:"Oneshombinu; Igizodhima", zana:"Barakoa, ngoma, maleba, mapambo, vifaa vya kuigizia", kigezo:"Mazoezi yamefanyika kwa usahihi", vipindi:20 },
          { n:"(b)", maelezo:"Kuimba kwa sauti moja na mbili kwa kuzingatia matamshi (diction) na toni (tone)", mbinu:"Kufuatisha; Kutunga nyimbo; Hadithi; Igizodhima", zana:"Matini za nyimbo fupi zenye sauti mbili, nyimbo zilizorekodiwa, ala za muziki", kigezo:"Uimbaji wa sauti moja na mbili umefanyika kwa usahihi" },
          { n:"(c)", maelezo:"Kutumia ala za muziki kusindikiza wimbo wa shule", mbinu:"Udadisi; Ujifunzaji rika", zana:"Matini ya wimbo wa shule, ala za muziki", kigezo:"Ala zimetumika kwa usahihi kusindikiza wimbo wa shule" }
        ]},
        { ms:"1.2 Kuchora picha", shughuli:[
          { n:"(a)", maelezo:"Kuchora picha za vitu mbalimbali kwa penseli", mbinu:"Oneshombinu; Kazimradi", zana:"Vifaa vya kuchorea, penseli za aina mbalimbali, matini za uchoraji", kigezo:"Picha zimechorwa kwa usahihi", vipindi:20 }
        ]},
        { ms:"1.3 Kufinyanga maumbo mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kufinyanga mfano wa kitu halisi", mbinu:"Oneshombinu; Kazimradi", zana:"Udongo, vifaa vya kutayarisha/kuhifadhi udongo, karatasi, gundi ya maji, matini za ufinyanzi", kigezo:"Mfano wa kitu halisi umefinyangwa kwa usahihi", vipindi:20 }
        ]}
      ]},
      { mkuu:"2.0 Kuimarisha afya, stadi na ushindani", mahususi:[
        { ms:"2.1 Kumudu mazoezi ya viungo", shughuli:[
          { n:"(a)", maelezo:"Kufanya mazoezi ya kujenga mawasiliano ya viungo na unyumbufu (coordination and flexibility)", mbinu:"Mazoezi yanayoratibiwa", zana:"Vifaa: balance pad, balance discs, balance boards, mkeka", kigezo:"Mazoezi yamefanyika kwa usahihi", vipindi:20 }
        ]},
        { ms:"2.2 Kucheza michezo ya asili", shughuli:[
          { n:"(a)", maelezo:"Kukimbia kwenye gunia na kukimbiza kuku", mbinu:"Mazoezi yanayoratibiwa", zana:"Gunia, kuku, filimbi, koni/alama", kigezo:"Michezo imechezwa kwa usahihi", vipindi:20 }
        ]},
        { ms:"2.3 Kucheza michezo ya kisasa", shughuli:[
          { n:"(a)", maelezo:"Kucheza sarakasi", mbinu:"Mazoezi yanayoratibiwa", zana:"Vifaa vya sarakasi: mkeka, godoro, spring floor, kapeti", kigezo:"Sarakasi imechezwa kwa usahihi", vipindi:20 }
        ]}
      ]},
      { mkuu:"3.0 Kumudu kazi za sanaa na michezo", mahususi:[
        { ms:"3.1 Kushiriki maonesho ya kazi za sanaa na michezo", shughuli:[
          { n:"(a)", maelezo:"Kufanya maonesho ya sanaa katika ngazi ya shule", mbinu:"Maonesho: Ongoza kufanya maonesho ya sanaa shuleni", zana:"Kazi mbalimbali za sanaa", kigezo:"Maonesho yamefanyika kwa usahihi", vipindi:10 },
          { n:"(b)", maelezo:"Kushiriki mashindano ya michezo katika ngazi ya shule", mbinu:"Kazimradi: Vikundi vishiriki mashindano ya michezo shuleni", zana:"Vifaa vya michezo", kigezo:"Mashindano yamefanyika kwa usahihi", vipindi:20 }
        ]}
      ]}
    ],
    V:[
      { mkuu:"1.0 Kubuni kazi za sanaa", mahususi:[
        { ms:"1.1 Kumudu misingi ya uimbaji na uigizaji", shughuli:[
          { n:"(a)", maelezo:"Kuigiza kwa vitendo na sauti; na uigizaji bubu (mime)", mbinu:"Oneshombinu; Uigizaji bubu (Mime and pantomime)", zana:"Barakoa, ngoma, maleba, mapambo ya mwilini, zana za kuigizia (props)", kigezo:"Tabia za viumbe zimeigizwa kwa usahihi kwa vitendo/sauti na bila sauti", vipindi:30 },
          { n:"(b)", maelezo:"Kuimba kwa kuzingatia mienendo ya muziki (dynamics) na uwiano wa sauti (voice balancing)", mbinu:"Kufuatisha; Uchunguzi; Kazimradi; Hadithi + Igizodhima", zana:"Chati ya wimbo sauti mbili, matini, nyimbo zilizorekodiwa, nyimbo za kizalendo, ala za muziki", kigezo:"Mienendo na uwiano wa sauti vimezingatiwa katika uimbaji" },
          { n:"(c)", maelezo:"Kutumia ala za muziki kusindikiza uimbaji wa solfege (d r m f s l t d')", mbinu:"Uchunguzi; Ujifunzaji rika; Kufuatisha", zana:"Chati ya wimbo sauti mbili, matini, nyimbo zilizorekodiwa, ala za muziki, projekta, kompyuta, chati za alama za solfege", kigezo:"Ala zimetumika kwa usahihi kusindikiza solfege" }
        ]},
        { ms:"1.2 Kuchora picha", shughuli:[
          { n:"(a)", maelezo:"Kuchora picha zinazoonesha hisia na hali kwa penseli", mbinu:"Bunguabongo; Oneshombinu (x2); Maonesho", zana:"Vifaa vya kuchorea, matini za mbinu za uchoraji", kigezo:"Picha za aina mbalimbali zimebuniwa kwa usahihi", vipindi:20 }
        ]},
        { ms:"1.3 Kufinyanga maumbo mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kufinyanga na kuweka nakshi kwenye maumbo mbalimbali", mbinu:"Majadiliano; Oneshombinu; Maonesho", zana:"Vifaa vya kuwekea nakshi, udongo, vifaa vya kuhifadhi/kutayarisha, karatasi, gundi ya maji, matini za ufinyanzi", kigezo:"Maumbo yamefinyangwa na kuwekewa nakshi kwa usahihi", vipindi:25 }
        ]},
        { ms:"1.4 Kutengeneza vitu kwa kutumia makunzi mbalimbali", shughuli:[
          { n:"(a)", maelezo:"Kutumia makunzi kutengeneza vitu vyenye maumbo sahili", mbinu:"Majadiliano: Jadili namna ya kuandaa makunzi, vifaa na mbinu za utengenezaji", zana:"Makunzi mbalimbali, vifaa vya kutengenezea, matini mbalimbali", kigezo:"Vitu vimetengenezwa kwa usahihi kwa makunzi", vipindi:25 }
        ]}
      ]},
      { mkuu:"2.0 Kuimarisha afya, stadi na ushindani", mahususi:[
        { ms:"2.1 Kumudu mazoezi ya viungo", shughuli:[
          { n:"(a)", maelezo:"Kufanya mazoezi ya kujenga nguvu na kasi (strength and speed)", mbinu:"Mazoezi yanayoratibiwa", zana:"Vifaa: koni, filimbi, viunzi, kamba", kigezo:"Mazoezi yamefanyika kwa usahihi", vipindi:25 }
        ]},
        { ms:"2.2 Kucheza michezo ya asili", shughuli:[
          { n:"(a)", maelezo:"Kuvuta kamba", mbinu:"Mazoezi yanayoratibiwa", zana:"Kamba, alama, filimbi", kigezo:"Mchezo umechezwa kwa usahihi", vipindi:25 }
        ]},
        { ms:"2.3 Kucheza michezo ya kisasa", shughuli:[
          { n:"(a)", maelezo:"Kucheza mpira wa miguu na netiboli", mbinu:"Mazoezi yanayoratibiwa", zana:"Mpira, filimbi, kadi, koni, vibendera", kigezo:"Michezo imechezwa kwa usahihi", vipindi:25 }
        ]}
      ]}
    ],
    VI:[
      { mkuu:"1.0 Kubuni kazi za sanaa", mahususi:[
        { ms:"1.1 Kumudu misingi ya uimbaji na uigizaji", shughuli:[
          { n:"(a)", maelezo:"Kutumia mbinu mbalimbali za uigizaji", mbinu:"Majadiliano; Maonesho", zana:"Barakoa, ngoma, maleba, mapambo ya mwilini, zana za uigizaji", kigezo:"Mbinu za uigizaji zimetumika kwa usahihi", vipindi:25 },
          { n:"(b)", maelezo:"Kucheza ngoma za asili", mbinu:"Majadiliano; Maonesho", zana:"Ngoma, manyanga, njuga, maleba, mapambo ya mwilini, zana za kuchezea ngoma", kigezo:"Mbinu za kucheza ngoma zimetumika kwa usahihi", vipindi:20 }
        ]},
        { ms:"1.2 Kuchora picha", shughuli:[
          { n:"(a)", maelezo:"Kuchora picha kwa kuangalia vitu mbalimbali", mbinu:"Majadiliano; Oneshombinu; Maonesho", zana:"Vifaa vya kuchorea na kupakia rangi, rangi za maji, maumbo, matini za uchoraji", kigezo:"Picha zimechorwa kwa usahihi", vipindi:25 }
        ]}
      ]},
      { mkuu:"2.0 Kuimarisha afya, stadi na ushindani", mahususi:[
        { ms:"2.1 Kumudu mazoezi ya viungo", shughuli:[
          { n:"(a)", maelezo:"Kufanya mazoezi ya ustahimilivu (endurance)", mbinu:"Mazoezi yanayoratibiwa", zana:"Vifaa: kamba ya kuruka, trade mill, saa ya michezo", kigezo:"Mazoezi yamefanyika kwa usahihi", vipindi:25 }
        ]},
        { ms:"2.2 Kucheza michezo ya asili", shughuli:[
          { n:"(a)", maelezo:"Kucheza michezo ya kuruka chini na juu", mbinu:"Mazoezi yanayoratibiwa", zana:"Uwanja wa kurukia, futikamba, nguo za michezo, filimbi, vibendera, saa ya michezo, kibao cha kurukia, kihunzi, godoro", kigezo:"Michezo imechezwa kwa usahihi", vipindi:25 }
        ]},
        { ms:"2.3 Kucheza michezo mikubwa", shughuli:[
          { n:"(a)", maelezo:"Kucheza michezo ya kukimbia", mbinu:"Mazoezi yanayoratibiwa", zana:"Eneo la kukimbilia, filimbi, vibendera, saa ya michezo, kamba, chokaa, nguo za michezo", kigezo:"Michezo imechezwa kwa usahihi", vipindi:25 }
        ]}
      ]}
    ]
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
const LS={get:(k,d=null)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch{return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}}};
const clr=(s)=>DB[s]?.color||"#1a3a5c";
const emoji=(s)=>DB[s]?.emoji||"📄";
const vip=(s,d)=>DB[s]?.vipindi?.[d]||5;
const isEng=(s)=>s==="English";

// TIE Textbook References — per subject per darasa (Fix #2)
const TIE_REFS={
  "Kiswahili":{
    III:"Taasisi ya Elimu Tanzania. (2023). Kiswahili: Kitabu cha Mwanafunzi Darasa la Tatu. TET, Wizara ya Elimu.",
    IV:"Taasisi ya Elimu Tanzania. (2023). Kiswahili: Kitabu cha Mwanafunzi Darasa la Nne. TET, Wizara ya Elimu.",
    V:"Taasisi ya Elimu Tanzania. (2023). Kiswahili: Kitabu cha Mwanafunzi Darasa la Tano. TET, Wizara ya Elimu.",
    VI:"Taasisi ya Elimu Tanzania. (2023). Kiswahili: Kitabu cha Mwanafunzi Darasa la Sita. TET, Wizara ya Elimu.",
  },
  "English":{
    III:"Tanzania Institute of Education. (2023). English Language: Pupil's Book Standard Three. TIE, Ministry of Education.",
    IV:"Tanzania Institute of Education. (2023). English Language: Pupil's Book Standard Four. TIE, Ministry of Education.",
    V:"Tanzania Institute of Education. (2023). English Language: Pupil's Book Standard Five. TIE, Ministry of Education.",
    VI:"Tanzania Institute of Education. (2023). English Language: Pupil's Book Standard Six. TIE, Ministry of Education.",
  },
  "Hisabati":{
    III:"Taasisi ya Elimu Tanzania. (2023). Hisabati: Kitabu cha Mwanafunzi Darasa la Tatu. TET, Wizara ya Elimu.",
    IV:"Taasisi ya Elimu Tanzania. (2023). Hisabati: Kitabu cha Mwanafunzi Darasa la Nne. TET, Wizara ya Elimu.",
    V:"Taasisi ya Elimu Tanzania. (2023). Hisabati: Kitabu cha Mwanafunzi Darasa la Tano. TET, Wizara ya Elimu.",
    VI:"Taasisi ya Elimu Tanzania. (2023). Hisabati: Kitabu cha Mwanafunzi Darasa la Sita. TET, Wizara ya Elimu.",
  },
  "Sayansi":{
    III:"Taasisi ya Elimu Tanzania. (2023). Sayansi na Teknolojia: Kitabu cha Mwanafunzi Darasa la Tatu. TET, Wizara ya Elimu.",
    IV:"Taasisi ya Elimu Tanzania. (2023). Sayansi na Teknolojia: Kitabu cha Mwanafunzi Darasa la Nne. TET, Wizara ya Elimu.",
    V:"Taasisi ya Elimu Tanzania. (2023). Sayansi na Teknolojia: Kitabu cha Mwanafunzi Darasa la Tano. TET, Wizara ya Elimu.",
    VI:"Taasisi ya Elimu Tanzania. (2023). Sayansi na Teknolojia: Kitabu cha Mwanafunzi Darasa la Sita. TET, Wizara ya Elimu.",
  },
  "Historia":{
    III:"Taasisi ya Elimu Tanzania. (2023). Historia ya Tanzania na Maadili: Kitabu cha Mwanafunzi Darasa la Tatu. TET, Wizara ya Elimu.",
    IV:"Taasisi ya Elimu Tanzania. (2023). Historia ya Tanzania na Maadili: Kitabu cha Mwanafunzi Darasa la Nne. TET, Wizara ya Elimu.",
    V:"Taasisi ya Elimu Tanzania. (2023). Historia ya Tanzania na Maadili: Kitabu cha Mwanafunzi Darasa la Tano. TET, Wizara ya Elimu.",
    VI:"Taasisi ya Elimu Tanzania. (2023). Historia ya Tanzania na Maadili: Kitabu cha Mwanafunzi Darasa la Sita. TET, Wizara ya Elimu.",
  },
  "Jiografia":{
    III:"Taasisi ya Elimu Tanzania. (2023). Jiografia na Mazingira: Kitabu cha Mwanafunzi Darasa la Tatu. TET, Wizara ya Elimu.",
    IV:"Taasisi ya Elimu Tanzania. (2023). Jiografia na Mazingira: Kitabu cha Mwanafunzi Darasa la Nne. TET, Wizara ya Elimu.",
    V:"Taasisi ya Elimu Tanzania. (2023). Jiografia na Mazingira: Kitabu cha Mwanafunzi Darasa la Tano. TET, Wizara ya Elimu.",
    VI:"Taasisi ya Elimu Tanzania. (2023). Jiografia na Mazingira: Kitabu cha Mwanafunzi Darasa la Sita. TET, Wizara ya Elimu.",
  },
  "Sanaa na Michezo":{
    III:"Taasisi ya Elimu Tanzania. (2023). Sanaa na Michezo: Kitabu cha Mwanafunzi Darasa la Tatu. TET, Wizara ya Elimu.",
    IV:"Taasisi ya Elimu Tanzania. (2023). Sanaa na Michezo: Kitabu cha Mwanafunzi Darasa la Nne. TET, Wizara ya Elimu.",
    V:"Taasisi ya Elimu Tanzania. (2023). Sanaa na Michezo: Kitabu cha Mwanafunzi Darasa la Tano. TET, Wizara ya Elimu.",
    VI:"Taasisi ya Elimu Tanzania. (2023). Sanaa na Michezo: Kitabu cha Mwanafunzi Darasa la Sita. TET, Wizara ya Elimu.",
  },
};
const getRef=(s,d)=>TIE_REFS[s]?.[d]||`Taasisi ya Elimu Tanzania. (2023). ${s}: Kitabu cha Mwanafunzi Darasa la ${d}. TET.`;

const getSomoData=(s,d)=>DB[s]?.[d]||[];
const getMkuuList=(s,d)=>getSomoData(s,d).map(u=>u.mkuu);
const getMsList=(s,d,mkuu)=>getSomoData(s,d).find(u=>u.mkuu===mkuu)?.mahususi?.map(m=>m.ms)||[];
const getShughuliList=(s,d,mkuu,ms)=>getSomoData(s,d).find(u=>u.mkuu===mkuu)?.mahususi?.find(m=>m.ms===ms)?.shughuli||[];
const getShughuli=(s,d,mkuu,ms,namba)=>getShughuliList(s,d,mkuu,ms).find(sh=>sh.n===namba)||null;
const MASOMO=Object.keys(DB);
const MADARASA=["III","IV","V","VI"];

// Step labels — bilingual, language-aware
const STEPS_SW=[
  {sw:"UTANGULIZI",en:"Introduction",min:"5–7"},
  {sw:"UJENZI WA UMAHIRI",en:"Competence Development",min:"20–25"},
  {sw:"KUBUNI",en:"Design",min:"8–10"},
  {sw:"TATHMINI",en:"Realization",min:"5"},
];
const STEP_SW=STEPS_SW.map(s=>s.sw);
const STEP_EN=STEPS_SW.map(s=>s.en);
const STEP_MIN=STEPS_SW.map(s=>s.min);
const STEP_CLR=["#1a3a5c","#14532d","#7c3a00","#4a1a6e"];

// Darasa color palette — all 4 standards (Fix: colors for all madarasa)
const DARASA_CLR={III:"#1a3a5c",IV:"#14532d",V:"#7c2d12",VI:"#4a1a6e"};
const getDarasaColor=(d)=>DARASA_CLR[d]||"#1a3a5c";

// Build per-shughuli TET/TIE compliant lesson steps
// Rules: Teacher activities from teacher POV; Pupil activities from pupil POV;
// Assessment = observable evidence; Kubuni = production task; Tathmini = consolidation
const buildHatua=(sh,eng)=>{
  if(!sh) return [{uf:"",uj:"",kig:""},{uf:"",uj:"",kig:""},{uf:"",uj:"",kig:""},{uf:"",uj:"",kig:""}];
  const mbinuArr=sh.mbinu.split(";").map(m=>m.trim()).filter(Boolean);
  const mbinu1=mbinuArr[0]||"";
  const mbinu2=mbinuArr[1]||mbinu1;
  const mbinuRest=mbinuArr.slice(1);
  const zanaArr=sh.zana.split(",").map(z=>z.trim()).filter(Boolean);
  const zana1=zanaArr[0]||"";
  const zana2=zanaArr[1]||zana1;
  const topic=sh.maelezo.length>70?sh.maelezo.slice(0,70)+"...":sh.maelezo;

  if(eng){
    return[
      // 1. Introduction
      {
        uf:`Introducing the topic to pupils by:\n• Asking what pupils already know about: "${topic}"\n• Showing relevant pictures or real objects (${zana1})\n• Connecting the topic to pupils' everyday life\n• Stimulating curiosity through a short question or observation`,
        uj:`• Sharing prior knowledge about the topic\n• Observing pictures or objects shown by the teacher\n• Responding to the teacher's opening questions\n• Listening attentively to the introduction`,
        kig:`Pupils actively participate in the introduction; prior knowledge about the topic is expressed`
      },
      // 2. Competence Development
      {
        uf:`Guiding pupils to build the main competence by:\n• Applying ${mbinu1}: ${sh.maelezo}\n• Distributing ${zana1} to pupils\n${mbinuRest.map(m=>`• Using ${m} to deepen understanding`).join("\n")}\n• Supervising group/pair work and providing feedback`,
        uj:`• ${sh.maelezo}\n• Working in groups/pairs using ${zana1}\n• Discussing findings with group members\n• Presenting results to the class`,
        kig:`${sh.kigezo}`
      },
      // 3. Design (production task — not discussion)
      {
        uf:`Facilitating a creative production task by:\n• Directing pupils to produce/create using the new skill\n• Monitoring progress and providing targeted support\n• Encouraging independent thinking without giving direct answers\n• Ensuring all pupils are actively producing`,
        uj:`• Drawing / writing / composing / acting / creating using the skill learned\n• Applying the new competence to a new situation independently\n• Sharing the completed task with the class or a partner`,
        kig:`Creative task produced correctly and shared; new skill applied independently`
      },
      // 4. Realization (consolidation + assessment)
      {
        uf:`Consolidating and assessing the lesson by:\n• Asking 2–3 targeted questions to check understanding\n• Conducting a short written or oral assessment\n• Reviewing key learning points with pupils\n• Linking today's lesson to the next topic`,
        uj:`• Answering summary questions in own words\n• Completing a short exercise in the exercise book\n• Presenting one key thing learned today\n• Participating in class review of main ideas`,
        kig:`Summary questions answered correctly; key competence demonstrated by most pupils`
      },
    ];
  }

  // Kiswahili version — kanuni kamili za TET/TIE
  return[
    // 1. Utangulizi
    {
      uf:`Kuwasiliana na wanafunzi kuhusu mada kwa:\n• Kuwauliza wanafunzi wanachojua kuhusu: "${topic}"\n• Kuwaonyesha picha au vitu vinavyohusiana (${zana1})\n• Kuunganisha mada na maisha halisi ya wanafunzi\n• Kuwachochea udadisi kwa swali au uchunguzi mfupi`,
      uj:`• Kushiriki maarifa ya awali kuhusu mada\n• Kuangalia picha au vitu vilivyoonyeshwa na mwalimu\n• Kujibu maswali ya utangulizi ya mwalimu\n• Kusikiliza kwa makini maelezo ya utangulizi`,
      kig:`Wanafunzi wameshiriki kikamilifu katika utangulizi; maarifa ya awali kuhusu mada yameelezwa`
    },
    // 2. Ujenzi wa Umahiri
    {
      uf:`Kuwaongoza wanafunzi kujenga umahiri mkuu kwa:\n• Kutumia ${mbinu1}: ${sh.maelezo}\n• Kuwagawanyia wanafunzi ${zana1}\n${mbinuRest.map(m=>`• Kutumia ${m} kupanua uelewa`).join("\n")}\n• Kusimamia kazi za vikundi/wawili wawili na kutoa mrejesho`,
      uj:`• ${sh.maelezo}\n• Kufanya kazi kwa vikundi/wawili wawili wakitumia ${zana1}\n• Kujadili matokeo na wanachama wa kikundi\n• Kuwasilisha matokeo mbele ya darasa`,
      kig:`${sh.kigezo}`
    },
    // 3. Kubuni (kazi ya uzalishaji — si majadiliano tu)
    {
      uf:`Kuwezesha kazi ya uzalishaji kwa:\n• Kuwasimamia wanafunzi wazalishe/waunde kwa kutumia ujuzi mpya\n• Kufuatilia maendeleo na kutoa msaada mahususi\n• Kuhamasisha fikira huru bila kutoa majibu moja kwa moja\n• Kuhakikisha kila mwanafunzi anashughulika kikamilifu`,
      uj:`• Kuchora / kuandika / kutunga / kuigiza / kuunda kwa kutumia ujuzi uliopatikana\n• Kutumia umahiri mpya katika hali mpya kwa kujitegemea\n• Kuwasilisha kazi iliyokamilika mbele ya darasa au mwenzake`,
      kig:`Kazi ya uzalishaji imekamilika kwa usahihi na kuwasilishwa; umahiri mpya umetumika kwa kujitegemea`
    },
    // 4. Tathmini (majumuisho + upimaji wa umahiri)
    {
      uf:`Kujumuisha na kupima umahiri kwa:\n• Kuuliza maswali 2–3 mahususi ya kupima uelewa\n• Kufanya tathmini fupi ya maandishi au mazungumzo\n• Kukagua pamoja pointi kuu za somo\n• Kuunganisha somo la leo na mada inayofuata`,
      uj:`• Kujibu maswali ya muhtasari kwa maneno yao wenyewe\n• Kufanya zoezi fupi daftarini\n• Kuwasilisha jambo moja kuu walichojifunza leo\n• Kushiriki katika mapitio ya mawazo makuu ya somo`,
      kig:`Maswali ya muhtasari yamejibiwa kwa usahihi; umahiri uliolengwa umedhihirishwa na wanafunzi wengi`
    },
  ];
};

// ═══════════════════════════════════════════════════════════════════════════════
// SHARED UI COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════
const SI={width:"100%",border:"1.5px solid #d0dcea",borderRadius:9,padding:"9px 11px",fontSize:13,outline:"none",background:"#fafcff",boxSizing:"border-box",fontFamily:"inherit",color:"#111"};
function Lbl({c,children}){return <div style={{fontSize:11,fontWeight:700,color:c||"#6b7a8d",textTransform:"uppercase",letterSpacing:0.8,marginBottom:5}}>{children}</div>;}
function Inp({v,on,ph,t="text"}){return <input type={t} value={v} onChange={e=>on(e.target.value)} placeholder={ph} style={SI} onFocus={e=>e.target.style.border="1.5px solid #2563a8"} onBlur={e=>e.target.style.border="1.5px solid #d0dcea"}/>;}
function Sel({v,on,opts,labels,ph,disabled}){return <select value={v} onChange={e=>on(e.target.value)} disabled={disabled} style={{...SI,color:v?"#111":"#888"}}>{ph&&<option value="">{ph}</option>}{opts.map((o,i)=><option key={o} value={o}>{labels?labels[i]:o}</option>)}</select>;}
function MiniN({label,v,on}){return <div style={{textAlign:"center"}}><div style={{fontSize:9,color:"#888",marginBottom:3}}>{label}</div><input type="number" min="0" value={v} onChange={e=>on(e.target.value)} style={{...SI,padding:"6px 4px",textAlign:"center"}}/></div>;}
function Card({title,color,children}){return <div style={{background:"#fff",borderRadius:14,boxShadow:"0 2px 14px rgba(26,58,92,0.08)",marginBottom:20,overflow:"hidden"}}><div style={{background:`linear-gradient(90deg,${color},#1a3a5c)`,padding:"11px 20px"}}><span style={{color:"#fff",fontWeight:800,fontSize:14}}>{title}</span></div><div style={{padding:"18px 20px"}}>{children}</div></div>;}
function G2({children}){return <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>{children}</div>;}
function G4({children}){return <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:14}}>{children}</div>;}
function TA({label,v,on,rows=3,accent}){return <div style={{marginBottom:10}}><Lbl c={accent?"#14532d":null}>{label}</Lbl><textarea value={v} onChange={e=>on(e.target.value)} rows={rows} style={{...SI,border:`1.5px solid ${accent?"#2563a8":"#d0dcea"}`,background:accent?"#f4f8ff":"#fafcff",resize:"vertical",lineHeight:1.6}}/></div>;}
function FilterStep({n,label,color,active,children}){return <div style={{display:"flex",gap:12,alignItems:"flex-start"}}><div style={{width:32,height:32,borderRadius:"50%",background:active?color:"#dde3ee",color:active?"#fff":"#aaa",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14,flexShrink:0,marginTop:2,transition:"all 0.3s"}}>{n}</div><div style={{flex:1}}><Lbl>{label}</Lbl>{children}</div></div>;}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGES
// ═══════════════════════════════════════════════════════════════════════════════
const PG={HOME:"home",SETUP:"setup",NEW:"new",PREV:"preview",HIST:"hist"};

export default function App(){
  const [page,setPage]=useState(PG.HOME);
  const [profile,setProfile]=useState(()=>migrateProfile(LS.get("tsda_pro3",null)));
  const [history,setHistory]=useState(()=>LS.get("tsda_hist3",[]));
  const [style,setStyle]=useState(()=>LS.get("tsda_style3","classic"));
  const [pgSize,setPgSize]=useState(()=>LS.get("tsda_pgsz3","A4-Portrait"));
  const [current,setCurrent]=useState(()=>LS.get("tsda_cur3",null));

  const saveProfile=p=>{setProfile(p);LS.set("tsda_pro3",p);};
  const saveHistory=h=>{setHistory(h);LS.set("tsda_hist3",h);};
  const saveStyle=s=>{setStyle(s);LS.set("tsda_style3",s);};
  const savePgSize=s=>{setPgSize(s);LS.set("tsda_pgsz3",s);};
  const saveAndalio=a=>{const id=a.id||Date.now().toString();const e={...a,id,savedAt:new Date().toISOString()};saveHistory([e,...history.filter(x=>x.id!==id)]);return e;};

  if(!profile&&page!==PG.SETUP){
    return(<SetupPg onSave={p=>{saveProfile(p);setPage(PG.HOME);}}/>);
  }
  if(page===PG.SETUP){
    return(<SetupPg initial={profile} onSave={p=>{saveProfile(p);setPage(PG.HOME);}} onBack={()=>setPage(PG.HOME)}/>);
  }
  if(page===PG.HIST){
    return(<HistPg history={history} onOpen={a=>{setCurrent(a);setPage(PG.PREV);}} onClone={a=>{setCurrent({...a,id:Date.now().toString()});setPage(PG.NEW);}} onDelete={id=>{if(window.confirm("Futa andalio hili?"))saveHistory(history.filter(x=>x.id!==id));}} onBack={()=>setPage(PG.HOME)}/>);
  }
  if(page===PG.NEW){
    return(<NewPg profile={profile} initial={current} onPreview={a=>{const s=saveAndalio(a);setCurrent(s);setPage(PG.PREV);}} onBack={()=>setPage(PG.HOME)}/>);
  }
  if(page===PG.PREV){
    return(<PrevPg andalio={current} style={style} pgSize={pgSize} onEdit={()=>setPage(PG.NEW)} onSave={()=>saveAndalio(current)} onBack={()=>setPage(PG.HOME)} onStyle={saveStyle} onPgSize={savePgSize}/>);
  }

  const hr=new Date().getHours();
  const gr=hr<12?"Habari za asubuhi":hr<17?"Habari za mchana":"Habari za jioni";
  const pDarasa=getProfileDarasa(profile);
  return(
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#0d1b2a,#1a3a5c 60%,#0d3b2e)",display:"flex",flexDirection:"column",fontFamily:"Georgia,serif",color:"#fff"}}>
      <style>{`.hb{transition:all 0.2s;cursor:pointer;border:none;}.hb:hover{transform:translateY(-3px);filter:brightness(1.08);}@media print{.np{display:none!important;}body{background:white;margin:0;}.pd{box-shadow:none!important;margin:0!important;border-radius:0!important;max-width:100%!important;}table{page-break-inside:avoid;}th{-webkit-print-color-adjust:exact;print-color-adjust:exact;}.hr-row td{-webkit-print-color-adjust:exact;print-color-adjust:exact;}}`}</style>
      <div className="np" style={{padding:"28px 32px 0",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div><div style={{fontSize:11,color:"rgba(255,255,255,0.5)",letterSpacing:3,textTransform:"uppercase",marginBottom:4}}>TSDA</div><div style={{fontSize:22,fontWeight:700}}>Andalio Engine</div></div>
        <button className="hb" onClick={()=>setPage(PG.SETUP)} style={{background:"rgba(255,255,255,0.1)",color:"#fff",borderRadius:10,padding:"8px 16px",fontSize:12}}>⚙️ Mipangilio</button>
      </div>
      <div className="np" style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"40px 24px",textAlign:"center"}}>
        <div style={{fontSize:13,color:"rgba(255,255,255,0.55)",marginBottom:16,letterSpacing:1}}>{gr}, {profile?.jina?.split(" ")[0]||"Mwalimu"} 👋</div>
        <div style={{fontSize:40,fontWeight:900,letterSpacing:-1,lineHeight:1.15,marginBottom:12,maxWidth:520}}>Tengeneza Andalio<br/><span style={{color:"#7dd3c8"}}>Kamili kwa Haraka</span></div>
        <div style={{fontSize:14,color:"rgba(255,255,255,0.55)",marginBottom:48,maxWidth:360,lineHeight:1.6}}>Data 100% kutoka Muhtasari wa TET 2023. Masomo 7, Madarasa III–VI.</div>
        <button className="hb" onClick={()=>{setCurrent(null);LS.set("tsda_cur3",null);setPage(PG.NEW);}} style={{background:"linear-gradient(135deg,#7dd3c8,#3a9e95)",color:"#0d1b2a",borderRadius:16,padding:"18px 48px",fontSize:17,fontWeight:800,boxShadow:"0 8px 32px rgba(125,211,200,0.3)"}}>✨ Andalio Jipya</button>
        {history.length>0&&<button className="hb" onClick={()=>setPage(PG.HIST)} style={{marginTop:16,background:"rgba(255,255,255,0.08)",color:"rgba(255,255,255,0.8)",borderRadius:12,padding:"12px 32px",fontSize:13,border:"1px solid rgba(255,255,255,0.15)"}}>📋 Maandalio Yangu ({history.length})</button>}
        {profile&&<div style={{marginTop:40,background:"rgba(255,255,255,0.06)",borderRadius:14,padding:"14px 22px",fontSize:12,color:"rgba(255,255,255,0.6)",border:"1px solid rgba(255,255,255,0.1)"}}>
          <div style={{marginBottom:8,fontWeight:700,fontSize:13}}>👤 {profile.jina} {profile.shule?`· ${profile.shule}`:""}</div>
          {pDarasa.map(d=>{
            const dc=getDarasaColor(d);
            const cls=profile.classes?.[d];
            const tot=(parseInt(cls?.wasichana)||0)+(parseInt(cls?.wavulana)||0);
            return(
              <div key={d} style={{marginBottom:4,display:"flex",justifyContent:"space-between",alignItems:"center",padding:"4px 8px",background:"rgba(255,255,255,0.05)",borderRadius:6,borderLeft:`3px solid ${dc}`}}>
                <span><span style={{color:"#fff",fontWeight:700}}>Darasa {d}: </span><span style={{color:"rgba(255,255,255,0.55)"}}>{getProfileMasomo(profile,d).map(s=>`${emoji(s)} ${s}`).join("  ·  ")||"—"}</span></span>
                {tot>0&&<span style={{color:dc,fontWeight:700,fontSize:11}}>👥 {tot}</span>}
              </div>
            );
          })}
        </div>}
      </div>
    </div>
  );
}

// ─── SETUP PAGE ───────────────────────────────────────────────────────────────
// Profile structure v4:
// { jina, shule, wasichana, wavulana, classes: { III:{subjects:[]}, IV:{subjects:[]}, V:{subjects:[]}, VI:{subjects:[]} } }
// madarasa (computed) = Object.keys(classes).filter(d=>classes[d].subjects.length>0)

function migrateProfile(p){
  if(!p) return null;
  if(p.masomo&&!p.classes){
    const cls={};
    (p.madarasa||["III"]).forEach(d=>{
      cls[d]={subjects:[...(p.masomo||["Kiswahili"])],wasichana:p.wasichana||"",wavulana:p.wavulana||""};
    });
    return{jina:p.jina||"",shule:p.shule||"",classes:cls};
  }
  // Ensure each class has wasichana/wavulana fields
  if(p.classes){
    const cls={};
    Object.keys(p.classes).forEach(d=>{
      cls[d]={subjects:p.classes[d].subjects||[],wasichana:p.classes[d].wasichana||"",wavulana:p.classes[d].wavulana||""};
    });
    return{...p,classes:cls};
  }
  return p;
}

function getProfileDarasa(p){return p?.classes?Object.keys(p.classes).filter(d=>p.classes[d]?.subjects?.length>0):[];}
function getProfileMasomo(p,d){return p?.classes?.[d]?.subjects||[];}
function getProfileFirstSomo(p,d){return getProfileMasomo(p,d)[0]||"Kiswahili";}

function SetupPg({initial,onSave,onBack}){
  const migrated=migrateProfile(initial);
  const defCls={III:{subjects:["Kiswahili"],wasichana:"",wavulana:""},IV:{subjects:[],wasichana:"",wavulana:""},V:{subjects:[],wasichana:"",wavulana:""},VI:{subjects:[],wasichana:"",wavulana:""}};
  const [f,setF]=useState(migrated||{jina:"",shule:"",classes:defCls});
  const [activeD,setActiveD]=useState(()=>{
    const ds=migrated?Object.keys(migrated.classes||{}):(Object.keys(defCls));
    return ds[0]||"III";
  });

  const u=(k,v)=>setF(p=>({...p,[k]:v}));

  const toggleDarasa=(d)=>{
    setF(p=>{
      const cls={...p.classes};
      if(cls[d]){delete cls[d];}
      else{cls[d]={subjects:[],wasichana:"",wavulana:""};}
      if(d===activeD){const remaining=Object.keys(cls);setActiveD(remaining[0]||"III");}
      return{...p,classes:cls};
    });
  };

  const toggleSomo=(d,s)=>{
    setF(p=>{
      const cls={...p.classes};
      if(!cls[d]) cls[d]={subjects:[],wasichana:"",wavulana:""};
      const subs=cls[d].subjects||[];
      cls[d]={...cls[d],subjects:subs.includes(s)?subs.filter(x=>x!==s):[...subs,s]};
      return{...p,classes:cls};
    });
  };

  const updateStudents=(d,k,v)=>{
    setF(p=>{
      const cls={...p.classes};
      if(!cls[d]) cls[d]={subjects:[],wasichana:"",wavulana:""};
      cls[d]={...cls[d],[k]:v};
      return{...p,classes:cls};
    });
  };

  const activeDarasa=Object.keys(f.classes||{}).sort((a,b)=>MADARASA.indexOf(a)-MADARASA.indexOf(b));
  const hasDarasa=activeDarasa.length>0;
  const hasSubjects=activeDarasa.some(d=>(f.classes[d]?.subjects||[]).length>0);
  const ok=f.jina&&hasDarasa&&hasSubjects;

  return(
    <div style={{minHeight:"100vh",background:"#f0f4f8",fontFamily:"Georgia,serif",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{background:"#fff",borderRadius:20,padding:"36px 32px",maxWidth:580,width:"100%",boxShadow:"0 4px 40px rgba(0,0,0,0.10)",maxHeight:"92vh",overflowY:"auto"}}>
        <div style={{fontSize:24,fontWeight:800,color:"#1a3a5c",marginBottom:4}}>{initial?"Hariri Taarifa":"Karibu, Mwalimu!"}</div>
        <div style={{color:"#888",fontSize:13,marginBottom:24}}>{initial?"Badilisha taarifa zako":"Jaza mara moja — mfumo utahifadhi"}</div>
        <G2>
          <div><Lbl>Jina Kamili</Lbl><Inp v={f.jina} on={v=>u("jina",v)} ph="Jina lako kamili..."/></div>
          <div><Lbl>Jina la Shule</Lbl><Inp v={f.shule||""} on={v=>u("shule",v)} ph="Shule ya Msingi..."/></div>
        </G2>

        {/* Step 1: Select classes */}
        <div style={{marginBottom:16}}>
          <Lbl>Hatua 1 — Madarasa Anayofundisha</Lbl>
          <div style={{display:"flex",gap:8}}>
            {MADARASA.map(d=>{
              const sel=!!f.classes?.[d];
              const dc=getDarasaColor(d);
              return(
                <button key={d} onClick={()=>{toggleDarasa(d);if(!sel)setActiveD(d);}} style={{flex:1,padding:"10px 0",borderRadius:10,border:`2px solid ${sel?dc:"#e0e7ef"}`,background:sel?dc:"#fff",color:sel?"#fff":"#555",fontWeight:700,cursor:"pointer",fontSize:14}}>{d}</button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Per-class subject selection */}
        {hasDarasa&&(
          <div style={{marginBottom:16}}>
            <Lbl>Hatua 2 — Masomo na Wanafunzi kwa Kila Darasa</Lbl>
            {/* Darasa tabs */}
            <div style={{display:"flex",gap:6,marginBottom:10}}>
              {activeDarasa.map(d=>{
                const dc=getDarasaColor(d);
                return(
                  <button key={d} onClick={()=>setActiveD(d)} style={{padding:"6px 14px",borderRadius:8,border:`2px solid ${activeD===d?dc:"#e0e7ef"}`,background:activeD===d?dc+"18":"#f4f8ff",color:activeD===d?dc:"#555",fontWeight:700,cursor:"pointer",fontSize:12}}>
                    Darasa {d} <span style={{fontSize:10,opacity:0.8}}>({(f.classes[d]?.subjects||[]).length}✓)</span>
                  </button>
                );
              })}
            </div>

            {/* Subject grid + student count for active darasa */}
            {f.classes[activeD]&&(()=>{
              const dc=getDarasaColor(activeD);
              const cls=f.classes[activeD];
              return(
                <div style={{border:`1.5px solid ${dc}40`,borderRadius:12,padding:"14px 16px",background:`${dc}06`}}>
                  <div style={{fontSize:11,fontWeight:700,color:dc,marginBottom:10}}>📚 Masomo — Darasa {activeD}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
                    {MASOMO.map(s=>{
                      const sel=(cls?.subjects||[]).includes(s);
                      return(
                        <button key={s} onClick={()=>toggleSomo(activeD,s)} style={{padding:"9px 12px",borderRadius:10,border:`2px solid ${sel?DB[s].color:"#e0e7ef"}`,background:sel?DB[s].color+"18":"#fafcff",color:sel?DB[s].color:"#555",fontWeight:sel?700:400,cursor:"pointer",fontSize:12,textAlign:"left"}}>
                          {DB[s].emoji} {s}{sel?" ✓":""}
                        </button>
                      );
                    })}
                  </div>
                  {/* Per-darasa student counts */}
                  <div style={{borderTop:`1px solid ${dc}25`,paddingTop:12}}>
                    <div style={{fontSize:11,fontWeight:700,color:dc,marginBottom:8}}>👥 Idadi ya Wanafunzi — Darasa {activeD}</div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                      <div><Lbl>Wasichana</Lbl><input type="number" min="0" value={cls.wasichana||""} onChange={e=>updateStudents(activeD,"wasichana",e.target.value)} placeholder="0" style={{...SI,textAlign:"center"}}/></div>
                      <div><Lbl>Wavulana</Lbl><input type="number" min="0" value={cls.wavulana||""} onChange={e=>updateStudents(activeD,"wavulana",e.target.value)} placeholder="0" style={{...SI,textAlign:"center"}}/></div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Summary across all classes */}
            <div style={{marginTop:12,background:"#f0f4f8",borderRadius:10,padding:"10px 14px",fontSize:11,color:"#555"}}>
              {activeDarasa.map(d=>{
                const dc=getDarasaColor(d);
                const cls=f.classes[d];
                const tot=(parseInt(cls?.wasichana)||0)+(parseInt(cls?.wavulana)||0);
                return(
                  <div key={d} style={{marginBottom:3,display:"flex",justifyContent:"space-between"}}>
                    <span><span style={{fontWeight:700,color:dc}}>Darasa {d}: </span>
                    {(cls?.subjects||[]).length>0?(cls.subjects.join(", ")):<span style={{color:"#e07000",fontStyle:"italic"}}>Hakuna somo</span>}</span>
                    {tot>0&&<span style={{color:dc,fontWeight:700}}>👥 {tot}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button disabled={!ok} onClick={()=>onSave(f)} style={{width:"100%",padding:"14px",background:ok?`linear-gradient(135deg,${getDarasaColor(activeD)},#1a3a5c)`:"#ccc",color:"#fff",border:"none",borderRadius:12,fontSize:15,fontWeight:800,cursor:ok?"pointer":"not-allowed"}}>
          {initial?"Hifadhi Mabadiliko":"Anza Kutumia Mfumo"}
        </button>
        {onBack&&<button onClick={onBack} style={{width:"100%",marginTop:10,padding:"10px",background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:13}}>← Rudi Nyuma</button>}
      </div>
    </div>
  );
}

// ─── NEW ANDALIO PAGE ─────────────────────────────────────────────────────────
// Student counts stored per darasa in profile: profile.classes[d].wasichana / wavulana
function getProfileStudents(profile,darasa){
  const cls=profile?.classes?.[darasa];
  return{wasichana:cls?.wasichana||"",wavulana:cls?.wavulana||""};
}

function NewPg({profile,initial,onPreview,onBack}){
  const eng=(s)=>isEng(s);
  const pDarasa=getProfileDarasa(profile)||MADARASA;
  const defDarasa=pDarasa[0]||"III";
  const defSomo=getProfileFirstSomo(profile,defDarasa)||"Kiswahili";
  const defStudents=getProfileStudents(profile,defDarasa);

  const def=()=>({
    id:Date.now().toString(), shule:profile?.shule||"", mwalimu:profile?.jina||"",
    darasa:defDarasa,
    wasichana:defStudents.wasichana, wavulana:defStudents.wavulana,
    wasichanaH:"", wavulanaH:"",
    somo:defSomo,
    tarehe:new Date().toISOString().split("T")[0], muda_s:"08:00", muda_e:"08:40",
    mkuu:"", ms:"", shughuli_n:"",
    hatua:[{uf:"",uj:"",kig:""},{uf:"",uj:"",kig:""},{uf:"",uj:"",kig:""},{uf:"",uj:"",kig:""}],
    maoni:""
  });
  const [f,setF]=useState(initial||def());
  const u=(k,v)=>{setF(p=>{const n={...p,[k]:v};LS.set("tsda_cur3",n);return n;});};
  const uH=(i,k,v)=>setF(p=>{const h=[...p.hatua];h[i]={...h[i],[k]:v};const n={...p,hatua:h};LS.set("tsda_cur3",n);return n;});
  const reset=keys=>{const o={};keys.forEach(k=>{o[k]="";});setF(p=>({...p,...o}));};

  const isEnglish=eng(f.somo);
  const ac=clr(f.somo);
  // Darasa accent color for student section highlight
  const dc=getDarasaColor(f.darasa);

  // Available darasa & somo from profile, per-class
  const availDarasa=pDarasa.filter(d=>DB[f.somo]?.[d]).length>0
    ? pDarasa.filter(d=>DB[f.somo]?.[d])
    : MADARASA.filter(d=>DB[f.somo]?.[d]);
  const availSomo=(getProfileMasomo(profile,f.darasa).length>0
    ? getProfileMasomo(profile,f.darasa)
    : MASOMO).filter(s=>DB[s]);

  const mkuuList=getMkuuList(f.somo,f.darasa);
  const msList=getMsList(f.somo,f.darasa,f.mkuu);
  const shughList=getShughuliList(f.somo,f.darasa,f.mkuu,f.ms);
  const selSh=getShughuli(f.somo,f.darasa,f.mkuu,f.ms,f.shughuli_n);

  // Auto-build steps from selected shughuli
  useEffect(()=>{
    if(selSh){
      const built=buildHatua(selSh,isEnglish);
      setF(p=>{const n={...p,hatua:built};LS.set("tsda_cur3",n);return n;});
    }
  },[f.shughuli_n,f.somo]);

  const totalS=(parseInt(f.wasichana)||0)+(parseInt(f.wavulana)||0);
  const totalH=(parseInt(f.wasichanaH)||0)+(parseInt(f.wavulanaH)||0);
  const canGo=f.mkuu&&f.ms&&f.shughuli_n;

  // English-aware UI labels
  const L=isEnglish?{
    taarifa:"1. Basic Information",
    shule:"School Name",shulePh:"Primary School...",
    mwalimu:"Teacher's Name",darasa:"Standard",somo:"Subject",
    tarehe:"Date",muda:"Time",
    walisaj:"Registered Pupils",walihudh:"Present Pupils",
    wasichana:"Girls",wavulana:"Boys",jumla:"Total",
    maudhui:"2. Select Content from TET 2023 Syllabus",
    note:"ℹ️ All content sourced directly from the TET 2023 Syllabus. Select in sequence.",
    mkuu:"Main Competence",ms:"Specific Competence",shugh:"Learning Activity",
    fromSyl:"✅ Content from Syllabus — Auto-filled",
    mchakato:"3. Teaching and Learning Process (Edit as needed)",
    mchNote:"Steps auto-generated from the selected activity. Edit to suit your class context.",
    uf:"Teaching Activities (Teacher)",uj:"Learning Activities (Pupils)",kig:"Assessment Criteria",
    min:"min.",preview:"👁️ Preview & Print Lesson Plan",complete:"Complete content selection first",
  }:{
    taarifa:"1. Taarifa za Msingi",
    shule:"Jina la Shule",shulePh:"Shule ya Msingi...",
    mwalimu:"Jina la Mwalimu",darasa:"Darasa",somo:"Somo",
    tarehe:"Tarehe",muda:"Muda",
    walisaj:"Waliosajiliwa",walihudh:"Waliohudhuria",
    wasichana:"Wasichana",wavulana:"Wavulana",jumla:"Jumla",
    maudhui:"2. Chagua Maudhui kutoka Muhtasari wa TET 2023",
    note:"ℹ️ Maudhui yote yametoka moja kwa moja kwenye Muhtasari wa TET 2023. Chagua kwa mfuatano.",
    mkuu:"Umahiri Mkuu",ms:"Umahiri Mahususi",shugh:"Shughuli za Ujifunzaji",
    fromSyl:"✅ Maudhui kutoka Muhtasari — Yamejazwa Kiotomatiki",
    mchakato:"3. Mchakato wa Ufundishaji na Ujifunzaji (Hariri kama Inahitajika)",
    mchNote:"Hatua zimejazwa kiotomatiki kutoka shughuli iliyochaguliwa. Hariri kulingana na muktadha wa darasa lako.",
    uf:"Shughuli za Ufundishaji (Mwalimu)",uj:"Shughuli za Ujifunzaji (Mwanafunzi)",kig:"Kigezo cha Upimaji",
    min:"dak.",preview:"👁️ Angalia na Chapisha Andalio",complete:"Kamilisha uchaguzi wa maudhui kwanza",
  };

  return(
    <div style={{minHeight:"100vh",background:"#f0f4f8",fontFamily:"Georgia,serif"}}>
      <style>{`.hb{transition:all 0.2s;cursor:pointer;}.hb:hover{filter:brightness(1.05);}`}</style>
      <div style={{background:`linear-gradient(135deg,${ac},${dc})`,padding:"14px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",color:"#fff"}}>
        <button className="hb" onClick={onBack} style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"1px solid rgba(255,255,255,0.25)",borderRadius:8,padding:"7px 15px",fontSize:12,fontWeight:600}}>← {isEnglish?"Back":"Rudi"}</button>
        <div style={{fontWeight:800,fontSize:15}}>{emoji(f.somo)} {isEnglish?"New Lesson Plan":"Andalio Jipya"}</div>
        <div style={{fontSize:11,opacity:0.7}}>{isEnglish?"Periods":"Vipindi"}: {vip(f.somo,f.darasa)}/{isEnglish?"week":"wiki"} · 40 {isEnglish?"min":"dak."}</div>
      </div>

      <div style={{maxWidth:800,margin:"0 auto",padding:"24px 20px 60px"}}>

        {/* Section 1: Basic Info */}
        <Card title={L.taarifa} color={ac}>
          <G2>
            <div><Lbl>{L.shule}</Lbl><Inp v={f.shule} on={v=>u("shule",v)} ph={L.shulePh}/></div>
            <div><Lbl>{L.mwalimu}</Lbl><Inp v={f.mwalimu} on={v=>u("mwalimu",v)}/></div>
          </G2>
          <G4>
            <div>
              <Lbl>{L.darasa}</Lbl>
              <Sel v={f.darasa} on={v=>{
                const newSomos=getProfileMasomo(profile,v).filter(s=>DB[s]);
                const newSomo=newSomos[0]||MASOMO[0];
                const st=getProfileStudents(profile,v);
                setF(p=>{const n={...p,darasa:v,somo:newSomo,mkuu:"",ms:"",shughuli_n:"",wasichana:st.wasichana,wavulana:st.wavulana};LS.set("tsda_cur3",n);return n;});
              }} opts={availDarasa.length?availDarasa:MADARASA}/>
            </div>
            <div>
              <Lbl>{L.somo}</Lbl>
              <Sel v={f.somo} on={v=>{setF(p=>{const n={...p,somo:v,mkuu:"",ms:"",shughuli_n:""};LS.set("tsda_cur3",n);return n;});}} opts={availSomo.length?availSomo:MASOMO}/>
            </div>
            <div><Lbl>{L.tarehe}</Lbl><input type="date" value={f.tarehe} onChange={e=>u("tarehe",e.target.value)} style={{...SI,colorScheme:"light"}}/></div>
            <div><Lbl>{L.muda}</Lbl><div style={{display:"flex",gap:4,alignItems:"center"}}><input type="time" value={f.muda_s} onChange={e=>u("muda_s",e.target.value)} style={{...SI,flex:1,fontSize:11}}/><span style={{fontSize:11,color:"#888"}}>–</span><input type="time" value={f.muda_e} onChange={e=>u("muda_e",e.target.value)} style={{...SI,flex:1,fontSize:11}}/></div></div>
          </G4>

          {/* Per-darasa student counts (Fix 2) */}
          <div style={{background:`${dc}10`,border:`1.5px solid ${dc}40`,borderRadius:12,padding:"14px 16px",marginTop:4}}>
            <div style={{fontSize:11,fontWeight:700,color:dc,marginBottom:12,textTransform:"uppercase",letterSpacing:0.5}}>
              👥 {isEnglish?"Pupils":"Wanafunzi"} — {isEnglish?"Standard":"Darasa"} {f.darasa}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {[[L.walisaj,"wasichana","wavulana",totalS],[L.walihudh,"wasichanaH","wavulanaH",totalH]].map(([lbl,wk,bk,tot])=>(
                <div key={lbl} style={{background:"#fff",borderRadius:10,padding:"12px 14px",border:`1px solid ${dc}25`}}>
                  <div style={{fontSize:11,fontWeight:700,color:dc,marginBottom:8}}>{lbl}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,alignItems:"center"}}>
                    <MiniN label={isEnglish?"G":"W"} v={f[wk]} on={v=>u(wk,v)}/>
                    <MiniN label={isEnglish?"B":"B"} v={f[bk]} on={v=>u(bk,v)}/>
                    <div style={{textAlign:"center"}}><div style={{fontSize:9,color:"#888"}}>{L.jumla}</div><div style={{fontWeight:900,fontSize:18,color:dc}}>{tot||"–"}</div></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Section 2: Progressive Filter */}
        <Card title={L.maudhui} color={ac}>
          <div style={{fontSize:12,color:"#666",marginBottom:16,background:"#fffbe6",border:"1px solid #ffe082",borderRadius:8,padding:"10px 14px"}}>{L.note}</div>
          <div style={{display:"grid",gap:14}}>
            <FilterStep n={1} label={L.mkuu} color={ac} active={mkuuList.length>0}>
              <Sel v={f.mkuu} on={v=>{u("mkuu",v);reset(["ms","shughuli_n"]);}} opts={mkuuList} ph={isEnglish?"— Select Main Competence —":"— Chagua Umahiri Mkuu —"} disabled={!mkuuList.length}/>
            </FilterStep>
            <FilterStep n={2} label={L.ms} color={ac} active={!!f.mkuu}>
              <Sel v={f.ms} on={v=>{u("ms",v);reset(["shughuli_n"]);}} opts={msList} ph={isEnglish?"— Select Specific Competence —":"— Chagua Umahiri Mahususi —"} disabled={!f.mkuu}/>
            </FilterStep>
            <FilterStep n={3} label={L.shugh} color={ac} active={!!f.ms}>
              <Sel v={f.shughuli_n} on={v=>u("shughuli_n",v)} opts={shughList.map(s=>s.n)} labels={shughList.map(s=>`${s.n} — ${s.maelezo.slice(0,60)}${s.maelezo.length>60?"...":""}`)} ph={isEnglish?"— Select Activity —":"— Chagua Shughuli —"} disabled={!f.ms}/>
            </FilterStep>

            {selSh&&(
              <div style={{background:"#e8f5ee",border:"1px solid #a8d8b9",borderRadius:12,padding:"14px 16px",marginTop:4}}>
                <div style={{fontSize:11,fontWeight:700,color:"#14532d",marginBottom:10,textTransform:"uppercase",letterSpacing:0.5}}>{L.fromSyl}</div>
                {(isEnglish
                  ?[["Activity",selSh.maelezo],["Key Methods",selSh.mbinu],["Resources",selSh.zana],["Assessment Criteria",selSh.kigezo]]
                  :[["Shughuli",selSh.maelezo],["Mbinu",selSh.mbinu],["Zana / Vifaa",selSh.zana],["Kigezo cha Upimaji",selSh.kigezo]]
                ).map(([l,v])=>(
                  <div key={l} style={{marginBottom:6,fontSize:12}}><span style={{fontWeight:700,color:"#14532d"}}>{l}: </span><span style={{color:"#333"}}>{v}</span></div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Section 3: Teaching & Learning Process — TABLE view in editor (Fix 3) */}
        {canGo&&(
          <Card title={L.mchakato} color={ac}>
            <div style={{fontSize:12,color:"#666",marginBottom:16,lineHeight:1.6,background:"#f0f4f8",borderRadius:8,padding:"10px 14px"}}>{L.mchNote}</div>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead>
                  <tr>
                    {[
                      isEnglish?"Stage":"Hatua",
                      isEnglish?"Duration":"Muda",
                      L.uf,
                      L.uj,
                      L.kig
                    ].map((h,i)=>(
                      <th key={i} style={{background:ac,color:"#fff",padding:"9px 8px",fontWeight:700,textAlign:"left",fontSize:11,whiteSpace:i<2?"nowrap":"normal",width:i===0?"12%":i===1?"7%":i===4?"18%":"28%",borderRight:"1px solid rgba(255,255,255,0.3)"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {STEPS_SW.map((step,i)=>(
                    <tr key={i} style={{verticalAlign:"top"}}>
                      {/* Stage label */}
                      <td style={{padding:"8px",background:`${STEP_CLR[i]}15`,border:"1px solid #d0dcea",verticalAlign:"middle"}}>
                        <div style={{fontWeight:800,color:STEP_CLR[i],fontSize:11}}>{isEnglish?step.en:step.sw}</div>
                        <div style={{fontSize:9,color:"#888",marginTop:2}}>{isEnglish?step.sw:step.en}</div>
                      </td>
                      {/* Duration */}
                      <td style={{padding:"8px",background:`${STEP_CLR[i]}08`,border:"1px solid #d0dcea",textAlign:"center",verticalAlign:"middle"}}>
                        <div style={{fontWeight:700,color:STEP_CLR[i],fontSize:12}}>{step.min}</div>
                        <div style={{fontSize:9,color:"#888"}}>{L.min}</div>
                      </td>
                      {/* Teaching Activities */}
                      <td style={{padding:4,border:"1px solid #d0dcea"}}>
                        <textarea value={f.hatua[i].uf} onChange={e=>uH(i,"uf",e.target.value)} rows={5} style={{...SI,fontSize:11,lineHeight:1.55,resize:"vertical",border:"none",background:"transparent",padding:"4px 6px"}}/>
                      </td>
                      {/* Learning Activities */}
                      <td style={{padding:4,border:"1px solid #d0dcea"}}>
                        <textarea value={f.hatua[i].uj} onChange={e=>uH(i,"uj",e.target.value)} rows={5} style={{...SI,fontSize:11,lineHeight:1.55,resize:"vertical",border:"none",background:"transparent",padding:"4px 6px"}}/>
                      </td>
                      {/* Assessment Criteria */}
                      <td style={{padding:4,border:"1px solid #d0dcea",background:"#f8fbff"}}>
                        <textarea value={f.hatua[i].kig} onChange={e=>uH(i,"kig",e.target.value)} rows={5} style={{...SI,fontSize:11,lineHeight:1.55,resize:"vertical",border:"none",background:"transparent",padding:"4px 6px",color:"#14532d"}}/>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        <div style={{textAlign:"center",marginTop:8}}>
          <button disabled={!canGo} onClick={()=>onPreview(f)} style={{background:canGo?`linear-gradient(135deg,${ac},${dc})`:"#ccc",color:canGo?"#fff":"#888",border:"none",borderRadius:14,padding:"15px 44px",fontSize:16,fontWeight:800,cursor:canGo?"pointer":"not-allowed",boxShadow:canGo?`0 6px 24px ${ac}55`:"none"}}>
            {canGo?L.preview:L.complete}
          </button>
          {!canGo&&<div style={{fontSize:12,color:"#888",marginTop:8}}>{isEnglish?"Steps 1–3 of content selection required":"Hatua 3 za uchaguzi zinahitajika"}</div>}
        </div>
      </div>
    </div>
  );
}

// ─── PREVIEW PAGE ─────────────────────────────────────────────────────────────
function PrevPg({andalio:a,style,pgSize,onEdit,onSave,onBack,onStyle,onPgSize}){
  const [st,setSt]=useState(style);
  const [pg,setPg]=useState(pgSize);
  const ac=clr(a.somo);
  const isC=st==="classic";
  const eng=isEng(a.somo);
  const totalS=(parseInt(a.wasichana)||0)+(parseInt(a.wavulana)||0);
  const totalH=(parseInt(a.wasichanaH)||0)+(parseInt(a.wavulanaH)||0);
  const selSh=getShughuli(a.somo,a.darasa,a.mkuu,a.ms,a.shughuli_n);
  const pgW={"A4-Portrait":"210mm","A4-Landscape":"297mm","Letter":"215.9mm"}[pg]||"210mm";
  const thS={border:"1px solid #999",padding:"6px",background:isC?"#333":ac,color:"#fff",textAlign:"center",fontWeight:700};

  // Language-aware labels for the printed plan (Fix #1)
  const P=eng?{
    title:"LESSON PLAN",
    subtitle:`TET 2023 Syllabus | ${a.somo} — Standard ${a.darasa}`,
    school:"School Name",teacher:"Teacher's Name",
    standard:"Standard",subject:"Subject",time:"Time",date:"Date",
    reg:"Registered Pupils",pres:"Present Pupils",
    girls:"Girls",boys:"Boys",total:"Total",
    mkuu:"Main Competence",ms:"Specific Competence",
    activity:"Learning Activity",resources:"Teaching & Learning Resources",
    methods:"Key Methods",ref:"Reference",
    process:"TEACHING AND LEARNING PROCESS",
    stage:"STAGE",dur:"DURATION",
    tact:"TEACHING ACTIVITIES\n(Teacher)",lact:"LEARNING ACTIVITIES\n(Pupils)",crit:"ASSESSMENT\nCRITERIA",
    remarks:"Remarks",remarksPh:"(To be completed after the lesson)",
    footer:`TSDA Andalio Engine v4 · TET 2023 Syllabus · All content sourced from official syllabus`,
    periods:`Periods: ${vip(a.somo,a.darasa)}/week · Each period: 40 min`,
    min:"min.",
    steps:STEPS_SW.map(s=>({label:s.en,sub:s.sw,min:s.min})),
  }:{
    title:"ANDALIO LA SOMO",
    subtitle:`Muhtasari wa TET 2023 | ${a.somo} — Darasa la ${a.darasa}`,
    school:"Jina la Shule",teacher:"Jina la Mwalimu",
    standard:"Darasa",subject:"Somo",time:"Muda",date:"Tarehe",
    reg:"Waliosajiliwa",pres:"Waliohudhuria",
    girls:"Wasichana",boys:"Wavulana",total:"Jumla",
    mkuu:"Umahiri Mkuu",ms:"Umahiri Mahususi",
    activity:"Shughuli za Ujifunzaji",resources:"Vifaa vya Kufundishia na Kujifunzia",
    methods:"Mbinu Zinazopendekezwa",ref:"Rejea",
    process:"MCHAKATO WA UFUNDISHAJI NA UJIFUNZAJI",
    stage:"HATUA",dur:"MUDA",
    tact:"SHUGHULI ZA UFUNDISHAJI\n(Mwalimu)",lact:"SHUGHULI ZA UJIFUNZAJI\n(Mwanafunzi)",crit:"VIGEZO VYA\nUPIMAJI",
    remarks:"Maoni",remarksPh:"(Hujazwa baada ya somo kufundishwa)",
    footer:`TSDA Andalio Engine v4 · Muhtasari wa TET 2023 · Data 100% kutoka muhtasari rasmi`,
    periods:`Vipindi: ${vip(a.somo,a.darasa)}/wiki · Kila kipindi: Dak. 40`,
    min:"dak.",
    steps:STEPS_SW.map(s=>({label:s.sw,sub:s.en,min:s.min})),
  };

  return(
    <div style={{minHeight:"100vh",background:"#e4e9f0",fontFamily:isC?"Times New Roman,serif":"Georgia,serif"}}>
      <style>{`@media print{.np{display:none!important;}body{background:white;margin:0;}.pd{box-shadow:none!important;margin:0!important;border-radius:0!important;max-width:100%!important;width:${pgW}!important;}table{page-break-inside:avoid;}th{background-color:${isC?"#333":ac}!important;color:white!important;-webkit-print-color-adjust:exact;print-color-adjust:exact;}.hr-row td{background:${isC?"#f0f0f0":"#eaf0fb"}!important;-webkit-print-color-adjust:exact;print-color-adjust:exact;}}`}</style>
      <div className="np" style={{background:"#1a2533",padding:"12px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
        <div style={{display:"flex",gap:10}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,0.13)",color:"#fff",border:"1px solid rgba(255,255,255,0.25)",borderRadius:8,padding:"7px 15px",cursor:"pointer",fontSize:12}}>← {eng?"Home":"Nyumbani"}</button>
          <button onClick={onEdit} style={{background:"rgba(255,255,255,0.13)",color:"#fff",border:"1px solid rgba(255,255,255,0.25)",borderRadius:8,padding:"7px 15px",cursor:"pointer",fontSize:12}}>✏️ {eng?"Edit":"Hariri"}</button>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
          <span style={{color:"rgba(255,255,255,0.5)",fontSize:11}}>{eng?"Style:":"Mtindo:"}</span>
          <button onClick={()=>{setSt("modern");onStyle("modern");}} style={{background:st==="modern"?ac:"rgba(255,255,255,0.1)",color:"#fff",border:"none",borderRadius:6,padding:"6px 12px",cursor:"pointer",fontSize:11}}>🎨 TSDA Modern</button>
          <button onClick={()=>{setSt("classic");onStyle("classic");}} style={{background:st==="classic"?"#555":"rgba(255,255,255,0.1)",color:"#fff",border:"none",borderRadius:6,padding:"6px 12px",cursor:"pointer",fontSize:11}}>📄 TET/TIE Classic</button>
          <select onChange={e=>{setPg(e.target.value);onPgSize(e.target.value);}} value={pg} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",borderRadius:6,padding:"5px 8px",fontSize:11}}>
            <option value="A4-Portrait">A4 Portrait</option><option value="A4-Landscape">A4 Landscape</option><option value="Letter">Letter</option>
          </select>
          <button onClick={()=>{onSave();window.print();}} style={{background:"#fff",color:"#1a2533",border:"none",borderRadius:8,padding:"8px 20px",cursor:"pointer",fontSize:13,fontWeight:800}}>🖨️ {eng?"Print / PDF":"Chapisha / PDF"}</button>
        </div>
      </div>

      <div style={{display:"flex",justifyContent:"center",padding:"24px 20px 48px"}}>
        <div className="pd" style={{background:"#fff",width:pgW,maxWidth:pgW,borderRadius:isC?0:12,boxShadow:"0 4px 40px rgba(0,0,0,0.15)",overflow:"hidden"}}>

          {isC?(
            <div style={{borderBottom:"3px solid #333",padding:"16px 24px",textAlign:"center"}}>
              <div style={{fontWeight:900,fontSize:18,textTransform:"uppercase",letterSpacing:1}}>{P.title}</div>
              <div style={{fontSize:11,marginTop:2,color:"#555"}}>{P.subtitle.toUpperCase()}</div>
            </div>
          ):(
            <div style={{background:`linear-gradient(135deg,${ac},#1a3a5c)`,padding:"18px 28px 14px",textAlign:"center"}}>
              <div style={{color:"#fff",fontWeight:900,fontSize:18}}>{P.title}</div>
              <div style={{color:"rgba(255,255,255,0.7)",fontSize:11,marginTop:2}}>{P.subtitle}</div>
            </div>
          )}

          <div style={{padding:"18px 24px"}}>
            {/* Meta */}
            <table style={{width:"100%",borderCollapse:"collapse",marginBottom:6,fontSize:11}}>
              <tbody>
                <tr className="hr-row">
                  {[[P.school,a.shule||"______"],[P.teacher,a.mwalimu||"______"]].map(([l,v])=>(
                    <td key={l} style={{border:"1px solid #ccc",padding:"5px 10px",width:"50%"}}><span style={{fontWeight:700}}>{l}: </span>{v}</td>
                  ))}
                </tr>
                <tr>
                  {[[P.standard,`${eng?"Standard":"Darasa la"} ${a.darasa}`],[P.subject,a.somo],[P.time,`${a.muda_s||"--:--"} – ${a.muda_e||"--:--"}`],[P.date,a.tarehe||"____"]].map(([l,v])=>(
                    <td key={l} style={{border:"1px solid #ccc",padding:"5px 10px",width:"25%"}}><span style={{fontWeight:700}}>{l}: </span>{v}</td>
                  ))}
                </tr>
              </tbody>
            </table>

            {/* Students */}
            <table style={{width:"100%",borderCollapse:"collapse",marginBottom:8,fontSize:11}}>
              <thead>
                <tr>
                  <th colSpan={3} style={thS}>{P.reg}</th>
                  <th colSpan={3} style={thS}>{P.pres}</th>
                </tr>
                <tr className="hr-row">
                  {[P.girls,P.boys,P.total,P.girls,P.boys,P.total].map((h,i)=>(
                    <td key={i} style={{border:"1px solid #ccc",padding:"5px 6px",fontWeight:700,textAlign:"center",fontSize:10}}>{h}</td>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={{textAlign:"center"}}>
                  {[a.wasichana,a.wavulana,totalS||"",a.wasichanaH,a.wavulanaH,totalH||""].map((v,i)=>(
                    <td key={i} style={{border:"1px solid #ccc",padding:"7px 6px",fontWeight:i%3===2?700:400}}>{v||""}</td>
                  ))}
                </tr>
              </tbody>
            </table>

            {/* Competence rows */}
            {[
              [P.mkuu, a.mkuu],
              [P.ms, a.ms],
              [P.activity, selSh?`${selSh.n} ${selSh.maelezo}`:""],
              [P.resources, selSh?.zana||""],
              [P.methods, selSh?.mbinu||""],
              [P.ref, getRef(a.somo,a.darasa)],
            ].filter(([,v])=>v).map(([l,v])=>(
              <table key={l} style={{width:"100%",borderCollapse:"collapse",marginBottom:3,fontSize:11}}>
                <tbody>
                  <tr>
                    <td className="hr-row" style={{border:"1px solid #ccc",padding:"5px 10px",width:"28%",fontWeight:700,verticalAlign:"top"}}>{l}</td>
                    <td style={{border:"1px solid #ccc",padding:"5px 10px"}}>{v}</td>
                  </tr>
                </tbody>
              </table>
            ))}

            {/* Process table */}
            <div style={{marginTop:12,marginBottom:4}}>
              <div style={{...thS,display:"block",textAlign:"center",padding:"8px",fontWeight:800,fontSize:12,borderRadius:isC?0:"6px 6px 0 0"}}>
                {P.process}
              </div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
                <thead>
                  <tr>
                    {[P.stage,P.dur,P.tact,P.lact,P.crit].map((h,i)=>(
                      <th key={i} style={{...thS,whiteSpace:"pre-line",padding:"6px 5px",width:i===0?"13%":i===1?"6%":i===4?"18%":"26%"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {P.steps.map((step,i)=>{
                    const h=a.hatua[i];
                    return(
                      <tr key={i} style={{verticalAlign:"top"}}>
                        <td style={{border:"1px solid #ccc",padding:"7px 6px",background:isC?(i%2===0?"#f8f8f8":"#fff"):`${STEP_CLR[i]}18`,textAlign:"center"}}>
                          <div style={{fontWeight:800,color:isC?"#333":STEP_CLR[i],fontSize:10}}>{step.label}</div>
                          <div style={{fontSize:8,color:"#888"}}>{step.sub}</div>
                        </td>
                        <td style={{border:"1px solid #ccc",padding:"7px 4px",textAlign:"center",fontWeight:700,fontSize:9,color:isC?"#333":STEP_CLR[i]}}>{step.min}<br/>{P.min}</td>
                        {[h?.uf,h?.uj].map((txt,j)=>(
                          <td key={j} style={{border:"1px solid #ccc",padding:"7px 7px",lineHeight:1.5}}>
                            {(txt||"").split("\n").filter(Boolean).map((ln,k)=><div key={k} style={{marginBottom:2}}>• {ln.replace(/^[•\-]\s*/,"")}</div>)}
                          </td>
                        ))}
                        <td style={{border:"1px solid #ccc",padding:"7px 7px",background:h?.kig?(isC?"#fffde7":"#f0f9f4"):"#fafafa",color:h?.kig?"#111":"#aaa",fontStyle:h?.kig?"normal":"italic",lineHeight:1.5}}>{h?.kig||"—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Remarks */}
            <table style={{width:"100%",borderCollapse:"collapse",marginTop:8,fontSize:11}}>
              <tbody>
                <tr>
                  <td className="hr-row" style={{border:"1px solid #ccc",padding:"6px 10px",width:"14%",fontWeight:700,verticalAlign:"top"}}>{P.remarks}</td>
                  <td style={{border:"1px solid #ccc",padding:"6px 10px",color:a.maoni?"#111":"#aaa",fontStyle:a.maoni?"normal":"italic"}}>
                    {a.maoni||P.remarksPh}
                    <div style={{minHeight:30}}/>
                  </td>
                </tr>
              </tbody>
            </table>

            <div style={{marginTop:10,borderTop:"1px solid #e0e0e0",paddingTop:6,display:"flex",justifyContent:"space-between",fontSize:9,color:"#aaa"}}>
              <span>{P.footer}</span>
              <span>{P.periods}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HISTORY PAGE ─────────────────────────────────────────────────────────────
function HistPg({history,onOpen,onClone,onDelete,onBack}){
  const [q,setQ]=useState("");
  const [fs,setFs]=useState("");
  const [fd,setFd]=useState("");
  const fil=history.filter(a=>(!fs||a.somo===fs)&&(!fd||a.darasa===fd)&&(!q||a.somo?.toLowerCase().includes(q.toLowerCase())||a.ms?.toLowerCase().includes(q.toLowerCase())||a.tarehe?.includes(q)));
  return(
    <div style={{minHeight:"100vh",background:"#f0f4f8",fontFamily:"Georgia,serif"}}>
      <div style={{background:"#1a3a5c",padding:"14px 24px",display:"flex",alignItems:"center",gap:16,color:"#fff"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,0.13)",color:"#fff",border:"1px solid rgba(255,255,255,0.25)",borderRadius:8,padding:"7px 15px",cursor:"pointer",fontSize:12,fontWeight:600}}>← Nyumbani</button>
        <span style={{fontWeight:800,fontSize:16}}>📋 Maandalio Yangu ({history.length})</span>
      </div>
      <div style={{maxWidth:800,margin:"0 auto",padding:"24px 20px"}}>
        <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
          <input placeholder="Tafuta kwa tarehe, somo, umahiri..." value={q} onChange={e=>setQ(e.target.value)} style={{...SI,flex:2,minWidth:200}}/>
          <select value={fs} onChange={e=>setFs(e.target.value)} style={{...SI,flex:1}}><option value="">Masomo Yote</option>{MASOMO.map(s=><option key={s}>{s}</option>)}</select>
          <select value={fd} onChange={e=>setFd(e.target.value)} style={{...SI,flex:1}}><option value="">Madarasa Yote</option>{MADARASA.map(d=><option key={d}>{d}</option>)}</select>
        </div>
        {fil.length===0?(
          <div style={{textAlign:"center",color:"#aaa",padding:"48px 0"}}><div style={{fontSize:40}}>📭</div><div style={{marginTop:12,fontSize:14}}>Hakuna maandalio yanayolingana</div></div>
        ):(
          <div style={{display:"grid",gap:12}}>
            {fil.map(a=>(
              <div key={a.id} style={{background:"#fff",borderRadius:14,padding:"16px 20px",boxShadow:"0 2px 10px rgba(0,0,0,0.07)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
                <div style={{display:"flex",alignItems:"center",gap:14}}>
                  <div style={{width:44,height:44,borderRadius:12,background:clr(a.somo)+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{emoji(a.somo)}</div>
                  <div>
                    <div style={{fontWeight:700,fontSize:14,color:"#1a3a5c"}}>{a.somo} · Darasa {a.darasa}</div>
                    <div style={{fontSize:12,color:"#666",marginTop:2}}>{a.ms||"—"}</div>
                    <div style={{fontSize:11,color:"#aaa",marginTop:1}}>{a.tarehe} · {a.mwalimu}</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:8,flexShrink:0}}>
                  <button onClick={()=>onOpen(a)} style={{padding:"7px 14px",borderRadius:7,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:"#1a3a5c",color:"#fff"}}>Fungua</button>
                  <button onClick={()=>onClone(a)} style={{padding:"7px 14px",borderRadius:7,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:"#e8f0fb",color:"#1a3a5c"}}>Nakili</button>
                  <button onClick={()=>onDelete(a.id)} style={{padding:"7px 14px",borderRadius:7,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:"#fdecea",color:"#c0392b"}}>Futa</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
