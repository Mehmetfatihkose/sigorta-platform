import {
  InsuranceProduct,
  InsuranceCompany,
  Testimonial,
  FaqItem,
  StatItem,
  CityData,
  BlogPost,
} from "@/types";

export const AGENCY_INFO = {
  name: "CMN Global Sigorta Aracılık Hizmetleri",
  shortName: "CMN Sigorta",
  brandName: "CMN Global Sigorta",
  slogan: "Güvende Tutar",
  title: "CMN Global Sigorta | Güvende Tutar - Kurumsal & Bireysel Sigorta Çözümleri",
  description:
    "CMN Global Sigorta Aracılık Hizmetleri; 'Güvende Tutar' ilkesiyle Quick Sigorta, Hepiyi Sigorta, Referans Sigorta, Koru Sigorta, Mapfre Sigorta ve Doğa Sigorta'nın yetkili kurumsal temsilcisi olarak Kasko, Sağlık, Konut, DASK ve İşyeri risklerinde en uygun primleri karşılaştırır, 7/24 hukuki hasar takibi sunar.",
  phone: "+90 (346) 221 82 82",
  phoneRaw: "+903462218282",
  mobile: "+90 (505) 863 82 85",
  whatsapp: "+90 505 863 82 85",
  whatsappNumber: "905058638285",
  whatsappUrl: "https://wa.me/905058638285?text=Merhaba,%20CMN%20Global%20Sigorta'dan%20teklif%20almak%20istiyorum.",
  email: "info@cmnglobalsigorta.com",
  address: "Çarşıbaşı Mahallesi, Sarraflar Sokak, Bahabey İşhanı Kat: 3 No: 201 Merkez / Sivas",
  workingHours: {
    weekdays: "Pazartesi - Cumartesi: 08:00 - 18:30",
    saturday: "Pazar: Kapalı (7/24 Acil Hasar Masası Aktif)",
    emergency: "7/24 Kesintisiz Hasar Masası & Eksper Yönlendirme",
  },
  licenseNo: "",
  tobbPlateNo: "T231127-TC4T",
  hazineRegistration: "T.C. Hazine ve Maliye Bakanlığı Kayıtlı A Grubu Acente",
  mapCoordinates: {
    lat: 39.7505,
    lng: 37.0150,
  },
  social: {
    instagram: "https://instagram.com/cmnglobalsigorta",
    linkedin: "https://linkedin.com/company/cmnglobalsigorta",
    facebook: "https://facebook.com/cmnglobalsigorta",
    twitter: "https://x.com/cmnglobalsigorta",
  },
};

export const STATS: StatItem[] = [
  {
    label: "Yıllık Kurumsal Hafıza",
    value: 12,
    prefix: "+",
    suffix: " Yıl",
    description: "Sektörel güven ve kesintisiz risk danışmanlığı",
  },
  {
    label: "Aktif Bireysel & Kurumsal Portföy",
    value: 65,
    prefix: "+",
    suffix: ".000",
    description: "Türkiye genelinde güvenle yönetilen poliçe havuzu",
  },
  {
    label: "Anlaşmalı Sigorta Şirketi",
    value: 6,
    prefix: "",
    suffix: " Şirket",
    description: "Doğrudan API ve reasürans entegrasyonu",
  },
  {
    label: "Çözülen Hasar Dosyası Oranı",
    value: 99.8,
    prefix: "%",
    suffix: "",
    description: "Acente özel hasar avukatı ve eksper takibi ile",
  },
];

export const INSURANCE_PRODUCTS: InsuranceProduct[] = [
  {
    id: "kasko",
    slug: "kasko",
    title: "Genişletilmiş Kasko Sigortası",
    shortDesc: "Aracınızı çarpma, yanma, çalınma, doğal afetler, orijinal cam/parça garantisi ve sınırsız İMM ile tam koruma altına alın.",
    fullDesc:
      "Genişletilmiş Kasko Sigortası; bireysel binek araçlardan kurumsal ticari filolara kadar tüm araçlarınızı trafikte ve duraklama halindeyken karşılaşabileceği kaza, yanma, hırsızlık, kemirgen hasarları, sel, dolu, deprem ve terör risklerine karşı teminat altına alır. Limitsiz İhtiyari Mali Mesuliyet (İMM), orijinal yedek parça ve genişletilmiş ikame araç avantajlarıyla donatılmıştır.",
    category: "arac",
    categoryName: "Oto & Filo Sigortaları",
    icon: "CarFront",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=80",
    popular: true,
    mandatory: false,
    startingPriceEstimate: "6 Şirket Karşılaştırmalı",
    suitableFor: "Bireysel araç sahipleri, üst segment araçlar ve kurumsal şirket filoları",
    coverages: [
      { title: "Kaza & Çarpışma (Tam Ziya ve Kısmi Hasar)", description: "Hareketli veya sabit engellere çarpma, devrilme, yuvarlanma hasarları", included: true },
      { title: "Limitsiz / Yüksek İMM Güvencesi", description: "Trafik sigortasını aşan karşı taraf lüks araç ve can zararlarında tam güvence", included: true },
      { title: "Doğal Afetler (Dolu, Sel, Deprem, Fırtına)", description: "Dolu ve sel hasarlarında muafiyetsiz ve hasarsızlık bozmayan koruma", included: true },
      { title: "Yetkili Servis & Orijinal Parça Garantisi", description: "Marka yetkili servislerinde orijinal logolu yedek parça onarım hakkı", included: true },
      { title: "Segmentine Uygun İkame Araç Temini", description: "Onarım süresince kendi aracınızın sınıfında (C/D/E segment) yedek araç", included: true },
      { title: "Hırsızlık & Anahtar Kaybı Teminatı", description: "Araç çalınması veya anahtarla çalınma risklerine karşı tam koruma", included: true },
      { title: "7/24 Kesintisiz VIP Asistans & Çekici", description: "Sınırsız çekici, lastik değişimi, yakıt ikmali ve otel konaklama desteği", included: true },
      { title: "Mini Onarım (Hasarsızlık Delmeyen)", description: "Boyasız göçük düzeltme, lokal boya ve çizik onarımlarında poliçe korunur", included: true },
    ],
    benefits: [
      "6 anlaşmalı şirketten 15 dakikada resmi karşılaştırma tablosu",
      "Hasarsızlık indirim koruma ve kademe aktarımı",
      "Kaza anında özel acente hasar eksperi yönlendirmesi",
      "12 aya varan taksit ve peşin ödeme özel ek iskontoları",
    ],
    requiredDocs: ["Araç Ruhsatı (Plaka & Belge Seri No)", "Ruhsat Sahibinin TCKN / Vergi Kimlik No"],
    faqs: [
      {
        question: "Kasko poliçesinde İMM (İhtiyari Mali Mesuliyet) limiti neden hayati önemdedir?",
        answer:
          "Zorunlu Trafik Sigortası karşı tarafa verilen hasarları yasal limit olan araç başına 200.000 TL ile sınırlar. Zincirleme veya lüks bir araca çarptığınızda doğacak milyonlarca liralık tazminat farkını sadece Kasko poliçenizdeki İMM teminatı karşılar. Acentemiz müşterilerine daima Limitsiz veya minimum 10.000.000 TL İMM önermektedir.",
      },
      {
        question: "Önceki şirketimdeki hasarsızlık indirimim yeni şirkete aktarılır mı?",
        answer:
          "Evet, T.C. Sigorta Bilgi ve Gözetim Merkezi (SBM) altyapısı sayesinde kazandığınız 4., 5., 6. ve 7. basamak hasarsızlık indirim haklarınız şirket değiştirseniz dahi %100 korunarak yeni poliçenize yansıtılır.",
      },
    ],
  },
  {
    id: "trafik-sigortasi",
    slug: "trafik-sigortasi",
    title: "Zorunlu Trafik Sigortası",
    shortDesc: "Karayolları Kanunu uyarınca zorunlu olan, üçüncü şahıslara verilebilecek bedeni ve maddi zararları güvenceye alan yasal poliçe.",
    fullDesc:
      "2918 sayılı Karayolları Trafik Kanunu gereğince trafiğe çıkan tüm motorlu araçların yaptırmakla yükümlü olduğu Zorunlu Mali Sorumluluk Sigortasıdır. Kusurlu olduğunuz bir kazada karşı taraftaki üçüncü şahısların araçlarında, kamu mallarında veya yayalarda oluşan maddi, tedavi ve vefat tazminatlarını devletin belirlediği limitler dahilinde öder.",
    category: "arac",
    categoryName: "Oto & Filo Sigortaları",
    icon: "ShieldAlert",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&auto=format&fit=crop&q=80",
    popular: true,
    mandatory: true,
    startingPriceEstimate: "Tavan Fiyat & Özel İndirim",
    suitableFor: "Tüm binek, hafif ticari, ağır vasıta ve şirket araçları",
    coverages: [
      { title: "Üçüncü Şahıs Maddi Zararları", description: "Karşı araçta veya çevredeki yapılarda oluşan maddi tahribat", included: true },
      { title: "İlk Yardım & Sağlık Giderleri", description: "Kazada yaralanan kişilerin acil servis ve hastane bakım masrafları", included: true },
      { title: "Sürekli Sakatlık & Vefat Tazminatı", description: "Bedeni zararlarda aktüeryal hesaplamaya göre yasal hak sahiplerine ödeme", included: true },
      { title: "Hukuki Savunma & Avukatlık Giderleri", description: "Haksız tazminat taleplerine karşı hukuki savunma masrafları", included: true },
      { title: "Kendi Aracınızın Hasarları", description: "Kendi aracınızdaki hasarları karşılamaz (Kasko gerektirir)", included: false },
    ],
    benefits: [
      "Gecikme cezası olmadan anında poliçeleştirme ve SBM onayı",
      "6 şirketin tavan fiyatlarının tek ekranda analizi",
      "Kurumsal filo araçları için toplu liste fiyatlama avantajı",
    ],
    requiredDocs: ["Araç Plakası ve Ruhsat Belge Seri No", "Malik TCKN veya VKN"],
    faqs: [
      {
        question: "Trafik sigortasını süresinde yenilemezsem ne tür yaptırımlarla karşılaşırım?",
        answer:
          "Poliçe bitiş tarihini geçen her 30 gün için %5 (azami %50) gecikme zammı uygulanır. Ayrıca emniyet denetimlerinde araç bağlanarak otoparka çekilir ve çekici/otopark masrafları doğar.",
      },
    ],
  },
  {
    id: "tamamlayici-saglik",
    slug: "tamamlayici-saglik",
    title: "Tamamlayıcı Sağlık Sigortası (TSS)",
    shortDesc: "SGK anlaşmalı özel hastanelerde (Acıbadem, Medical Park, Memorial, Liv vb.) fark ücreti ödemeden A sınıfı sağlık hizmeti.",
    fullDesc:
      "SGK kapsamındaki bireylerin ve aile fertlerinin, anlaşmalı seçkin özel hastanelerde hiçbir ek muayene, ameliyat, tahlil ve yoğun bakım fark ücreti ödemeden VIP standartta sağlık hizmeti almasını sağlayan kurumsal sağlık sigortasıdır. Yalnızca sembolik 15 TL devlet katkı payı ile özel hastanelerin konforundan faydalanın.",
    category: "saglik",
    categoryName: "Sağlık & Yaşam Güvenceleri",
    icon: "HeartPulse",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80",
    popular: true,
    mandatory: false,
    startingPriceEstimate: "Vergi İndirimi Avantajlı",
    suitableFor: "SGK aktif çalışanları, emekliler, KOBİ personelleri ve aileleri (0-65 yaş)",
    coverages: [
      { title: "Limitsiz Yatarak Tedavi (%100 Kapsam)", description: "Ameliyat, yoğun bakım, kemoterapi, diyaliz, oda-refakatçi giderleri", included: true },
      { title: "Yılda 10 Adet Ayakta Muayene & Tanı", description: "Uzman hekim muayenesi, laboratuvar testleri, MR, BT, ultrason tetkikleri", included: true },
      { title: "Yıllık Kapsamlı VIP Check-Up", description: "Ücretsiz kardiyoloji, kan tahlilleri, akciğer filmi ve EKG taraması", included: true },
      { title: "Diş Sağlığı Paketi & Temizlik", description: "Yılda 1 kez ücretsiz diş hekimi muayenesi, röntgen ve diş taşı temizliği", included: true },
      { title: "Evde Hemşire & Ameliyat Sonrası Bakım", description: "Taburculuk sonrası evde profesyonel tıbbi bakım desteği", included: true },
      { title: "7/24 Online Doktor & Diyetisyen", description: "Görüntülü sınırsız uzman hekim, psikolog ve beslenme danışmanlığı", included: true },
    ],
    benefits: [
      "Acıbadem, Memorial, Medical Park, Florence Nightingale geniş hastane ağı",
      "Aile poliçelerinde %10 - %15 ek kurumsal indirim",
      "Ödenen primin %15 - %40'ı oranında gelir vergisi matrah indirimi",
      "3 yıl kesintisiz poliçe sonrasında Ömür Boyu Yenileme Garantisi (ÖBYG)",
    ],
    requiredDocs: ["TC Kimlik Numarası", "Doğum Tarihi"],
    faqs: [
      {
        question: "TSS primlerini vergiden nasıl düşebilirim?",
        answer:
          "193 sayılı Gelir Vergisi Kanunu'nun 63/3 ve 89/1 maddeleri uyarınca; kendiniz, eşiniz ve küçük çocuklarınız için ödediğiniz sağlık sigortası primlerini brüt maaşınızın %15'ini aşmamak kaydıyla gelir vergisi matrahınızdan indirebilirsiniz.",
      },
    ],
  },
  {
    id: "ozel-saglik",
    slug: "ozel-saglik",
    title: "Özel Sağlık Sigortası (ÖSS)",
    shortDesc: "SGK bağımsız, Amerikan Hastanesi ve VKV dahil Türkiye ve dünyanın en seçkin sağlık kuruluşlarında limitsiz tedavi.",
    fullDesc:
      "Özel Sağlık Sigortası; SGK zorunluluğu olmadan Türkiye'nin ve dünyanın en prestijli hastanelerinde dilediğiniz hekimi ve hastaneyi seçme özgürlüğü sunar. Genişletilmiş doğum teminatı, yurt dışı acil/yatarak tedavi, ileri teknoloji robotik cerrahi ve VIP oda ayrıcalıkları ile sağlığınızı en üst düzeyde korur.",
    category: "saglik",
    categoryName: "Sağlık & Yaşam Güvenceleri",
    icon: "Activity",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80",
    popular: false,
    mandatory: false,
    startingPriceEstimate: "Özel VIP Tarifeler",
    suitableFor: "Üst düzey yöneticiler, iş insanları ve uluslararası sağlık güvencesi arayan bireyler",
    coverages: [
      { title: "Limitsiz Yatarak & Cerrahi Tedavi", description: "Tüm cerrahi müdahaleler, özel süit oda, anestezi ve yoğun bakım", included: true },
      { title: "Genişletilmiş Ayakta Tedavi & İlaç", description: "İlaç giderleri, fizik tedavi, ileri tanı ve genetik tarama testleri", included: true },
      { title: "Doğum & Hamilelik Rutinleri", description: "Doğum eylemi, sezaryen, rutin gebelik tahlilleri ve yenidoğan bakımı", included: true },
      { title: "Yurt Dışı Tedavi Güvencesi", description: "Avrupa, ABD ve Asya'nın en prestijli tıp merkezlerinde tedavi", included: true },
    ],
    benefits: [
      "Amerikan Hastanesi, Koç Üniversitesi Hastanesi, Anadolu Sağlık Merkezi tam erişim",
      "Kişiselleştirilebilir katılım payı ve limit seçenekleri",
      "Yüksek gelir vergisi indirimi optimizasyonu",
    ],
    requiredDocs: ["TC Kimlik No", "Sağlık Beyan Formu"],
    faqs: [
      {
        question: "Özel Sağlık Sigortasında doğum teminatı ne zaman başlar?",
        answer:
          "Sigorta şirketlerine göre genellikle poliçe başlangıcından itibaren 6 ila 12 ay arasında bekleme süresi uygulanır.",
      },
    ],
  },
  {
    id: "konut-sigortasi",
    slug: "konut-sigortasi",
    title: "Geniş Kapsamlı Konut & Eşya Sigortası",
    shortDesc: "Evinizi, lüks dekorasyonunuzu, eşyalarınızı yangın, su baskını, hırsızlık, deprem farkı ve komşuluk zararlarına karşı koruyun.",
    fullDesc:
      "Konut Sigortası, gayrimenkulünüzün bina yapısını ve içerisindeki tüm mobilya, beyaz eşya, elektronik cihaz ve değerli eşyalarınızı yangın, dahili su patlamaları, sel, fırtına, hırsızlık, cam kırılması ve komşulara verilebilecek zararlara karşı komple güvenceye alır.",
    category: "konut",
    categoryName: "Mülk & Konut Güvenceleri",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
    popular: true,
    mandatory: false,
    startingPriceEstimate: "Günde Birkaç TL'ye",
    suitableFor: "Ev sahipleri, lüks rezidans sakinleri ve kiracılar",
    coverages: [
      { title: "Yangın, Yıldırım, İnfilak & Duman", description: "Bina ana yapısında ve eşyalarda meydana gelen yangın zararları", included: true },
      { title: "Dahili Su Patlaması & Sel/Su Baskını", description: "Patlayan borular, musluk arızaları, sel ve zemin suyu sızıntıları", included: true },
      { title: "Hırsızlık & Eşya / Kasa Teminatı", description: "Çalınan eşyalar, kapı-pencere tahribatı ve nakit/mücevher zararları", included: true },
      { title: "Komşuluk & Kiracı Mali Mesuliyeti", description: "Sizin dairenizden alt/yan komşuya sızan su ve yangın zararlarının tazmini", included: true },
      { title: "Deprem & Yanardağ Püskürmesi (DASK Üzeri)", description: "DASK tavan limitini aşan lüks dekorasyon ve bina yeniden yapım farkı", included: true },
      { title: "Ücretsiz Asistans (Çilingir, Tesisat, Kombi)", description: "Yılda 3 kez ücretsiz çilingir, su tamiratı ve yıllık kombi/klima bakımı", included: true },
      { title: "Cam, Ayna ve İndüksiyon Ocak Kırılması", description: "Pencereler, balkon camları, vitrin ve ankastre ocak kırılmaları", included: true },
      { title: "Elektronik Cihaz & Voltaj Dalgalanması", description: "Yüksek voltaj sebebiyle yanan TV, buzdolabı ve bilgisayar anakartları", included: true },
    ],
    benefits: [
      "Kiracılar için sadece eşya paketleri",
      "Geçici ikametgah ve kira kaybı karşılama teminatı",
      "6 şirketin en kapsamlı teminat havuzu",
    ],
    requiredDocs: ["Konut Adresi veya 10 Haneli UAVT Kodu", "TC Kimlik No"],
    faqs: [
      {
        question: "DASK varken neden ayrıca Konut Sigortası yaptırmalıyım?",
        answer:
          "DASK kanunen zorunlu olup yalnızca deprem hasarlarını ve binanın kaba inşaat maliyetini karşılar. Eşyalarınızı, dekorasyonu, su tesisatı patlamasını, yangını ve hırsızlığı Konut Sigortası karşılar.",
      },
    ],
  },
  {
    id: "dask",
    slug: "dask",
    title: "DASK (Zorunlu Deprem Sigortası)",
    shortDesc: "Doğal Afet Sigortaları Kurumu güvencesiyle deprem, yangın, tsunami ve yer kaymasının konutunuza verdiği zararları karşılayan yasal poliçe.",
    fullDesc:
      "6305 sayılı Afet Sigortaları Kanunu gereğince belediye sınırları içindeki tüm meskenlerin yaptırmak zorunda olduğu devlet destekli deprem sigortasıdır. Depremin doğrudan yol açtığı hasarlar ile deprem sonucu meydana gelen yangın, patlama ve tsunamiyi teminat altına alır.",
    category: "konut",
    categoryName: "Mülk & Konut Güvenceleri",
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80",
    popular: true,
    mandatory: true,
    startingPriceEstimate: "Devlet Resmi Tarifesi",
    suitableFor: "Tapulu tüm mesken, apartman dairesi ve müstakil konut sahipleri",
    coverages: [
      { title: "Deprem Ana Bina Hasarları", description: "Temeller, taşıyıcı kolonlar, ana duvarlar, merdivenler, tavan ve tabanlar", included: true },
      { title: "Deprem Kaynaklı Yangın & İnfilak", description: "Deprem esnasında veya sonrasında patlayan gaz ve elektrik yangınları", included: true },
      { title: "Deprem Sonucu Tsunami Zararları", description: "Kıyı bölgelerde deprem dalgalarının binalara verdiği fiziki tahribat", included: true },
      { title: "Eşya ve Mobilya Hasarları", description: "DASK eşyaları kapsamaz (Konut Eşya poliçesi gerekir)", included: false },
    ],
    benefits: [
      "UAVT Adres Kodu ile 1 dakikada resmi poliçe üretimi",
      "Tapu müdürlükleri ve abonelik daireleri için e-imzalı karekodlu poliçe",
      "Her yıl yenileyenlere %10 - %20 devlet yenileme indirimi",
    ],
    requiredDocs: ["10 Haneli UAVT Adres Kodu", "Malik TCKN", "Bina İnşa Yılı ve Brüt m²"],
    faqs: [
      {
        question: "UAVT Adres Kodumu nasıl öğrenebilirim?",
        answer:
          "e-Devlet üzerinden veya acentemize konutunuzun adres bilgilerini ileterek 30 saniye içinde sistemden sorgulatabilirsiniz.",
      },
    ],
  },
  {
    id: "isyeri-sigortasi",
    slug: "isyeri-sigortasi",
    title: "Kurumsal İşyeri & Ticari Paket Sigortası",
    shortDesc: "Fabrika, plaza, mağaza, depo ve ofislerinizi yangın, hırsızlık, iş durması, makine kırılması ve mali sorumluluk risklerine karşı güvenceye alın.",
    fullDesc:
      "İşyeri Sigortası; işletmenizin faaliyet gösterdiği binayı, demirbaşları, üretim makinelerini, emtiasını (stoktaki ticari mallarını) ve kasa muhteviyatını yangın, su basması, soygun, iş durması/kar kaybı, işveren mali mesuliyet ve 3. şahıs sorumluluk risklerine karşı tek bir kurumsal sözleşmeyle güvence altına alır.",
    category: "isyeri",
    categoryName: "Kurumsal & Endüstriyel Riskler",
    icon: "Briefcase",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80",
    popular: true,
    mandatory: false,
    startingPriceEstimate: "Sektörel Risk Analizi ile",
    suitableFor: "KOBİ'ler, sanayi kuruluşları, lojistik depoları, perakende zincirleri, ofisler",
    coverages: [
      { title: "Yangın, Duman, İnfilak & Yıldırım", description: "Fabrika, depo ve ofis binaları ile içindeki tüm emtia ve demirbaşlar", included: true },
      { title: "İş Durması & Kar Kaybı Teminatı", description: "Hasar sonrası faaliyet durduğunda ciro, sabit giderler ve kar kaybı tazmini", included: true },
      { title: "İşveren Mali Mesuliyet (İMM)", description: "İş kazalarında personele veya SGK rücularına karşı işverenin korunması", included: true },
      { title: "Üçüncü Şahıs Sorumluluk", description: "Müşterilere, ziyaretçilere veya komşu parsellere gelebilecek zararlar", included: true },
      { title: "Makine Kırılması & Elektronik Cihaz", description: "Üretim parkuru, jeneratör, trafo, sunucu ve bilgisayar arızaları", included: true },
      { title: "Ticari Hırsızlık & Kasa Soygunu", description: "Malların çalınması, kasadaki nakit ve kıymetli evrak soygunları", included: true },
    ],
    benefits: [
      "Ücretsiz yerinde risk mühendisliği ve eksper raporlaması",
      "Poliçe primlerinin tamamını kurumlar vergisi matrahından gider yazabilme",
      "Taksitli ödeme ve kurumsal reasürans desteği",
    ],
    requiredDocs: ["Vergi Levhası & Faaliyet Belgesi", "İşyeri Açık Adresi", "Demirbaş/Makine/Emtia Yaklaşık Değeri"],
    faqs: [
      {
        question: "İşyeri sigortası primleri vergiden düşülebilir mi?",
        answer:
          "Evet, Gelir Vergisi Kanunu ve Kurumlar Vergisi Kanunu uyarınca işletmeniz adına düzenlenen işyeri sigortası primlerinin %100'ü doğrudan gider yazılabilir.",
      },
    ],
  },
  {
    id: "seyahat-saglik",
    slug: "seyahat-saglik",
    title: "Yurt Dışı Seyahat Sağlık Sigortası",
    shortDesc: "Schengen vizesi ve yurt dışı seyahatleriniz için 30.000 € teminatlı, resmi konsolosluk onaylı uluslararası sağlık güvencesi.",
    fullDesc:
      "Tüm Avrupa Birliği (Schengen) ülkeleri, ABD, İngiltere ve dünya genelindeki seyahatlerinizde aniden karşılaşabileceğiniz hastalık ve kaza durumlarında ayakta ve yatarak tedavi masraflarını, acil tıbbi nakil, kayıp bagaj ve seyahat iptali risklerini 30.000 Euro teminatla karşılar.",
    category: "seyahat",
    categoryName: "Seyahat & Vize Güvenceleri",
    icon: "Plane",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=80",
    popular: false,
    mandatory: false,
    startingPriceEstimate: "5 Dakikada Hazır E-Poliçe",
    suitableFor: "Yurt dışına turist, iş insanı, fuar katılımcısı veya öğrenci (Erasmus) olarak gidenler",
    coverages: [
      { title: "30.000 € Tıbbi Tedavi Teminatı", description: "Schengen kriterlerine %100 uyumlu hastane, doktor ve ilaç giderleri", included: true },
      { title: "Tıbbi Nakil & Ülkeye Geri Gönderme", description: "Hayati durumlarda ambulans uçak ve refakatçi transfer masrafları", included: true },
      { title: "Kayıp / Hasarlı Bagaj Tazminatı", description: "Havalimanında kaybolan valizlerin bulunması ve tazminat ödemesi", included: true },
      { title: "Seyahat İptali & Gecikme Koruması", description: "Acil sağlık sebebiyle seyahate gidememe durumunda otel/uçak bedeli", included: true },
    ],
    benefits: [
      "Vize başvurularında %100 geçerlilik garantisi",
      "Karekodlu, ıslak imzaya eşdeğer PDF formatında anında teslim",
      "1 haftalıktan 1 yıla kadar çoklu giriş (Multi) opsiyonları",
    ],
    requiredDocs: ["Pasaport No veya TCKN", "Seyahat Tarih Aralığı", "Gidilecek Ülke"],
    faqs: [
      {
        question: "Konsolosluk poliçeyi kabul etmezse ne yapabilirim?",
        answer:
          "Acentemizce düzenlenen poliçeler AB standartlarına ve Schengen direktiflerine %100 uyumlu olup resmi karekod içermektedir. Bugüne kadar hiçbir ret alınmamıştır.",
      },
    ],
  },
  {
    id: "nakliyat-sigortasi",
    slug: "nakliyat-sigortasi",
    title: "Emtia Nakliyat & Lojistik Taşıma Sigortası",
    shortDesc: "Karayolu, denizyolu, havayolu ve demiryolu ile taşınan yüklerinizi Institut Cargo Clauses (All Risks) standartlarında koruyun.",
    fullDesc:
      "Emtia Nakliyat Sigortası; ticari mallarınızın sevk başlangıç noktasından varış noktasına kadar taşınması esnasında meydana gelebilecek kaza, batma, devrilme, ıslanma, çalınma ve hasar risklerini uluslararası Institute Cargo Clauses (A, B, C) güvencesiyle teminat altına alır.",
    category: "nakliyat",
    categoryName: "Kurumsal & Endüstriyel Riskler",
    icon: "Truck",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80",
    popular: false,
    mandatory: false,
    suitableFor: "İthalatçılar, ihracatçılar, toptancılar, üreticiler ve lojistik firmaları",
    coverages: [
      { title: "Institute Cargo Clauses (A) - All Risks", description: "Yükleme, aktarma, seyir ve boşaltmadaki tüm ani ve harici hasarlar", included: true },
      { title: "Tam Ziya (Gemi Batması / Araç Yanması)", description: "Taşıma vasıtasının tamamen yok olması veya batması halleri", included: true },
      { title: "Harp, Grev, Lokavt ve Kargaşalık", description: "Uluslararası deniz ve hava rotalarındaki savaş ve grev riskleri", included: true },
      { title: "Gümrük ve Antrepo Depolama Teminatı", description: "Gümrük sahasında bekleme süresince oluşabilecek risklerin temini", included: true },
    ],
    benefits: [
      "Abonman sözleşmesi ile tüm sevkiyatlarda otomatik bildirim kolaylığı",
      "Uluslararası geçerli İngilizce akreditif uyumlu poliçe",
      "Global hasar gözetim ağı ve hızlı ekspertiz raporlaması",
    ],
    requiredDocs: ["Fatura & Sevk İrsaliyesi / Konşimento", "Sefer Güzergahı ve Taşıma Aracı Tipi"],
    faqs: [
      {
        question: "Abonman nakliyat poliçesi nedir?",
        answer:
          "Yıl içinde çok sayıda sevkiyat yapan işletmeler için hazırlanan bu sözleşme; her yükleme için ayrı poliçe tanzim etme zahmetini ortadan kaldırır.",
      },
    ],
  },
  {
    id: "ferdi-kaza",
    slug: "ferdi-kaza",
    title: "Ferdi Kaza & Yaşam Güvencesi Sigortası",
    shortDesc: "Beklenmedik kazalar sonucu oluşabilecek vefat, sürekli sakatlık ve tedavi masraflarına karşı sevdiklerinize güvence.",
    fullDesc:
      "Ferdi Kaza Sigortası; günlük yaşamda veya mesleki faaliyetler esnasında aniden meydana gelebilecek kazalar neticesinde oluşacak vefat, kalıcı sakatlık ve yüksek tedavi masraflarını toplu tazminat ödemesiyle teminat altına alır.",
    category: "saglik",
    categoryName: "Sağlık & Yaşam Güvenceleri",
    icon: "ShieldPlus",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
    popular: false,
    mandatory: false,
    suitableFor: "Bireyler, çalışanlar ve riskli meslek icra edenler",
    coverages: [
      { title: "Kaza Sonucu Vefat Teminatı", description: "Belirlenen yasal lehtara veya varislere tek seferde toplu nakit ödeme", included: true },
      { title: "Kaza Sonucu Sürekli Sakatlık", description: "Kalıcı uzuv ve fonksiyon kaybı oranına göre yüksek tazminat", included: true },
      { title: "Kaza Tedavi Masrafları", description: "Kaza sonucu oluşan hastane, ameliyat ve ilaç masraflarının tazmini", included: true },
      { title: "Gündelik İş Göremezlik Tazminatı", description: "Hastanede yatılan günler için belirlenen günlük nakit desteği", included: true },
    ],
    benefits: ["Dünyanın her yerinde 7/24 geçerlilik", "Yıllık çok uygun prim tutarları", "Gelir vergisi matrah indirimi"],
    requiredDocs: ["TC Kimlik No", "Meslek Grubu Bilgisi"],
    faqs: [
      {
        question: "Ferdi Kaza Sigortası hangi olayları kaza kabul eder?",
        answer:
          "Sigortalının iradesi dışında aniden ve harici bir etkiyle meydana gelen trafik kazaları, düşme, yanma, gaz zehirlenmesi ve hayvan saldırıları gibi olaylar kaza kapsamındadır.",
      },
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: "case-1",
    sector: "Sanayi & Üretim",
    title: "Tekstil Fabrikası Yangın Hasarı ve 4.8 Milyon ₺ Tazminat Süreci",
    summary:
      "Gaziantep'teki organize sanayi bölgesinde yer alan kumaş üretim tesisinde meydana gelen yangında, acentemizin atadığı bağımsız eksper ve hasar masası sayesinde 18 gün gibi rekor bir sürede 4.820.000 TL tazminat ve kar kaybı ödemesi sigortalı hesabına aktarıldı.",
    timeline: "18 Günde Tam Tahsilat",
    benefit: "Kar Kaybı Teminatı ile Sıfır İflas Riski",
  },
  {
    id: "case-2",
    sector: "Lojistik & Ticari Filo",
    title: "45 Araçlık Filoda Zincirleme Kaza ve Limitsiz İMM Güvencesi",
    summary:
      "İstanbul TEM otoyolunda kurumsal müşterimizin filo aracının karıştığı 4 araçlı zincirleme kazada doğan 2.400.000 TL'lik üçüncü şahıs hasarı, poliçeye eklediğimiz Limitsiz İhtiyari Mali Mesuliyet (İMM) teminatı ile şirkete rücu ettirilmeden doğrudan karşılandı.",
    timeline: "Acentemiz Hukuk Masası Yönetti",
    benefit: "2.4 Milyon ₺ Doğrudan Şirket Tasarrufu",
  },
  {
    id: "case-3",
    sector: "Bireysel Sağlık",
    title: "Acil Cerrahi Operasyon ve 0 TL Fark Ücreti ile A Sınıfı Tedavi",
    summary:
      "Müşterimizin eşinin geçirdiği acil kardiyoloji operasyonunda, Acıbadem Maslak Hastanesi'nde doğan 185.000 TL tutarındaki ameliyat, yoğun bakım ve süit oda masrafları Tamamlayıcı Sağlık Sigortası ile 15 dakikada provizyon onaylanarak %100 karşılandı.",
    timeline: "15 Dakikada Provizyon Onayı",
    benefit: "185.000 ₺ Özel Hastane Masrafı Sıfırlandı",
  },
];

export const INSURANCE_COMPANIES: InsuranceCompany[] = [
  {
    id: "quick-sigorta",
    slug: "quick-sigorta",
    name: "Quick Sigorta",
    shortName: "Quick",
    logo: "/companies/quick-sigorta.png",
    description: "Türkiye'nin dijital sigortacılıkta ve finansal kefalet sigortalarında lider kuruluşu. Anında online poliçeleştirme hızı ve geniş teminat ağı.",
    rating: 4.8,
    reviewCount: 3400,
    establishedYear: 2017,
    strengths: ["Ultra Hızlı Dijital Onay", "Finansal Kefalet Sigortası Lideri", "Mobil Entegrasyon"],
    supportedProducts: ["trafik-sigortasi", "kasko", "tamamlayici-saglik", "konut-sigortasi", "dask", "seyahat-saglik", "isyeri-sigortasi"],
    activeContract: true,
  },
  {
    id: "hepiyi-sigorta",
    slug: "hepiyi-sigorta",
    name: "Hepiyi Sigorta",
    shortName: "Hepiyi",
    logo: "/companies/hepiyi-sigorta.png",
    description: "Doğan Holding bünyesinde yeni nesil dijital fiyatlama altyapısıyla en rekabetçi kasko, trafik, sağlık ve konut tekliflerini sunan sigorta şirketi.",
    rating: 4.8,
    reviewCount: 2850,
    establishedYear: 2021,
    strengths: ["En Uygun Fiyat Avantajı", "Yenilikçi Dijital Altyapı", "Hızlı Hasar Çözümü"],
    supportedProducts: ["kasko", "trafik-sigortasi", "tamamlayici-saglik", "konut-sigortasi", "dask", "seyahat-saglik"],
    activeContract: true,
  },
  {
    id: "referans-sigorta",
    slug: "referans-sigorta",
    name: "Referans Sigorta",
    shortName: "Referans",
    logo: "/companies/referans-sigorta.svg",
    description: "Güçlü sermaye yapısı ve köklü sigortacılık tecrübesiyle araç, konut, sağlık ve kurumsal branşlarda güvenilir, hızlı ve modüler poliçe çözümleri.",
    rating: 4.7,
    reviewCount: 2150,
    establishedYear: 1863,
    strengths: ["Güçlü Sermaye Yapısı", "Modüler Kasko & Trafik", "Hızlı Hasar Tazmini"],
    supportedProducts: ["kasko", "trafik-sigortasi", "tamamlayici-saglik", "konut-sigortasi", "dask", "isyeri-sigortasi"],
    activeContract: true,
  },
  {
    id: "koru-sigorta",
    slug: "koru-sigorta",
    name: "Koru Sigorta",
    shortName: "Koru",
    logo: "/companies/koru-sigorta.svg",
    description: "Müşteri odaklı yaklaşımı ve yaygın servis ağıyla oto, konut, işyeri ve sorumluluk branşlarında ekonomik ve kapsamlı güvence sunan sigorta şirketi.",
    rating: 4.7,
    reviewCount: 1900,
    establishedYear: 2011,
    strengths: ["Yaygın Anlaşmalı Servis Ağı", "KOBİ ve Esnaf Paketleri", "Ekonomik Primler"],
    supportedProducts: ["trafik-sigortasi", "kasko", "tamamlayici-saglik", "konut-sigortasi", "dask", "isyeri-sigortasi"],
    activeContract: true,
  },
  {
    id: "mapfre-sigorta",
    slug: "mapfre-sigorta",
    name: "Mapfre Sigorta",
    shortName: "Mapfre",
    logo: "/companies/mapfre-sigorta.png",
    description: "Uluslararası MAPFRE Grubu'nun Türkiye iştiraki. Sağlıkta geniş hastane ağı, kurumsal risk yönetimi ve prestijli oto kasko paketleri.",
    rating: 4.8,
    reviewCount: 2600,
    establishedYear: 1933,
    strengths: ["Global Asistans Ağı", "Geniş Sağlık Networkü", "Hasarsızlık Koruma"],
    supportedProducts: ["kasko", "trafik-sigortasi", "tamamlayici-saglik", "ozel-saglik", "konut-sigortasi", "isyeri-sigortasi", "seyahat-saglik"],
    activeContract: true,
  },
  {
    id: "doga-sigorta",
    slug: "doga-sigorta",
    name: "Doğa Sigorta",
    shortName: "Doğa",
    logo: "/companies/doga-sigorta.svg",
    description: "Güçlü yerli sermaye yapısıyla KOBİ paketlerinde, sağlık, konut ve oto sigortalarında esnek teminat ve avantajlı poliçe alternatifleri.",
    rating: 4.7,
    reviewCount: 2100,
    establishedYear: 2013,
    strengths: ["Yerli Güçlü Sermaye", "Esnek Teminat Seçenekleri", "Geniş Acente & Servis Ağı"],
    supportedProducts: ["kasko", "trafik-sigortasi", "tamamlayici-saglik", "konut-sigortasi", "dask", "isyeri-sigortasi", "seyahat-saglik"],
    activeContract: true,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Engin Karadağ",
    role: "Yönetim Kurulu Başkanı",
    company: "Karadağ Lojistik A.Ş.",
    location: "İstanbul, Levent",
    rating: 5,
    insuranceType: "Filo Kasko & Emtia Nakliyat",
    comment:
      "80 araçlık filomuz ve depolarımız için 8 yıldır CMN Global Sigorta ile çalışıyoruz. Hem prim optimizasyonunda yıllık %25 tasarruf sağladılar hem de kazalarda eksper ve ikame araç tedariğini 2 saatte çözüyorlar. Gerçek bir kurumsal çözüm ortağı.",
    date: "10 Şubat 2026",
    verified: true,
  },
  {
    id: "2",
    name: "Dr. Müge Çetinkaya",
    role: "Başhekim & Klinik Direktörü",
    company: "Çetinkaya Tıp Merkezi",
    location: "Ankara, Çankaya",
    rating: 5,
    insuranceType: "Hekim Mesleki Sorumluluk & TSS",
    comment:
      "Tüm hekim kadromuzun mesleki sorumluluk poliçelerini ve ailemizin tamamlayıcı sağlık sigortalarını titizlikle hazırladılar. Gece yarısı hastane acil provizyonunda dahi danışmanımıza tek telefonla ulaşıp destek alabiliyoruz.",
    date: "24 Ocak 2026",
    verified: true,
  },
  {
    id: "3",
    name: "Bülent Soydan",
    role: "Fabrika Müdürü",
    company: "Soydan Ambalaj Sanayi",
    location: "Kocaeli, Gebze OSB",
    rating: 5,
    insuranceType: "Endüstriyel Yangın & İş Durması",
    comment:
      "Geçmişte sigorta şirketlerinin hasar anında muafiyet bahanesiyle ödeme yapmadığı tecrübelerimiz olmuştu. CMN Global Sigorta poliçemizi öyle şeffaf ve eksiksiz yapılandırdı ki su basması hasarımız 1 haftada kuruşu kuruşuna tazmin edildi.",
    date: "08 Ocak 2026",
    verified: true,
  },
  {
    id: "4",
    name: "Zeynep Arslan",
    role: "Finans Direktörü (CFO)",
    company: "TechGlobal Yazılım A.Ş.",
    location: "İzmir, Bornova",
    rating: 5,
    insuranceType: "Yönetici Sorumluluk (D&O) & ÖSS",
    comment:
      "Yazılım şirketimizin 60 personeli için grup sağlık sigortası ve yönetim kurulu için D&O poliçesi düzenlediler. Vergi indirim avantajları ve poliçe sunumları yönetim kurulumuzdan tam not aldı. Profesyonellikleri için teşekkür ederiz.",
    date: "19 Aralık 2025",
    verified: true,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Teklif almak ücretli mi?",
    answer:
      "Hayır, teklif almak ve anlaşmalı 6 sigorta şirketinin fiyat/teminat karşılaştırmasını yaptırmak %100 ücretsizdir. Poliçeyi onaylayıp satın alma kararı verene kadar hiçbir ücret ödemezsiniz.",
    category: "genel",
    popular: true,
  },
  {
    id: "faq-2",
    question: "Hangi sigorta şirketleriyle çalışıyorsunuz?",
    answer:
      "Quick Sigorta, Hepiyi Sigorta, Referans Sigorta, Koru Sigorta, Mapfre Sigorta ve Doğa Sigorta olmak üzere 6 güçlü sigorta şirketinin yetkili A grubu acentesiyiz.",
    category: "teklif",
    popular: true,
  },
  {
    id: "faq-3",
    question: "Teklif ne kadar sürede hazırlanır?",
    answer:
      "Online teklif sihirbazımız üzerinden formunuzu ilettiğinizde, uzman portföy danışmanlarımız 15 dakika içerisinde tüm şirket havuzlarını tarayarak en uygun 3 karşılaştırmalı teklifi SMS, e-posta veya WhatsApp üzerinden iletir.",
    category: "teklif",
    popular: true,
  },
  {
    id: "faq-4",
    question: "Poliçe sonrası destek sağlıyor musunuz?",
    answer:
      "Evet. Sigortacılık hizmetimiz poliçe tanzimiyle bitmez, asıl süreç sonrasında başlar. Zeyilname işlemleri, adres/plaka değişiklikleri, taksit yönetimi ve yenileme indirimleri dahil tüm süreçlerde özel danışmanınız atanır.",
    category: "police",
    popular: true,
  },
  {
    id: "faq-5",
    question: "Hasar durumunda ne yapmalıyım?",
    answer:
      "Hasar veya kaza anında 7/24 hizmet veren acil hasar masamızı (+90 346 221 82 82) aramanız yeterlidir. Tutanak rehberliği, ücretsiz çekici, ikame araç ve anlaşmalı yetkili servis koordinasyonu ile tazminat dosyanızın takibini acentemiz hukuk ve eksper masası yürütür.",
    category: "hasar",
    popular: true,
  },
  {
    id: "faq-6",
    question: "Online teklif başvurusu güvenli mi?",
    answer:
      "Evet. Tüm başvurularınız 256-Bit SSL şifreleme ve 6698 sayılı KVKK (Kişisel Verilerin Korunması Kanunu) standartlarına %100 uygun olarak korunur. Verileriniz yalnızca teklif tanzimi amacıyla sigorta şirketleriyle güvenli protokoller üzerinden paylaşılır.",
    category: "genel",
    popular: true,
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  {
    href: "/sigorta",
    label: "Sigorta Ürünleri",
    hasDropdown: true,
    items: [
      { href: "/sigorta/kasko", label: "Genişletilmiş Kasko", desc: "Limitsiz İMM ve orijinal parça", icon: "CarFront" },
      { href: "/sigorta/trafik-sigortasi", label: "Zorunlu Trafik Sigortası", desc: "Tavan fiyat ve anında onay", icon: "ShieldAlert" },
      { href: "/sigorta/tamamlayici-saglik", label: "Tamamlayıcı Sağlık (TSS)", desc: "Özel hastanelerde 0 TL fark", icon: "HeartPulse" },
      { href: "/sigorta/ozel-saglik", label: "Özel Sağlık Sigortası (ÖSS)", desc: "Seçkin hastanelerde VIP bakım", icon: "Activity" },
      { href: "/sigorta/konut-sigortasi", label: "Geniş Konut & Eşya", desc: "Yangın, su baskını ve hırsızlık", icon: "Home" },
      { href: "/sigorta/dask", label: "DASK Deprem Sigortası", desc: "Zorunlu afet güvencesi", icon: "Building2" },
      { href: "/sigorta/isyeri-sigortasi", label: "Kurumsal İşyeri & KOBİ", desc: "Fabrika, plaza ve iş durması", icon: "Briefcase" },
      { href: "/sigorta/seyahat-saglik", label: "Yurt Dışı Seyahat Sağlık", desc: "Schengen konsolosluk onaylı", icon: "Plane" },
      { href: "/sigorta/nakliyat-sigortasi", label: "Emtia Nakliyat & Taşıma", desc: "All Risks uluslararası güvence", icon: "Truck" },
      { href: "/sigorta/ferdi-kaza", label: "Ferdi Kaza & Yaşam", desc: "Yüksek tazminatlı koruma", icon: "ShieldPlus" },
    ],
  },
  { href: "/sigorta-sirketleri", label: "Sigorta Şirketleri" },
  { href: "/blog", label: "Sigorta Rehberi" },
  { href: "/sehirler", label: "Hizmet Bölgelerimiz" },
  { href: "/#neden-biz", label: "Neden Biz?" },
  { href: "/iletisim", label: "İletişim" },
];

export const TURKEY_CITIES: CityData[] = [
  {
    plateNumber: "01",
    slug: "adana",
    name: "Adana",
    region: "Akdeniz",
    earthquakeZone: "2. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["kasko", "trafik-sigortasi", "tamamlayici-saglik", "isyeri-sigortasi"],
    keyAdvice: "Tarımsal sanayi, narenciye depolama ve yoğun şehir içi trafik sebebiyle genişletilmiş kasko ve işyeri paketleri Adana'da önceliklidir.",
    description: "Adana genelinde 6 sigorta şirketinin Kasko, Zorunlu Trafik, Tamamlayıcı Sağlık ve İşyeri sigortası tekliflerini 15 dakikada karşılaştırın. Acıbadem Adana, Medline ve Başkent Hastaneleri anlaşmalı poliçeler.",
  },
  {
    plateNumber: "02",
    slug: "adiyaman",
    name: "Adıyaman",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "konut-sigortasi", "ferdi-kaza", "trafik-sigortasi"],
    keyAdvice: "Doğu Anadolu Fay Hattı kuşağında yer alması nedeniyle DASK ve DASK üzeri tam kapsamlı Konut Deprem teminatı hayati önem taşır.",
    description: "Adıyaman ili için DASK Zorunlu Deprem Sigortası, geniş kapsamlı konut ve araç sigortalarında en uygun prim alternatiflerini karşılaştırıyoruz.",
  },
  {
    plateNumber: "03",
    slug: "afyonkarahisar",
    name: "Afyonkarahisar",
    region: "Ege",
    earthquakeZone: "2. Derece",
    trafficDensity: "Orta",
    popularProducts: ["kasko", "trafik-sigortasi", "isyeri-sigortasi", "dask"],
    keyAdvice: "Kavşak şehri konumu nedeniyle transit ağır vasıta trafiğinde İMM limitli kasko ve termal tesis/gıda işletmeleri için ticari paketler önerilir.",
    description: "Afyonkarahisar genelinde araç, konut, sağlık ve ticari mermer/gıda tesisleri için 6 şirketten karşılaştırmalı sigorta teklifi.",
  },
  {
    plateNumber: "04",
    slug: "agri",
    name: "Ağrı",
    region: "Doğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "dask", "ferdi-kaza"],
    keyAdvice: "Sert kış iklimi, don, buzlanma ve çığ risklerine karşı kasko poliçesinde doğal afetler ve çekici teminatının muafiyetsiz olması şarttır.",
    description: "Ağrı ilinde kış şartlarına uygun kasko, zorunlu trafik ve DASK poliçelerinde en avantajlı fiyatlar.",
  },
  {
    plateNumber: "05",
    slug: "amasya",
    name: "Amasya",
    region: "Karadeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "konut-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Kuzey Anadolu Fay Hattı üzerinde yer alan Amasya'da konut ve işyeri deprem teminatları ile taşkın/sel koruması kritiktir.",
    description: "Amasya genelinde konut, işyeri ve araç sigortalarında 6 şirketin resmi fiyat havuzunu kıyaslayın.",
  },
  {
    plateNumber: "06",
    slug: "ankara",
    name: "Ankara",
    region: "İç Anadolu",
    earthquakeZone: "4. Derece",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["kasko", "tamamlayici-saglik", "ozel-saglik", "trafik-sigortasi", "isyeri-sigortasi"],
    keyAdvice: "Eskişehir Yolu, Konya Yolu ve Çevre Yolu akslarındaki yüksek kaza riskine karşı Limitsiz İMM'li kasko ve Bayındır, Güven, TOBB ETÜ hastaneleri için TSS/ÖSS önerilir.",
    description: "Başkent Ankara'da Çankaya, Yenimahalle, Keçiören ve tüm ilçeler için Kasko, Tamamlayıcı Sağlık, Özel Sağlık ve Kurumsal Sigortalarda 6 şirket karşılaştırması.",
  },
  {
    plateNumber: "07",
    slug: "antalya",
    name: "Antalya",
    region: "Akdeniz",
    earthquakeZone: "2. Derece",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["kasko", "isyeri-sigortasi", "tamamlayici-saglik", "konut-sigortasi"],
    keyAdvice: "Hortum, fırtına, aşırı yağış sel riskleri ve turizm sezonundaki kiralık/yabancı plaka yoğunluğu sebebiyle geniş kasko ve otel/işyeri paketleri şarttır.",
    description: "Antalya, Alanya, Manavgat ve tüm ilçelerde turizm tesisleri, yabancı sağlık sigortası, kasko ve konut koruması.",
  },
  {
    plateNumber: "08",
    slug: "artvin",
    name: "Artvin",
    region: "Karadeniz",
    earthquakeZone: "2. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["kasko", "trafik-sigortasi", "dask", "ferdi-kaza"],
    keyAdvice: "Dik yamaçlar, heyelan, kaya düşmesi ve sel taşkınlarına karşı kaskoda doğal afetler klozu eksiksiz seçilmelidir.",
    description: "Artvin genelinde engebeli arazi ve heyelan risklerine karşı tam koruma sağlayan sigorta alternatifleri.",
  },
  {
    plateNumber: "09",
    slug: "aydin",
    name: "Aydın",
    region: "Ege",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["dask", "konut-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Büyük Menderes grabeni fay hattı sebebiyle 1. derece deprem bölgesidir. DASK ve yazlık konut sigortası olmazsa olmazdır.",
    description: "Aydın, Kuşadası, Didim ve Efeler'de yazlık/kışlık konut, DASK, kasko ve sağlık sigortası çözümleri.",
  },
  {
    plateNumber: "10",
    slug: "balikesir",
    name: "Balıkesir",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["dask", "kasko", "konut-sigortasi", "isyeri-sigortasi"],
    keyAdvice: "Kuzey Ege ve Marmara geçiş aksındaki Balıkesir'de hem sanayi tesisleri hem de Edremit/Ayvalık yazlık konut koruması öne çıkar.",
    description: "Balıkesir, Bandırma, Edremit ve Ayvalık için 6 şirketten resmi teklif karşılaştırması.",
  },
  {
    plateNumber: "11",
    slug: "bilecik",
    name: "Bilecik",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "dask", "kasko", "trafik-sigortasi"],
    keyAdvice: "Seramik sanayi ve organize sanayi tesisleri için makine kırılması ve iş durması teminatları kritiktir.",
    description: "Bilecik ve Bozüyük sanayi kuruluşları ve konutları için kurumsal sigorta danışmanlığı.",
  },
  {
    plateNumber: "12",
    slug: "bingol",
    name: "Bingöl",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "konut-sigortasi", "ferdi-kaza", "trafik-sigortasi"],
    keyAdvice: "Kuzey ve Doğu Anadolu faylarının kesişim noktasında bulunan Bingöl'de DASK poliçesinin zamanında yenilenmesi şarttır.",
    description: "Bingöl ilinde deprem ve doğal afet korumalı konut ve araç sigortası fiyatları.",
  },
  {
    plateNumber: "13",
    slug: "bitlis",
    name: "Bitlis",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "kasko", "trafik-sigortasi", "konut-sigortasi"],
    keyAdvice: "Yoğun kar yağışı ve çığ risklerine karşı bina çökmesi ve araç kasko koruması dikkatle incelenmelidir.",
    description: "Bitlis ve Tatvan ilçelerinde araç ve konut sigortasında en uygun taksit seçenekleri.",
  },
  {
    plateNumber: "14",
    slug: "bolu",
    name: "Bolu",
    region: "Karadeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["kasko", "trafik-sigortasi", "dask", "isyeri-sigortasi"],
    keyAdvice: "Anadolu Otoyolu ve D-100 geçiş güzergahındaki Bolu'da kaza riski yüksektir; çekici ve İMM teminatı yüksek tutulmalıdır.",
    description: "Bolu genelinde otoyol ve kış şartlarına uygun kasko ve DASK poliçeleri.",
  },
  {
    plateNumber: "15",
    slug: "burdur",
    name: "Burdur",
    region: "Akdeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "trafik-sigortasi", "kasko", "isyeri-sigortasi"],
    keyAdvice: "Göller Bölgesi fay hatları üzerinde yer alması sebebiyle mermer işletmeleri ve konutlarda DASK önceliklidir.",
    description: "Burdur ve Bucak ilçelerinde mermer sanayi ve bireysel poliçe teklifleri.",
  },
  {
    plateNumber: "16",
    slug: "bursa",
    name: "Bursa",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["isyeri-sigortasi", "kasko", "tamamlayici-saglik", "dask", "nakliyat-sigortasi"],
    keyAdvice: "Otomotiv ana/yan sanayi ve tekstil fabrikaları için emtia nakliyat, işveren mali mesuliyet ve Medicana, Doruk, Acıbadem Bursa TSS ağları.",
    description: "Bursa Nilüfer, Osmangazi, İnegöl ve tüm sanayi bölgelerinde kurumsal fabrika, filo kasko ve TSS çözümleri.",
  },
  {
    plateNumber: "17",
    slug: "canakkale",
    name: "Çanakkale",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "kasko", "konut-sigortasi", "ferdi-kaza"],
    keyAdvice: "Kuzey Ege fırtınaları ve 1. derece sismik risk nedeniyle tekne, yazlık konut ve DASK güvencesi tavsiye edilir.",
    description: "Çanakkale merkez, Biga, Gelibolu ve adalarda konut, kasko ve tarımsal işletme sigortaları.",
  },
  {
    plateNumber: "18",
    slug: "cankiri",
    name: "Çankırı",
    region: "İç Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "trafik-sigortasi", "kasko", "konut-sigortasi"],
    keyAdvice: "Kuzey Anadolu Fay zonuna yakınlığı sebebiyle konutlarda deprem ve dahili su teminatları ön plandadır.",
    description: "Çankırı genelinde bütçenize en uygun zorunlu trafik ve DASK teklifleri.",
  },
  {
    plateNumber: "19",
    slug: "corum",
    name: "Çorum",
    region: "Karadeniz",
    earthquakeZone: "2. Derece",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "kasko", "trafik-sigortasi", "dask"],
    keyAdvice: "Makine imalatı ve un/yem sanayi tesisleri için yangın, elektronik cihaz ve makine kırılması paketleri önerilir.",
    description: "Çorum sanayisi ve araç sahipleri için 6 sigorta şirketinden karşılaştırma tablosu.",
  },
  {
    plateNumber: "20",
    slug: "denizli",
    name: "Denizli",
    region: "Ege",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["isyeri-sigortasi", "nakliyat-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Tekstil ihracatı ve kablo sanayinde emtia nakliyat (All Risks) ve 1. derece fay hattı konut paketleri zorunludur.",
    description: "Denizli Organize Sanayi ve ihracatçı firmalar için global nakliyat ve kurumsal sigortalar.",
  },
  {
    plateNumber: "21",
    slug: "diyarbakir",
    name: "Diyarbakır",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["tamamlayici-saglik", "kasko", "trafik-sigortasi", "isyeri-sigortasi"],
    keyAdvice: "Bölgesel sağlık merkezi konumuyla Memorial Diyarbakır ve Dicle hastanelerinde geçerli Tamamlayıcı Sağlık öne çıkar.",
    description: "Diyarbakır Bağlar, Kayapınar, Sur ve Yenişehir ilçelerinde sağlık, kasko ve ticari paketler.",
  },
  {
    plateNumber: "22",
    slug: "edirne",
    name: "Edirne",
    region: "Marmara",
    earthquakeZone: "3. Derece",
    trafficDensity: "Orta",
    popularProducts: ["seyahat-saglik", "kasko", "trafik-sigortasi", "isyeri-sigortasi"],
    keyAdvice: "Avrupa sınır kapısı konumuyla Schengen vizesine tam uyumlu 30.000 € teminatlı Seyahat Sağlık Sigortası en çok talep edilen üründür.",
    description: "Edirne ve Kapıkule hattında yurtdışı seyahat sağlık, yeşil kart ve kasko hizmetleri.",
  },
  {
    plateNumber: "23",
    slug: "elazig",
    name: "Elazığ",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "konut-sigortasi", "tamamlayici-saglik", "kasko"],
    keyAdvice: "Doğu Anadolu Fay zonundaki Elazığ'da yeni yapıların DASK ve eşya sigortasıyla tam korunması gerekir.",
    description: "Elazığ genelinde deprem güvenceli konut ve uygun primli araç sigortaları.",
  },
  {
    plateNumber: "24",
    slug: "erzincan",
    name: "Erzincan",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "konut-sigortasi", "kasko", "ferdi-kaza"],
    keyAdvice: "Kuzey Anadolu Fay zonunun en aktif segmentinde yer alan Erzincan'da DASK ve tam konut koruması önceliklidir.",
    description: "Erzincan ili için deprem, kasko ve ferdi kaza poliçelerinde anında fiyat karşılaştırması.",
  },
  {
    plateNumber: "25",
    slug: "erzurum",
    name: "Erzurum",
    region: "Doğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Orta",
    popularProducts: ["kasko", "tamamlayici-saglik", "trafik-sigortasi", "dask"],
    keyAdvice: "Palandöken kış turizmi, eksi 30 dereceye varan soğuklar ve don hasarlarına karşı akü/çekici asistansı geniş kasko şarttır.",
    description: "Erzurum genelinde kış şartlarına dayanıklı kasko, sağlık ve konut sigortası seçenekleri.",
  },
  {
    plateNumber: "26",
    slug: "eskisehir",
    name: "Eskişehir",
    region: "İç Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["tamamlayici-saglik", "kasko", "isyeri-sigortasi", "dask"],
    keyAdvice: "Öğrenci ve genç nüfus yoğunluğu ile Acıbadem Eskişehir ve Ümit Hastaneleri anlaşmalı TSS poliçeleri çok popülerdir.",
    description: "Eskişehir Tepebaşı ve Odunpazarı ilçelerinde sağlık, kasko ve havacılık/makine sanayi sigortaları.",
  },
  {
    plateNumber: "27",
    slug: "gaziantep",
    name: "Gaziantep",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["isyeri-sigortasi", "nakliyat-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Türkiye'nin en büyük Organize Sanayi Bölgelerinden birine sahip Gaziantep'te yangın, iş durması, emtia ve filo kasko kritiktir.",
    description: "Gaziantep OSB sanayi tesisleri, ihracat nakliyat ve filo sigortalarında kurumsal çözümler.",
  },
  {
    plateNumber: "28",
    slug: "giresun",
    name: "Giresun",
    region: "Karadeniz",
    earthquakeZone: "3. Derece",
    trafficDensity: "Orta",
    popularProducts: ["kasko", "konut-sigortasi", "dask", "trafik-sigortasi"],
    keyAdvice: "Fındık tarımı, sel, heyelan ve aşırı Karadeniz yağışlarına karşı tarımsal depo ve araç su baskını teminatları gereklidir.",
    description: "Giresun ve Bulancak'ta fındık depoları, araç ve konut sigortası fiyatları.",
  },
  {
    plateNumber: "29",
    slug: "gumushane",
    name: "Gümüşhane",
    region: "Karadeniz",
    earthquakeZone: "3. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "dask", "ferdi-kaza"],
    keyAdvice: "Engebeli dağ yolları ve tünel güzergahları sebebiyle asistans ve çekici limiti yüksek kasko tercih edilmelidir.",
    description: "Gümüşhane genelinde bütçenize uygun zorunlu trafik ve kasko teklifleri.",
  },
  {
    plateNumber: "30",
    slug: "hakkari",
    name: "Hakkari",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "trafik-sigortasi", "ferdi-kaza", "kasko"],
    keyAdvice: "Sarp coğrafya ve sismik riskler nedeniyle DASK ve kaza teminatları ön plandadır.",
    description: "Hakkari ve Yüksekova ilçelerinde zorunlu sigortalar ve araç kasko poliçeleri.",
  },
  {
    plateNumber: "31",
    slug: "hatay",
    name: "Hatay",
    region: "Akdeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["dask", "konut-sigortasi", "isyeri-sigortasi", "kasko"],
    keyAdvice: "Yeniden inşa sürecindeki Hatay'da DASK ve inşaat All-Risks sigortaları en temel güvencedir.",
    description: "Hatay Antakya, İskenderun ve tüm ilçelerde yeniden yapılanma sigortaları ve araç kaskoları.",
  },
  {
    plateNumber: "32",
    slug: "isparta",
    name: "Isparta",
    region: "Akdeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "tamamlayici-saglik", "kasko", "isyeri-sigortasi"],
    keyAdvice: "Gül ve elma işleme tesisleri, soğuk hava depoları ve 1. derece fay zonu konutları için kombine poliçeler önerilir.",
    description: "Isparta genelinde tarımsal tesis, konut ve sağlık sigortasında 6 şirket alternatifi.",
  },
  {
    plateNumber: "33",
    slug: "mersin",
    name: "Mersin",
    region: "Akdeniz",
    earthquakeZone: "3. Derece",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["nakliyat-sigortasi", "isyeri-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Mersin Uluslararası Limanı ve lojistik antrepoları sebebiyle emtia nakliyat ve 3. şahıs mali mesuliyet kritik öneme sahiptir.",
    description: "Mersin Liman bölgesi, Tarsus ve Akdeniz ilçelerinde lojistik nakliyat, filo kasko ve sağlık sigortası.",
  },
  {
    plateNumber: "34",
    slug: "istanbul",
    name: "İstanbul",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["kasko", "tamamlayici-saglik", "ozel-saglik", "dask", "isyeri-sigortasi", "konut-sigortasi"],
    keyAdvice: "Türkiye'nin en yoğun trafiği ve lüks araç oranı nedeniyle Kasko'da Limitsiz İMM hayati zorunluluktur. Acıbadem, Memorial, Amerikan Hastanesi ağları ve Marmara deprem riski konut güvencesi.",
    description: "İstanbul Kadıköy, Beşiktaş, Şişli, Ümraniye, Beylikdüzü ve 39 ilçede 6 sigorta şirketinden anında Kasko, TSS, ÖSS, DASK ve Kurumsal Poliçe teklifi.",
  },
  {
    plateNumber: "35",
    slug: "izmir",
    name: "İzmir",
    region: "Ege",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["dask", "kasko", "tamamlayici-saglik", "konut-sigortasi", "isyeri-sigortasi"],
    keyAdvice: "Aktif fay hatları ve lüks kıyı şeridi nedeniyle DASK + Geniş Konut Deprem farkı ile Kent, Medicana, Medical Park İzmir TSS ağları.",
    description: "İzmir Karşıyaka, Bornova, Konak, Çeşme, Urla ve tüm ilçelerde 6 şirket karşılaştırmalı sigorta danışmanlığı.",
  },
  {
    plateNumber: "36",
    slug: "kars",
    name: "Kars",
    region: "Doğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["kasko", "trafik-sigortasi", "dask", "ferdi-kaza"],
    keyAdvice: "Kışın eksi 35 derecelere düşen sıcaklıklarda donma, yolda kalma ve yabani hayvan çarpması kasko teminatlarına dikkat edilmelidir.",
    description: "Kars ve Sarıkamış'ta kış şartlarına uygun kasko ve zorunlu trafik sigortası çözümleri.",
  },
  {
    plateNumber: "37",
    slug: "kastamonu",
    name: "Kastamonu",
    region: "Karadeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "kasko", "konut-sigortasi", "isyeri-sigortasi"],
    keyAdvice: "Kuzey Anadolu Fay zonu güney ilçelerinde etkilidir. Orman ürünleri ve ahşap sanayinde yangın teminatı tam olmalıdır.",
    description: "Kastamonu genelinde konut, işyeri ve araç sigortalarında en iyi fiyat garantisi.",
  },
  {
    plateNumber: "38",
    slug: "kayseri",
    name: "Kayseri",
    region: "İç Anadolu",
    earthquakeZone: "3. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["isyeri-sigortasi", "kasko", "tamamlayici-saglik", "dask"],
    keyAdvice: "Mobilya, çelik kapı ve ev aletleri üretim merkezleri için emtia yangın, makine kırılması ve Acıbadem Kayseri TSS anlaşmaları.",
    description: "Kayseri Melikgazi, Kocasinan ve Organize Sanayi Bölgesinde kurumsal fabrika, sağlık ve kasko çözümleri.",
  },
  {
    plateNumber: "39",
    slug: "kirklareli",
    name: "Kırklareli",
    region: "Marmara",
    earthquakeZone: "4. Derece",
    trafficDensity: "Orta",
    popularProducts: ["seyahat-saglik", "isyeri-sigortasi", "kasko", "trafik-sigortasi"],
    keyAdvice: "Avrupa çıkış kapıları ve Lüleburgaz sanayi koridorunda yer alan Kırklareli'de Seyahat Sağlık ve sanayi tesis sigortaları revaçtadır.",
    description: "Kırklareli ve Lüleburgaz'da vize seyahat sigortası, kurumsal sanayi ve araç poliçeleri.",
  },
  {
    plateNumber: "40",
    slug: "kirsehir",
    name: "Kırşehir",
    region: "İç Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "kasko", "trafik-sigortasi", "tamamlayici-saglik"],
    keyAdvice: "Kuzey kesimlerdeki sismik hareketlilik nedeniyle DASK ve lastik sanayi çalışanları için TSS avantajları.",
    description: "Kırşehir genelinde bütçenize dost araç, sağlık ve konut sigortası alternatifleri.",
  },
  {
    plateNumber: "41",
    slug: "kocaeli",
    name: "Kocaeli",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["isyeri-sigortasi", "nakliyat-sigortasi", "kasko", "tamamlayici-saglik", "dask"],
    keyAdvice: "Türkiye'nin sanayi ve liman başkenti Kocaeli'de kimya/otomotiv tesis All-Risks, emtia nakliyat, filo kasko ve Anadolu Sağlık Merkezi TSS.",
    description: "Kocaeli Gebze, İzmit, Körfez ve Dilovası sanayi bölgelerinde kurumsal fabrika, filo ve sağlık sigortası liderliği.",
  },
  {
    plateNumber: "42",
    slug: "konya",
    name: "Konya",
    region: "İç Anadolu",
    earthquakeZone: "4. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["isyeri-sigortasi", "kasko", "tamamlayici-saglik", "nakliyat-sigortasi"],
    keyAdvice: "Tarım makineleri, otomotiv yan sanayi ve döküm tesisleri için işyeri yangın, makine kırılması ve geniş kapsamlı kasko.",
    description: "Konya Selçuklu, Karatay, Meram ve sanayi sitelerinde 6 şirketten kurumsal ve bireysel sigorta teklifleri.",
  },
  {
    plateNumber: "43",
    slug: "kutahya",
    name: "Kütahya",
    region: "Ege",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "isyeri-sigortasi", "kasko", "trafik-sigortasi"],
    keyAdvice: "Porselen, seramik ve madencilik sanayisi için emtia, işveren mali mesuliyet ve 1. derece fay zonu DASK koruması.",
    description: "Kütahya ve Tavşanlı'da seramik sanayi, maden işletmeleri ve konut sigortaları.",
  },
  {
    plateNumber: "44",
    slug: "malatya",
    name: "Malatya",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "konut-sigortasi", "isyeri-sigortasi", "kasko"],
    keyAdvice: "Deprem sonrası yeniden inşa edilen konut ve kayısı işleme tesislerinde DASK, yangın ve kar kaybı teminatları hayati önemdedir.",
    description: "Malatya genelinde deprem korumalı konut, işyeri ve araç sigortası fiyatları.",
  },
  {
    plateNumber: "45",
    slug: "manisa",
    name: "Manisa",
    region: "Ege",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["isyeri-sigortasi", "kasko", "tamamlayici-saglik", "dask"],
    keyAdvice: "Manisa OSB beyaz eşya ve elektronik devleri için kurumsal risk analizi, iş durması ve Grandmedical / Sekiz Eylül TSS ağları.",
    description: "Manisa Organize Sanayi, Akhisar, Turgutlu ve Salihli'de kurumsal ve bireysel sigorta çözümleri.",
  },
  {
    plateNumber: "46",
    slug: "kahramanmaras",
    name: "Kahramanmaraş",
    region: "Akdeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "konut-sigortasi", "isyeri-sigortasi", "kasko"],
    keyAdvice: "Tekstil ve çelik mutfak eşyası sanayisi ile yeniden kurulan meskenlerde tam değerli DASK ve All-Risks paketleri.",
    description: "Kahramanmaraş genelinde konut, fabrika ve araç sigortalarında 6 şirketin en iyi teklifleri.",
  },
  {
    plateNumber: "47",
    slug: "mardin",
    name: "Mardin",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "3. Derece",
    trafficDensity: "Orta",
    popularProducts: ["trafik-sigortasi", "kasko", "isyeri-sigortasi", "tamamlayici-saglik"],
    keyAdvice: "Uluslararası taşımacılık ve turizm faaliyetlerinde nakliyat CMR ve binek/ticari araç kasko teminatları.",
    description: "Mardin Artuklu, Kızıltepe ve Midyat ilçelerinde lojistik ve bireysel sigorta danışmanlığı.",
  },
  {
    plateNumber: "48",
    slug: "mugla",
    name: "Muğla",
    region: "Ege",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Çok Yüksek",
    popularProducts: ["kasko", "konut-sigortasi", "dask", "tamamlayici-saglik"],
    keyAdvice: "Bodrum, Fethiye, Marmaris yat/tekne sigortaları, lüks villa konut paketleri ve orman yangını/fırtına teminatları.",
    description: "Muğla Bodrum, Fethiye, Marmaris, Datça'da lüks konut, tekne, kasko ve sağlık poliçeleri.",
  },
  {
    plateNumber: "49",
    slug: "mus",
    name: "Muş",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "trafik-sigortasi", "kasko", "ferdi-kaza"],
    keyAdvice: "Yoğun kış şartları ve Doğu Anadolu Fay zonu sebebiyle DASK ve donma/çekici teminatlı kaskolar.",
    description: "Muş ili için en uygun fiyatlı zorunlu trafik ve DASK poliçeleri.",
  },
  {
    plateNumber: "50",
    slug: "nevsehir",
    name: "Nevşehir",
    region: "İç Anadolu",
    earthquakeZone: "4. Derece",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "kasko", "tamamlayici-saglik", "trafik-sigortasi"],
    keyAdvice: "Kapadokya butik otel işletmeleri, balon turizmi ve safari araçları için özel sorumluluk ve kasko teminatları.",
    description: "Nevşehir ve Kapadokya bölgesinde butik otel, turizm ve araç sigortalarında uzman danışmanlık.",
  },
  {
    plateNumber: "51",
    slug: "nigde",
    name: "Niğde",
    region: "İç Anadolu",
    earthquakeZone: "4. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "dask", "tamamlayici-saglik"],
    keyAdvice: "Tarım ve patates/elma soğuk hava depolarında elektrik arızası, bozulma ve yangın teminatları.",
    description: "Niğde ve Bor ilçelerinde uygun taksitli araç ve konut sigortası fiyatları.",
  },
  {
    plateNumber: "52",
    slug: "ordu",
    name: "Ordu",
    region: "Karadeniz",
    earthquakeZone: "3. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["kasko", "tamamlayici-saglik", "konut-sigortasi", "dask"],
    keyAdvice: "Aşırı yağış kaynaklı heyelan, sel ve fındık depolarında su baskını teminatları ile Medical Park Ordu TSS.",
    description: "Ordu Altınordu, Ünye ve Fatsa ilçelerinde sağlık, kasko ve konut poliçeleri.",
  },
  {
    plateNumber: "53",
    slug: "rize",
    name: "Rize",
    region: "Karadeniz",
    earthquakeZone: "4. Derece",
    trafficDensity: "Orta",
    popularProducts: ["kasko", "isyeri-sigortasi", "konut-sigortasi", "dask"],
    keyAdvice: "Türkiye'nin en çok yağış alan ilinde kasko ve konut poliçelerinde sel/su baskını ve heyelan muafiyetsiz olmalıdır.",
    description: "Rize çay fabrikaları, ticari işletmeler ve araçlar için Karadeniz şartlarına özel sigorta.",
  },
  {
    plateNumber: "54",
    slug: "sakarya",
    name: "Sakarya",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["dask", "isyeri-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Kuzey Anadolu Fayı üzerindeki Sakarya'da otomotiv fabrikaları, organize sanayi ve 1. derece konut DASK teminatları.",
    description: "Sakarya Adapazarı, Serdivan, Hendek ve tüm ilçelerde kurumsal sanayi ve bireysel sigortalar.",
  },
  {
    plateNumber: "55",
    slug: "samsun",
    name: "Samsun",
    region: "Karadeniz",
    earthquakeZone: "2. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["tamamlayici-saglik", "kasko", "isyeri-sigortasi", "dask"],
    keyAdvice: "Karadeniz'in ticaret ve sağlık başkentinde VM Medical Park, Medicana Samsun TSS ağları ve liman nakliyat sigortaları.",
    description: "Samsun Atakum, İlkadım ve Bafra'da sağlık, kasko ve ticari işletme sigortası karşılaştırması.",
  },
  {
    plateNumber: "56",
    slug: "siirt",
    name: "Siirt",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "trafik-sigortasi", "kasko", "ferdi-kaza"],
    keyAdvice: "Sismik riskler ve kaza olasılıklarına karşı zorunlu trafik ve DASK güvenceleri.",
    description: "Siirt ilinde bütçenize en uygun sigorta poliçeleri ve taksit seçenekleri.",
  },
  {
    plateNumber: "57",
    slug: "sinop",
    name: "Sinop",
    region: "Karadeniz",
    earthquakeZone: "4. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["kasko", "konut-sigortasi", "dask", "trafik-sigortasi"],
    keyAdvice: "Kıyı balıkçılığı, tekne ve kış fırtınalarına karşı konut çatı uçması ve cam kırılması teminatları.",
    description: "Sinop ve Boyabat'ta konut, tekne ve araç sigortası çözümleri.",
  },
  {
    plateNumber: "58",
    slug: "sivas",
    name: "Sivas",
    region: "İç Anadolu",
    earthquakeZone: "3. Derece",
    trafficDensity: "Orta",
    popularProducts: ["kasko", "tamamlayici-saglik", "isyeri-sigortasi", "dask", "konut-sigortasi"],
    keyAdvice: "CMN Global Sigorta Genel Merkezimizin bulunduğu Sivas'ta; sert kar/buz iklimi, demiryolu/makine sanayisi ve Medicana Sivas TSS anlaşmalı VIP danışmanlık.",
    description: "Sivas Merkez (+90 346 221 82 82) ana ofisimizden tüm Sivaslı hemşehrilerimize ve 81 ile 6 sigorta şirketinin en avantajlı Kasko, Trafik, Sağlık ve Konut teklifleri.",
  },
  {
    plateNumber: "59",
    slug: "tekirdag",
    name: "Tekirdağ",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["isyeri-sigortasi", "kasko", "tamamlayici-saglik", "dask"],
    keyAdvice: "Çorlu ve Çerkezköy dev sanayi havzalarında yangın, makine kırılması, iş durması ve Reyap / Optimed hastaneleri TSS ağları.",
    description: "Tekirdağ Çorlu, Çerkezköy ve Süleymanpaşa sanayi ve konutlarında kurumsal sigorta çözümleri.",
  },
  {
    plateNumber: "60",
    slug: "tokat",
    name: "Tokat",
    region: "Karadeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "konut-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Kuzey Anadolu Fayı üzerinde yer alan Erbaa, Niksar ve Tokat merkezde DASK ve tarımsal işletme paketleri önceliklidir.",
    description: "Tokat, Erbaa, Niksar ve Turhal ilçelerinde 6 sigorta şirketinden anında teklif.",
  },
  {
    plateNumber: "61",
    slug: "trabzon",
    name: "Trabzon",
    region: "Karadeniz",
    earthquakeZone: "4. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["kasko", "tamamlayici-saglik", "isyeri-sigortasi", "dask"],
    keyAdvice: "Dik yamaçlar, aşırı yağış sel riskleri ve Medical Park Trabzon, Yıldızlı hastaneleri için TSS sağlık güvencesi.",
    description: "Trabzon Ortahisar, Akçaabat ve tüm ilçelerde araç kasko, sağlık ve fındık/çay işletme poliçeleri.",
  },
  {
    plateNumber: "62",
    slug: "tunceli",
    name: "Tunceli",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["dask", "konut-sigortasi", "trafik-sigortasi", "ferdi-kaza"],
    keyAdvice: "Kuzey Anadolu ve Doğu Anadolu fay hatları komşuluğunda DASK ve ferdi kaza poliçeleri tavsiye edilir.",
    description: "Tunceli genelinde deprem korumalı konut ve araç sigortası fiyatları.",
  },
  {
    plateNumber: "63",
    slug: "sanliurfa",
    name: "Şanlıurfa",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "3. Derece",
    trafficDensity: "Yüksek",
    popularProducts: ["trafik-sigortasi", "tamamlayici-saglik", "kasko", "isyeri-sigortasi"],
    keyAdvice: "GAP tarım alanları, çırçır fabrikaları ve yoğun traktör/araç trafiğinde genişletilmiş sorumluluk poliçeleri.",
    description: "Şanlıurfa Haliliye, Eyyübiye, Karaköprü ve Siverek'te tarımsal ve bireysel sigorta alternatifleri.",
  },
  {
    plateNumber: "64",
    slug: "usak",
    name: "Uşak",
    region: "Ege",
    earthquakeZone: "2. Derece",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "kasko", "dask", "tamamlayici-saglik"],
    keyAdvice: "Tekstil geri dönüşüm ve seramik fabrikaları için yangın ve kar kaybı teminatları kritik önem taşır.",
    description: "Uşak Organize Sanayi ve il genelinde kurumsal ve bireysel sigorta hizmetleri.",
  },
  {
    plateNumber: "65",
    slug: "van",
    name: "Van",
    region: "Doğu Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["dask", "konut-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Aktif sismik geçmiş nedeniyle yapıların DASK ve DASK üzeri tam konut paketleriyle güvenceye alınması şarttır.",
    description: "Van İpekyolu, Tuşba ve Edremit'te deprem ve kış şartlarına uygun sigorta poliçeleri.",
  },
  {
    plateNumber: "66",
    slug: "yozgat",
    name: "Yozgat",
    region: "İç Anadolu",
    earthquakeZone: "3. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "dask", "tamamlayici-saglik"],
    keyAdvice: "Karasal iklim, yoğun kış buzlanması ve tarımsal faaliyetler için uygun primli kasko ve DASK paketleri.",
    description: "Yozgat ve Sorgun'da araç ve konut sigortasında en uygun fiyat garantisi.",
  },
  {
    plateNumber: "67",
    slug: "zonguldak",
    name: "Zonguldak",
    region: "Karadeniz",
    earthquakeZone: "2. Derece",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "kasko", "ferdi-kaza", "dask"],
    keyAdvice: "Maden, demir-çelik ve enerji santralleri için işveren mali mesuliyet ve tehlikeli maddeler sorumluluk poliçeleri.",
    description: "Zonguldak ve Ereğli sanayi tesisleri, maden işletmeleri ve araç sigortaları.",
  },
  {
    plateNumber: "68",
    slug: "aksaray",
    name: "Aksaray",
    region: "İç Anadolu",
    earthquakeZone: "4. Derece",
    trafficDensity: "Orta",
    popularProducts: ["kasko", "trafik-sigortasi", "isyeri-sigortasi", "dask"],
    keyAdvice: "Otomotiv sanayi yatırımları ve transit kavşak güzergahında yüksek İMM'li kasko önerilir.",
    description: "Aksaray Organize Sanayi ve il genelinde araç ve konut sigortası fiyatları.",
  },
  {
    plateNumber: "69",
    slug: "bayburt",
    name: "Bayburt",
    region: "Karadeniz",
    earthquakeZone: "3. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "dask", "ferdi-kaza"],
    keyAdvice: "Kış mevsiminde zorlu dağ geçitleri nedeniyle çekici/yol yardım teminatı geniş tutulmalıdır.",
    description: "Bayburt genelinde en ekonomik zorunlu trafik ve kasko teklifleri.",
  },
  {
    plateNumber: "70",
    slug: "karaman",
    name: "Karaman",
    region: "İç Anadolu",
    earthquakeZone: "5. Derece (Düşük Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["isyeri-sigortasi", "kasko", "tamamlayici-saglik", "dask"],
    keyAdvice: "Bisküvi, çikolata ve gıda sanayi devleri için makine kırılması, emtia yangın ve filo kaskoları.",
    description: "Karaman gıda organize sanayi ve bireysel sigortalarda 6 şirket karşılaştırması.",
  },
  {
    plateNumber: "71",
    slug: "kirikkale",
    name: "Kırıkkale",
    region: "İç Anadolu",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "kasko", "dask", "trafik-sigortasi"],
    keyAdvice: "Savunma ve petrokimya sanayisi tesisleri için tehlikeli maddeler ve yangın sorumluluk güvenceleri.",
    description: "Kırıkkale ve Yahşihan'da kurumsal tesis ve bireysel araç sigortası çözümleri.",
  },
  {
    plateNumber: "72",
    slug: "batman",
    name: "Batman",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Orta",
    popularProducts: ["tamamlayici-saglik", "trafik-sigortasi", "kasko", "isyeri-sigortasi"],
    keyAdvice: "Petrol arıtma ve tekstil atölyeleri için işveren sorumluluk ve özel sağlık poliçeleri.",
    description: "Batman genelinde sağlık, kasko ve işyeri sigortalarında en uygun primler.",
  },
  {
    plateNumber: "73",
    slug: "sirnak",
    name: "Şırnak",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "3. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "dask", "nakliyat-sigortasi"],
    keyAdvice: "Habur Sınır Kapısı lojistik tır filoları için uluslararası nakliyat ve yeşil kart sigortaları.",
    description: "Şırnak, Cizre ve Silopi'de tır filoları ve bireysel sigortalar.",
  },
  {
    plateNumber: "74",
    slug: "bartin",
    name: "Bartın",
    region: "Karadeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Düşük",
    popularProducts: ["kasko", "konut-sigortasi", "dask", "trafik-sigortasi"],
    keyAdvice: "Nehir taşkını, aşırı yağış sel zararları ve ahşap konut yangın teminatları ön plandadır.",
    description: "Bartın ve Amasra'da sel korumalı konut ve araç kasko poliçeleri.",
  },
  {
    plateNumber: "75",
    slug: "ardahan",
    name: "Ardahan",
    region: "Doğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "dask", "ferdi-kaza"],
    keyAdvice: "Türkgözü Sınır Kapısı ve dondurucu kış şartları için asistansı güçlü kasko paketleri.",
    description: "Ardahan ve Göle'de en uygun fiyatlı zorunlu trafik ve kasko teklifleri.",
  },
  {
    plateNumber: "76",
    slug: "igdir",
    name: "Iğdır",
    region: "Doğu Anadolu",
    earthquakeZone: "2. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "kasko", "seyahat-saglik", "dask"],
    keyAdvice: "Üç ülkeye sınır konumuyla transit taşımacılık ve sınır ötesi seyahat sigortaları.",
    description: "Iğdır genelinde araç, sınır geçiş ve konut sigortası avantajları.",
  },
  {
    plateNumber: "77",
    slug: "yalova",
    name: "Yalova",
    region: "Marmara",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["dask", "isyeri-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Tersaneler bölgesi (Altınova) tekne/gemi inşa All-Risks ve 1. derece fay hattı DASK güvenceleri.",
    description: "Yalova, Altınova tersaneleri ve Çınarcık yazlıklarında sigorta liderliği.",
  },
  {
    plateNumber: "78",
    slug: "karabuk",
    name: "Karabük",
    region: "Karadeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "kasko", "dask", "tamamlayici-saglik"],
    keyAdvice: "Ağır demir-çelik sanayisi için iş kazaları sorumluluk ve Safranbolu tarihi konut yangın koruması.",
    description: "Karabük sanayisi ve Safranbolu konutları için özel sigorta paketleri.",
  },
  {
    plateNumber: "79",
    slug: "kilis",
    name: "Kilis",
    region: "Güneydoğu Anadolu",
    earthquakeZone: "3. Derece",
    trafficDensity: "Düşük",
    popularProducts: ["trafik-sigortasi", "dask", "kasko", "konut-sigortasi"],
    keyAdvice: "Sınır ticareti ve tarımsal zeytinyağı tesisleri için emtia ve zorunlu poliçeler.",
    description: "Kilis ilinde en uygun taksitlerle zorunlu trafik ve DASK sigortaları.",
  },
  {
    plateNumber: "80",
    slug: "osmaniye",
    name: "Osmaniye",
    region: "Akdeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Orta",
    popularProducts: ["isyeri-sigortasi", "dask", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Yassı çelik sanayi tesisleri ve Doğu Akdeniz fay zonu için endüstriyel yangın ve DASK.",
    description: "Osmaniye Organize Sanayi ve il genelinde kurumsal ve bireysel sigorta alternatifleri.",
  },
  {
    plateNumber: "81",
    slug: "duzce",
    name: "Düzce",
    region: "Karadeniz",
    earthquakeZone: "1. Derece (Yüksek Risk)",
    trafficDensity: "Yüksek",
    popularProducts: ["dask", "isyeri-sigortasi", "kasko", "tamamlayici-saglik"],
    keyAdvice: "Kuzey Anadolu Fayı merkez üssü geçmişi nedeniyle DASK ve orman/ahşap sanayi All-Risks poliçeleri.",
    description: "Düzce genelinde 6 sigorta şirketinden deprem, araç ve sanayi poliçe teklifleri.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "kasko-imm-nedir-neden-onemli",
    title: "2026 Kasko Sigortasında İMM (İhtiyari Mali Mesuliyet) Neden Hayatidir?",
    shortDesc:
      "Trafik sigortasının 200.000 TL olan yasal limitini aşan lüks araç ve can zararlarında evinizi ve birikimlerinizi icradan koruyan İMM teminatını derinlemesine inceledik.",
    category: "Oto Sigortaları",
    author: {
      name: "Cemil Çetin",
      role: "Kıdemli Risk Danışmanı & SEGEM Lisanslı Broker",
      credentials: "SEGEM Lisans No: 2011-89420 | 12 Yıllık Sigortacılık Deneyimi",
    },
    publishedAt: "2026-01-15T09:00:00.000Z",
    updatedAt: "2026-08-20T14:30:00.000Z",
    readTimeMinutes: 6,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&h=630&auto=format&fit=crop&q=80",
    tags: ["Kasko", "İMM", "Trafik Kazası", "Tazminat", "Araç Değer Kaybı"],
    relatedProducts: ["kasko", "trafik-sigortasi"],
    content: `
## İhtiyari Mali Mesuliyet (İMM) Nedir?

Karayolları Trafik Kanunu gereğince yaptırılması zorunlu olan Trafik Sigortası, kusurlu olduğunuz bir kazada karşı tarafa vereceğiniz maddi zararları **2026 yılı yasal tarifesi uyarınca araç başına azami 200.000 TL** ile sınırlandırır.

Ancak günümüz Türkiye şartlarında; sıradan bir binek otomobilin dahi piyasa rayici 1.500.000 TL ile 3.000.000 TL arasında değişmektedir. Lüks segment (Mercedes, BMW, Porsche vb.) bir araca çarptığınızda ya da zincirleme bir kazaya sebebiyet verdiğinizde doğacak **1.000.000 TL - 5.000.000 TL arasındaki hasar farkı**, doğrudan sizin şahsi mal varlığınızdan (ev, araba, banka hesapları) icra yoluyla tahsil edilir.

İşte tam bu noktada **İhtiyari Mali Mesuliyet (İMM) Teminatı**, trafik sigortasının limitinin bittiği yerde devreye girerek karşı tarafa verilebilecek milyonlarca liralık zararı üstlenen finansal kalkanınızdır.

---

## 3 Somut Kaza Senaryosu ile İMM İhtiyacı

### Senaryo 1: Lüks Segment Araçla Çarpışma
Trafikte seyir halindeyken 4.000.000 TL değerindeki lüks bir elektrikli araca arkadan çarptınız ve araçta 950.000 TL'lik batarya ve kaporta hasarı oluştu:
* **Zorunlu Trafik Sigortasının Ödediği:** 200.000 TL
* **Açıkta Kalan ve Sizden İstenen Fark:** 750.000 TL
* **İMM Yoksa:** 750.000 TL şahsi borcunuz haline gelir.
* **Limitsiz İMM Varsa:** 750.000 TL'lik farkı sigorta şirketiniz kuruşuna kadar öder.

### Senaryo 2: Zincirleme Kaza
Islak zeminde kayarak 3 farklı aracın karıştığı bir zincirleme kazaya sebebiyet verdiniz. Üç araçta toplam 1.200.000 TL maddi hasar ve 400.000 TL değer kaybı doğdu:
* **Zorunlu Trafik Sigortası Kaza Başına Limit:** 400.000 TL
* **Kalan 1.200.000 TL Tazminat:** İMM poliçeniz yoksa maaşınıza ve gayrimenkulünüze haciz konulmasına sebep olabilir.

---

## İMM Limitleri Nasıl Seçilmelidir?

Sigorta şirketleri poliçelerde farklı İMM limit seçenekleri sunmaktadır:
1. **500.000 TL - 1.000.000 TL (Düşük Limit):** Günümüz enflasyon ve yedek parça maliyetlerinde kesinlikle yetersizdir.
2. **5.000.000 TL - 10.000.000 TL (Orta Limit):** Tekli kazalarda koruma sağlayabilir ancak zincirleme kazalarda risk taşır.
3. **LİMİTSİZ (SINIRSIZ) İMM (Tavsiye Edilen):** Karşı tarafa verilebilecek maddi ve bedeni (vefat/sakatlık) tazminatlarında hiçbir tavan sınır olmadan tam koruma sağlar.

> [!TIP]
> **Uzman Tavsiyesi:** Standart 1.000.000 TL limitli bir kasko poliçesi ile **Limitsiz İMM** poliçesi arasındaki yıllık prim farkı sadece 400 TL - 900 TL arasındadır. Bir kahve parasına geleceğinizi ve mal varlığınızı sınırsız teminat altına alabilirsiniz.

---

## CMN Global Sigorta ile En Uygun İMM'li Kasko Teklifi

Acentemiz; 6 anlaşmalı sigorta şirketinin güncel fiyat havuzunu tarayarak aracınızın marka/modeline en uygun ve Limitsiz İMM içeren kasko poliçelerini 15 dakikada önünüze serer.
    `,
  },
  {
    id: "post-2",
    slug: "tamamlayici-saglik-sigortasi-vergi-indirimi",
    title: "Tamamlayıcı Sağlık Sigortası (TSS) ile %15 - %40 Gelir Vergisi İndirimi Rehberi",
    shortDesc:
      "Kendiniz ve aileniz için yaptırdığınız Tamamlayıcı Sağlık Sigortası primlerini brüt maaşınızdan düşerek nasıl net vergi iadesi alabileceğinizi kanun maddeleriyle açıkladık.",
    category: "Sağlık Sigortaları",
    author: {
      name: "Cemil Çetin",
      role: "Kıdemli Risk Danışmanı & SEGEM Lisanslı Broker",
      credentials: "SEGEM Lisans No: 2011-89420 | 12 Yıllık Sigortacılık Deneyimi",
    },
    publishedAt: "2026-02-01T10:30:00.000Z",
    updatedAt: "2026-08-25T16:00:00.000Z",
    readTimeMinutes: 5,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&h=630&auto=format&fit=crop&q=80",
    tags: ["Sağlık Sigortası", "TSS", "Vergi İndirimi", "Bordro", "Gelir Vergisi Kanunu"],
    relatedProducts: ["tamamlayici-saglik", "ozel-saglik"],
    content: `
## TSS Primleri Vergiden Düşülebilir mi?

Evet! 193 sayılı **Gelir Vergisi Kanunu'nun (GVK) 63/3 ve 89/1 maddeleri** uyarınca; ücretli çalışanlar (bordrolular), şahıs şirketi sahipleri, serbest meslek erbabı ve kurumlar vergisi mükellefleri ödedikleri Tamamlayıcı Sağlık Sigortası (TSS) ve Özel Sağlık Sigortası (ÖSS) primlerini gelir vergisi matrahından indirebilirler.

Bu yasal teşvik sayesinde, poliçeniz için ödediğiniz yıllık primin **%15'i ile %40'ı** devlete ödenecek gelir vergisinden düşülerek cebinizde kalır.

---

## Kimler Hangi Oranda Vergi İndiriminden Faydalanabilir?

### 1. Bordrolu / Ücretli Çalışanlar (4/A ve 4/C)
Ücretli çalışanlar; kendisi, eşi ve 18 yaşını (öğrenimde ise 25 yaşını) doldurmamış çocukları için ödedikleri sağlık primi makbuzunu şirketlerinin insan kaynakları veya muhasebe departmanına ilettiklerinde, brüt ücretlerinin %15'ini aşmamak kaydıyla vergi dilimlerine göre doğrudan net maaşlarına ek iade alırlar.

* **%15 Vergi Diliminde:** 10.000 TL'lik primde **1.500 TL** net maaşa yansır.
* **%20 Vergi Diliminde:** 10.000 TL'lik primde **2.000 TL** net maaşa yansır.
* **%27 Vergi Diliminde:** 10.000 TL'lik primde **2.700 TL** net maaşa yansır.
* **%35 - %40 Vergi Diliminde:** 10.000 TL'lik primde **3.500 TL - 4.000 TL** net kazanç sağlanır.

### 2. Şahıs Şirketleri ve Serbest Meslek Sahipleri (Avukat, Doktor, Mimar, Mali Müşavir)
Yıllık Gelir Vergisi Beyannamesinde beyan edilen gelirin %15'ini ve yıllık asgari ücretin toplam tutarını aşmamak şartıyla beyanname üzerinden doğrudan indirim konusu yapılır.

---

## Örnek Hesaplama Tablosu

| Aile Poliçesi Yıllık Prim | Çalışanın Vergi Dilimi | Devlet Vergi Teşviki (İade) | Poliçenin Gerçek Maliyeti |
| :--- | :--- | :--- | :--- |
| 12.000 TL (Tek Kişi) | %20 | **2.400 TL** | **9.600 TL** |
| 28.000 TL (Çekirdek Aile) | %27 | **7.560 TL** | **20.440 TL** |
| 45.000 TL (Geniş Paket) | %35 | **15.750 TL** | **29.250 TL** |

---

## Vergi İndirimi Başvurusu Nasıl Yapılır?

1. **Poliçe Tahsilat Makbuzunu Alın:** CMN Global Sigorta'dan poliçeniz tanzim edildiğinde kaşeli ve e-imzalı ödeme makbuzunuz anında iletilir.
2. **Muhasebeye İletin:** Bordrolu çalışansanız makbuzu muhasebe biriminize verin.
3. **Maaşınızda Görün:** İlgili ayın bordrosunda "Asgari Geçim & Özel Sigorta İndirimi" kalemi altında net maaşınızın arttığını göreceksiniz.
    `,
  },
  {
    id: "post-3",
    slug: "dask-ve-konut-sigortasi-farklari",
    title: "DASK ile Konut Sigortası Arasındaki Farklar Nelerdir? (Hangisi Neyi Kapsar?)",
    shortDesc:
      "Ev sahiplerinin ve kiracıların sıklıkla karıştırdığı Zorunlu Deprem Sigortası (DASK) ile Özel Konut & Eşya Sigortasının teminat, limit ve işleyiş farkları.",
    category: "Konut Sigortaları",
    author: {
      name: "Cemil Çetin",
      role: "Kıdemli Risk Danışmanı & SEGEM Lisanslı Broker",
      credentials: "SEGEM Lisans No: 2011-89420 | 12 Yıllık Sigortacılık Deneyimi",
    },
    publishedAt: "2026-02-10T11:00:00.000Z",
    updatedAt: "2026-08-28T09:15:00.000Z",
    readTimeMinutes: 5,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=630&auto=format&fit=crop&q=80",
    tags: ["DASK", "Konut Sigortası", "Deprem", "Eşya Sigortası", "UAVT"],
    relatedProducts: ["dask", "konut-sigortasi"],
    content: `
## DASK ile Konut Sigortası Neden Birbirinin Alternatifi Değildir?

Toplumda yaygın bir yanılgı; *"Nasılsa DASK yaptırdım, evim ve eşyalarım her türlü riske karşı güvende"* düşüncesidir. Oysa DASK ile İhtiyari Konut Sigortası birbirini tamamlayan ancak teminat kapsamları ve limitleri tamamen farklı iki ayrı poliçedir.

---

## Karşılaştırma Tablosu

| Teminat / Özellik | Zorunlu Deprem Sigortası (DASK) | Geniş Kapsamlı Konut Sigortası |
| :--- | :--- | :--- |
| **Yasal Durum** | Kanunen ZORUNLU (6305 Sayılı Kanun) | İsteğe Bağlı (İhtiyari) |
| **Kapsadığı Riskler** | Sadece Deprem, Deprem Yangını, Tsunami, Yer Kayması | Yangın, Su Baskını, Hırsızlık, Fırtına, Cam Kırılması, Komşu Hasarları, Deprem Farkı |
| **Eşya & Mobilya** | **KAPSAMAZ** (0 TL Teminat) | **KAPSAR** (Mobilya, TV, Beyaz Eşya, Değerli Eşya) |
| **Tazminat Üst Limiti** | Devletin belirlediği tavan metrekare maliyeti ile sınırlı | Konutun ve eşyaların gerçek serbest piyasa yeniden inşa değeri |
| **Ücretsiz Asistans** | Bulunmaz | Yılda 3 kez ücretsiz Çilingir, Su Tesisatçısı, Kombi/Klima Bakımı |
| **Kiracı Korunması** | Sadece mülk sahibi yaptırabilir | Kiracılar kendi eşyalarını korumak için yaptırabilir |

---

## DASK Neyi Öder, Neyi Ödemez?

### DASK'ın Ödediği Alanlar:
* Binanın temelleri, ana taşıyıcı kolonları ve perdeleri
* Taşıyıcı ana duvarlar ve bahçe istinat duvarları
* Merdivenler, sahanlıklar, koridorlar, tavan ve tabanlar
* Çatı ve bacalarda deprem sebebiyle oluşan fiziki kırılma ve yıkımlar

### DASK'ın Ödemediği (Konut Poliçesinin Ödediği) Alanlar:
* Evinizin içindeki 500.000 TL - 2.000.000 TL değerindeki mobilya, elektronik eşya ve beyaz eşyalar
* Parkeler, mutfak dolapları, lüks asma tavan ve banyo dekorasyonu
* Üst komşudan sızan suyun evinizin tavan ve boyasını mahvetmesi
* Hırsızın kapıyı kırarak evdeki ziynet eşyası veya bilgisayarları çalması
* DASK tavan limitini aşan inşaat maliyet farkları

---

## İdeal Güvence Formülü

Evinizi ve birikimlerinizi eksiksiz korumak için doğru formül:
**Resmi DASK Poliçesi + DASK Üzeri Enflasyon Korumalı Konut & Eşya Poliçesi** kombinasyonudur.
    `,
  },
  {
    id: "post-4",
    slug: "zorunlu-trafik-sigortasi-basamak-sistemi",
    title: "Zorunlu Trafik Sigortası Basamak Sistemi, Hasarsızlık İndirimi ve Tavan Fiyat Rehberi",
    shortDesc:
      "0'dan 8'e kadar tüm trafik sigortası basamakları, hasarsızlık indirim oranları, gecikme cezaları ve en uygun fiyata poliçe yaptırmanın püf noktaları.",
    category: "Oto Sigortaları",
    author: {
      name: "Cemil Çetin",
      role: "Kıdemli Risk Danışmanı & SEGEM Lisanslı Broker",
      credentials: "SEGEM Lisans No: 2011-89420 | 12 Yıllık Sigortacılık Deneyimi",
    },
    publishedAt: "2026-02-18T14:00:00.000Z",
    updatedAt: "2026-08-30T11:00:00.000Z",
    readTimeMinutes: 5,
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&h=630&auto=format&fit=crop&q=80",
    tags: ["Trafik Sigortası", "Basamak Sistemi", "Hasarsızlık", "SBM", "Tavan Fiyat"],
    relatedProducts: ["trafik-sigortasi", "kasko"],
    content: `
## Zorunlu Trafik Sigortasında Basamak Sistemi Nedir?

Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu (SEDDK) tarafından yönetilen Trafik Sigortası Basamak Sistemi; sürücülerin kaza yapma sıklığına göre primlerinin adil bir şekilde artırılmasını veya indirilmesini sağlayan 9 kademeli (0 ile 8 arası) bir puanlama sistemidir.

Trafiğe ilk kez kendi adına araç alarak çıkan her sürücü **4. Basamaktan (Standart Tarife)** sisteme giriş yapar.

---

## 2026 Güncel Basamak ve İndirim / Sürprim Tablosu

| Basamak Seviyesi | Sürücü Profili | Prim Etkisi (İndirim / Zam) |
| :--- | :--- | :--- |
| **8. Basamak (Çok İyi)** | 5 yıl kesintisiz hiç kaza yapmayan elit sürücüler | **%50 İNDİRİM** |
| **7. Basamak** | 3 yıl kesintisiz hasarsız geçen sürücüler | **%42 İNDİRİM** |
| **6. Basamak** | 2 yıl kesintisiz hasarsız geçen sürücüler | **%28 İNDİRİM** |
| **5. Basamak** | 1 yıl hasarsız geçen sürücüler | **%14 İNDİRİM** |
| **4. Basamak (Giriş)** | İlk kez araç alanlar veya sisteme yeni girenler | **STANDART TARİFE (%0)** |
| **3. Basamak** | İlk yılında 1 adet kusurlu kazaya karışanlar | **%45 ZAM (Sürprim)** |
| **2. Basamak** | İki kez kusurlu kazaya karışanlar | **%90 ZAM (Sürprim)** |
| **1. Basamak** | Üç kez ve üzeri ağır hasar üretenler | **%135 ZAM (Sürprim)** |
| **0. Basamak (Riskli)** | Çok sık kaza yapan çok riskli sürücüler | **%200 ZAM (Sürprim)** |

---

## Trafik Sigortasında Gecikme Zammı Ne Kadardır?

Poliçe süresi dolduğu gün saat 12:00 itibarıyla yenilenmeyen araçlara:
* Her geçen 30 gün için **%5 gecikme zammı** uygulanır (azami %50).
* Trafik denetimlerinde tespit edilen araçlar **bağlanarak otoparka çekilir**.
* Çekici, otopark ve ceza masrafları poliçe priminden kat kat fazla maliyet doğurur.

---

## CMN Global Sigorta ile Tavan Fiyat Karşılaştırması

Trafik sigortasında tavan fiyatlar devlet tarafından belirlense de; 6 sigorta şirketinin acente özel iskontoları, taksit seçenekleri ve ek çekici/asistans teminatları farklılık gösterir. Acentemiz plakanızı ve TC kimlik numaranızı girer girmez 6 şirketin resmi havuzunu tarayarak en uygun seçeneği 15 dakikada tarafınıza iletir.
    `,
  },
];
