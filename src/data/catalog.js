/**
 * Katalog obrazów AmberFlow.
 *
 * Źródło faktów: profil ArtMajeur Weroniki Ambrożkiewicz-Mosler
 * https://www.artmajeur.com/weronika-ambrozkiewicz-mosler
 * odczytany 5 grudnia 2026 (35 prac).
 *
 * Czego tu NIE ma i nie wolno dopisywać z głowy:
 * - cen przeliczanych kursem: `pricePln` to kwota w złotych wprost z karty ArtMajeur,
 * - ceny oryginału, gdy na karcie jej nie było (`priceUsd: null` → „zapytaj o cenę”),
 * - statusu „sprzedany”, jeśli praca nie była w sekcji Sold Artworks.
 *
 * `priceUsd` to kwota oryginału z karty dzieła w USD, `pricePln` ta sama cena w PLN
 * pokazana przez ArtMajeur (obie z wliczoną wysyłką). Odczyt z 17 grudnia 2026.
 * Strona pokazuje obie kwoty bez własnego przeliczania, żeby zgadzały się z ArtMajeur.
 * `heightCm` / `widthCm` są puste, gdy ArtMajeur pokazywał tylko cale.
 * Tam, gdzie centymetry są wpisane, pochodzą z metadanych ArtMajeur
 * (zaokrąglenie cali), nie z osobnego pomiaru.
 *
 * Opisy są cytatem z karty dzieła. Dwa placeholdery ArtMajeur („dav”, „mde”)
 * pominięto — `description` jest wtedy null.
 *
 * availability:
 * - "available"   — na karcie jest cena oryginału
 * - "sold"        — sekcja „Sold Artworks” na profilu
 * - "inquiry"     — brak ceny oryginału i brak w sekcji sprzedanych
 *
 * saleNote (tylko gdy tak napisała autorka):
 * - "collection"    — własne zbiory lub na specjalne życzenie
 * - "not-for-sale"  — oznaczony jako nie na sprzedaż, kontakt
 *
 * Nowa praca: dopisz obiekt na końcu tablicy `artworks` i połóż plik
 * w public/images/artworks/. Pola: id, slug, title, year, medium, technique,
 * heightIn, widthIn, heightCm, widthCm, priceUsd, pricePln, availability, saleNote,
 * themes, condition, description, image, sourceUrl.
 * Opcjonalnie: artfinderUrl — adres opublikowanej karty pracy na Artfinder.
 * Dopisuj go tylko po sprawdzeniu, że karta działa (HTTP 200).
 *
 * technique: oil-linen | oil-canvas | oil-cardboard | oil-acrylic-cardboard
 *            | oil-charcoal-cardboard | oil-wood
 * condition: very-good | good | perfect | wear | null
 * themes: still-life, portrait, landscape, nature, surrealism, nude,
 *         symbolism, everyday, impressionism, expressionism, humor,
 *         classicism, hyperrealism, figurative, outsider
 */

export const artist = {
  name: "Weronika Ambrożkiewicz-Mosler",
  born: 1988,
  nationality: "Poland",
  location: "Jawiszowice",
  quote:
    "I am part of that domain which ever seeks the good, yet ever does the ill.",
  education: {
    years: "2001–2007",
    school:
      "Ogólnokształcąca Szkoła Sztuk Pięknych im. Józefa Pankiewicza w Katowicach",
    place: "Katowice",
  },
  influences: [
    "Beksiński",
    "Sorolla",
    "Singer",
    "Sargent",
    "Boznańska",
    "Pankiewicz",
    "Dali",
    "Manet",
    "Da Vinci",
  ],
  artmajeur: "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler",
  artfinder: "https://www.artfinder.com/artist/weronika-ambrozkiewicz-mosler/",
  collected: "2026-12-05",
};

export const contact = {
  email: "amberflow@proton.me",
  phone: "531 199 868",
  phoneHref: "tel:+48531199868",
  streetAddress: "ul. Osiedle Paderewskiego 15/1",
  postalCode: "32-626",
  locality: "Jawiszowice",
  country: "PL",
  address: "ul. Osiedle Paderewskiego 15/1, 32-626 Jawiszowice",
  instagram: "https://www.instagram.com/amber1988flow/",
  mapsQuery: "ul. Osiedle Paderewskiego 15/1, 32-626 Jawiszowice",
};

/** Wybór redakcyjny strony głównej — nie jest polem z ArtMajeur. */
export const heroSlug = "birth-of-a-galaxy";

export const featuredSlugs = [
  "birth-of-a-galaxy",
  "the-edge-of-time",
  "boom",
  "blue-hair",
  "coquettish-lilac",
  "pan-i-wladca-czerwonej-sceny",
];

export const artworks = [
  {
    id: "19294453",
    slug: "boom",
    title: "Boom!",
    year: 2014,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 27.6,
    widthIn: 19.7,
    heightCm: 70,
    widthCm: 50,
    priceUsd: 488.93,
    pricePln: 2047.14,
    availability: "available",
    saleNote: null,
    themes: ["symbolism", "humor"],
    condition: "good",
    description:
      "A couple stands hand in hand, facing a giant nuclear blast.\nHe holds a pitchfork, she a broken umbrella — as if they’re perfectly ready for the end of the world.\nDark, absurd, and just a little bit romantic.",
    image: "/images/artworks/19294453.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19294453/boom",
    artfinderUrl: "https://www.artfinder.com/product/boom-023d9/",
  },
  {
    id: "19276711",
    slug: "coquettish-lilac",
    title: "Coquettish Lilac",
    year: 2006,
    medium: "Oil on Cardboard",
    technique: "oil-cardboard",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: 100,
    widthCm: 70,
    priceUsd: 541.31,
    pricePln: 2266.44,
    availability: "available",
    saleNote: null,
    themes: ["impressionism", "nature"],
    condition: "wear",
    description:
      "A blooming lilac tree rises vividly against the muted slopes of a hillside, its blossoms glowing in contrast to the somber sky heavy with clouds. Dark pines linger in the distance, while a weathered fence cuts across the foreground, grounding the scene in quiet simplicity. Painted en plein air, the work captures both the fleeting beauty of spring and the subdued atmosphere of a grey day. The artist, much like the colorists of the past, works only with primary colors, never with black, shaping depth and shadow through pure tonal interplay. In this early period, the painter often explored techniques such as dry brush and glazing, lending the composition both delicacy and layered richness.\nThe painting bears slight wear on its corners, a subtle trace of time that adds to its character.",
    image: "/images/artworks/19276711.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19276711/coquettish-lilac",
    artfinderUrl: "https://www.artfinder.com/product/coquettish-lilac/",
  },
  {
    id: "19256701",
    slug: "blue-hair",
    title: "Blue Hair",
    year: 2020,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 23.6,
    widthIn: 23.6,
    heightCm: 60,
    widthCm: 60,
    priceUsd: 751.06,
    pricePln: 3144.66,
    availability: "available",
    saleNote: null,
    themes: ["figurative", "everyday"],
    condition: "very-good",
    description:
      "A young woman with vibrant blue curls turns her face gently away, caught in a moment of quiet reverie or coquetry by a sunlit river. The shimmering water mirrors the golden trees, their leaves whispering with the warmth of late afternoon. There is a sense of intimacy and stillness, as if time itself pauses in the glow of color and reflection. The artist, much like the colorists of the past, avoids the use of black paint, working instead with the richness of primary colors to shape light, depth, and emotion.",
    image: "/images/artworks/19256701.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19256701/blue-hair",
    artfinderUrl: "https://www.artfinder.com/product/blue-hair-9344e/",
  },
  {
    id: "19256599",
    slug: "the-door-in-the-ruins",
    title: "The Door in the Ruins",
    year: 2005,
    medium: "Oil / Acrylic on Cardboard",
    technique: "oil-acrylic-cardboard",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: 100,
    widthCm: 70,
    priceUsd: 559.82,
    pricePln: 2343.96,
    availability: "available",
    saleNote: null,
    themes: ["expressionism"],
    condition: "good",
    description:
      "An evocative composition of a door standing amid ruins, both barrier and passage, symbolizing decay and resilience. The raw texture enhances the sense of collapse and silent endurance.",
    image: "/images/artworks/19256599.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19256599/the-door-in-the-ruins",
    artfinderUrl: "https://www.artfinder.com/product/the-door-in-the-ruins/",
  },
  {
    id: "19253353",
    slug: "prawda-czasow-prawda-ekranu",
    title: "Prawda Czasów, Prawda Ekranu",
    year: 2017,
    medium: "Oil on Cardboard",
    technique: "oil-cardboard",
    heightIn: 31.5,
    widthIn: 21.7,
    heightCm: 80,
    widthCm: 55,
    priceUsd: 507.45,
    pricePln: 2124.66,
    availability: "available",
    saleNote: null,
    themes: ["symbolism", "humor"],
    condition: "wear",
    description:
      "Obraz inspirowany fragmentem filmu „Miś” Stanisława Barei.\n„Na każdą rzecz można patrzeć z dwóch stron. Jest prawda czasów, o których mówimy, i prawda ekranu, która mówi: ''Prasłowiańska grusza chroni w swych konarach plebejskiego uciekiniera''. Zróbcie mi przebitkę zająca na gruszy... Nie, nie! Zamieńcie go na psa! Zamieńcie go na psa. Niech on się odszczekuje swoim prześladowcom z pańskiego dworu. Niech on nie miauczy...\"\nThis surreal composition is inspired by a fragment from Stanisław Bareja’s cult film Miś, where cinematic absurdity collides with the “truth of the times.” At first glance, the viewer sees a cat in a rabbit costume, sitting calmly in the foreground of a wintry landscape. Behind it, a bare tree shelters a dog awkwardly clinging to its branches. The scene is both humorous and unsettling, reflecting the playful manipulation of reality so characteristic of Bareja’s satire.",
    image: "/images/artworks/19253353.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19253353/prawda-czasow-prawda-ekranu",
    artfinderUrl: "https://www.artfinder.com/product/prawda-czasow-prawda-ekranu/",
  },
  {
    id: "19253140",
    slug: "the-edge-of-time",
    title: "The Edge of Time",
    year: 2020,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: 100,
    widthCm: 70,
    priceUsd: 1087.98,
    pricePln: 4555.32,
    availability: "available",
    saleNote: null,
    themes: ["surrealism"],
    condition: "very-good",
    description:
      "The Edge of Time was born from a dream. In the foreground, vast white sheets hang like draped shrouds from a monumental wall. Above them, behind barbed wire, rise strange watchtowers — yet they are not towers at all, but towering clocks, guardians of passing hours. Beneath, carved from the rock itself, silent faces emerge like immovable sentinels, watching the abyss. Below stretches a star-strewn void, perhaps the depths of the cosmos, opening into a faint blue glow — a whisper of dawn, a promise of awakening. Over all looms a sky like an infinite, crumpled sheet of paper, pressing down with both weight and mystery.\nThe artist works mainly with primary colors, never using black paint, echoing the tradition of the great colorists of the past.",
    image: "/images/artworks/19253140.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19253140/the-edge-of-time",
    artfinderUrl: "https://www.artfinder.com/product/the-edge-of-time/",
  },
  {
    id: "19243477",
    slug: "a-toast-to-the-sky",
    title: "A Toast to the Sky",
    year: 2016,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 15.8,
    widthIn: 11.8,
    heightCm: 40,
    widthCm: 30,
    priceUsd: 360.79,
    pricePln: 1510.62,
    availability: "available",
    saleNote: null,
    themes: ["impressionism", "nature"],
    condition: "very-good",
    description:
      "“A Toast to the Sky” presents a delicate martini glass transformed into a vessel of nature, holding branches and blossoms against the glowing horizon of a sunset. The transparent surface of the glass captures and reflects the warm tones of the evening sky, creating a poetic dialogue between fragility and infinity. The artist works mainly with primary colors and, in the tradition of the old colorists, avoids the use of black paint.",
    image: "/images/artworks/19243477.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19243477/a-toast-to-the-sky",
    artfinderUrl: "https://www.artfinder.com/product/a-toast-to-the-sky/",
  },
  {
    id: "19242217",
    slug: "solitude-with-glass",
    title: "Solitude (with glass)",
    year: 2017,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 27.6,
    widthIn: 19.7,
    heightCm: 70,
    widthCm: 50,
    priceUsd: 635.10,
    pricePln: 2659.14,
    availability: "available",
    saleNote: null,
    themes: ["impressionism", "everyday"],
    condition: "very-good",
    description:
      "“Solitude” depicts a young woman lost in a moment of introspection, resting against the wall with an empty glass pressed gently to her temple. The soft light and deep shadows create a quiet, melancholic atmosphere, while the flowers in her hair and the vivid scarf provide subtle accents of color. The artist works mainly with primary colors and, in the tradition of the old colorists, avoids the use of black paint.\nWhen I think about this painting I always hear the song \"Wstyd\" by Various Manx in my head.\n\"Znalazłam sny z dziecięcych lat przewiązane białą wstążką\nNie taki w nich zmyśliłam świat, nie tak miałam żyć...\"",
    image: "/images/artworks/19242217.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19242217/solitude-with-glass",
    artfinderUrl: "https://www.artfinder.com/product/solitude-with-glass/",
  },
  {
    id: "19229989",
    slug: "filizanki-i-perly",
    title: "Filiżanki i Perły / Cups and Pearls",
    year: 2013,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 21.7,
    widthIn: 31.5,
    heightCm: 55,
    widthCm: 80,
    priceUsd: 694.54,
    pricePln: 2908.02,
    availability: "available",
    saleNote: null,
    themes: ["hyperrealism", "still-life"],
    condition: "very-good",
    description:
      "This oil painting, created on hand-prepared linen canvas, captures a still moment of quiet elegance. Two gleaming silver cups rest upon soft, cascading drapery — one upright, holding a vivid red feather like a secret flame, the other gently overturned, spilling forth a luminous strand of pearls.\nThe contrast between the reflective metal, the delicate translucence of the beads, and the flowing fabric creates a play of light and shadow that feels both intimate and theatrical. It is a scene of refined beauty, as if time has paused after a forgotten gesture, leaving behind only whispers of luxury and silence.",
    image: "/images/artworks/19229989.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19229989/filizanki-i-perly-cups-and-pearls",
    artfinderUrl: "https://www.artfinder.com/product/filizanki-i-pery-cups-and-pearls/",
  },
  {
    id: "19227511",
    slug: "echoes-of-a-journey",
    title: "Echoes of a Journey",
    year: 2015,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 23.6,
    widthIn: 27.6,
    heightCm: 60,
    widthCm: 70,
    priceUsd: 493.81,
    pricePln: 2067.54,
    availability: "available",
    saleNote: null,
    themes: ["outsider", "everyday"],
    condition: "very-good",
    description:
      "Malarstwo Weroniki Ambrożkiewicz-Mosler ukazuje sugestywny pejzaż, gdzie na pierwszym planie, przy poboczu drogi, stoi uszkodzony samochód z otwartą maską. Obok niego spoczywa postać, podczas gdy w oddali, na rozległym, złocistym polu, pojawia się samotna sylwetka z jasnym punktem światła. Dynamiczne niebo, przechodzące od błękitu z białymi chmurami w mroczne, burzowe odcienie, dodaje scenie napięcia. Kompozycja z wyraźnymi śladami na ziemi i balami siana buduje poczucie zatrzymania w podróży.",
    image: "/images/artworks/19227511.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19227511/echoes-of-a-journey",
  },
  {
    id: "19225075",
    slug: "lake-of-the-last-sunset",
    title: "Lake of The Last Sunset",
    year: 2014,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 15.8,
    widthIn: 23.6,
    heightCm: 40,
    widthCm: 60,
    priceUsd: 477.97,
    pricePln: 2001.24,
    availability: "available",
    saleNote: null,
    themes: ["impressionism", "surrealism"],
    condition: "very-good",
    description:
      "Obraz ma bardzo intensywną ekspresję – dominują w nim czerwienie, pomarańcze i żółcie, które budują atmosferę ognia, zniszczenia i dramatyzmu. Dolna część kompozycji przypomina ruiny miasta, ciemne sylwetki konstrukcji i postaci stoją jak cienie po katastrofie. Górna część, wypełniona dynamicznymi pociągnięciami pędzla, tworzy wrażenie płonącego nieba lub toksycznej chmury.\nTo malarstwo pełne ekspresji i symbolizmu – można je odczytywać jako wizję apokalipsy, krajobrazu po wojnie, albo metaforę końca cywilizacji.\n\"A burning sky descends upon the ruins,\nwhere shadows of broken towers stand against the glow.\nThe earth smolders in crimson and gold,\na city of ashes swallowed by the last fire.\nIt is a vision of endings—\nand the silence that follows after the world is undone.\"",
    image: "/images/artworks/19225075.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19225075/lake-of-the-last-sunset",
    artfinderUrl: "https://www.artfinder.com/product/lake-of-the-last-sunset/",
  },
  {
    id: "19224976",
    slug: "the-watcher",
    title: "The Watcher",
    year: 2015,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 23.6,
    widthIn: 15.8,
    heightCm: 60,
    widthCm: 40,
    priceUsd: 261.15,
    pricePln: 1093.44,
    availability: "available",
    saleNote: null,
    themes: ["surrealism"],
    condition: "very-good",
    description:
      "A face emerges from a shifting background, suspended between the burning glow of orange and yellow above and the deep, quiet blue below. The eyes, replaced by hollow tunnels, draw the viewer inward—into a void where time and humanity dissolve. The contrast of colors heightens the tension between light and emptiness, life and silence, leaving behind an unsettling sense of metaphysical isolation.",
    image: "/images/artworks/19224976.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19224976/the-watcher",
  },
  {
    id: "19221592",
    slug: "empty-glass",
    title: "Empty Glass",
    year: 2015,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 23.6,
    widthIn: 15.8,
    heightCm: 60,
    widthCm: 40,
    priceUsd: 407.32,
    pricePln: 1705.44,
    availability: "available",
    saleNote: null,
    themes: ["portrait"],
    condition: "very-good",
    description:
      "Obraz przedstawia młodą kobietę o rudoblond włosach, ubraną w ciemną sukienkę i wzorzysty szal w odcieniach błękitu i złota. Jej twarz jest skupiona, a oczy przymknięte, gdy zmysłowo oblizuje wnętrze pustego kieliszka. Delikatne różowe kwiaty wpięte we włosy dodają subtelności. Kompozycja, utrzymana w stonowanej zielonkawej tonacji tła, podkreśla intymność chwili i zmysłowy gest postaci.",
    image: "/images/artworks/19221592.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19221592/empty-glass",
  },
  {
    id: "19215721",
    slug: "darius",
    title: "Darius",
    year: 2017,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 27.6,
    widthIn: 19.7,
    heightCm: 70,
    widthCm: 50,
    priceUsd: 635.10,
    pricePln: 2659.14,
    availability: "available",
    saleNote: null,
    themes: [],
    condition: null,
    description:
      "„Darius” to portret młodego mężczyzny o przenikliwym spojrzeniu, ubranego w prosty biały podkoszulek. Na jego czole spoczywają gogle, a przez ramię przewieszony jest miecz o futurystycznym, ostro zakończonym jelcu. Twarz modela nosi ślady brudu, sugerując trudne warunki. W tle rozciąga się rozległy, piaszczysty krajobraz pod intensywnie błękitnym niebem, gdzie w oddali unosi się złowieszczy grzyb atomowy. Obraz łączy realizm portretu z postapokaliptyczną scenerią, tworząc sugestywną wizję.",
    image: "/images/artworks/19215721.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19215721/darius",
  },
  {
    id: "19211785",
    slug: "birth-of-a-galaxy",
    title: "Birth of a Galaxy",
    year: 2020,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 27.6,
    widthIn: 39.4,
    heightCm: 70,
    widthCm: 100,
    priceUsd: 1710.41,
    pricePln: 7161.42,
    availability: "available",
    saleNote: null,
    themes: ["surrealism"],
    condition: "very-good",
    description:
      "In Birth of a Galaxy, the universe itself resides within a vast chest cavity — a living cosmos held open by skeletal hands. From above, another hand delicately places a newborn galaxy into this infinite space. The painting captures the mystery of creation and the fragile balance between body and cosmos, matter and spirit.",
    image: "/images/artworks/19211785.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19211785/birth-of-a-galaxy",
    artfinderUrl: "https://www.artfinder.com/product/birth-of-a-galaxy/",
  },
  {
    id: "19211722",
    slug: "the-mask-of-abyss",
    title: "The Mask of Abyss",
    year: 2015,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 23.6,
    widthIn: 15.8,
    heightCm: 60,
    widthCm: 40,
    priceUsd: 200.25,
    pricePln: 838.44,
    availability: "available",
    saleNote: null,
    themes: ["outsider", "surrealism"],
    condition: "very-good",
    description:
      "Na tym obrazie olejnym widzimy twarz wyłaniającą się z otaczającej ją, falującej niebieskiej materii. Dominują chłodne odcienie błękitu i granatu, które tworzą aurę tajemnicy i niepokoju. Sama twarz jest blada, niemal maskowata, o gładkiej powierzchni skóry skontrastowanej z dramatycznymi, czarnymi oczami – popękanymi, jakby rozchodzącymi się od nich szczelinami. Ten efekt budzi wrażenie kruchości, cierpienia, a jednocześnie hipnotycznej intensywności spojrzenia.\nCałość wpisuje się w estetykę surrealizmu symbolicznego z elementami dark art – obraz balansuje między pięknem a grozą, przyciągając uwagę kontrastem pomiędzy spokojną kompozycją a niepokojącym detalem.",
    image: "/images/artworks/19211722.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19211722/the-mask-of-abyss",
  },
  {
    id: "19211461",
    slug: "ephemeral-silence",
    title: "Ephemeral Silence (Blue Silence)",
    year: 2012,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 9.5,
    widthIn: 7.2,
    heightCm: 24.2,
    widthCm: 18.2,
    priceUsd: 254.82,
    pricePln: 1066.92,
    availability: "available",
    saleNote: null,
    themes: ["expressionism", "nude"],
    condition: "very-good",
    description:
      "Akt kobiecy – postać ukazana od tyłu, siedząca nago, w geście upięcia włosów. Ciało namalowane jest w chłodnych, niebieskawych tonach, które kontrastują z ciepłym, ceglasto-brązowym tłem przypominającym mur. Ten kontrast kolorystyczny nadaje pracy wyraźny klimat ekspresyjny, a zarazem symboliczny – delikatność i chłód ciała zestawiony z surowością, ciężarem tła.\nKompozycja podkreśla kruchość i samotność postaci, a jednocześnie jej pewną siłę i świadome odsłonięcie.",
    image: "/images/artworks/19211461.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19211461/ephemeral-silence-blue-silence",
    artfinderUrl: "https://www.artfinder.com/product/ephemeral-silence-blue-silence/",
  },
  {
    id: "19184707",
    slug: "eating-wings-to-keep-me-tamed",
    title: "Eating wings to keep me tamed",
    year: 2022,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 31.5,
    widthIn: 27.6,
    heightCm: 80,
    widthCm: 70,
    priceUsd: 2346.98,
    pricePln: 9826.68,
    availability: "available",
    saleNote: null,
    themes: ["figurative", "surrealism"],
    condition: "very-good",
    description:
      "Ten obraz to odrobina „Saturna pożerającego własne dzieci” Francisco Goi, być może to również odrobina mitu o Ikarze... Jest tam osamotnienie i przejmująca desperacja. W miejscu, z którego już nie ma powrotu, pośród rozkładu i kurzu, pustkę przerywa obserwator. Postać została przyłapana w akcie desperacji i zostanie oceniona.\nThis painting carries a touch of Francisco Goya’s Saturn Devouring His Son, and perhaps also an echo of the myth of Icarus… There is loneliness and overwhelming desperation. In a place from which there is no return, amid decay and dust, the emptiness is interrupted by an observer. The figure has been caught in an act of desperation and will be judged.",
    image: "/images/artworks/19184707.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19184707/eating-wings-to-keep-me-tamed",
    artfinderUrl: "https://www.artfinder.com/product/eating-wings-to-keep-me-tamed/",
  },
  {
    id: "19184515",
    slug: "czekajac-na-koniec",
    title: "Czekając na koniec - oblicze obojętności",
    year: 2017,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: 100,
    widthCm: 70,
    priceUsd: 2059.02,
    pricePln: 8621.04,
    availability: "available",
    saleNote: null,
    themes: [],
    condition: null,
    description: null,
    image: "/images/artworks/19184515.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19184515/czekajac-na-koniec-oblicze-obojetnosci",
    artfinderUrl: "https://www.artfinder.com/product/czekajac-na-koniec-oblicze-obojetnosci/",
  },
  {
    id: "19184467",
    slug: "neurokrople",
    title: "Neurokrople",
    year: 2014,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 15.8,
    widthIn: 15.8,
    heightCm: 40,
    widthCm: 40,
    priceUsd: 508.91,
    pricePln: 2130.78,
    availability: "available",
    saleNote: null,
    themes: [],
    condition: null,
    description: null,
    image: "/images/artworks/19184467.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19184467/neurokrople",
    artfinderUrl: "https://www.artfinder.com/product/neurokrople/",
  },
  {
    id: "19184395",
    slug: "pan-i-wladca-czerwonej-sceny",
    title: "Pan i władca czerwonej sceny (Still Life with the Cat)",
    year: 2015,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: 100,
    widthCm: 70,
    priceUsd: 1097.72,
    pricePln: 4596.12,
    availability: "available",
    saleNote: null,
    themes: ["classicism", "still-life"],
    condition: "very-good",
    description:
      "Obraz Weroniki Ambrożkiewicz-Mosler przedstawia intrygującą martwą naturę, gdzie centralną postacią jest rudy kot, wylegujący się na bogato udrapowanym czerwonym materiale. Zwierzę spogląda bezpośrednio na widza, z łapą pod brodą, nadając scenie osobliwy, niemal ludzki wyraz. Wokół niego rozrzucone są elementy luksusu i nieładu: sznur pereł, butelki wina, błyszczący kryształ oraz rozsypane owoce i potłuczone szkło, z plamami czerwonej cieczy. Kompozycja, z dominującą czerwienią i błękitnym tłem, ukazuje scenę pełną kontrastów, gdzie spokój zwierzęcia zderza się z rozgardiaszem otoczenia.",
    image: "/images/artworks/19184395.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19184395/pan-i-wladca-czerwonej-sceny-still-life-with-the-cat",
    artfinderUrl: "https://www.artfinder.com/product/still-life-with-the-cat/",
  },
  {
    id: "19184155",
    slug: "dama-z-rudym-towarzyszem",
    title: "Dama z rudym towarzyszem (Lady with Chillout)",
    year: 2015,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 27.6,
    widthIn: 19.7,
    heightCm: 70,
    widthCm: 50,
    priceUsd: 2258.06,
    pricePln: 9454.38,
    availability: "available",
    saleNote: null,
    themes: ["classicism"],
    condition: "very-good",
    description:
      "Obraz mocno inspirowany znanym dziełem Leonarda Da Vinci co widać w ogólnym zarysie i ułożeniu postaci oraz w elementach garderoby. Nie próbowałam kopiować oryginału, chciałam zaprezentować mój własny warsztat i moją własną wizję tego obrazu. Odeszłam od symboliki „Damy z Gronostajem” i przedstawiłam tu mojego ukochanego pupila o imieniu Chillout. Pierwotna nazwa tego obrazu to „Dama z Chilloutem”.\n\nThe painting is strongly inspired by Leonardo da Vinci’s famous work, which can be seen in the general outline and posture of the figure as well as in elements of the attire. I did not attempt to copy the original; instead, I wanted to present my own skill and my own vision of the piece. I moved away from the symbolism of “Lady with an Ermine” and chose to depict my beloved pet named Chillout. The original title of this painting was “Lady with Chillout.”",
    image: "/images/artworks/19184155.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19184155/dama-z-rudym-towarzyszem-lady-with-chillout",
    artfinderUrl: "https://www.artfinder.com/product/dama-z-rudym-towarzyszem-lady-with-chillout/",
  },
  {
    id: "19292272",
    slug: "dissertation-3",
    title: "Dissertation 3 (Still Life with Libra and Glass)",
    year: 2007,
    medium: "Oil on Cardboard",
    technique: "oil-cardboard",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "inquiry",
    saleNote: "collection",
    themes: ["classicism", "still-life"],
    condition: "wear",
    description:
      "Jest to praca dyplomowa (jeden z czterech obrazów inspirowanych tekstami lirycznymi).\nZe względu na stan techniczny (tektura, uszkodzone rogi) pracę pozostawiam we własnych zbiorach lub na specjalne życzenie.\nThis is a diploma work (one of four paintings inspired by lyrical texts).\nDue to its technical condition (cardboard support, damaged corners), I keep the work in my private collection or make it available only upon special request.",
    image: "/images/artworks/19292272.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19292272/dissertation-3-still-life-with-libra-and-glass",
  },
  {
    id: "19276825",
    slug: "dissertation-2",
    title: "Dissertation 2 (figure in deformation)",
    year: 2007,
    medium: "Oil / Charcoal on Cardboard",
    technique: "oil-charcoal-cardboard",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "inquiry",
    saleNote: "collection",
    themes: ["surrealism"],
    condition: "wear",
    description:
      "Jest to praca dyplomowa (jeden z czterech obrazów inspirowanych tekstami lirycznymi) wykonana techniką laserunku na węglu, z wykorzystaniem podstawowych kolorów (również bez czarnej farby).\nZe względu na stan techniczny (tektura, uszkodzone rogi) pracę pozostawiam we własnych zbiorach lub na specjalne życzenie.\n„Dźwigasz mię! — Ktoś ty? Strzeż się, sam spadniesz w te doły!\nPodaje rękę — Lećmy! — W górę jak ptak lecę —\nMile oddycham wonią, — promieniami świecę.\nKtóż mi dał rękę? Dobrzy ludzie i anioły!\nSkądże litość, wam do mnie schodzić do tych dołów?\nLudzie? — Ludźmi gardziłem, nie znałem aniołów!”\n„Dziady” część III, Adam Mickiewicz (scena III, Konrad)\n\nThis is a diploma work (one of four paintings inspired by lyrical texts) executed in the technique of glazing over charcoal, using only primary colors (and, as with the colorists of the past, without black paint).\nDue to its technical condition (cardboard support, damaged corners), I keep the work in my private collection or make it available only upon special request.",
    image: "/images/artworks/19276825.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19276825/dissertation-2-figure-in-deformation",
  },
  {
    id: "19264615",
    slug: "martwa-natura-z-maszyna-do-szycia",
    title: "Martwa Natura z Maszyną do Szycia / Still Life with a Sewing",
    year: 2005,
    medium: "Oil on Cardboard",
    technique: "oil-cardboard",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "inquiry",
    saleNote: "not-for-sale",
    themes: ["impressionism", "still-life"],
    condition: "wear",
    description:
      "Klasyczna, akademicka martwa natura przedstawiająca studium koloru na prostych przedmiotach codziennego użytku z dawnych lat. Wykorzystując podstawowe kolory stworzono poezję barw i faktur, gdzie z pozornie białych tkanin wydobyto bogactwo różnobarwnego pastelowego światła i cienia. Obraz malowany szerokimi pociągnięciami jest dopracowany i szczegółowy. Nawet tło nie jest tu monotonne. Mimo, iż przedstawione przedmioty są podniszczone i stare to całość ma lekko bajkowy charakter jak metafora pięknych wspomnień.\n\nObraz jest malowany na tekturze i ma lekko zniszczone rogi, w dodatku jest dwustronny (z drugiej strony jest akt damski), dla tego widnieje jako nie na sprzedaż. Zainteresowanych pasjonatów proszę o kontakt.",
    image: "/images/artworks/19264615.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19264615/martwa-natura-z-maszyna-do-szycia-still-life-with-a-sewing",
  },
  {
    id: "19261519",
    slug: "dissertation-1",
    title: "Dissertation 1 (figure)",
    year: 2007,
    medium: "Oil on Cardboard",
    technique: "oil-cardboard",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "inquiry",
    saleNote: "collection",
    themes: ["surrealism"],
    condition: "wear",
    description:
      "Jest to praca dyplomowa (jeden z czterech obrazów inspirowanych tekstami lirycznymi) wykonana techniką laserunku, z wykorzystaniem podstawowych kolorów (również bez czarnej farby).\nZe względu na stan techniczny (tektura, podniszczone rogi) pracę pozostawiam we własnych zbiorach lub na specjalne życzenie.\nTemat obrazu jest za równo patriotyczny jak i pełen krytyki oraz żalu. Opowiada o tym, że ideały przegrywają z ludzką naturą. Postać stoi w roztarganym odzieniu ze zwieszona głową i patrzy na swoje spracowane dłonie, z których zwisają strzępy tkaniny. To nie jest czysty, lśniący anioł o delikatnych dłoniach, to zmęczone i poniewierane, tracące nadzieję serce.\n\"... ksiądz pokropił i poświęcił,\ngrabarze gruz przywalili;\nepigonów, co zostało,\nna stypie się weselili\nwesołością, co przeklina;\nw pijaństwie duszę zabili\na nie mogli zabić serca.\nZostało serce co woła,\nspłakane u bram kościoła,\nskrwawione u wrót świątyni\ni jeszcze w męce okrutnej,\nw czułej litości rozrzutnej\nsamo siebie wini\"\n\"Wesele\" Stanisław Wyspiański - Akt II scena 7 (rozmowa dziennikarza ze stańczykiem)",
    image: "/images/artworks/19261519.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19261519/dissertation-1-figure",
  },
  {
    id: "19260439",
    slug: "shy-nude",
    title: "Shy Nude",
    year: 2009,
    medium: "Oil on Cardboard",
    technique: "oil-cardboard",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "inquiry",
    saleNote: "not-for-sale",
    themes: ["figurative", "nude"],
    condition: "wear",
    description:
      "Obraz jest malowany na tekturze i ma lekko zniszczone rogi, w dodatku jest dwustronny (z drugiej strony jest martwa natura), dla tego widnieje jako nie na sprzedaż. Zainteresowanych pasjonatów proszę o kontakt.",
    image: "/images/artworks/19260439.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19260439/shy-nude",
  },
  {
    id: "19246675",
    slug: "still-light",
    title: "Still Light",
    year: 2018,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 25.6,
    widthIn: 19.7,
    heightCm: 65,
    widthCm: 50,
    priceUsd: null,
    pricePln: null,
    availability: "sold",
    saleNote: null,
    themes: ["hyperrealism", "still-life"],
    condition: null,
    description:
      "“Still Light” captures a quiet dialogue between porcelain and glass, arranged in a luminous still life. Reflections ripple across the polished surface, transforming everyday objects into a play of color, shadow, and gleam. The composition balances fragility with solidity, intimacy with brilliance, as if time itself had paused within the glow. The composition is a subtle chaos of objects, enriched by the play of gloss and reflections. Vivid colors — blue, yellow, and red — infuse the scene with drama and depth, transforming the still life into a vibrant interplay of light and form. The artist works primarily with basic pigments and, following the tradition of the old colorists, avoids the use of black paint.",
    image: "/images/artworks/19246675.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19246675/still-light",
  },
  {
    id: "19233283",
    slug: "orgasm-through-his-eyes",
    title: "Orgasm Through His Eyes",
    year: 2014,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 27.6,
    widthIn: 19.7,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "sold",
    saleNote: null,
    themes: [],
    condition: null,
    description:
      "Obraz Weroniki Ambrożkiewicz-Mosler ukazuje dynamiczną, bezpostaciową figurę kobiecą, skąpaną w intensywnych, ognistych barwach czerwieni, pomarańczy i żółci. Postać, ukazana w klęczącej pozie, zdaje się emanować energią, która rozchodzi się w ekspresyjnych pociągnięciach pędzla. Kontrastuje z nią chłodne tło w odcieniach błękitu i zieleni, szczególnie w dolnej części, gdzie forma przypomina wzburzoną wodę. Widoczne, swobodne pociągnięcia pędzla nadają kompozycji żywiołowości i głębi, tworząc wizualny pęd.",
    image: "/images/artworks/19233283.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19233283/orgasm-through-his-eyes",
  },
  {
    id: "19230091",
    slug: "plaszcz-sie-powiesil",
    title: "Płaszcz się powiesił / The coat hung itself",
    year: 2016,
    medium: "Oil on Linen Canvas",
    technique: "oil-linen",
    heightIn: 39.4,
    widthIn: 27.6,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "inquiry",
    saleNote: null,
    themes: ["symbolism"],
    condition: "wear",
    description:
      "Obraz przedstawia ciemnoczerwony płaszcz, zawieszony na metalowym drążku, który przecina jasną przestrzeń. Po prawej stronie kompozycji dominuje głęboka czerń, tworząc dramatyczny kontrast. Na podłodze, w prawym dolnym rogu, leży przewrócone, jasne drewniane krzesło. Kompozycja, z jej ostrymi podziałami światła i cienia oraz symbolicznymi elementami, buduje nastrój tajemniczości i refleksji. Dzieło Weroniki Ambrożkiewicz-Mosler operuje minimalizmem formy, by podkreślić wizualną narrację.",
    image: "/images/artworks/19230091.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19230091/plaszcz-sie-powiesil-the-coat-hung-itself",
  },
  {
    id: "19226092",
    slug: "tree-in-a-rapeseed-field",
    title: "Tree in a Rapeseed Field",
    year: 2009,
    medium: "Oil on Wood",
    technique: "oil-wood",
    heightIn: 27.6,
    widthIn: 35.4,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "sold",
    saleNote: null,
    themes: ["impressionism", "landscape"],
    condition: "very-good",
    description:
      "A vibrant field of yellow stretches endlessly, kissed by the warmth of the sun. At its heart stands an old tree, its branches unfolding like whispers of time, offering shade and serenity. The golden sea of rapeseed blossoms meets the soft greens of nature, creating a harmony of light and life—a quiet celebration of summer’s abundance.\nW trakcie długiej podróży samochodem staliśmy w korku na autostradzie, po obu stronach rozciągały się pola rzepaku, skąpane w upalnym słońcu. Zachwyciła mnie gra cieni na pniu tego pięknego, majestatycznego drzewa, które górowało w tym miejscu nad okolicą. Delikatny wietrzyk nieznacznie kołysał liśćmi, do tego dźwięk i zapach lata unosiły się w powietrzu...",
    image: "/images/artworks/19226092.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19226092/tree-in-a-rapeseed-field",
  },
  {
    id: "19221505",
    slug: "sparrow",
    title: "Sparrow",
    year: 2016,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 7.1,
    widthIn: 9.5,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "sold",
    saleNote: null,
    themes: ["nature"],
    condition: "perfect",
    description:
      "Obraz Weroniki Ambrożkiewicz-Mosler przedstawia wróbla, który spoczywa na sękatej gałęzi. Ptak, z brązowo-szarym upierzeniem i delikatnie zaznaczonymi detalami piór, spogląda w lewo, emanując spokojem. Gałąź, o chropowatej fakturze, stanowi solidną podstawę dla jego drobnej sylwetki. Tło, rozmyte w odcieniach błękitu i zieleni, kontrastuje z ciepłymi, pomarańczowo-czerwonymi akcentami liści w prawym górnym rogu. Kompozycja charakteryzuje się subtelną paletą barw i precyzją w oddaniu natury.",
    image: "/images/artworks/19221505.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19221505/sparrow",
  },
  {
    id: "19199338",
    slug: "little-red-riding-hood",
    title: "Little Red Riding Hood",
    year: 2015,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 23.6,
    widthIn: 15.8,
    heightCm: 60,
    widthCm: 40,
    priceUsd: null,
    pricePln: null,
    availability: "sold",
    saleNote: null,
    themes: ["impressionism", "surrealism"],
    condition: "perfect",
    description:
      "This original oil painting combines elements of realism with an impressionistic approach to light and atmosphere. Soft, blended brushwork creates a dreamlike, mist-filled forest scene, while dramatic contrasts between warm, radiant beams and deep shadows evoke a strong emotional presence. The composition draws inspiration from the fairy tale of Little Red Riding Hood, reimagined with a dark, fantastical twist, where the figure in the crimson cloak is not a victim but leading a wolf shaped shadow with glowing eyes.",
    image: "/images/artworks/19199338.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19199338/little-red-riding-hood",
  },
  {
    id: "19184365",
    slug: "king-spaniel-dexter",
    title: "King Spaniel Dexter",
    year: 2015,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 27.6,
    widthIn: 19.7,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "sold",
    saleNote: null,
    themes: [],
    condition: null,
    description:
      "Obraz przedstawia majestatycznego psa rasy Cavalier King Charles Spaniel, ubranego w królewskie szaty. Zwierzę nosi bogato zdobioną złotą koronę z klejnotami, a jego ramiona okrywa czerwony płaszcz z białym futrem i cętkami gronostajowymi. W tle rozpościerają się delikatne, różowo-pomarańczowe obłoki, a wokół głowy psa unoszą się małe aniołki, podtrzymujące koronę i berło. Spojrzenie psa jest bezpośrednie i pełne wyrazu, co nadaje kompozycji uroczysty, a zarazem nieco fantazyjny charakter.",
    image: "/images/artworks/19184365.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19184365/king-spaniel-dexter",
  },
  {
    id: "19184341",
    slug: "milosc-na-brzegu-wiecznosci",
    title: "Miłość na brzegu wieczności",
    year: 2017,
    medium: "Oil on Canvas",
    technique: "oil-canvas",
    heightIn: 27.6,
    widthIn: 39.4,
    heightCm: null,
    widthCm: null,
    priceUsd: null,
    pricePln: null,
    availability: "sold",
    saleNote: null,
    themes: [],
    condition: null,
    description:
      "Dzieło ukazuje parę młodą w czułym pocałunku, uchwyconą na tle rozległej, piaszczystej plaży i turkusowego morza. Panna młoda, odziana w białą suknię i delikatny welon, trzyma w dłoni bukiet kremowych i różowych róż. Pan młody prezentuje się w klasycznym smokingu. W górnej części obrazu, na błękitnym niebie, z obłoków wyłania się fantastyczna, architektoniczna wizja – struktura przypominająca eteryczny zamek z licznymi arkadami. Scena łączy realistyczne portrety z elementami marzycielskiego pejzażu, tworząc kompozycję pełną romantyzmu.",
    image: "/images/artworks/19184341.jpg",
    sourceUrl:
      "https://www.artmajeur.com/weronika-ambrozkiewicz-mosler/en/artworks/19184341/milosc-na-brzegu-wiecznosci",
  },
];

export function getArtwork(slug) {
  return artworks.find((work) => work.slug === slug) ?? null;
}

export function artworkBySlugList(slugs) {
  return slugs.map((slug) => getArtwork(slug)).filter(Boolean);
}

const AVAILABILITY_ORDER = { available: 0, inquiry: 1, sold: 2 };

export function sortArtworks(list) {
  return [...list].sort((a, b) => {
    const byStatus =
      AVAILABILITY_ORDER[a.availability] - AVAILABILITY_ORDER[b.availability];
    if (byStatus !== 0) return byStatus;
    return artworks.indexOf(a) - artworks.indexOf(b);
  });
}

export function formatPrice(usd, lang) {
  if (usd == null) return null;
  const negative = usd < 0;
  const [whole, frac] = Math.abs(usd).toFixed(2).split(".");
  const grouped = new Intl.NumberFormat(lang === "pl" ? "pl-PL" : "en-US", {
    useGrouping: "always",
    maximumFractionDigits: 0,
  }).format(Number(whole));
  const separator = lang === "pl" ? "," : ".";
  return `${negative ? "-" : ""}${grouped}${separator}${frac} USD`;
}

export function formatDimensions(work, lang) {
  const locale = lang === "pl" ? "pl-PL" : "en-US";
  const num = (value) =>
    new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(value);
  const inches = `${num(work.heightIn)} × ${num(work.widthIn)} in`;
  if (work.heightCm == null || work.widthCm == null) return inches;
  return `${num(work.heightCm)} × ${num(work.widthCm)} cm (${inches})`;
}

export const techniqueKeys = [
  "oil-linen",
  "oil-canvas",
  "oil-cardboard",
  "oil-acrylic-cardboard",
  "oil-charcoal-cardboard",
  "oil-wood",
];

export const themeKeys = [
  "still-life",
  "portrait",
  "landscape",
  "nature",
  "surrealism",
  "nude",
  "symbolism",
  "everyday",
  "impressionism",
  "expressionism",
  "humor",
  "classicism",
  "hyperrealism",
  "figurative",
  "outsider",
];
