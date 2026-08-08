// ---------------------------------------------------------------------------
// LEEYAN COFFEE — bilingual content (EN / VI)
// Edit the text here to update the whole site. Structure is shared across langs.
// ---------------------------------------------------------------------------

export type Lang = "en" | "vi";

export interface Content {
  nav: { home: string; about: string; products: string; quality: string; process: string; sustainability: string; contact: string; quote: string };
  hero: {
    eyebrow: string;
    titleTop: string;
    titleEmph: string;
    titleBottom: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
  };
  logos: { title: string; items: string[] };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string[];
    bullets: string[];
    originsTitle: string;
    origins: { name: string; region: string; altitude: string; note: string }[];
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { name: string; tag: string; desc: string; specs: string[] }[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stats: { value: string; label: string; desc: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; desc: string }[];
  };
  quality: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { name: string; desc: string }[];
  };
  sustainability: {
    eyebrow: string;
    title: string;
    lead: string;
    points: { title: string; desc: string }[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    items: { quote: string; author: string; role: string; country: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    form: {
      name: string;
      company: string;
      email: string;
      country: string;
      product: string;
      volume: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      required: string;
    };
    infoTitle: string;
    address: string;
    phone: string;
    hours: string;
    hoursLabel: string;
    incoterms: string;
    incotermsLabel: string;
  };
  footer: {
    tagline: string;
    explore: string;
    company: string;
    contactCol: string;
    rights: string;
    disclaimer: string;
  };
}

export const CONTACT = {
  email: "sales@leeyancoffee.com",
  phone: "+84 263 123 4567",
  addressEn: "Lot 12, Coffee Industrial Zone, Da Lat City, Lam Dong Province, Vietnam",
  addressVi: "Lô 12, KCN Cà phê, TP. Đà Lạt, Tỉnh Lâm Đồng, Việt Nam",
};

// Product images (Unsplash — free to use; replace with your own product photos)
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1920&q=80",
  about: "https://images.unsplash.com/photo-1524350876685-274059332603?auto=format&fit=crop&w=1200&q=80",
  sustainability: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1200&q=80",
  products: [
    "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1521302200778-33500795e128?auto=format&fit=crop&w=800&q=80",
  ],
};

export const content: Record<Lang, Content> = {
  // =========================================================================
  // ENGLISH
  // =========================================================================
  en: {
    nav: { home: "Home", about: "About", products: "Products", quality: "Quality", process: "Process", sustainability: "Sustainability", contact: "Contact", quote: "Request a Quote" },
    hero: {
      eyebrow: "Vietnamese Coffee Exporter · Since 2009",
      titleTop: "From the highlands of Vietnam",
      titleEmph: "to roasters",
      titleBottom: "around the world",
      subtitle:
        "LEEYAN COFFEE sources, processes, and exports premium Robusta and Arabica green beans — traceable to origin, certified for quality, and shipped to over 30 countries with reliable, on-time delivery.",
      ctaPrimary: "Request a Quote",
      ctaSecondary: "Explore our coffee",
      stats: [
        { value: "15+", label: "Years of export experience" },
        { value: "30+", label: "Countries served" },
        { value: "25,000 T", label: "Annual capacity" },
        { value: "100%", label: "Traceable to farm" },
      ],
    },
    logos: {
      title: "Certified & trusted by partners worldwide",
      items: ["ISO 22000", "HACCP", "Rainforest Alliance", "4C", "UTZ", "ICO Registered"],
    },
    about: {
      eyebrow: "Who we are",
      title: "A partner you can trace, taste, and trust",
      lead:
        "Founded in the coffee heartland of the Central Highlands, LEEYAN COFFEE is a vertically integrated exporter — from farm partnerships to processing, quality control, and international logistics.",
      body: [
        "We work directly with more than 1,200 smallholder farming families across Lam Dong, Dak Lak, and Son La. This direct relationship lets us control quality at the source, pay fair prices, and guarantee full traceability for every container we ship.",
        "Our modern processing facility handles washed, natural, and honey processing, with in-house cupping and laboratory grading to meet the exact specifications of roasters, importers, and instant-coffee manufacturers.",
      ],
      bullets: [
        "Direct trade with 1,200+ farming families",
        "In-house cupping lab & SCA-graded quality control",
        "Full-container (FCL) and less-than-container (LCL) shipping",
        "Custom processing, screen size & moisture to spec",
      ],
      originsTitle: "Our origins",
      origins: [
        { name: "Cầu Đất, Đà Lạt", region: "Lam Dong", altitude: "1,500–1,650 m", note: "High-grown washed Arabica — bright, clean, floral." },
        { name: "Buôn Ma Thuột", region: "Dak Lak", altitude: "500–800 m", note: "Robusta capital of Vietnam — full body, low acidity." },
        { name: "Sơn La", region: "Northwest", altitude: "1,200–1,400 m", note: "Emerging Arabica — sweet, balanced, chocolatey." },
      ],
    },
    products: {
      eyebrow: "Our coffee",
      title: "Green beans & processed coffee, export-ready",
      subtitle: "Every lot is graded, sorted, and packed to your specification. Samples available on request.",
      items: [
        { name: "Robusta Green Beans", tag: "Grade 1 · Screen 18", desc: "Vietnam's signature Robusta — full-bodied and bold, ideal for espresso blends and instant coffee.", specs: ["Moisture ≤ 12.5%", "Screen 13 / 16 / 18", "Defects ≤ 0.5%", "Polished / Unpolished"] },
        { name: "Arabica Green Beans", tag: "Washed · Specialty", desc: "High-grown washed Arabica from Cau Dat — clean cup, bright acidity, floral aromatics.", specs: ["SCA 80+ available", "Moisture ≤ 12%", "Fully washed / Honey", "Screen 16 / 18"] },
        { name: "Roasted Coffee", tag: "OEM / Private Label", desc: "Custom roast profiles, whole bean or ground, packed under your own brand for retail and HORECA.", specs: ["Light–Dark profiles", "250g / 500g / 1kg", "Private label / OEM", "Blends to spec"] },
        { name: "Instant & Processed", tag: "Spray / Freeze-dried", desc: "Soluble coffee, 3-in-1 mixes, and coffee extracts for manufacturers and distributors.", specs: ["Spray-dried", "Freeze-dried", "3-in-1 / 2-in-1", "Bulk & retail packs"] },
      ],
    },
    capabilities: {
      eyebrow: "Why LEEYAN",
      title: "Built for reliable, large-scale export",
      subtitle: "Scale, consistency, and paperwork done right — so your supply never skips a beat.",
      stats: [
        { value: "25,000 MT", label: "Annual export volume", desc: "Consistent supply across the crop year, backed by contracted farm partners." },
        { value: "48 h", label: "Sample dispatch", desc: "Pre-shipment samples couriered within two business days of request." },
        { value: "99.4%", label: "On-time shipment rate", desc: "FOB Ho Chi Minh & Hai Phong, with trusted freight-forwarding partners." },
        { value: "1 MT", label: "Minimum order (MOQ)", desc: "Flexible from single-pallet trials to full multi-container programs." },
      ],
    },
    process: {
      eyebrow: "How we work",
      title: "From cherry to container",
      subtitle: "A controlled, documented chain of custody at every stage.",
      steps: [
        { title: "Sourcing & farm partnership", desc: "Selective buying from our network of highland farms, with agronomy support and fair pricing." },
        { title: "Processing & drying", desc: "Washed, natural, or honey processing, sun- and mechanically-dried to target moisture." },
        { title: "Grading & cupping", desc: "Density, screen size, and defect sorting; every export lot cupped in our SCA-standard lab." },
        { title: "Quality control & documentation", desc: "Lab certificates, phytosanitary, C/O, and full export paperwork prepared for your market." },
        { title: "Logistics & delivery", desc: "FCL/LCL booking, container stuffing under supervision, and on-time FOB/CIF shipment." },
      ],
    },
    quality: {
      eyebrow: "Quality & certifications",
      title: "Standards your buyers will recognize",
      subtitle: "We hold and ship against the certifications global importers require.",
      items: [
        { name: "ISO 22000", desc: "Food safety management across our processing and packing operations." },
        { name: "HACCP", desc: "Hazard analysis and critical control points at every processing step." },
        { name: "Rainforest Alliance", desc: "Certified sustainable sourcing available for eligible lots." },
        { name: "4C & UTZ", desc: "Baseline sustainability and traceability for volume Robusta programs." },
        { name: "ICO Registered", desc: "Registered exporter with full International Coffee Organization documentation." },
        { name: "EUDR-ready", desc: "Geo-located, deforestation-free supply chain data for EU compliance." },
      ],
    },
    sustainability: {
      eyebrow: "Sustainability",
      title: "Better coffee, grown responsibly",
      lead:
        "We believe great coffee and a healthy planet go together. Our programs invest directly in the farmers and landscapes that make our coffee possible.",
      points: [
        { title: "Fair farmer income", desc: "Direct purchasing and premiums that reward quality and long-term partnership." },
        { title: "Deforestation-free", desc: "GPS-mapped plots and EUDR-ready traceability from farm to port." },
        { title: "Water & waste care", desc: "Water-efficient washing and coffee-husk reuse across our processing." },
        { title: "Community programs", desc: "Agronomy training, replanting, and support for the next farming generation." },
      ],
    },
    testimonials: {
      eyebrow: "Trusted worldwide",
      title: "What our buyers say",
      items: [
        { quote: "Consistent quality, clear documentation, and shipments that always arrive on time. LEEYAN has become our primary Robusta supplier.", author: "Marco Bellini", role: "Green Coffee Buyer", country: "Italy" },
        { quote: "Their Cau Dat Arabica cups beautifully and the traceability data made our EU compliance effortless.", author: "Hannah Schmidt", role: "Head of Sourcing", country: "Germany" },
        { quote: "Responsive team, honest sampling, and flexible MOQs let us scale from trial to full containers with confidence.", author: "James Carter", role: "Roastery Founder", country: "United States" },
      ],
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Request a quote or free sample",
      subtitle:
        "Tell us what you're looking for — product, grade, and volume — and our export team will reply within one business day.",
      form: {
        name: "Full name",
        company: "Company",
        email: "Business email",
        country: "Country",
        product: "Product of interest",
        volume: "Estimated volume",
        message: "Message",
        submit: "Send inquiry",
        sending: "Sending…",
        success: "Thank you! Your inquiry has been sent. Our team will reply within one business day.",
        error: "Something went wrong. Please email us directly at sales@leeyancoffee.com.",
        required: "Please fill in the required fields.",
      },
      infoTitle: "Export office",
      address: CONTACT.addressEn,
      phone: CONTACT.phone,
      hours: "Mon–Sat, 8:00–17:00 (GMT+7)",
      hoursLabel: "Business hours",
      incoterms: "FOB · CIF · CFR — Ho Chi Minh & Hai Phong",
      incotermsLabel: "Incoterms & ports",
    },
    footer: {
      tagline: "Premium Vietnamese coffee, exported with care and full traceability.",
      explore: "Explore",
      company: "Company",
      contactCol: "Contact",
      rights: "All rights reserved.",
      disclaimer: "Demo website with sample content and stock imagery. Replace with your official brand assets before launch.",
    },
  },

  // =========================================================================
  // VIETNAMESE
  // =========================================================================
  vi: {
    nav: { home: "Trang chủ", about: "Giới thiệu", products: "Sản phẩm", quality: "Chất lượng", process: "Quy trình", sustainability: "Bền vững", contact: "Liên hệ", quote: "Yêu cầu báo giá" },
    hero: {
      eyebrow: "Nhà xuất khẩu cà phê Việt Nam · Từ 2009",
      titleTop: "Từ cao nguyên Việt Nam",
      titleEmph: "đến nhà rang xay",
      titleBottom: "trên toàn thế giới",
      subtitle:
        "LEEYAN COFFEE thu mua, chế biến và xuất khẩu cà phê nhân Robusta & Arabica chất lượng cao — truy xuất tận nông trại, đạt chứng nhận quốc tế, giao hàng đúng hẹn đến hơn 30 quốc gia.",
      ctaPrimary: "Yêu cầu báo giá",
      ctaSecondary: "Khám phá cà phê",
      stats: [
        { value: "15+", label: "Năm kinh nghiệm xuất khẩu" },
        { value: "30+", label: "Quốc gia phục vụ" },
        { value: "25.000 T", label: "Năng lực mỗi năm" },
        { value: "100%", label: "Truy xuất nguồn gốc" },
      ],
    },
    logos: {
      title: "Được chứng nhận & tin dùng bởi đối tác toàn cầu",
      items: ["ISO 22000", "HACCP", "Rainforest Alliance", "4C", "UTZ", "Đăng ký ICO"],
    },
    about: {
      eyebrow: "Về chúng tôi",
      title: "Đối tác minh bạch — truy xuất, nếm thử và tin cậy",
      lead:
        "Ra đời tại thủ phủ cà phê Tây Nguyên, LEEYAN COFFEE là nhà xuất khẩu khép kín — từ liên kết nông trại, chế biến, kiểm soát chất lượng đến logistics quốc tế.",
      body: [
        "Chúng tôi hợp tác trực tiếp với hơn 1.200 hộ nông dân tại Lâm Đồng, Đắk Lắk và Sơn La. Mối liên kết trực tiếp giúp kiểm soát chất lượng từ gốc, trả giá công bằng và bảo đảm truy xuất trọn vẹn cho từng container.",
        "Nhà máy chế biến hiện đại của chúng tôi xử lý cà phê chế biến ướt, tự nhiên và mật ong; có phòng thử nếm (cupping) và phòng lab phân loại nội bộ, đáp ứng đúng quy cách của nhà rang xay, nhà nhập khẩu và nhà sản xuất cà phê hòa tan.",
      ],
      bullets: [
        "Thương mại trực tiếp với hơn 1.200 hộ nông dân",
        "Phòng cupping nội bộ & kiểm soát chất lượng theo chuẩn SCA",
        "Vận chuyển nguyên container (FCL) & lẻ (LCL)",
        "Chế biến, cỡ sàng, độ ẩm theo yêu cầu",
      ],
      originsTitle: "Vùng nguyên liệu",
      origins: [
        { name: "Cầu Đất, Đà Lạt", region: "Lâm Đồng", altitude: "1.500–1.650 m", note: "Arabica chế biến ướt vùng cao — trong trẻo, sạch, hương hoa." },
        { name: "Buôn Ma Thuột", region: "Đắk Lắk", altitude: "500–800 m", note: "Thủ phủ Robusta Việt Nam — hậu vị đậm, độ chua thấp." },
        { name: "Sơn La", region: "Tây Bắc", altitude: "1.200–1.400 m", note: "Arabica mới nổi — ngọt, cân bằng, hương sô-cô-la." },
      ],
    },
    products: {
      eyebrow: "Cà phê của chúng tôi",
      title: "Cà phê nhân & chế biến, sẵn sàng xuất khẩu",
      subtitle: "Mỗi lô được phân loại, sàng lọc và đóng gói theo quy cách của bạn. Có mẫu theo yêu cầu.",
      items: [
        { name: "Cà phê nhân Robusta", tag: "Loại 1 · Sàng 18", desc: "Robusta đặc trưng Việt Nam — hậu vị đậm, mạnh mẽ, lý tưởng cho blend espresso và cà phê hòa tan.", specs: ["Độ ẩm ≤ 12,5%", "Sàng 13 / 16 / 18", "Lỗi ≤ 0,5%", "Đánh bóng / Không"] },
        { name: "Cà phê nhân Arabica", tag: "Chế biến ướt · Specialty", desc: "Arabica vùng cao Cầu Đất — ly cà phê sạch, chua sáng, hương hoa.", specs: ["Có loại SCA 80+", "Độ ẩm ≤ 12%", "Ướt hoàn toàn / Honey", "Sàng 16 / 18"] },
        { name: "Cà phê rang", tag: "OEM / Nhãn riêng", desc: "Gu rang theo yêu cầu, nguyên hạt hoặc xay, đóng gói theo thương hiệu của bạn cho bán lẻ & HORECA.", specs: ["Rang nhạt–đậm", "250g / 500g / 1kg", "Nhãn riêng / OEM", "Blend theo yêu cầu"] },
        { name: "Hòa tan & chế biến", tag: "Sấy phun / đông khô", desc: "Cà phê hòa tan, hỗn hợp 3-in-1 và cao cà phê cho nhà sản xuất và nhà phân phối.", specs: ["Sấy phun", "Đông khô", "3-in-1 / 2-in-1", "Đóng sỉ & lẻ"] },
      ],
    },
    capabilities: {
      eyebrow: "Vì sao chọn LEEYAN",
      title: "Được xây dựng cho xuất khẩu quy mô lớn, ổn định",
      subtitle: "Quy mô, sự ổn định và giấy tờ chuẩn chỉnh — để nguồn cung của bạn không gián đoạn.",
      stats: [
        { value: "25.000 tấn", label: "Sản lượng xuất khẩu/năm", desc: "Nguồn cung ổn định quanh vụ, bảo đảm bởi các nông trại liên kết theo hợp đồng." },
        { value: "48 giờ", label: "Gửi mẫu", desc: "Mẫu trước giao hàng được chuyển phát trong vòng hai ngày làm việc." },
        { value: "99,4%", label: "Tỷ lệ giao đúng hẹn", desc: "FOB TP.HCM & Hải Phòng, cùng đối tác giao nhận uy tín." },
        { value: "1 tấn", label: "Đơn tối thiểu (MOQ)", desc: "Linh hoạt từ đơn thử một pallet đến chương trình nhiều container." },
      ],
    },
    process: {
      eyebrow: "Cách chúng tôi làm việc",
      title: "Từ trái cà phê đến container",
      subtitle: "Chuỗi kiểm soát được ghi nhận và minh bạch ở mọi công đoạn.",
      steps: [
        { title: "Thu mua & liên kết nông trại", desc: "Chọn lọc từ mạng lưới nông trại vùng cao, hỗ trợ kỹ thuật và giá công bằng." },
        { title: "Chế biến & phơi sấy", desc: "Chế biến ướt, tự nhiên hoặc mật ong; phơi nắng và sấy máy đến độ ẩm mục tiêu." },
        { title: "Phân loại & thử nếm", desc: "Phân loại theo tỷ trọng, cỡ sàng, lỗi; mỗi lô xuất khẩu được cupping tại phòng lab chuẩn SCA." },
        { title: "Kiểm soát chất lượng & chứng từ", desc: "Chứng thư lab, kiểm dịch thực vật, C/O và trọn bộ chứng từ xuất khẩu cho thị trường của bạn." },
        { title: "Logistics & giao hàng", desc: "Đặt chỗ FCL/LCL, đóng hàng có giám sát, giao FOB/CIF đúng hẹn." },
      ],
    },
    quality: {
      eyebrow: "Chất lượng & chứng nhận",
      title: "Tiêu chuẩn mà người mua của bạn công nhận",
      subtitle: "Chúng tôi sở hữu và giao hàng theo các chứng nhận mà nhà nhập khẩu toàn cầu yêu cầu.",
      items: [
        { name: "ISO 22000", desc: "Quản lý an toàn thực phẩm xuyên suốt chế biến và đóng gói." },
        { name: "HACCP", desc: "Phân tích mối nguy và điểm kiểm soát tới hạn ở mỗi công đoạn." },
        { name: "Rainforest Alliance", desc: "Nguồn cung bền vững đạt chứng nhận cho các lô đủ điều kiện." },
        { name: "4C & UTZ", desc: "Bền vững và truy xuất nền tảng cho chương trình Robusta số lượng lớn." },
        { name: "Đăng ký ICO", desc: "Nhà xuất khẩu đã đăng ký với đầy đủ chứng từ theo Tổ chức Cà phê Quốc tế." },
        { name: "Sẵn sàng EUDR", desc: "Dữ liệu chuỗi cung định vị địa lý, không phá rừng, tuân thủ EU." },
      ],
    },
    sustainability: {
      eyebrow: "Phát triển bền vững",
      title: "Cà phê ngon hơn, canh tác có trách nhiệm",
      lead:
        "Chúng tôi tin cà phê tuyệt hảo và hành tinh khỏe mạnh luôn song hành. Các chương trình của chúng tôi đầu tư trực tiếp cho người nông dân và cảnh quan làm nên hạt cà phê.",
      points: [
        { title: "Thu nhập công bằng", desc: "Thu mua trực tiếp và phần thưởng cho chất lượng và hợp tác lâu dài." },
        { title: "Không phá rừng", desc: "Định vị GPS từng thửa và truy xuất sẵn sàng EUDR từ nông trại đến cảng." },
        { title: "Bảo vệ nước & rác thải", desc: "Chế biến ướt tiết kiệm nước và tái sử dụng vỏ trấu cà phê." },
        { title: "Chương trình cộng đồng", desc: "Đào tạo kỹ thuật, tái canh và hỗ trợ thế hệ nông dân kế tiếp." },
      ],
    },
    testimonials: {
      eyebrow: "Được tin dùng toàn cầu",
      title: "Khách hàng nói gì",
      items: [
        { quote: "Chất lượng ổn định, chứng từ rõ ràng và luôn giao đúng hẹn. LEEYAN đã trở thành nhà cung cấp Robusta chính của chúng tôi.", author: "Marco Bellini", role: "Chuyên viên thu mua cà phê nhân", country: "Ý" },
        { quote: "Arabica Cầu Đất của họ có ly cà phê rất đẹp, và dữ liệu truy xuất giúp việc tuân thủ EU trở nên dễ dàng.", author: "Hannah Schmidt", role: "Trưởng bộ phận Nguồn hàng", country: "Đức" },
        { quote: "Đội ngũ phản hồi nhanh, mẫu trung thực, MOQ linh hoạt giúp chúng tôi mở rộng từ đơn thử đến nguyên container.", author: "James Carter", role: "Nhà sáng lập xưởng rang", country: "Mỹ" },
      ],
    },
    contact: {
      eyebrow: "Liên hệ",
      title: "Yêu cầu báo giá hoặc mẫu miễn phí",
      subtitle:
        "Cho chúng tôi biết bạn cần gì — sản phẩm, phẩm cấp và sản lượng — đội ngũ xuất khẩu sẽ phản hồi trong vòng một ngày làm việc.",
      form: {
        name: "Họ và tên",
        company: "Công ty",
        email: "Email công việc",
        country: "Quốc gia",
        product: "Sản phẩm quan tâm",
        volume: "Sản lượng dự kiến",
        message: "Nội dung",
        submit: "Gửi yêu cầu",
        sending: "Đang gửi…",
        success: "Cảm ơn bạn! Yêu cầu đã được gửi. Chúng tôi sẽ phản hồi trong vòng một ngày làm việc.",
        error: "Đã có lỗi xảy ra. Vui lòng email trực tiếp cho chúng tôi tại sales@leeyancoffee.com.",
        required: "Vui lòng điền các trường bắt buộc.",
      },
      infoTitle: "Văn phòng xuất khẩu",
      address: CONTACT.addressVi,
      phone: CONTACT.phone,
      hours: "Thứ 2–Thứ 7, 8:00–17:00 (GMT+7)",
      hoursLabel: "Giờ làm việc",
      incoterms: "FOB · CIF · CFR — TP.HCM & Hải Phòng",
      incotermsLabel: "Incoterms & cảng",
    },
    footer: {
      tagline: "Cà phê Việt Nam cao cấp, xuất khẩu tận tâm và truy xuất trọn vẹn.",
      explore: "Khám phá",
      company: "Công ty",
      contactCol: "Liên hệ",
      rights: "Bảo lưu mọi quyền.",
      disclaimer: "Website demo với nội dung mẫu và ảnh minh họa. Vui lòng thay bằng tài sản thương hiệu chính thức trước khi phát hành.",
    },
  },
};
