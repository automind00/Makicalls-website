/**
 * /kart — kartvizit QR'ı ile açılan web sitesi hizmeti akışı.
 * Sektör seç -> o sektöre özel sorun, çözüm, özellikler, faydalar, paketler, SSS.
 * Not: Burada istatistik/yorum uydurulmaz; sadece verdiğimiz hizmet anlatılır.
 */

export const KART_PHONE = "905514905701"; // Ekrem Hindioğlu — WhatsApp & arama
export const KART_PHONE_DISPLAY = "0551 490 57 01";

export type KartFeature = { title: string; desc: string };
export type KartSector = {
  slug: string;
  name: string;
  short: string; // kutu üzerindeki kısa ad
  icon: "guzellik" | "nakliyat" | "servis" | "dis" | "emlak" | "oto" | "yemek" | "diger";
  pain: string;
  fix: string;
  features: KartFeature[];
  benefits: KartFeature[];
  /** Profesyonel paketteki "talep sistemi" satırının sektöre göre adı */
  requestSystem: string;
  /** WhatsApp mesajında geçecek ifade */
  waLabel: string;
  /** Telefon maketi: örnek site başlığı, form başlığı, alanlar, buton */
  mock: { brand: string; headline: string; form: string; fields: string[]; button: string };
};

const MAPS: KartFeature = {
  title: "Google İşletme Profili",
  desc: "Haritada doğru bilgiler, saatler ve fotoğraflar; siteye bağlı.",
};
const BUTTONS: KartFeature = {
  title: "Ara & WhatsApp butonları",
  desc: "Müşteri tek dokunuşla size ulaşır, numara aramak zorunda kalmaz.",
};

export const KART_SECTORS: KartSector[] = [
  {
    slug: "guzellik",
    name: "Güzellik & Kuaför",
    short: "Güzellik & Kuaför",
    icon: "guzellik",
    pain: "Randevu talepleri Instagram DM'lerinde ve telefonda kayboluyor.",
    fix: "Müşteriniz sizi Google'da bulsun, hizmetlerinizi ve fotoğraflarınızı görsün, randevu talebini tek ekrandan bıraksın.",
    features: [
      { title: "Salonunuza özel tasarım", desc: "Hizmetleriniz, fotoğraflarınız ve çalışma saatleriniz; şablon görüntüsü yok." },
      { title: "Online randevu talep formu", desc: "Hizmet, gün ve saat seçilir; talep anında size ulaşır." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "Gece gelen talep kaybolmaz", desc: "Salon kapalıyken bırakılan randevu talebi sabah sizi bekler." },
      { title: "Tek link, her şey içinde", desc: "Fiyat ve hizmet soranlara Instagram'da tek tek yazmak yerine linkinizi gönderirsiniz." },
      { title: "Güven veren görüntü", desc: "İlk kez gelecek müşteri, salonunuzu gelmeden önce internette görür." },
    ],
    requestSystem: "Online randevu talep sistemi",
    waLabel: "güzellik / kuaför salonum",
    mock: { brand: "Salon Lina", headline: "Güzelliğiniz özenle ellerimizde.", form: "Randevu al", fields: ["Hizmet: İpek kirpik", "Gün: Cumartesi", "Saat: 14.00"], button: "Randevu talebi gönder" },
  },
  {
    slug: "nakliyat",
    name: "Evden Eve Nakliyat",
    short: "Nakliyat",
    icon: "nakliyat",
    pain: "Fiyat soran müşteri, ilk dönen firmaya gidiyor.",
    fix: "Teklif formunuz 7/24 açık olsun; müşteri nereden–nereye, ev tipi ve tarihi bıraksın, siz ilk dönen olun.",
    features: [
      { title: "7/24 teklif formu", desc: "Nereden, nereye, ev tipi, kat ve tarih — fiyat vermek için gereken her şey." },
      { title: "Hizmetler ve araç filonuz", desc: "Asansörlü taşıma, paketleme, şehirlerarası; ne yapıyorsanız net görünür." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "İlk dönen siz olursunuz", desc: "Talep, gereken bilgilerle birlikte anında elinizde olur; telefonda soru-cevapla vakit kaybetmezsiniz." },
      { title: "Kurumsal görüntü", desc: "Eşyasını emanet edecek müşteri, karşısında ciddi bir firma görür." },
      { title: "Mesai dışı talepler", desc: "Akşam teklif isteyen müşteri, sabah sizi aramadan rakibe gitmez." },
    ],
    requestSystem: "Teklif talep sistemi (nereden–nereye, ev tipi, tarih)",
    waLabel: "nakliyat firmam",
    mock: { brand: "Kartal Nakliyat", headline: "Taşınmayı bize bırakın.", form: "Ücretsiz fiyat teklifi", fields: ["Nereden: Şehitkamil", "Nereye: Şahinbey", "Ev tipi: 3+1 · 4. kat"], button: "Teklif iste" },
  },
  {
    slug: "servis",
    name: "Kombi, Klima & Teknik Servis",
    short: "Kombi & Klima Servis",
    icon: "servis",
    pain: "Arıza anında müşteri Google'da ilk çıkanı arıyor.",
    fix: "Arayan müşteri sizi bulsun, tek dokunuşla arasın ya da arıza kaydını bıraksın.",
    features: [
      { title: "Arıza kaydı formu", desc: "Marka, semt ve arıza bilgisi; talep anında size ulaşır." },
      { title: "Hizmet ve marka listesi", desc: "Kombi, klima, petek, beyaz eşya — hangi markalara baktığınız net görünür." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "Acil müşteri sizi arar", desc: "Arıza anında telefondan bakan müşteri, büyük \"Hemen ara\" butonunu görür." },
      { title: "Sezonda talep kaçmaz", desc: "Siz sahadayken gelen talepler kayıtlı kalır, işten dönünce dönersiniz." },
      { title: "Güven", desc: "Evine usta çağıracak müşteri, adı ve adresi belli bir işletme görmek ister." },
    ],
    requestSystem: "Arıza kaydı sistemi (marka, semt, arıza)",
    waLabel: "teknik servisim",
    mock: { brand: "Usta Teknik", headline: "Kombiniz arızalı mı?", form: "Arıza kaydı", fields: ["Marka: Demirdöküm", "Semt: İbrahimli", "Arıza: Sıcak su gelmiyor"], button: "Servis çağır" },
  },
  {
    slug: "dis",
    name: "Diş Kliniği",
    short: "Diş Kliniği",
    icon: "dis",
    pain: "Hastalar karar vermeden önce sizi Google'da araştırıyor.",
    fix: "Güven veren bir site, düzgün bir Google profili ve kolay randevu ile araştıran hasta sizi seçsin.",
    features: [
      { title: "Kliniğinize özel site", desc: "Tedaviler, hekim kadrosu, klinik fotoğrafları." },
      { title: "Online randevu talebi", desc: "Hasta uygun gün ve saati kendisi bırakır." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "Araştıran hastayı ikna eder", desc: "Hekimleri ve kliniği gören hasta daha kolay karar verir." },
      { title: "Resepsiyonun yükü azalır", desc: "Randevu talepleri bilgileriyle birlikte gelir." },
      { title: "Tedavi başına bilgi", desc: "İmplant, ortodonti, estetik — her tedavi kendi bölümünde anlatılır." },
    ],
    requestSystem: "Online randevu talep sistemi",
    waLabel: "diş kliniğim",
    mock: { brand: "Klinik Dent", headline: "Gülüşünüz için doğru adres.", form: "Randevu talebi", fields: ["Tedavi: Muayene", "Gün: Salı", "Saat: 10.30"], button: "Randevu talebi gönder" },
  },
  {
    slug: "emlak",
    name: "Emlak Ofisi",
    short: "Emlak",
    icon: "emlak",
    pain: "İlanlarınız ilan sitelerinde, markanız hiçbir yerde.",
    fix: "Portföyünüzü kendi sitenizde sergileyin; alıcı ve kiracı talepleri doğrudan size gelsin.",
    features: [
      { title: "Portföy sayfaları", desc: "İlanlarınız markanızla, kendi adresinizde." },
      { title: "\"Bu evi görmek istiyorum\" formu", desc: "Talep, hangi ilan için olduğu bilgisiyle size ulaşır." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "Kendi markanız", desc: "Müşteri ilan sitesinde rakip ilanlara kaymadan sizinle kalır." },
      { title: "Paylaşması kolay", desc: "Portföy linkini WhatsApp'tan tek seferde gönderirsiniz." },
      { title: "Güven", desc: "Ofisi, ekibi ve geçmiş işleri görünen emlakçıya güvenilir." },
    ],
    requestSystem: "İlan bazlı talep sistemi",
    waLabel: "emlak ofisim",
    mock: { brand: "Kale Emlak", headline: "Aradığınız ev burada.", form: "Bu evi görmek istiyorum", fields: ["İlan: 3+1 · Karataş", "Ad Soyad", "Telefon"], button: "Talep gönder" },
  },
  {
    slug: "oto",
    name: "Oto Servis & Ekspertiz",
    short: "Oto Servis",
    icon: "oto",
    pain: "Müşteri sanayide sizi değil, haritada ilk çıkanı buluyor.",
    fix: "Haritada düzgün görünün, hizmetlerinizi gösterin, randevu ve fiyat taleplerini kolaylaştırın.",
    features: [
      { title: "Hizmetleriniz tek sayfada", desc: "Bakım, mekanik, kaporta, ekspertiz — ne yapıyorsanız." },
      { title: "Randevu / fiyat formu", desc: "Araç ve şikâyet bilgisiyle talep bırakılır." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "Yol tarifi derdi biter", desc: "Sanayideki yeriniz haritada tek dokunuşla bulunur." },
      { title: "Hazırlıklı karşılarsınız", desc: "Araç ve arıza bilgisi önceden elinizde olur." },
      { title: "Güven", desc: "Aracını bırakacak müşteri, işini gösteren servisi seçer." },
    ],
    requestSystem: "Randevu / fiyat talep sistemi",
    waLabel: "oto servisim",
    mock: { brand: "Hız Oto", headline: "Aracınız emin ellerde.", form: "Randevu / fiyat", fields: ["Araç: 2018 · Dizel", "Şikâyet: Fren sesi", "Gün: Pazartesi"], button: "Randevu iste" },
  },
  {
    slug: "yemek",
    name: "Restoran & Kafe",
    short: "Restoran & Kafe",
    icon: "yemek",
    pain: "Menünüz ve yeriniz Google'da eksik görünüyor.",
    fix: "Güncel menü, doğru Google profili ve kolay rezervasyonla yeni müşteri sizi seçsin.",
    features: [
      { title: "Dijital menü", desc: "Masadaki QR ile açılır, fiyat değişince kolayca güncellenir." },
      { title: "Rezervasyon formu", desc: "Kişi sayısı, gün ve saat; talep doğrudan size." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "Menü baskısı derdi biter", desc: "Fiyat değişince yeniden menü bastırmazsınız." },
      { title: "Yeni müşteri", desc: "\"Yakınımdaki restoran\" diye bakan, menünüzü görerek gelir." },
      { title: "Kalabalık masalar", desc: "Grup rezervasyonları önceden planlanır." },
    ],
    requestSystem: "Rezervasyon talep sistemi",
    waLabel: "restoran / kafem",
    mock: { brand: "Bahçe Kafe", headline: "Masanız hazır.", form: "Rezervasyon", fields: ["Kişi: 4", "Gün: Cuma", "Saat: 20.00"], button: "Rezervasyon yap" },
  },
  {
    slug: "diger",
    name: "Diğer Sektörler",
    short: "Diğer",
    icon: "diger",
    pain: "Müşterileriniz sizi internette bulabiliyor mu?",
    fix: "Sektörünüz ne olursa olsun; site, Google profili ve talep formuyla müşterinin size ulaşmasını kolaylaştırıyoruz.",
    features: [
      { title: "İşletmenize özel site", desc: "Hizmetleriniz, fotoğraflarınız, iletişim bilgileriniz." },
      { title: "Talep formu", desc: "Müşteri ne istediğini yazar, talep anında size ulaşır." },
      MAPS,
      BUTTONS,
    ],
    benefits: [
      { title: "Bulunursunuz", desc: "Sizi arayan müşteri, doğru bilgilere ulaşır." },
      { title: "Mesai dışı talepler", desc: "Kapalıyken gelen talepler kaybolmaz." },
      { title: "Güven", desc: "Düzgün bir site, işletmenizin ciddiyetini gösterir." },
    ],
    requestSystem: "Talep / randevu sistemi",
    waLabel: "işletmem",
    mock: { brand: "İşletmeniz", headline: "Size en yakın çözüm.", form: "Talep formu", fields: ["Ad Soyad", "Telefon", "Talebiniz"], button: "Gönder" },
  },
];

export const KART_BY_SLUG: Record<string, KartSector> = Object.fromEntries(
  KART_SECTORS.map((s) => [s.slug, s]),
);

export type KartPackage = {
  id: "baslangic" | "profesyonel" | "premium";
  name: string;
  forWho: string;
  price: string;
  items: string[];
  featured?: boolean;
};

/** satis/paketler.html ile aynı paketler; Profesyonel'deki talep sistemi satırı sektöre göre değişir. */
export function kartPackages(s: KartSector): KartPackage[] {
  return [
    {
      id: "baslangic",
      name: "Başlangıç",
      forWho: "İnternette düzgün görünmek isteyenler için",
      price: "9.900 ₺",
      items: [
        "Tek sayfalık profesyonel site",
        "Telefon ve tablete tam uyum",
        "Ara ve WhatsApp butonları",
        "İletişim formu (talepler e-postanıza gelir)",
        "Harita ve çalışma saatleri",
        "KVKK metni",
        "Alan adı ve SSL kurulumu (ilk yıl dahil)",
      ],
    },
    {
      id: "profesyonel",
      name: "Profesyonel",
      forWho: "Siteden düzenli müşteri ve talep almak isteyenler için",
      price: "19.900 ₺",
      featured: true,
      items: [
        "Başlangıç paketindeki her şey",
        s.requestSystem,
        "Tüm talepler tek panelde kayıtlı",
        "Her yeni talepte anında e-posta bildirimi",
        "Google İşletme Profili düzenleme ve siteye bağlama",
        "Google için temel SEO",
        "Hizmetler, galeri ve yorumlar bölümleri",
        "1 ay ücretsiz bakım",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      forWho: "Bölgesinde öne çıkmak isteyenler için",
      price: "34.900 ₺",
      items: [
        "Profesyonel paketteki her şey",
        "Hizmet başına ayrı sayfalar (daha çok Google trafiği)",
        "Google yorum toplama QR'ı (kasa/masa için baskıya hazır)",
        "Ayda 4 blog yazısı (3 ay)",
        "Google yorumlarına cevap desteği",
        "Aylık ziyaretçi ve talep raporu",
        "3 ay bakım dahil",
      ],
    },
  ];
}

export const KART_STEPS: KartFeature[] = [
  { title: "Ücretsiz taslak", desc: "İşletmenizin adını yazın; kendi bilgileriniz ve fotoğraflarınızla bir taslak hazırlayalım." },
  { title: "Beğenirseniz başlarız", desc: "%50 ön ödemeyle işe başlarız. Beğenmezseniz hiçbir ücret yok." },
  { title: "3–5 iş gününde yayında", desc: "Kendi alan adınızla, telefona uyumlu ve hızlı." },
  { title: "Teslimde kalan %50", desc: "Site ve alan adı sizin adınıza; her zaman sizindir." },
];

export const KART_FAQ: { q: string; a: string }[] = [
  { q: "Taslak gerçekten ücretsiz mi?", a: "Evet. Taslağı görüp beğenmezseniz hiçbir ücret ödemezsiniz, hiçbir yükümlülüğünüz olmaz." },
  { q: "Site ve alan adı kimin olur?", a: "Sizin. Alan adı sizin adınıza kaydedilir; site her zaman sizindir." },
  { q: "Google'da birinci çıkar mıyım?", a: "Sıralamayı kimse garanti edemez. Biz siteyi Google'ın beklediği şekilde kurar, işletme profilinizi siteye bağlarız; görünme şansınızı artıran temel işleri yaparız." },
  { q: "Sonradan değişiklik yapılabilir mi?", a: "Evet. Aylık bakım (1.000 ₺/ay) ile fiyat, fotoğraf ve metin değişikliklerini WhatsApp'tan yazmanız yeterli." },
  { q: "Fiyatlara KDV dahil mi?", a: "Hayır, fiyatlara KDV dahil değildir. Alan adı ilk yıl pakete dahildir; ikinci yıldan itibaren yıllık yenilenir." },
];

export function kartWaLink(s?: KartSector): string {
  const msg = s
    ? `Merhaba Ekrem Bey, kartvizitteki QR'dan geldim. ${s.waLabel.charAt(0).toUpperCase() + s.waLabel.slice(1)} için ücretsiz taslak site istiyorum. İşletmemin adı: `
    : "Merhaba Ekrem Bey, kartvizitteki QR'dan geldim. İşletmem için ücretsiz taslak site istiyorum. İşletmemin adı: ";
  return `https://wa.me/${KART_PHONE}?text=${encodeURIComponent(msg)}`;
}
