// Trip data for the Japan and South Korea 2027 site.
// Public repo: no confirmation numbers, traveler names, prices paid or card details.

window.TRIP = { title: "Japan & South Korea 2027", start: "2027-04-12", end: "2027-04-27" };

window.CATS = {
  food:   { label: "Food" },
  cafe:   { label: "Cafés and sweets" },
  shop:   { label: "Shopping" },
  sight:  { label: "Sights" },
  spa:    { label: "Baths and spas" },
  travel: { label: "Travel" },
  stay:   { label: "Stays" }
};

window.DAYS = [
  {
    n: 1, date: "2027-04-12", title: "Leave Toronto", where: "Toronto → Tokyo", cats: ["travel"], lat: 43.6777, lng: -79.6248, noMap: true,
    plan: [
      { t: "Before", what: "Pack three nights of essentials in carry-ons", note: "The large suitcases go straight from Haneda to Kanazawa" },
      { t: "Flight", what: "Air Canada AC1, Toronto (YYZ) to Tokyo Haneda (HND)", note: "Nonstop, overnight" }
    ],
    tips: [{ kind: "note", text: "Keep the Visit Japan Web QR codes as screenshots, along with passports, in a carry-on." }]
  },
  {
    n: 2, date: "2027-04-13", title: "Arrive in Tokyo", where: "Haneda → Ueno", cats: ["travel", "shop", "food"], lat: 35.7118, lng: 139.7782, stay: "ueno",
    plan: [
      { t: "Arrival", what: "Land at Haneda, Terminal 3" },
      { t: "Arrival", what: "Send 2 large suitcases to Kanazawa", note: "Yamato / JAL ABC counter. Delivery date Apr 16, to The Hotel Sanraku Kanazawa" },
      { t: "Next", what: "Train to Ueno", note: "Keikyu Line or Tokyo Monorail, then JR Yamanote Line" },
      { t: "Next", what: "Check in at Mitsui Garden Hotel Ueno" },
      { t: "Evening", what: "Stroll Ameyoko shopping street, then dinner nearby" }
    ],
    eats: ["Sushi Bar Fuji Ueno", "Monja Moheji Ueno"]
  },
  {
    n: 3, date: "2027-04-14", title: "Easy day in Ueno", where: "Tokyo (Ueno)", cats: ["shop", "food"], lat: 35.7118, lng: 139.7782, stay: "ueno",
    plan: [
      { t: "Morning", what: "Sleep in and recover from jet lag", note: "No sightseeing planned" },
      { t: "Afternoon", what: "Casual shopping around Ueno Station", note: "Atre Ueno, Ueno Marui, Matsuzakaya Ueno, Takeya Okachimachi" },
      { t: "Any time", what: "Hotel coin laundry", note: "Floors 3, 8 and 13", optional: true },
      { t: "Evening", what: "Dinner at Kurofunetei or an izakaya under the tracks" },
      { t: "Evening", what: "In-room massage", note: "Available 4:00 PM–2:00 AM", optional: true },
      { t: "Evening", what: "Withdraw ¥15,000–20,000 in cash", note: "For the Kusatsu bus, yatai stalls, market breakfast and laundry" }
    ],
    eats: ["Kurofunetei"]
  },
  {
    n: 4, date: "2027-04-15", title: "To Kusatsu Onsen", where: "Tokyo → Kusatsu Onsen", cats: ["travel", "spa"], lat: 36.6229, lng: 138.5967, stay: "tokinoniwa",
    plan: [
      { t: "~10:00", what: "Limited Express Kusatsu-Shima from Ueno", note: "Arrives Naganohara-Kusatsuguchi ~12:25 PM. About ¥6,260 per person including the bus" },
      { t: "~12:35", what: "JR bus to Kusatsu Onsen", note: "Then the ryokan shuttle to Tokinoniwa" },
      { t: "Afternoon", what: "Check in, then the free shuttle to Yubatake" },
      { t: "Afternoon", what: "Yumomi show at Netsunoyu" },
      { t: "~5:30 PM", what: "Steamed dumplings at the ryokan, then kaiseki dinner", note: "Dinner is included" },
      { t: "Evening", what: "Private open-air bath" },
      { t: "10:00 PM", what: "Free late-night soba ramen", note: "Until 11:00 PM" }
    ]
  },
  {
    n: 5, date: "2027-04-16", title: "To Kanazawa and the samurai district", where: "Kusatsu → Kanazawa", cats: ["travel", "sight", "food"], lat: 36.5716, lng: 136.6590, stay: "sanraku",
    plan: [
      { t: "9:50 AM", what: "Kusakaru Kotsu bus to Karuizawa, arrive 11:15", note: "Stop 7. ¥2,240 per person, bring cash" },
      { t: "11:37 AM", what: "Hakutaka 559 to Kanazawa, arrive 1:36 PM", note: "¥11,560 per person, reserved" },
      { t: "~2:00 PM", what: "Check in at Hotel Sanraku and collect the suitcases" },
      { t: "3:30 PM", what: "Nagamachi samurai district and Nomura House", note: "About 15 min walk. Listed entry ¥550" },
      { t: "Evening", what: "Dinner", note: "Reserve through the hotel concierge" }
    ],
    tips: [{ kind: "note", text: "Backup: 10:50 AM bus, arrive 12:08 PM, then Hakutaka 639 at 1:38 PM, arrive 3:36 PM. The ryokan's free 11:00 AM shuttle to Karuizawa also works for the later train; reserve it 3 days ahead." }],
    eats: ["Itaru Honten", "Kourin Sushi", "Noboruya"]
  },
  {
    n: 6, date: "2027-04-17", title: "Kanazawa highlights", where: "Kanazawa", cats: ["sight", "cafe", "food"], lat: 36.5716, lng: 136.6590, stay: "sanraku",
    plan: [
      { t: "8:30 AM", what: "Kenroku-en Garden", note: "Listed entry ¥320" },
      { t: "9:00 AM", what: "Book the Swimming Pool underground slot online", note: "21st Century Museum. Same-day booking opens at 9:00 AM Japan time" },
      { t: "Morning", what: "Matcha at Gyokusen-an and a walk through Kanazawa Castle Park", note: "Matcha listed at ¥800" },
      { t: "11:30 AM", what: "Lunch at Aenokoto", note: "Nodoguro bowl. Reserve ahead" },
      { t: "After lunch", what: "21st Century Museum of Contemporary Art" },
      { t: "3:00 PM", what: "Higashi Chaya District and gold-leaf sweets at Sabo Yanagi-an", note: "Shima Geisha House (¥500), Hakuichi and Kaikaro are optional" },
      { t: "Late pm", what: "Foot bath and massage at Iyora", note: "12 min walk from the hotel", optional: true },
      { t: "Evening", what: "Fill in and pay the Yamato forms at the front desk", note: "For tomorrow's suitcase shipment to Fukuoka" },
      { t: "Evening", what: "Dinner" }
    ],
    tips: [{ kind: "must", text: "Finish the luggage forms tonight. Tomorrow's bus leaves early." }],
    eats: ["Aenokoto", "Miyuki", "Mori Mori Sushi Omicho", "Kanazawa Dining Kizahashi"]
  },
  {
    n: 7, date: "2027-04-18", title: "Shirakawa-go", where: "Kanazawa ↔ Shirakawa-go", cats: ["sight", "travel", "spa"], lat: 36.2620, lng: 136.9069, stay: "sanraku",
    plan: [
      { t: "By 7:30 AM", what: "Drop 2 large suitcases at the front desk", note: "Going to Hotel Monterey Fukuoka for Apr 20" },
      { t: "8:10 AM", what: "Highway bus to Shirakawa-go", note: "Kanazawa Station West Exit, stop 4. About 75 min, ~¥2,900 each way. Later option: 8:40 AM" },
      { t: "Morning", what: "Suspension bridge, Wada House and Shiroyama viewpoint", note: "Wada House listed at ¥400" },
      { t: "1:50 PM", what: "Bus back to Kanazawa, arrive 3:05 PM", note: "Later option: 3:10 PM, arrive 4:35 PM" },
      { t: "Afternoon", what: "Shopping in Korinbo, or reflexology at Raffine Plus", note: "Skip if taking the later bus", optional: true },
      { t: "Evening", what: "Casual dinner, then pack overnight bags for Kobe" }
    ],
    tips: [{ kind: "note", text: "Mornings in Shirakawa-go can be 5–10°C. Bring the warm layer." }]
  },
  {
    n: 8, date: "2027-04-19", title: "To Kobe", where: "Kanazawa → Kobe", cats: ["travel", "sight", "food"], lat: 34.6837, lng: 135.1880, stay: "okura",
    plan: [
      { t: "Morning", what: "Hotel breakfast, or early kaisendon at Omicho Market", note: "Iki-iki Tei, ~¥2,000, cash only. Finish by 9:15 AM" },
      { t: "9:55 AM", what: "Tsurugi 15 to Tsuruga, arrive 10:36" },
      { t: "10:44 AM", what: "Thunderbird 16 to Shin-Osaka, arrive 12:02 PM", note: "8 minutes to change trains at Tsuruga" },
      { t: "12:08 PM", what: "JR Special Rapid to Sannomiya", note: "Or 12:23 PM. Arrive ~12:37–12:52 PM, ¥580 by IC card" },
      { t: "Next", what: "Free shuttle to Hotel Okura Kobe", note: "From MINT KOBE 1F, every 20 minutes" },
      { t: "Afternoon", what: "Meriken Park and Kobe Port Tower" },
      { t: "Afternoon", what: "Harborland umie shopping", optional: true },
      { t: "Late pm", what: "Sauna and bath at the hotel", note: "¥990 with free One Harmony membership" },
      { t: "Evening", what: "Kobe beef dinner", note: "Reserve in late March" }
    ],
    tips: [{ kind: "note", text: "Backup: Tsurugi 17 (10:05–11:01 AM), Thunderbird 18 (11:14 AM–12:32 PM), then the Special Rapid, arriving ~1:07–1:22 PM." }],
    eats: ["Teppanyaki Sazanka", "Kobe Beef Daichi", "Mouriya Honten"]
  },
  {
    n: 9, date: "2027-04-20", title: "To Fukuoka", where: "Kobe → Fukuoka", cats: ["travel", "shop", "food"], lat: 33.5848, lng: 130.4047, stay: "monterey",
    plan: [
      { t: "~11:00 AM", what: "Taxi to Shin-Kobe Station", note: "15–20 min" },
      { t: "~11:25 AM", what: "Nozomi or Mizuho to Hakata", note: "Leaves 11:25–11:45 AM, arrives ~1:40–2:00 PM. ~¥15,500 per person" },
      { t: "~2:00 PM", what: "Nanakuma subway to Watanabe-dori", note: "~¥210" },
      { t: "3:00 PM", what: "Check in at Hotel Monterey and collect the suitcases" },
      { t: "3:30 PM", what: "Canal City Hakata", note: "Fountain shows, Uniqlo, Muji, drugstores" },
      { t: "6:30 PM", what: "Yatai food stalls along the Nakasu riverside", note: "~¥1,500–3,000 per person, cash" },
      { t: "8:30 PM", what: "Soak at the hotel's Trinite bath", note: "3F. Bring the room towels" }
    ],
    tips: [{ kind: "note", text: "The Seto Inland Sea is on the left going to Hakata: seat A is the sea-side window. D and E face inland. Much of the route is in tunnels." }],
    eats: ["Umeyama Teppei Shokudo", "Ichiran Main Shop", "Hakata Gion Tetsunabe"]
  },
  {
    n: 10, date: "2027-04-21", title: "Dazaifu and Tenjin", where: "Dazaifu, Fukuoka", cats: ["sight", "shop", "food"], lat: 33.5848, lng: 130.4047, stay: "monterey",
    plan: [
      { t: "9:30 AM", what: "Nishitetsu train from Tenjin to Dazaifu", note: "Change at Futsukaichi. 30–35 min, ~¥420 each way" },
      { t: "Morning", what: "Shrine approach and Dazaifu Tenmangu", note: "Try an umegae mochi, ~¥150" },
      { t: "Lunch", what: "Kasanoya or Ichiran Dazaifu Sando", note: "~¥1,200–2,200 per person" },
      { t: "2:30 PM", what: "Shopping in Tenjin", note: "Underground Shopping Center, plus Iwataya or Daimaru. Mitsukoshi, Solaria Plaza and PARCO are optional" },
      { t: "Late pm", what: "Massage at Ka Ra Da Factory or Momisugi Tenjin", optional: true },
      { t: "7:00 PM", what: "Motsunabe or mizutaki dinner", note: "Reserve Yamanaka through the concierge, ~¥3,500–5,000 per person" }
    ],
    tips: [{ kind: "note", text: "If it rains: Tenjin Underground Shopping Center and Fukuoka Art Museum." }],
    eats: ["Kasanoya", "Ichiran Dazaifu Sando", "Motsunabe Yamanaka Akasaka", "Rakutenchi Tenjin", "Hakata Mizutaki Hiro"]
  },
  {
    n: 11, date: "2027-04-22", title: "Daimyo and Hakata shopping", where: "Fukuoka", cats: ["shop", "cafe", "food"], lat: 33.5848, lng: 130.4047, stay: "monterey",
    plan: [
      { t: "10:30 AM", what: "Stroll Daimyo, with coffee at REC COFFEE Tenjin", note: "Boutique and vintage shopping optional" },
      { t: "1:00 PM", what: "Ramen or tempura lunch", note: "Shin-Shin and Tempura Hirao are near Daimyo. Hakata Issou is near Hakata Station" },
      { t: "2:30 PM", what: "Edible souvenirs at Hakata Station", note: "Maing and Hakata Hankyu: Menbei crackers, Hakata Torimon, Amaou sweets. Amu Plaza and KITTE optional" },
      { t: "6:30 PM", what: "Farewell dinner at JR Hakata City, or eel near the hotel" },
      { t: "Evening", what: "Laundry and packing", note: "3F laundrette, ~¥400" }
    ],
    tips: [{ kind: "note", text: "Fuglen Fukuoka is near Hakata Station, not in Daimyo, so it fits better with the afternoon." }],
    eats: ["Shin-Shin Tenjin", "Tempura Hirao Daimyo", "Hakata Issou", "Hakata Uomaru", "Tetsunabe Gyoza", "Unagi no Naruse Watanabe-dori"]
  },
  {
    n: 12, date: "2027-04-23", title: "To Seoul", where: "Fukuoka → Seoul", cats: ["travel", "shop", "food"], lat: 37.5675, lng: 126.9944, stay: "botanik",
    plan: [
      { t: "8:00 AM", what: "Taxi to Fukuoka Airport International Terminal", note: "15–20 min" },
      { t: "Airport", what: "Tax-refund customs check, if you shopped tax-free in Japan", note: "Do this before security, with the goods and passport in hand" },
      { t: "10:35 AM", what: "Korean Air KE 788 to Incheon, arrive 12:00 PM" },
      { t: "1:00 PM", what: "Buy a T-money card and load it with won", note: "Convenience store at the airport, cash" },
      { t: "Next", what: "Airport Limousine Bus 6015 to Euljiro 4-ga / Hotel Kukdo", note: "75–90 min, KRW 17,000 per person. Then a 4–5 min walk" },
      { t: "3:00 PM", what: "Check in at Hotel the Botanik" },
      { t: "3:30 PM", what: "Myeongdong: Olive Young and Lotte Department Store", note: "Carry your passport for instant tax refunds. ALAND, emis and Mardi Mercredi optional" },
      { t: "6:30 PM", what: "Dinner and Myeongdong Night Market" },
      { t: "Evening", what: "Stroll along Cheonggyecheon Stream", optional: true }
    ],
    tips: [{ kind: "must", text: "Complete the Korea e-Arrival Card within 72 hours before arriving." }],
    eats: ["Myeongdong Kyoja", "Taecho Galbi Myeongdong"]
  },
  {
    n: 13, date: "2027-04-24", title: "Ikseon-dong, Insadong and Gwangjang", where: "Seoul", cats: ["sight", "food", "shop"], lat: 37.5675, lng: 126.9944, stay: "botanik",
    plan: [
      { t: "10:30 AM", what: "Ikseon-dong hanok alleys, Insadong and Ssamziegil", note: "About 15 min walk north. Crafts and tea" },
      { t: "Lunch", what: "Ikseon-dong Goeul or Osegyehyang", note: "KRW 12,000–18,000. Then Mil Toast or Jayeondo Salted Bread" },
      { t: "2:00 PM", what: "Gwangjang Market", note: "About 15 min walk east. Bindaetteok and kkwabaegi, KRW 5,000–12,000" },
      { t: "Afternoon", what: "Dongdaemun malls, or a massage in Myeongdong", note: "Hyundai City Outlets, Doota Mall, or Hwangjok Massage", optional: true },
      { t: "6:30 PM", what: "Dinner in Euljiro", note: "KRW 22,000–35,000 per person" }
    ],
    eats: ["Ikseon-dong Goeul", "Osegyehyang", "Sancheong Charcoal Garden Euljiro", "Eulji Doenjang", "Manseon Hof", "Refine The Botanik"]
  },
  {
    n: 14, date: "2027-04-25", title: "Seongsu", where: "Seoul", cats: ["shop", "cafe", "food"], lat: 37.5454, lng: 127.0536, stay: "botanik",
    plan: [
      { t: "10:30 AM", what: "Subway Line 2, Euljiro 3-ga to Seongsu", note: "~20 min, ~KRW 1,400" },
      { t: "Morning", what: "Walk Yeonmujang-gil and pick 2–3 shops", note: "Tamburins, Musinsa Standard, ADER Error. Point of View optional" },
      { t: "1:00 PM", what: "Lunch at Somunnan Gamjatang or Daerim Changgo" },
      { t: "2:30 PM", what: "Coffee at Cafe Onion or Nudake", note: "KRW 10,000–18,000" },
      { t: "Afternoon", what: "Matin Kim, Stand Oil or Kith Seoul", optional: true },
      { t: "6:30 PM", what: "Dinner near the hotel" },
      { t: "Evening", what: "Recovery package at Swanny Aesthetic", note: "10–12 min walk from the hotel", optional: true }
    ],
    tips: [{ kind: "note", text: "If it rains: COEX Starfield Mall." }],
    eats: ["Somunnan Seongsu Gamjatang", "Daerim Changgo Gallery Column", "Wangbijib Myeongdong", "Gogung Myeongdong"]
  },
  {
    n: 15, date: "2027-04-26", title: "Hongdae and souvenirs", where: "Seoul", cats: ["shop", "food"], lat: 37.5573, lng: 126.9238, stay: "botanik",
    plan: [
      { t: "10:30 AM", what: "Subway Line 2, Euljiro 3-ga to Hongik University", note: "~20 min" },
      { t: "Morning", what: "Hongdae Shopping Street and Yeonnam-dong", note: "Kakao Friends, LINE Friends and indie boutiques optional" },
      { t: "Lunch", what: "Yoogane Dakgalbi or Hongik Gejang" },
      { t: "3:00 PM", what: "Lotte Mart ZETTAPLEX at Seoul Station", note: "Snack souvenirs, instant tax refund and packing boxes" },
      { t: "6:30 PM", what: "Farewell samgyetang dinner", note: "KRW 18,000–22,000" },
      { t: "Evening", what: "Laundry and packing", note: "Washing machine and LG Styler are in the room" }
    ],
    eats: ["Yoogane Dakgalbi", "Hongik Gejang", "Myeongdong Samgyetang", "Myeongdong Jungang Hoegwan"]
  },
  {
    n: 16, date: "2027-04-27", title: "Fly home", where: "Seoul → Toronto", cats: ["travel"], lat: 37.4496, lng: 126.4521,
    plan: [
      { t: "Before", what: "Check the AC62 departure time and terminal", note: "Aim to reach Incheon at least 3.5 hours before the flight" },
      { t: "Leave", what: "Bus 6015 from Euljiro 4-ga / Hotel Kukdo, or a prebooked van", note: "Bus 70–85 min, KRW 17,000 per person. Van KRW 75,000–95,000" },
      { t: "Flight", what: "Air Canada AC62, Incheon to Toronto", note: "Nonstop. Lands the same calendar day" }
    ]
  }
];

window.STAYS = [
  {
    id: "ueno", name: "Mitsui Garden Hotel Ueno", area: "Tokyo (Ueno)", from: "2027-04-13", nights: 2, in: "From 3:00 PM", out: "By 11:00 AM", lang: "ja",
    addrLocal: "〒110-0015 東京都台東区東上野3丁目19-7", addrEn: "3-19-7 Higashi-Ueno, Taito-ku, Tokyo 110-0015", phone: "+81-3-3839-1131", lat: 35.71183, lng: 139.77821,
    notes: ["Hollywood Twin, breakfast included", "Coin laundry on 3F, 8F and 13F; microwaves on 4F, 9F and 14F", "24-hour luggage storage", "In-room massage 4:00 PM–2:00 AM", "Free cancellation before Apr 10"]
  },
  {
    id: "tokinoniwa", name: "Yuyado Tokinoniwa", area: "Kusatsu Onsen", from: "2027-04-15", nights: 1, in: "From 3:00 PM", out: "By 11:00 AM", lang: "ja",
    addrLocal: "〒377-1711 群馬県吾妻郡草津町草津白根464-214 湯宿 季の庭", addrEn: "464-214 Kusatsu Shirane, Kusatsu-machi, Agatsuma-gun, Gunma 377-1711", phone: "+81-279-89-9320", lat: 36.62254, lng: 138.58617,
    notes: ["Deluxe Twin with open-air bath; breakfast and dinner included", "23 baths, including free private ones", "Free ice pops and probiotic drinks after bathing", "Dumplings ~5:30 PM, late-night ramen 10:00–11:00 PM", "Free town shuttle to Yubatake", "Free 11:00 AM shuttle to Karuizawa Station, reserve ahead", "Free cancellation before Apr 8"]
  },
  {
    id: "sanraku", name: "The Hotel Sanraku Kanazawa", area: "Kanazawa", from: "2027-04-16", nights: 3, in: "From 3:00 PM", out: "By 11:00 AM", lang: "ja",
    addrLocal: "〒920-0902 石川県金沢市尾張町1-1-1", addrEn: "1-1-1 Owaricho, Kanazawa, Ishikawa 920-0902", phone: "+81-76-222-8077", lat: 36.57037, lng: 136.65878,
    notes: ["Superior Twin, breakfast included", "Suitcases from Haneda arrive here", "Yamato luggage forwarding at the front desk", "Lobby lounge and bar on 1F; Kanazawa Dining Kizahashi on site", "Free cancellation before Apr 14"]
  },
  {
    id: "okura", name: "Hotel Okura Kobe", area: "Kobe", from: "2027-04-19", nights: 1, in: "From 3:00 PM", out: "By 12:00 PM", lang: "ja",
    addrLocal: "〒650-8560 兵庫県神戸市中央区波止場町2-1", addrEn: "2-1 Hatoba-cho, Chuo-ku, Kobe, Hyogo 650-8560", phone: "+81-78-333-0111", lat: 34.68372, lng: 135.188,
    notes: ["Deluxe Twin on floors 28–33, breakfast included", "Free shuttle from Sannomiya (MINT KOBE 1F) every 20 minutes", "One Harmony members (free) get 50% off the sauna, bath, pool and gym", "No visible tattoos in the public bath", "Check the free cancellation cutoff"]
  },
  {
    id: "monterey", name: "Hotel Monterey Fukuoka", area: "Fukuoka", from: "2027-04-20", nights: 3, in: "From 3:00 PM", out: "By 11:00 AM", lang: "ja",
    addrLocal: "〒810-0004 福岡県福岡市中央区渡辺通3-4-13", addrEn: "3-4-13 Watanabe-dori, Chuo-ku, Fukuoka 810-0004", phone: "+81-92-734-7111", lat: 33.58482, lng: 130.4047,
    notes: ["Superior Deluxe, breakfast included", "Suitcases from Kanazawa arrive here", "Trinite public bath and sauna on 3F, 3:00 PM–12:00 AM and 6:00–11:00 AM. Bring room towels; no visible tattoos", "Confirm the bath is free with this booking; some listings show a fee", "Washer-dryers on 3F, ~¥400 a load", "Free cancellation before Apr 17"]
  },
  {
    id: "botanik", name: "Hotel the Botanik Sewoon Myeongdong", area: "Seoul (Euljiro)", from: "2027-04-23", nights: 4, in: "From 3:00 PM", out: "By 12:00 PM", lang: "ko", naver: "호텔 더 보타닉 세운 명동",
    addrLocal: "서울특별시 중구 을지로19길 23-1 호텔 더 보타닉 세운 명동", addrEn: "23-1 Eulji-ro 19-gil, Jung-gu, Seoul 04544", phone: "+82-2-6926-1500", lat: 37.56754, lng: 126.99435,
    notes: ["Premier Deluxe Twin, breakfast included", "Washing machine and LG Styler in the room", "24-hour gym, rooftop garden, shared lounge", "Convenience store in the building", "Free cancellation before Apr 20"]
  }
];

// Checklist in date order. "by" drives sorting and the overdue flag.
window.BOOKINGS = [
  { id: "passport", by: "2027-02-28", when: "Jan–Feb", what: "Check passports and the 2027 Korea K-ETA rules" },
  { id: "oneharmony", by: "2027-02-28", when: "Jan–Feb", what: "Join Okura One Harmony and ask for a harbour-facing room", how: "Free membership. 50% off the sauna, bath and pool" },
  { id: "kusatsu-train", by: "2027-03-14", when: "Mar 14, 9:00 PM EDT", what: "Apr 15 train: Kusatsu-Shima, Ueno → Naganohara-Kusatsuguchi", how: "JR-EAST", note: true },
  { id: "hakutaka", by: "2027-03-15", when: "Mar 15, 9:00 PM EDT", what: "Apr 16 train: Hakutaka 559, Karuizawa → Kanazawa", how: "JR-EAST. Seats D and E for Alps views", note: true },
  { id: "shirakawa", by: "2027-03-18", when: "Mar 18", what: "Apr 18 bus: Kanazawa ↔ Shirakawa-go", how: "Japan Bus Online. 8:10 AM out, 1:50 PM back", note: true },
  { id: "thunderbird", by: "2027-03-18", when: "Mar 18, 9:00 PM EDT", what: "Apr 19 trains: Tsurugi 15 and Thunderbird 16", how: "JR-WEST", note: true },
  { id: "nozomi", by: "2027-03-19", when: "Mar 19, 9:00 PM EDT", what: "Apr 20 train: Nozomi or Mizuho, Shin-Kobe → Hakata", how: "SmartEX. Seat A is the sea-side window. Check the ticketless IC setup", note: true },
  { id: "kanazawa-dinners", by: "2027-03-31", when: "2–4 weeks ahead", what: "Kanazawa tables: Itaru Honten, Kourin Sushi, Noboruya, Aenokoto", how: "Hotel concierge, Tabelog or TableCheck", note: true },
  { id: "kobe-beef", by: "2027-03-31", when: "Late March", what: "Kobe beef: Sazanka, Daichi or Mouriya", how: "Online or concierge", note: true },
  { id: "motsunabe", by: "2027-03-31", when: "Late March", what: "Fukuoka hot pot: Yamanaka or Hiro", how: "Concierge", note: true },
  { id: "spare-hotels", by: "2027-04-07", when: "Before the cutoffs", what: "Cancel the spare and overlapping hotel bookings", how: "Check each booking's free cancellation date" },
  { id: "vjw", by: "2027-04-11", when: "Apr 5–11", what: "Complete Visit Japan Web and save the QR codes" },
  { id: "phone-setup", by: "2027-04-11", when: "Apr 5–11", what: "Set up eSIMs, Suica or ICOCA, Naver Map and Papago" },
  { id: "shuttle", by: "2027-04-13", when: "By Apr 13", what: "Reserve the Tokinoniwa shuttle to Karuizawa", how: "Only if taking the later train on Apr 16" },
  { id: "pool", by: "2027-04-17", when: "Apr 17, 9:00 AM Japan time", what: "Swimming Pool underground slot, 21st Century Museum", how: "Online, same day", note: true },
  { id: "earrival", by: "2027-04-23", when: "Apr 20–23", what: "Complete the Korea e-Arrival Card", how: "Within 72 hours before arrival" }
];

window.PACKING = [
  { title: "Clothing and shoes", items: [
    ["p-tops", "5–6 breathable tops"], ["p-sweater", "2 light sweaters or cardigans"], ["p-down", "Packable down jacket or fleece", "For Kusatsu and Shirakawa-go"],
    ["p-rain", "Waterproof windbreaker or trench coat"], ["p-bottoms", "3–4 pants, jeans or midi skirts"], ["p-shoes", "2 pairs of broken-in walking shoes", "15,000–20,000 steps a day"],
    ["p-slip", "Easy slip-on shoes"], ["p-socks", "Clean socks without holes", "Shoes come off often"], ["p-sleep", "Minimal sleepwear", "Hotels in Japan provide pajamas or yukata"] ] },
  { title: "Bags", items: [
    ["p-suitcases", "2 large hard-shell suitcases", "Forwarded Haneda → Kanazawa → Fukuoka"], ["p-carry", "1 carry-on duffel or backpack each", "3 nights for Tokyo and Kusatsu, 1 night for Kobe"],
    ["p-fold", "Foldable duffel for shopping"], ["p-day", "Zippered crossbody or small daypack"] ] },
  { title: "Documents, health and money", items: [
    ["p-pass", "Passports", "Carry them every day"], ["p-meds", "Prescriptions in original labelled bottles, with a copy", "Avoid pseudoephedrine (Sudafed) and codeine; both are restricted"],
    ["p-coin", "Small coin purse"], ["p-cards", "2 credit cards without foreign fees"], ["p-debit", "Debit card for 7-Eleven ATMs"], ["p-ins", "Travel insurance details"] ] },
  { title: "Electronics", items: [
    ["p-adapt", "2–3 Type C/F adapters for Korea", "Canadian plugs fit in Japan but not in Korea"], ["p-power", "Power bank, 10,000 mAh or more", "Carry-on only"], ["p-esim", "eSIMs installed"] ] }
];

// Ground route, and the flight between the two countries.
window.ROUTE = [
  [35.54389, 139.76865], [35.71404, 139.77712], [36.54648, 138.64852], [36.62052, 138.59637], [36.34316, 138.6368], [36.57732, 136.64728],
  [35.64568, 136.07564], [34.73288, 135.49814], [34.69486, 135.19509], [34.70722, 135.19692], [33.59004, 130.4199], [33.58482, 130.44429]
];
window.SIDE_TRIPS = [[[36.57732, 136.64728], [36.26202, 136.90687]], [[33.58925, 130.39942], [33.51849, 130.53116]], [[37.46804, 126.43486], [37.56605, 126.99634]]];
window.FLIGHT = [[33.58482, 130.44429], [37.46804, 126.43486]];
