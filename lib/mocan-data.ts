export type GalleryCategory = "all" | "overview" | "living" | "nature";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "all">;
}

export interface ExtraServiceOption {
  id: "charcoal" | "firewood" | "speaker";
  name: string;
  unitPrice: number;
  unitLabel: string;
  maxQty: number;
  note?: string;
}

export interface CleaningTier {
  id: "none" | "standard" | "party";
  label: string;
  price: number;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Mộc An Hill",
  tagline: "Nghỉ dưỡng thiên nhiên - Tựa lưng vào núi - Tách biệt ồn ào",
  hostName: "Mr Tùng",
  phone: "0986683168",
  phoneFormatted: "0986 683 168",
  housekeeperName: "Cô Hoa",
  housekeeperPhone: "0358163689",
  housekeeperPhoneFormatted: "035 816 3689",
  zaloUrl: "https://zalo.me/0986683168",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Moc+An+Hill+Kim+Boi+Hoa+Binh",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=M%E1%BB%99c%20An%20Hill%2C%20Kim%20B%C3%B4i%2C%20H%C3%B2a%20B%C3%ACnh&t=&z=13&ie=UTF8&iwloc=&output=embed",
  area: "3.000m²",
  capacityText: "6 gia đình (12–20 người cả trẻ nhỏ)",
  minGuests: 1,
  maxGuests: 20,
  defaultGuests: 15,
  weekdayRate: 3_500_000,
  weekendRateMin: 4_500_000,
  weekendRateMax: 5_000_000,
  heroImage: "/images/z5729432922456_7838d8170941b84e6fe92dca009403c5.jpg",
  intro:
    "Mộc An Hill nằm giữa lưng chừng đồi, view trọn núi cả hùng vĩ, cùng không gian xanh rộng lớn bởi những cánh đồng lúa xanh ngát, thấp thoáng những ngọn đồi nhấp nhô cùng với cây cối bao trùm nơi núi rừng Tây Bắc. Lối thiết kế mang phong cách dân tộc Mường cổ truyền, kết hợp cùng thảm thực vật hoang sơ, với không khí thiên nhiên trong lành yên tĩnh.",
  earlyCheckinNote:
    "Miễn phí check-in sớm và check-out muộn nếu trước và sau ngày bạn nghỉ Mộc An không có đoàn lên nữa.",
} as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/z5729432922456_7838d8170941b84e6fe92dca009403c5.jpg",
    alt: "Toàn cảnh Mộc An Hill giữa lưng chừng đồi",
    caption: "Không gian lưng chừng đồi, tách biệt ồn ào",
    category: "overview",
  },
  {
    id: "g2",
    src: "/images/FB_IMG_1754842629246.jpg",
    alt: "Kiến trúc nhà sàn mang phong cách dân tộc Mường cổ truyền",
    caption: "Thiết kế phong cách dân tộc Mường cổ truyền",
    category: "overview",
  },
  {
    id: "g3",
    src: "/images/IMG_1714478133569_1714478234712.jpg",
    alt: "Khuôn viên xanh rộng 3.000m² tại Mộc An Hill",
    caption: "Khuôn viên 3.000m² phủ xanh cây cối",
    category: "nature",
  },
  {
    id: "g4",
    src: "/images/IMG_1714478133676_1714478238651.jpg",
    alt: "Thảm thực vật hoang sơ và view núi rừng Tây Bắc",
    caption: "View núi rừng Tây Bắc & thảm thực vật hoang sơ",
    category: "nature",
  },
  {
    id: "g5",
    src: "/images/IMG_20240818_214014.jpg",
    alt: "Không gian buổi tối ấm cúng tại Mộc An Hill",
    caption: "Không gian sinh hoạt buổi tối quây quần",
    category: "living",
  },
  {
    id: "g6",
    src: "/images/z5729432938305_e143c57a79b00e1ae834c534cf58b883.jpg",
    alt: "Góc thư giãn ngoài trời tại Mộc An Hill",
    caption: "Góc thư giãn, hít thở không khí trong lành",
    category: "nature",
  },
  {
    id: "g7",
    src: "/images/z5729432991794_7bac31d981b84b13aba3599ce88e2c73.jpg",
    alt: "Khu vực sinh hoạt chung và giải trí",
    caption: "Khu sinh hoạt chung rộng rãi cho 6 gia đình",
    category: "living",
  },
  {
    id: "g8",
    src: "/images/z5729432998363_46d6954eb8b40117b8f85e3bd750123a.jpg",
    alt: "Không gian nghỉ ngơi yên tĩnh tại Mộc An Hill",
    caption: "Phòng nghỉ yên tĩnh, gần gũi thiên nhiên",
    category: "living",
  },
  {
    id: "g9",
    src: "/images/z5729433010050_65262db88ffea7c70170bc21ccddb9f3.jpg",
    alt: "Cảnh quan đồi núi và đồng lúa quanh Mộc An Hill",
    caption: "Đồng lúa xanh ngát & đồi núi nhấp nhô",
    category: "overview",
  },
];

export const EXTRA_SERVICES: ExtraServiceOption[] = [
  {
    id: "charcoal",
    name: "Than hoa nướng BBQ",
    unitPrice: 25_000,
    unitLabel: "kg",
    maxQty: 20,
    note: "Phục vụ tiệc nướng BBQ ngoài trời",
  },
  {
    id: "firewood",
    name: "Củi đốt lửa trại",
    unitPrice: 250_000,
    unitLabel: "bếp / 2 tiếng",
    maxQty: 5,
    note: "Đốt lửa trại buổi tối tại sân vườn",
  },
  {
    id: "speaker",
    name: "Loa kéo",
    unitPrice: 250_000,
    unitLabel: "ngày",
    maxQty: 5,
    note: "Ban ngày hát thoải mái, buổi tối chỉ hát đến 22h00",
  },
];

export const CLEANING_TIERS: CleaningTier[] = [
  {
    id: "none",
    label: "Tự dọn dẹp",
    price: 0,
    description: "Khách tự thu dọn bát đũa và khu vực ăn uống",
  },
  {
    id: "standard",
    label: "Dọn dẹp cơ bản",
    price: 200_000,
    description: "Rửa bát, quét dọn nhóm nhỏ",
  },
  {
    id: "party",
    label: "Dọn dẹp tiệc lớn",
    price: 500_000,
    description: "Rửa bát, quét nhà cho tiệc quy mô lớn (200k–500k/lần)",
  },
];

export interface HouseRuleGroup {
  title: string;
  items: string[];
}

export const HOUSE_RULES: Record<
  "vi" | "en",
  {
    motto: string;
    subtitle: string;
    groups: HouseRuleGroup[];
    closing: string;
  }
> = {
  vi: {
    motto: "“Nơi an yên để bạn tìm về bản ngã của chính mình”",
    subtitle: "Một vài điều nho nhỏ khi bạn lưu trú ở Mộc An:",
    groups: [
      {
        title: "1. Quản lý tài sản",
        items: [
          "Các bạn tự bảo quản tư trang đồ dùng mang theo, đặc biệt chú ý trông giữ, đảm bảo an toàn cho trẻ em nếu có đi kèm.",
          "Không tự ý di dời, tháo dỡ đồ đạc, trang thiết bị của Mộc An. Trường hợp tài sản, đồ dùng bị mất, hư hỏng, các bạn sẽ bồi thường 100% giá trị.",
        ],
      },
      {
        title: "2. Vệ sinh dọn dẹp",
        items: [
          "Không tổ chức ăn uống trên nhà sàn.",
          "Mộc An không phục vụ ăn uống. Nếu các bạn tổ chức sự kiện, ăn uống vui lòng tự vệ sinh, dọn dẹp (nếu không sẽ trả phí phục vụ 200k – 500k/lần tùy mức độ và quy mô buổi tiệc).",
        ],
      },
      {
        title: "3. An ninh – An toàn",
        items: [
          "Không hút thuốc lá trên nhà sàn.",
          "Không đánh bạc, gây mất trật tự.",
          "Không mang chất cháy, nổ, vũ khí, chất độc hại, chất gây nghiện.",
          "Không hát karaoke, làm ồn sau 22h.",
        ],
      },
    ],
    closing:
      "Mọi thắc mắc vui lòng liên hệ cô Hoa quản gia (035 816 3689) hoặc host Mr Tùng (0986 683 168). Chúc các bạn có trải nghiệm an yên – hạnh phúc tại Mộc An Hill!",
  },
  en: {
    motto: "“An oasis of peace for you to rediscover your true self”",
    subtitle: "A few small things to note when staying at Mộc An:",
    groups: [
      {
        title: "1. Asset Management",
        items: [
          "You are responsible for safeguarding your personal belongings. Pay special attention to supervising and ensuring the safety of children if accompanied.",
          "Do not arbitrarily move or dismantle Mộc An's furniture and equipment. In case of loss or damage to property, you will compensate 100% of the value.",
        ],
      },
      {
        title: "2. Cleanliness and Tidiness",
        items: [
          "Do not organize eating or drinking on the stilt house.",
          "Mộc An does not provide food and beverage services. If you organize events or meals, please clean up afterwards (otherwise a cleaning fee of $10 – $20 per occasion applies depending on the scale).",
        ],
      },
      {
        title: "3. Security and Safety",
        items: [
          "Do not smoke on the stilt house.",
          "Do not gamble or cause disorder.",
          "Do not bring flammable, explosive materials, weapons, toxic substances, or narcotics.",
          "Do not sing karaoke or make noise after 10 PM.",
        ],
      },
    ],
    closing:
      "For any inquiries, please contact housekeeper Ms. Hoa (035 816 3689) or host Mr. Tùng (0986683168). Wish you a peaceful and happy experience at Mộc An Hill!",
  },
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-whole-villa",
    question: "Mộc An Hill có bán phòng lẻ không?",
    answer:
      "Không. Bạn sẽ thuê toàn bộ cả khu rộng 3.000m² (gồm 2 phòng ngủ riêng, 1 phòng cộng đồng, 2 khu WC, bể bơi 50m³ và toàn bộ sân vườn tiện ích), sức chứa phù hợp 6 gia đình (12–20 người cả trẻ nhỏ).",
  },
  {
    id: "faq-pricing",
    question: "Giá thuê trọn khu được tính như thế nào?",
    answer:
      "Giá ưu đãi dao động từ 3.500.000đ – 5.000.000đ/đêm tùy thuộc vào ngày trong tuần, cuối tuần hay dịp lễ tết. Bạn vui lòng nhắn Zalo hoặc gọi trực tiếp hotline Mr Tùng (0986683168) để chốt giá chính xác theo ngày đặt.",
  },
  {
    id: "faq-services",
    question: "Mộc An Hill có phục vụ dịch vụ gì ngoài lưu trú không?",
    answer:
      "Mộc An chỉ phục vụ việc khách lưu trú. Khách được sử dụng miễn phí mọi trang thiết bị giải trí sẵn có trong khu nghỉ (bể bơi 50m³, Bi-a bàn Alex, PlayStation, game băng 4 nút, cầu lông, Smart TV, Wifi...), ngoài ra không phục vụ dịch vụ gì khác.",
  },
  {
    id: "faq-food",
    question: "Ăn uống tại Mộc An Hill tự nấu hay đặt đồ?",
    answer:
      "Mộc An không phục vụ ăn uống; khách tự chủ động chuẩn bị đồ ăn mang theo, đi chợ phiên hoặc gọi các nhà hàng gần đó phục vụ về Mộc An. Khu nghỉ có đầy đủ tiện ích như bếp ở nhà: bếp lửa trại, bếp nướng BBQ ngoài trời, tủ lạnh, máy lọc nước uống, bếp lẩu, nồi, xoong, vỉ nướng, kẹp, xiên nướng và bát đũa dùng thoải mái.",
  },
  {
    id: "faq-checkin",
    question: "Chính sách check-in sớm và check-out muộn ra sao?",
    answer:
      "Mộc An miễn phí check-in sớm và check-out muộn nếu trước và sau ngày bạn nghỉ không có đoàn khách khác lên.",
  },
  {
    id: "faq-speaker",
    question: "Có được mang hoặc thuê loa kéo hát buổi tối không?",
    answer:
      "Có. Mộc An hỗ trợ thuê loa kéo 250.000đ/ngày. Ban ngày bạn có thể hát thoải mái, riêng buổi tối vui lòng chỉ hát đến 22h00 để giữ sự yên tĩnh chung cho không gian núi rừng.",
  },
];

export type GuideCategory = "all" | "nearby" | "culture" | "nature";

export interface TravelSpot {
  id: string;
  order: number;
  distanceLabel: string;
  category: Exclude<GuideCategory, "all">;
  mapsQuery: string;
  vi: {
    name: string;
    shortTag: string;
    description: string;
    highlights?: string[];
  };
  en: {
    name: string;
    shortTag: string;
    description: string;
    highlights?: string[];
  };
}

export const TRAVEL_GUIDE_SPOTS: TravelSpot[] = [
  {
    id: "suoi-nho",
    order: 1,
    distanceLabel: "~100m",
    category: "nearby",
    mapsQuery: "Kim Bôi, Hòa Bình",
    vi: {
      name: "Suối nhỏ cạnh Mộc An",
      shortTag: "Đi bộ vài phút",
      description:
        "Cách Mộc An hơn 100m, suối nhỏ bắt nguồn từ sâu trong cánh rừng, khe núi, cung cấp nước sạch cho sinh hoạt của bà con bản làng và tưới tiêu cho ruộng đồng quanh năm. Bạn có thể hòa mình vào không gian của suối, nghe tiếng nước chảy róc rách, tiếng gió thổi rì rào và tiếng chim hót líu lo.",
    },
    en: {
      name: "Small Stream Next to Mộc An",
      shortTag: "Short walk",
      description:
        "Located just over 100 meters from Mộc An, this small stream originates deep in the forest and mountain crevices, providing clean water for villagers and year-round irrigation. Immerse yourself in the stream's atmosphere with babbling water, rustling wind, and chirping birds.",
    },
  },
  {
    id: "cho-phien",
    order: 2,
    distanceLabel: "1,5 – 4 km",
    category: "nearby",
    mapsQuery: "Chợ Dạnh Kim Bôi Hòa Bình",
    vi: {
      name: "Chợ Phiên vùng cao",
      shortTag: "Mua sắm & Đặc sản",
      description:
        "Nơi hội tụ nét đẹp văn hóa lâu đời của các dân tộc thiểu số vùng cao, lý tưởng để đi dạo, mua sắm đặc sản địa phương và thưởng thức món ngon.",
      highlights: [
        "Chợ Dạnh (cách 1,5km): Họp vào các ngày 3, 8 âm lịch (3–8–13–18–23–28)",
        "Chợ Chạo (cách 4km): Họp vào các ngày 5, 10 âm lịch (5–10–15–20–25–30)",
      ],
    },
    en: {
      name: "Local Market (Chợ Phiên)",
      shortTag: "Culture & Local food",
      description:
        "A convergence of the long-standing cultural beauty of highland ethnic minorities—an ideal place to stroll, witness bustling trade, and find unique local products and treats.",
      highlights: [
        "Dạnh Market (1.5 km away): Held on 3rd & 8th lunar days (3, 8, 13, 18, 23, 28)",
        "Chạo Market (4 km away): Held on 5th & 10th lunar days (5, 10, 15, 20, 25, 30)",
      ],
    },
  },
  {
    id: "suoi-khoang-kim-boi",
    order: 4,
    distanceLabel: "~3 km",
    category: "nearby",
    mapsQuery: "Khu du lịch Suối Khoáng Kim Bôi Hòa Bình",
    vi: {
      name: "Khu du lịch Suối Khoáng Kim Bôi",
      shortTag: "Khoáng nóng & Thư giãn",
      description:
        "Thuộc xóm Mớ Đá, xã Hạ Bì, huyện Kim Bôi, cách Mộc An khoảng 3km. Không chỉ cảnh vật nên thơ, nơi đây còn sở hữu nguồn nước khoáng nóng tự nhiên cực tốt cho sức khỏe, kèm các dịch vụ tắm khoáng, tắm bùn, massage...",
    },
    en: {
      name: "Kim Bôi Hot Springs Resort",
      shortTag: "Hot mineral & Spa",
      description:
        "Located in Mớ Đá hamlet, Hạ Bì commune, Kim Bôi district, about 3 km from Mộc An. Offers picturesque scenery and natural hot mineral water excellent for health, with hot spring baths, mud baths, and massages.",
    },
  },
  {
    id: "mo-co-dong-thech",
    order: 3,
    distanceLabel: "Kim Bôi",
    category: "culture",
    mapsQuery: "Mộ cổ Đống Thếch Kim Bôi Hòa Bình",
    vi: {
      name: "Mộ cổ Đống Thếch",
      shortTag: "Di tích năm 1651",
      description:
        "Nơi thờ cúng những quan làng Mường, thể hiện tín ngưỡng của người dân địa phương. Xây dựng từ năm 1651 với nét kiến trúc cổ xưa độc đáo, đậm dấu ấn lịch sử của người Mường, là điểm tham quan văn hóa nổi tiếng khi đến Kim Bôi.",
    },
    en: {
      name: "Đống Thếch Ancient Tomb",
      shortTag: "Historic site (1651)",
      description:
        "A place of worship for Mường village chiefs reflecting local beliefs. Built in 1651 with unique ancient architecture rich in Mường historical significance, it is a must-visit cultural site in Kim Bôi.",
    },
  },
  {
    id: "cuu-thac-tu-son",
    order: 5,
    distanceLabel: "Tú Sơn, Kim Bôi",
    category: "nature",
    mapsQuery: "Cửu Thác Tú Sơn Kim Bôi Hòa Bình",
    vi: {
      name: "Cửu Thác Tú Sơn",
      shortTag: "9 thác & Động Long Cung",
      description:
        "Nằm ở xã Tú Sơn, huyện Kim Bôi, tỉnh Hòa Bình. Cửu Thác với 9 thác nước hùng vĩ tạo nên cảnh quan thiên nhiên hữu tình, thư giãn giữa chốn rừng núi hoang sơ cùng hành trình khám phá động Long Cung huyền ảo.",
    },
    en: {
      name: "Cửu Thác Tú Sơn",
      shortTag: "9 Waterfalls & Cave",
      description:
        "Located in Tú Sơn commune, Kim Bôi, Hòa Bình. Features nine magnificent waterfalls creating a picturesque natural landscape amidst wild mountains and forests, plus the mystical Long Cung Cave.",
    },
  },
  {
    id: "na-bo-camping",
    order: 6,
    distanceLabel: "Sông Bôi, Kim Bôi",
    category: "nature",
    mapsQuery: "Nà Bờ Kim Bôi Hòa Bình",
    vi: {
      name: "Nà Bờ Camping",
      shortTag: "Sông Bôi & Núi đá vôi",
      description:
        "Điểm cắm trại hoang sơ với bốn bề núi đá vôi trùng điệp hùng vĩ. Sông Bôi đoạn chảy qua xóm Nà Bờ trong vắt, mát lạnh, lòng sông nông nhìn rõ vô vàn đá cuội dưới đáy tạo thành bãi tắm tự nhiên hiếm có.",
    },
    en: {
      name: "Nà Bờ Camping",
      shortTag: "Bôi River & Limestone",
      description:
        "A primitive camping spot surrounded by majestic limestone mountains. The clear, cool Bôi River flows gently with shallow pebble riverbeds creating a rare natural swimming spot.",
    },
  },
];

export interface ExtraLocalSpot {
  id: string;
  kind: "nature" | "cafe" | "food";
  areaLabel: string;
  mapsQuery: string;
  vi: {
    name: string;
    badge: string;
    description: string;
  };
  en: {
    name: string;
    badge: string;
    description: string;
  };
}

export const EXTRA_LOCAL_SPOTS: ExtraLocalSpot[] = [
  {
    id: "hang-doi",
    kind: "nature",
    areaLabel: "Xã Sào Báy, Kim Bôi",
    mapsQuery: "Hang Dơi Sào Báy Kim Bôi Hòa Bình",
    vi: {
      name: "Hang Dơi (Sào Báy)",
      badge: "Thiên nhiên • Hang động",
      description:
        "Hang động tự nhiên giữa dãy núi đá vôi trùng điệp với nhiều khối thạch nhũ kỳ ảo và dòng suối nhỏ mát mẻ.",
    },
    en: {
      name: "Bat Cave (Hang Dơi)",
      badge: "Nature • Cave",
      description:
        "A natural limestone cave featuring stalactites and a cool underground stream.",
    },
  },
  {
    id: "thac-bac-long-cung",
    kind: "nature",
    areaLabel: "Xã Hợp Sơn, Kim Bôi",
    mapsQuery: "Thác Bạc Long Cung Hợp Sơn Kim Bôi Hòa Bình",
    vi: {
      name: "Thác Bạc – Long Cung",
      badge: "Thiên nhiên • Thác nước",
      description:
        "Thác nước nhiều tầng đổ trắng xóa kết hợp hang động nhũ đá tự nhiên, phù hợp nhóm bạn trẻ đi dạo khám phá.",
    },
    en: {
      name: "Silver Waterfall – Long Cung",
      badge: "Nature • Waterfall",
      description:
        "Multi-tiered waterfall paired with a natural stalactite cave, great for light trekking and photos.",
    },
  },
  {
    id: "ben-hoa-coffee",
    kind: "cafe",
    areaLabel: "Xã Hợp Kim, Kim Bôi",
    mapsQuery: "Bến Hoa Coffee Camping Hợp Kim Kim Bôi Hòa Bình",
    vi: {
      name: "Bến Hoa Coffee Camping",
      badge: "Cà phê • Ngoài trời",
      description:
        "Quán cà phê không gian mở bên suối nhỏ và thảm cỏ xanh, rất hợp ngồi thư giãn và chụp ảnh dã ngoại.",
    },
    en: {
      name: "Bến Hoa Coffee Camping",
      badge: "Coffee • Outdoor",
      description:
        "Open-air riverside coffee spot surrounded by greenery and a small stream—ideal for a relaxing break.",
    },
  },
  {
    id: "pho-cafe-thi-tran-bo",
    kind: "cafe",
    areaLabel: "Thị trấn Bo (Đường 12B / Tuyến T)",
    mapsQuery: "Thị trấn Bo Kim Bôi Hòa Bình",
    vi: {
      name: "Phố Cafe, Trà sữa & Chợ Bo",
      badge: "Cà phê • Ăn vặt",
      description:
        "Tiện cho đoàn có trẻ nhỏ hoặc bạn trẻ ra phố đổi gió: Tiệm Mee Coffee & Tea, Avatea Cafe, Mixue, Bingxue và Chợ Bo.",
    },
    en: {
      name: "Bo Town Cafés & Market",
      badge: "Café • Snacks",
      description:
        "Convenient town center along Route 12B for coffee, milk tea & snacks: Mee Coffee & Tea, Avatea, Mixue, Bingxue, and Bo Market.",
    },
  },
  {
    id: "am-thuc-muong",
    kind: "food",
    areaLabel: "Khu Suối khoáng & Thị trấn Bo",
    mapsQuery: "Nhà hàng Bếp Mường Kim Bôi Hòa Bình",
    vi: {
      name: "Nhà hàng đặc sản Mường (Bếp Mường, Hoa Quả Sơn, Hùng Huế)",
      badge: "Ẩm thực • Có thể gọi ship",
      description:
        "Thưởng thức cỗ lá lợn mán, gà măng chua, trâu nấu lá lồm, cơm lam, cá suối tại quán hoặc đặt mang về Mộc An.",
    },
    en: {
      name: "Mường Cuisine Restaurants (Bếp Mường, Hoa Quả Sơn, Hùng Huế)",
      badge: "Dining • Delivery available",
      description:
        "Enjoy local Mường specialties (pork platter, sour bamboo chicken, bamboo rice, stream fish) on-site or order back to Mộc An.",
    },
  },
];

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
}
