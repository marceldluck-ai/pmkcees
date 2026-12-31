export interface PersonalGreeting {
  slug: string;
  name: string;
  openingNote?: string;
  paragraphs: readonly string[];
  closing?: string;
  verse?: {
    text: string;
    reference: string;
  };
}

export const PERSONAL_GREETINGS: readonly PersonalGreeting[] = [
  {
    slug: "firon",
    name: "Firon",
    openingNote:
      "Makasih banget udah bikin PMK Cees nggak pernah sepi—entah gara-gara celetukan lucumu, suara yang paling heboh, atau komentar kritismu yang kadang nyelekit tapi bener juga.",
    paragraphs: [
      "Walau kamu yang paling berisik dan paling jago bikin suasana cair, aku tahu kok kamu tuh aslinya peduli banget sama temen-temen di sini. Kritisnya kamu bukan asal protes, tapi kelihatan banget kamu emang pengin semuanya makin oke dan nggak gitu-gitu aja.",
      "Tahun 2026 ini pasti seru sekaligus bikin capek banget, jadi makasih ya udah tetep hadir dan ngasih warna selama ini. Di 2027 nanti, aku doain semoga semangatmu nggak kendor, semua urusan dilancarin, dan Tuhan bales usahamu pake ketenangan plus hal-hal baik yang nggak kamu duga.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Firon! Tetep jadi orang yang rame, lucu, kritis, dan asik terus buat orang sekitar, ya.",
    verse: {
      text: "Keep your energy steady and your heart burning with genuine passion as you dedicate yourself to serving God.",
      reference: "Romans 12:11",
    },
  },
  {
    slug: "dipapali",
    name: "Divany",
    openingNote:
      "Makasih banget ya, Dipapali, udah selalu bawa kehangatan, senyum tulus, dan tawa yang bikin PMK Cees berasa adem—bahkan di tahun yang pasti nggak ringan buat kamu lewatin.",
    paragraphs: [
      "Jujur, aku beneran salut banget sama kamu. Selama ini, kamu nggak cuma jadi orang yang baik, lembut, dan gampang bikin orang ketawa lewat celetukan lucumu—tapi kamu juga nunjukin kekuatan yang luar biasa. Di balik hatimu yang perasa dan dalem, kamu tetep bisa berdiri, tetep milih ramah ke orang sekitar, dan tetep nyebarin energi positif bahkan pas pundakmu sendiri lagi mikul hal yang berat.",
      "Melewati tahun 2026 setelah kepergian Papa jelas bukan hal yang bisa dilaluin dengan gampang. Aku sama sekali nggak mau nganggap enteng rasa itu, tapi aku pengin banget kamu sadar satu hal yakni sampai di titik ini aja udah jadi bukti nyata betapa tangguhnya kamu. Semua kebaikan, ketulusan, dan cara kamu memperlakukan orang lain dengan penuh kasih tuh indah banget—dan aku percaya, semua hal baik yang pernah Papa tanamin terus hidup dan bersinar lewat langkah kamu sekarang.",
      "Jadi tiap hari-hari kerasa berat atau pikiranmu lagi penuh, coba inget lagi seberapa jauh kamu udah berhasil bertahan. Kamu jauh lebih kuat dari yang kadang kamu kira. Kamu boleh banget melangkah pake ritmemu sendiri—kalau butuh jeda, ya istirahat; kalau butuh sandaran, ya bersandar. Nggak ada satu pun usaha kecilmu buat tetep bangkit dan jadi orang baik yang kebuang sia-sia. Tuhan ngelihat semuanya, dan Dia nggak pernah ninggalin kamu jalan sendirian.",
      "Masuk ke tahun 2027 nanti, aku doain semoga kamu terus dikasih kekuatan baru tiap pagi—hati yang makin lapang, pikiran yang makin tenang, dan semangat yang pelan-pelan balik utuh lagi. Semoga langkahmu dimantapin buat ngejar semua mimpi baikmu, dikelilingin orang-orang yang tulus jagain kamu, dan dipenuhin sama banyak alasan baru buat senyum tanpa beban. Kapan pun kamu butuh temen cerita, tempat ketawa bareng, atau sekadar pengen ditemenin, aku selalu siap ada di sini buat nguatin kamu.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Dipapali! Aku bangga banget sama kamu—tetep semangat, tetep jadi pribadi yang baik dan hangat, dan percayalah hal-hal baik lagi nunggu langkahmu di depan.",
    verse: {
      text: "Don't let fear pull you down, because I am right here with you; don't lose hope, for I am your God. I will pour new strength into you, stand by to help you, and hold you steady with My faithful right hand.",
      reference: "Isaiah 41:10",
    },
  },
  {
    slug: "ryan",
    name: "Ryan Carlos Situmorang",
    openingNote:
      "Makasih banget ya, Ryan, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Ryan! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "May the God who gives us hope fill your heart with deep joy and lasting calm as you trust Him, so that your hope overflows through the Holy Spirit's strength.",
      reference: "Romans 15:13",
    },
  },
  {
    slug: "fryscila",
    name: "Fryscila",
    openingNote:
      "Makasih banget ya, Cila. buat semua kebaikan, kehangatan, dan betapa solidnya kamu selama ini, terutama di saat-saat aku beneran butuh seseorang di sampingku.",
    paragraphs: [
      "Kalau ditanya siapa orang yang beneran tulus di PMK Cees, nama kamu pasti langsung kepikiran. Kamu tuh tipe anak baik yang nggak cuma manis di permukaan—kehangatanmu tuh kerasa banget, bikin siapa pun yang ada di deketmu ngerasa diterima, tenang, dan dihargain apa adanya.",
      "Dan jujur, hal yang nggak bakal pernah aku lupain dari kamu tuh gimana kamu tetep milih ada pas aku lagi jatuh. Di momen saat rasanya nggak semua orang ngerti atau nggak selalu sempet nengok, kamu justru hadir—nggak ninggalin, nggak ngehakimin, dan tetep solid nemenin aku ngelewatin fase berat itu. Kehadiranmu waktu itu mungkin keliatannya sederhana buat kamu, tapi buat aku beneran berarti banget dan jadi salah satu alasan aku bisa bangkit lagi sampe sekarang.",
      "Masuk ke tahun 2027 nanti, doa terbaikku selalu buat kamu. Semoga semua kebaikan dan kehangatan yang selama ini kamu bagiin ke orang lain balik lagi ke hidup kamu berkali-kali lipat. Semoga tiap langkahmu dimudahkan Tuhan, hatimu terus dijaga biar tetep adem, dan kapan pun giliran kamu yang lagi capek atau ngerasa berat, kamu nggak pernah sendirian—semoga selalu ada orang-orang yang sama tulus dan solidnya buat kamu, termasuk aku.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Cilapaya! Terima kasih dari hati yang paling dalam udah pernah jadi tempat yang hangat pas aku lagi jatuh—sehat terus, bahagia terus, dan tetep jadi Fryscila yang baik dan solid, ya.",
    verse: {
      text: "A true friend shows steady love in every season, and stands close like family when the hardest days hit.",
      reference: "Proverbs 17:17",
    },
  },
  {
    slug: "revelyn",
    name: "Revelyn",
    openingNote:
      "Makasih banget ya, Revelyn, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Revelyn! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "The calm I leave with you is nothing like what the world tries to offer, so don't let your heart spiral into worry or fear.",
      reference: "John 14:27",
    },
  },
  {
    slug: "gihon",
    name: "Gihon",
    openingNote:
      "Makasih banget ya, Gihon, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Gihon! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Stand steady, stay unshaken, and pour your heart into doing the Lord's work, knowing nothing you do for Him is ever wasted.",
      reference: "1 Corinthians 15:58",
    },
  },
  {
    slug: "helen",
    name: "Helen",
    openingNote:
      "Makasih banget ya, Helen, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Helen! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Entrust everything you work on to the Lord, and your plans will find solid ground.",
      reference: "Proverbs 16:3",
    },
  },
  {
    slug: "gracia",
    name: "Gracia",
    openingNote:
      "Makasih banget ya, Gracia, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Gracia! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Allow the quiet assurance of Christ to guide what happens in your heart, and make gratitude a steady rhythm of your life.",
      reference: "Colossians 3:15",
    },
  },
  {
    slug: "jonathan",
    name: "Jonathan",
    openingNote:
      "Makasih banget ya, Jonathan, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Jonathan! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Hold firmly to the hope we profess without wavering, because the One who made those promises is completely trustworthy.",
      reference: "Hebrews 10:23",
    },
  },
  {
    slug: "kenneth",
    name: "Kenneth",
    openingNote:
      "Makasih banget ya, Kenneth, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Kenneth! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Find joy in what you're hoping for, stay patient when seasons get tough, and never stop talking to God in prayer.",
      reference: "Romans 12:12",
    },
  },
  {
    slug: "agnes",
    name: "Agnes",
    openingNote:
      "Makasih banget ya, Agnes, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Agnes! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "The Lord your God walks right beside you with strength to save; He delights in you deeply, quiets your heart with His love, and rejoices over you.",
      reference: "Zephaniah 3:17",
    },
  },
  {
    slug: "marcel",
    name: "Marcel Julian",
    openingNote:
      "Makasih banget ya, Marcel, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Marcel! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "People spend time mapping out their path in their minds, yet it is the Lord who faithfully guides every step they take.",
      reference: "Proverbs 16:9",
    },
  },
  {
    slug: "aurel",
    name: "Aurel",
    openingNote:
      "Makasih banget ya, Aurel, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Aurel! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Even when life takes you through rushing waters or scorching trials, God promises to walk right there with you so you won't be swept away or consumed.",
      reference: "Isaiah 43:2",
    },
  },
  {
    slug: "nandejara",
    name: "Nandejara",
    openingNote:
      "Makasih banget ya, Nandejara, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Nandejara! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "The Lord guards you from harm and watches over your soul; He keeps track of every step out the door and every trip back home, today and always.",
      reference: "Psalm 121:7-8",
    },
  },
  {
    slug: "jordan",
    name: "Jordan",
    openingNote:
      "Makasih banget ya, Jordan, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Jordan! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Hand over every worry weighing on you to Him, because He genuinely looks out for you and cares deeply.",
      reference: "1 Peter 5:7",
    },
  },
  {
    slug: "abraham",
    name: "Abraham",
    openingNote:
      "Makasih banget ya, Abraham, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Abraham! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Put God's kingdom and His righteousness at the top of your priorities, and trust that everything else you truly need will be taken care of.",
      reference: "Matthew 6:33",
    },
  },
  {
    slug: "ello",
    name: "Ello",
    openingNote:
      "Makasih banget ya, Ello, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Ello! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Stay humble, gentle, and patient in how you treat people, leaving room for each other's flaws through real love.",
      reference: "Ephesians 4:2",
    },
  },
  {
    slug: "elga",
    name: "Elga",
    openingNote:
      "Makasih banget ya, Elga, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Elga! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "He crafts beauty out of every season right when the timing is meant to be, even when the whole picture isn't clear yet.",
      reference: "Ecclesiastes 3:11",
    },
  },
  {
    slug: "angel",
    name: "Angel",
    openingNote:
      "Makasih banget ya, Angel, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Angel! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "God uncovers the road that leads to true life, and being near Him brings overflowing joy that never fades.",
      reference: "Psalm 16:11",
    },
  },
  {
    slug: "albert",
    name: "Albert",
    openingNote:
      "Makasih banget ya, Albert, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Albert! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "When someone belongs to Christ, a brand-new chapter begins—the old weight has passed away, and everything starts fresh.",
      reference: "2 Corinthians 5:17",
    },
  },
  {
    slug: "agape",
    name: "Agape",
    openingNote:
      "Makasih banget ya, Agape, udah jadi bagian dari cerita seru di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, punya temen seperjalanan kayak kamu tuh bikin tahun ini berasa jauh lebih hidup. Nggak semua hari di 2026 pasti gampang dijalanin, tapi makasih udah tetep hadir, ngasih warna, dan ikut nguatin sampe kita bisa sampai di titik ini bareng-bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu usahain dilancarin satu per satu, langkahmu selalu dimantapin Tuhan, dan hatimu terus dijaga biar tetep tenang di musim apa pun. Jangan lupa istirahat dan tetep nikmatin prosesnya, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Agape! Tetep jadi diri kamu yang asik, terus bertumbuh, dan sehat selalu ya.",
    verse: {
      text: "Even when everything else fades, trust, hope, and genuine love remain—and love matters most of all.",
      reference: "1 Corinthians 13:13",
    },
  },
  {
    slug: "zeva",
    name: "Zeva Okta",
    openingNote:
      "Makasih banget ya, Zeva, udah bareng di PMK Cees sepanjang 2026—dan respect banget buat keberanianmu yang siap melangkah naik jadi ketua umum nanti.",
    paragraphs: [
      "Jujur, mutusin buat maju dan ngambil peran sebesar ketua umum tuh nggak gampang. Pasti ada rasa deg-degan, kepikiran banyak hal, atau bahkan sempet ragu bisa nggak ya ngejalaninnya. Tapi percaya deh, aku ngeliat kamu punya kapasitas dan hati yang tulus buat ngebawa semuanya melangkah ke arah yang lebih baik.",
      "Masuk ke tahun 2027 yang sekaligus jadi babak baru buat kamu, aku doain semoga Tuhan selalu ngasih hikmat di tiap keputusan, hati yang tetep tenang pas lagi rame tekanan, dan temen-temen satu tim yang solid buat nemenin perjalananmu. Jangan sungkan buat minta bantuan kalau lagi capek, dan tetep jagain waktu istirahatmu sendiri, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Zeva! Semangat buat amanah barunya—aku yakin kamu bisa, sehat selalu dan terus jadi pemimpin yang bawa dampak baik, ya.",
    verse: {
      text: "He cared for them with an honest and steady heart, and guided them forward with thoughtful, skillful hands.",
      reference: "Psalm 78:72",
    },
  },

  {
    slug: "yosua",
    name: "Yosua",
    openingNote:
      "Makasih banget ya, Yosua, udah selalu ada di samping aku sebagai sahabat sepanjang 2026 ini—di semua cerita seneng, capek, sampe hal-hal receh yang nggak jelas.",
    paragraphs: [
      "Aku tahu banget seberapa serius kamu ngejalanin proses calon ketua umum kemarin, dan jujur aku ikut ngerasain gimana nyeseknya pas hasilnya nggak sesuai harapan. Kalau masih ada rasa kecewa atau sedih, nggak apa-apa banget kok—wajar, karena itu bukti kamu emang beneran tulus dan udah ngasih usaha terbaikmu dari awal.",
      "Cuma satu hal yang pengin banget aku ingetin: satu kegagalan nggak pernah nentuin nilai diri kamu atau kualitas kamu sebagai pemimpin. Di mata aku sebagai sahabatmu, keberanianmu buat melangkah maju, kejujuranmu, dan cara kamu selalu ada buat orang-orang di sekitar tuh udah lebih dari cukup buat bikin aku bangga.",
      "Perjalanan di 2027 masih panjang banget, Yosua. Kadang satu pintu yang belum kebuka tuh cuma cara Tuhan ngejaga kita atau ngarahin langkah ke ruang yang jauh lebih pas. Apa pun yang bakal kamu kejar nanti, aku tetep ada di sini buat dukung, dengerin keluh kesahmu, dan jalan bareng kamu lagi.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Yosua! Tetep jadi sahabat terbaik aku, jangan sampe semangatmu redup, dan percayalah hal-hal baik masih nunggu kamu di depan.",
    verse: {
      text: "The Lord steadies every step of the one who delights in His path; even if you hit a stumble along the way, you won't fall for good, because He's right there holding you up.",
      reference: "Psalm 37:23-24",
    },
  },

  {
    slug: "deanoya",
    name: "Deanoya",
    openingNote:
      "Makasih banget ya, Deanoya, udah selalu ngasih banyak tawa dan warna lewat gaya kamu yang lucu plus blakblakan apa adanya.",
    paragraphs: [
      "Jujur, kamu tuh salah satu orang yang paling gampang diinget. Celetukan lucumu selalu berhasil bikin suasana jadi hidup, dan sifat blakblakanmu yang nggak suka basa-basi tuh sebenernya seru dan jujur banget—bikin obrolan berasa apa adanya tanpa perlu jaim.",
      "Masuk ke tahun 2027 nanti, aku beneran doain yang terbaik buat kamu. Semoga harimu makin enteng, semua hal baik yang lagi kamu usahain dilancarin, dan Tuhan selalu ngelilingin kamu sama lingkungan yang bikin hati tenang plus bikin kamu terus bertumbuh.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Deanoya! Tetep jadi diri kamu yang lucu dan jujur apa adanya, sehat terus, dan sukses buat apa pun yang kamu jalanin nanti, ya.",
    verse: {
      text: "May the Lord who is the source of peace Himself grant you deep calm at all times and in every direction life takes you, staying right by your side.",
      reference: "2 Thessalonians 3:16",
    },
  },

  {
    slug: "olivia",
    name: "Olivia",
    openingNote:
      "Makasih banget ya, Olivia, udah selalu ngasih warna yang unik di PMK Cees—kapan lagi coba ketemu orang yang bisa tegas banget tapi tetep imut di waktu yang sama.",
    paragraphs: [
      "Jujur, kombinasi sifat kamu tuh langka banget. Di satu sisi, kamu orangnya tegas, jelas, dan nggak ragu buat ngambil sikap pas suasana butuh kepastian. Tapi di sisi lain, sisi imut dan gaya kamu yang bikin gemes bikin semuanya nggak pernah berasa kaku atau serem—justru bikin aku makin seneng tiap ada kamu.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu kejar dilancarin satu per satu. Tetep jaga ketegasanmu biar nggak gampang goyah, tapi jangan sampe kehilangan sisi ceria dan imut kamu yang bikin sekitar ikut adem, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Olivia! Sehat terus, semangat terus, dan tetep jadi pribadi yang kuat sekaligus bikin senyum, ya.",
    verse: {
      text: "She carries herself with quiet strength and dignity, facing whatever tomorrow brings with a confident smile.",
      reference: "Proverbs 31:25",
    },
  },
  {
    slug: "patreicia",
    name: "Patreicia",
    openingNote:
      "Makasih banget ya, Patreicia, udah selalu bawa aura ceria dan tawa di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Jujur, tiap ada kamu suasana tuh rasanya langsung jadi jauh lebih hidup. Energi ceriamu ditambah celetukan dan tingkah lucumu tuh beneran gampang bikin orang sekitar ikut ketawa—kayak mood booster alami aja di tengah hari yang lagi capek.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu kejar dilancarin satu per satu. Tetep jaga keceriaan dan sisi lucumu, ya—tapi jangan lupa juga kasih waktu istirahat buat diri sendiri pas lagi capek, biar senyum dan semangatmu nggak pernah redup.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Patreicia! Sehat terus, makin sukses, dan tetep jadi pribadi yang ceria dan bikin sekitar ikut happy, ya.",
    verse: {
      text: "A cheerful heart works like good medicine, lifting the spirit, while a heavy, broken heart slowly drains your strength.",
      reference: "Proverbs 17:22",
    },
  },
  {
    slug: "wahyu",
    name: "Wahyu",
    openingNote:
      "Makasih banget ya, Wahyu, udah tetep hadir dan jadi bagian dari perjalanan PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Aku tahu rasanya nggak selalu gampang pas kamu masih nyari-nyari hal apa sih yang sebenernya bikin kamu beneran bahagia. Nggak apa-apa banget kok kalau sampe akhir 2026 ini kamu belum ketemu jawabannya—nggak semua hal harus buru-buru kelar atau ketemu titik terangnya sekarang juga.",
      "Di tahun 2027 nanti, aku doain semoga kamu dikasih ruang yang tenang buat pelan-pelan nyoba hal baru, ketemu orang-orang yang tulus, dan akhirnya nemuin hal sederhana sekalipun yang bikin hatimu ngerasa hidup lagi. Jalanin aja satu hari demi satu hari tanpa perlu ngerasa ketinggalan—semoga tiap langkah kecilmu nanti selalu ditemenin sama Tuhan.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Wahyu! Nggak usah buru-buru, sehat selalu, dan semoga tahun ini mulai ngebuka hal-hal baik yang bikin kamu bisa senyum tulus, ya.",
    verse: {
      text: "Fill us each morning with Your steady, unfailing love, so that our days are genuinely marked by lasting gladness and joy.",
      reference: "Psalm 90:14",
    },
  },
  {
    slug: "kesia",
    name: "Kesia",
    openingNote:
      "Makasih banget ya, Kesia, udah selalu bawa vibe manis, ceria, dan penuh tawa di PMK Cees sepanjang tahun 2026 ini.",
    paragraphs: [
      "Kamu tuh punya cara yang gampang banget buat bikin suasana jadi lebih hangat. Celetukan lucumu yang suka bikin ngakak, energi ceriamu yang nular, ditambah sikapmu yang manis dan tulus tuh beneran bikin aku seneng dan nyaman tiap ngobrol atau kumpul bareng.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua hal baik yang lagi kamu harapin dan usahain dilancarin satu per satu. Tetep jadi Kesia yang manis, ceria, dan nggak pernah kehabisan hal lucu—tapi jangan lupa juga buat tetep jagain hati dan istirahatmu sendiri pas lagi capek, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Kesia! Sehat terus, makin bersinar, dan semoga harimu selalu dipenuhin hal-hal manis yang bikin kamu senyum, ya.",
    verse: {
      text: "Kind and gentle words are just like a honeycomb—sweet to the soul and refreshing deep down to the bones.",
      reference: "Proverbs 16:24",
    },
  },
  {
    slug: "cyntia",
    name: "Cyntia",
    openingNote:
      "Makasih banget ya, Cyntia, udah jadi salah satu orang paling manis sekaligus paling care di PMK Cees sepanjang tahun 2026 ini—plus nggak pernah gagal bikin ngakak juga.",
    paragraphs: [
      "Yang paling kerasa dari kamu tuh perhatianmu yang tulus. Di balik sikapmu yang manis dan tingkah lucumu yang suka bikin suasana langsung cair, kamu tuh tipikal orang yang beneran peduli—hal-hal kecil yang kadang kelewat sama orang lain malah sering kamu perhatiin. Jujur, punya temen sehangat dan secare kamu bikin aku ngerasa diperhatiin dan dihargain banget.",
      "Masuk ke tahun 2027 nanti, aku doain semoga semua kebaikan yang selama ini kamu kasih ke orang-orang sekitar berbalik berkali-kali lipat ke hidup kamu. Jangan sampe sibuk ngurusin dan merhatiin semua orang tapi lupa ngerawat diri sendiri, ya—kamu juga pantes dapet perhatian, ketenangan, dan istirahat yang cukup.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Cyntia! Sehat terus, bahagia terus, dan tetep jadi pribadi yang manis, care, dan lucu terus buat orang-orang di sekitarmu, ya.",
    verse: {
      text: "A generous, caring soul always flourishes—when you pour out kindness and refresh others, that same goodness finds its way back to refresh you too.",
      reference: "Proverbs 11:25",
    },
  },
  {
    slug: "aron",
    name: "Marcel Aron",
    openingNote:
      "Hei, Aron—makasih udah bertahan, tetep peduli, dan nyampe sejauh ini di penghujung 2026. Bahkan di sela-sela sibuk dan capekmu sendiri, kamu masih sempet nyiapin hal baik buat orang-orang di sekitarmu.",
    paragraphs: [
      "Jujur, nggak semua hari di tahun ini gampang. Ada banyak hal yang kamu simpen sendiri, momen di mana kamu ngerasa capek tapi tetep milih hadir buat temen-temen di PMK Cees, dan usaha-usaha kecil yang mungkin nggak selalu kelihatan orang lain. Tapi kamu tetep jalanin semuanya—dan itu aja udah cukup buat kamu bangga sama diri sendiri.",
      "Masuk ke tahun 2027 nanti, jangan terlalu keras sama diri sendiri, ya. Nggak apa-apa kalau belum semua rencana berjalan sesuai ekspektasi, nggak apa-apa kalau kamu butuh jeda, dan nggak apa-apa buat sesekali naruh beban terus istirahat sebentar. Kamu juga pantes dapet ruang tenang dan kebaikan yang sama kayak yang selama ini kamu usahain buat orang lain.",
      "Aku doain di 2027, Tuhan ngasih kamu kekuatan baru, pikiran yang lebih enteng, langkah yang makin mantap, dan hal-hal baik yang nggak kamu duga. Terus jadi orang yang tulus, tapi kali ini jangan lupa jagain hati dan dirimu sendiri juga, ya.",
    ],
    closing:
      "Selamat Tahun Baru 2027, Aron! Makasih udah berjuang sejauh ini—tarik napas, istirahat yang cukup, dan selamat melangkah ke babak baru.",
    verse: {
      text: "Keep showing up and don't grow tired of doing what is good, because when the timing is right, you'll reap a real harvest if you simply don't give up.",
      reference: "Galatians 6:9",
    },
  },
];

export function getGreetingBySlug(slug: string): PersonalGreeting | undefined {
  const normalized = slug.trim().toLowerCase();
  return PERSONAL_GREETINGS.find(
    (item) => item.slug.toLowerCase() === normalized
  );
}

export interface GreetingDirectoryItem {
  slug: string;
  name: string;
}

export function getGreetingDirectory(): GreetingDirectoryItem[] {
  return PERSONAL_GREETINGS.map(({ slug, name }) => ({
    slug,
    name,
  })).sort((a, b) => a.name.localeCompare(b.name, "id"));
}