/**
 * /kart — kartvizit QR'ı ile açılan hizmet vitrini.
 * Akış: sektör seç -> o sektörün acı noktaları -> yapabileceğimiz hizmetler (fayda + fiyat)
 *       -> paketli hizmette "Paketleri incele" (açılır panel), tek fiyatlıda doğrudan fiyat.
 *
 * Kurallar:
 * - İstatistik/yorum uydurulmaz. "note" alanındaki sayılar kendi saha taramamızdan
 *   (Website hizmeti/leads/analiz.json, 14.12.2026, 251 işletme, 1.321 Google yorumu).
 * - Teslim edemediğimiz hizmet hazır gibi yazılmaz (AI asistan: "Teklif üzerine").
 * - FİYATLAR TEK YERDE: aşağıdaki KART_SERVICES ve kartPackages. Değiştirmek için sadece orayı düzenleyin.
 */

export const KART_PHONE = "905514905701"; // Ekrem Hindioğlu — WhatsApp & arama
export const KART_PHONE_DISPLAY = "0551 490 57 01";

/* ------------------------------------------------------------------ */
/* Hizmet kataloğu                                                     */
/* ------------------------------------------------------------------ */

export type ServiceId = "web" | "harita" | "yorumqr" | "whatsapp" | "qrmenu" | "asistan";

export type KartService = {
  id: ServiceId;
  name: string;
  /** packages -> "Paketleri incele", fixed -> doğrudan fiyat, quote -> teklif üzerine */
  price:
    | { kind: "packages"; from: string }
    | { kind: "fixed"; amount: string; unit: string }
    | { kind: "quote"; label: string };
  /** Kartın altındaki küçük not (ör. hangi pakete dahil) */
  footnote?: string;
  desc: string;
  benefits: string[];
};

export const KART_SERVICES: Record<ServiceId, KartService> = {
  web: {
    id: "web",
    name: "Web sitesi",
    price: { kind: "packages", from: "9.900 ₺" },
    footnote: "Önce ücretsiz taslak; beğenmezseniz ücret yok.",
    desc: "İşletmenize özel tasarım; telefonda hızlı açılan, Google'da bulunan bir site.",
    benefits: ["Kapalıyken de talep toplar", "Ara ve WhatsApp butonları", "Alan adı sizin adınıza"],
  },
  harita: {
    id: "harita",
    name: "Google Haritalar profili",
    price: { kind: "fixed", amount: "2.900 ₺", unit: "tek seferlik" },
    footnote: "Profesyonel ve Premium web paketlerinde dahil.",
    desc: "İşletme profilinizi baştan düzenleriz: kategori, açıklama, saatler, hizmetler, fotoğraflar.",
    benefits: ["\"Yakınımda\" aramalarında eksiksiz görünürsünüz", "Yol tarifi ve arama tek dokunuşta", "Yorumlara cevap şablonları"],
  },
  yorumqr: {
    id: "yorumqr",
    name: "Google yorum QR'ı",
    price: { kind: "fixed", amount: "990 ₺", unit: "tek seferlik · baskı hariç" },
    footnote: "Premium web paketinde dahil.",
    desc: "Müşteriniz QR'ı okutur, doğrudan sizin yorum sayfanız açılır. Kasa ya da masa için baskıya hazır tasarım.",
    benefits: ["Memnun müşteri yorumu unutmaz", "Yorum sayınız düzenli artar", "Baskıya hazır dosya"],
  },
  whatsapp: {
    id: "whatsapp",
    name: "WhatsApp Business kurulumu",
    price: { kind: "fixed", amount: "1.490 ₺", unit: "tek seferlik" },
    desc: "İşletme profili, katalog, karşılama ve mesai dışı mesajları, hazır cevaplar ve etiketler.",
    benefits: ["Aynı soruları tek tuşla cevaplarsınız", "Mesai dışında da otomatik karşılama", "Müşteriler etiketlerle düzenli"],
  },
  qrmenu: {
    id: "qrmenu",
    name: "QR menü",
    price: { kind: "fixed", amount: "2.490 ₺", unit: "tek seferlik" },
    footnote: "Sonraki güncellemeler aylık bakımda (1.000 ₺/ay).",
    desc: "Telefonda açılan, fotoğraflı ve kategorili menü; masa QR'ları baskıya hazır.",
    benefits: ["Fiyat değişince yeniden baskı yok", "Fotoğraflı ürünler daha çok satar", "Google profilinize bağlı"],
  },
  asistan: {
    id: "asistan",
    name: "Yapay zekâ telefon asistanı",
    price: { kind: "quote", label: "Teklif üzerine" },
    desc: "Siz meşgulken gelen aramaları Türkçe karşılar, sık soruları cevaplar, talebi not alıp size iletir.",
    benefits: ["Kaçan arama kalmaz", "Gece ve hafta sonu da açık", "Her görüşmenin özeti size gelir"],
  },
};

/* ------------------------------------------------------------------ */
/* Sektörler                                                           */
/* ------------------------------------------------------------------ */

export type KartPain = {
  title: string;
  desc: string;
  /** Saha taramamızdan gerçek not (opsiyonel) */
  note?: string;
  /** Bu soruna çözüm olan hizmet */
  fix: ServiceId;
};

export type KartSectorService = {
  id: ServiceId;
  name?: string;
  desc?: string;
  benefits?: string[];
  tag?: string;
};

export type KartSector = {
  slug: string;
  name: string;
  short: string;
  /** Sektör kutusunun altındaki kısa satır */
  hint: string;
  icon: "guzellik" | "nakliyat" | "servis" | "klinik" | "emlak" | "oto" | "yemek" | "diger";
  headline: string;
  lead: string;
  pains: KartPain[];
  services: KartSectorService[];
  /** Profesyonel paketteki "talep sistemi" satırının sektöre göre adı */
  requestSystem: string;
  /** WhatsApp mesajında geçecek ifade */
  waLabel: string;
  /** Telefon maketi: kurgu marka ile örnek site */
  mock: { brand: string; headline: string; form: string; fields: string[]; button: string };
};

export const KART_SECTORS: KartSector[] = [
  {
    slug: "guzellik",
    name: "Güzellik & Kuaför",
    short: "Güzellik & Kuaför",
    hint: "Kuaför, tırnak, kirpik, cilt bakımı",
    icon: "guzellik",
    headline: "Randevu sorularına değil, müşterinize vakit ayırın.",
    lead: "Fiyat ve randevu soran müşteri cevap beklerken başka salona bakıyor. Sizi bulan müşteri hizmetlerinizi görsün, randevu talebini kendisi bıraksın.",
    pains: [
      {
        title: "Randevular DM'lerde kayboluyor",
        desc: "Instagram, WhatsApp ve telefon arasında gelen talepler karışıyor; işin ortasında cevap yetiştiremiyorsunuz.",
        note: "İncelediğimiz 140 salondan yalnızca 12'sinde online randevu bağlantısı vardı.",
        fix: "web",
      },
      {
        title: "Cevapsız yorumlar güveni düşürüyor",
        desc: "Yeni müşteri sizi önce Google yorumlarından tanıyor. Cevap verilmeyen yorumlar ilgisiz bir izlenim bırakıyor.",
        note: "Yorumlarını incelediğimiz 134 salonun 99'u yorumlara hiç cevap vermemiş.",
        fix: "harita",
      },
      {
        title: "Aynı soruları her gün cevaplıyorsunuz",
        desc: "\"Fiyat ne kadar?\", \"Yarın boş saatiniz var mı?\" Gün içinde onlarca kez, tek tek.",
        fix: "whatsapp",
      },
    ],
    services: [
      {
        id: "web",
        tag: "En çok tercih edilen",
        desc: "Salonunuza özel tasarım: hizmetler ve fiyatlar, önce/sonra galerisi, ekibiniz ve online randevu talep formu.",
        benefits: ["Gece gelen randevu talebi sabah sizi bekler", "Fiyat sorana tek link gönderirsiniz", "Gelmeden önce salonunuzu görür, güvenir"],
      },
      {
        id: "harita",
        desc: "Profiliniz baştan düzenlenir: hizmet listesi, saatler, salon fotoğrafları ve yorumlara şık cevaplar.",
        benefits: ["\"Yakınımdaki kuaför\" aramasında eksiksiz görünürsünüz", "Yorumlara düzenli cevap", "Fotoğraflarla salonunuz öne çıkar"],
      },
      {
        id: "yorumqr",
        desc: "Kasaya ve aynalara konan şık QR kartlar. Memnun müşteri okutur, yorum sayfanız açılır.",
        benefits: ["Hizmet biter bitmez yorum istenir", "Yorum sayınız her hafta artar", "Salonunuza uygun tasarım"],
      },
      {
        id: "whatsapp",
        desc: "Fiyat listesi kataloğu, karşılama ve mesai dışı mesajı, \"boş saat\" ve \"fiyat\" soruları için hazır cevaplar.",
      },
      { id: "asistan" },
    ],
    requestSystem: "Online randevu talep sistemi",
    waLabel: "güzellik / kuaför salonum",
    mock: { brand: "Salon Lina", headline: "Güzelliğiniz özenle ellerimizde.", form: "Randevu al", fields: ["Hizmet: İpek kirpik", "Gün: Cumartesi", "Saat: 14.00"], button: "Randevu talebi gönder" },
  },
  {
    slug: "servis",
    name: "Kombi, Klima & Teknik Servis",
    short: "Teknik Servis",
    hint: "Kombi, klima, beyaz eşya, elektrik",
    icon: "servis",
    headline: "Arıza anında aranan servis siz olun.",
    lead: "Kombisi bozulan müşteri telefonundan Google'a bakar ve ilk güvendiği numarayı arar. O numara sizinki olsun; siz sahadayken bile talep kaçmasın.",
    pains: [
      {
        title: "Müşteri ilk bulduğunu arıyor",
        desc: "Arıza anında kimse uzun araştırma yapmaz. Haritada eksik görünen ya da sitesi olmayan servis listede atlanır.",
        fix: "harita",
      },
      {
        title: "Fiyat konusu sonradan sorun oluyor",
        desc: "Keşif ve işçilik ücreti baştan net değilse iş bitince tartışma çıkıyor, ardından kötü yorum geliyor.",
        note: "İncelediğimiz 53 servisin düşük puanlı yorumlarında en sık konu fiyattı.",
        fix: "web",
      },
      {
        title: "Sahadayken telefonlar kaçıyor",
        desc: "Elinizde iş varken çalan telefona bakamıyorsunuz. Cevapsız kalan müşteri listedeki bir sonraki servisi arıyor.",
        fix: "asistan",
      },
    ],
    services: [
      {
        id: "web",
        tag: "En çok tercih edilen",
        desc: "Hizmet ve marka listesi, keşif ücreti bilgisi, büyük \"Hemen ara\" butonu ve arıza kaydı formu.",
        benefits: ["Arıza kaydı marka ve semtle birlikte gelir", "Fiyat beklentisi baştan net olur", "Adı ve adresi belli, güven veren servis"],
      },
      {
        id: "harita",
        desc: "Hizmet bölgeniz, baktığınız markalar, çalışma saatleri ve iş fotoğraflarıyla eksiksiz bir profil.",
        benefits: ["\"Kombi servisi yakınımda\" aramalarında öne çıkarsınız", "Tek dokunuşla arama", "Yorumlara düzenli cevap"],
      },
      {
        id: "whatsapp",
        desc: "Arıza fotoğrafı isteyen hazır mesaj, mesai dışı otomatik cevap, servis bölgesi ve ücret bilgisi.",
        benefits: ["Arızayı gitmeden önce görürsünüz", "Gece yazan müşteri cevapsız kalmaz", "Aynı sorular tek tuşla"],
      },
      {
        id: "yorumqr",
        desc: "İş bitince müşteriye bırakılan yorum kartı. Okutunca yorum sayfanız açılır.",
        benefits: ["Memnun müşteri hemen yorum yazar", "Yorumlar yeni müşteriyi ikna eder", "Cüzdan boyu, baskıya hazır"],
      },
      { id: "asistan", desc: "Siz sahadayken gelen aramayı Türkçe karşılar, arızayı ve adresi not alıp size iletir." },
    ],
    requestSystem: "Arıza kaydı sistemi (marka, semt, arıza)",
    waLabel: "teknik servisim",
    mock: { brand: "Usta Teknik", headline: "Kombiniz arızalı mı?", form: "Arıza kaydı", fields: ["Marka: Demirdöküm", "Semt: Merkez", "Arıza: Sıcak su gelmiyor"], button: "Servis çağır" },
  },
  {
    slug: "nakliyat",
    name: "Evden Eve Nakliyat",
    short: "Nakliyat",
    hint: "Evden eve, şehirlerarası, depolama",
    icon: "nakliyat",
    headline: "Fiyat soran müşteriye ilk dönen siz olun.",
    lead: "Taşınacak müşteri aynı akşam birkaç firmaya birden sorar. Teklif formunuz gereken her bilgiyi toplasın, siz herkesten önce net fiyat verin.",
    pains: [
      {
        title: "Teklif yarışında geç kalıyorsunuz",
        desc: "Müşteri üç firmaya birden yazar. Ev tipini, katı ve tarihi telefonda tek tek sormak vakit kaybettirir.",
        fix: "web",
      },
      {
        title: "\"Söylenen fiyat değişti\" korkusu",
        desc: "Müşteriler en çok sonradan çıkan ekstra ücretlerden çekiniyor. Neyin fiyata dahil olduğu baştan net olmalı.",
        note: "İncelediğimiz 48 firmanın düşük puanlı yorumlarında en sık şikâyet buydu.",
        fix: "web",
      },
      {
        title: "Eşyasını emanet eden güven arıyor",
        desc: "Müşteri, eşyasını teslim edeceği firmayı yorumlardan ve fotoğraflardan tanır.",
        fix: "harita",
      },
    ],
    services: [
      {
        id: "web",
        tag: "En çok tercih edilen",
        desc: "Nereden–nereye, ev tipi, kat ve tarih soran 7/24 teklif formu; fiyata nelerin dahil olduğu, sigorta ve araç bilgisi.",
        benefits: ["Fiyat vermek için gereken her şey tek mesajda", "Ekstra ücret kaygısı baştan biter", "Kurumsal ve güven veren görüntü"],
      },
      {
        id: "harita",
        desc: "Hizmet bölgeniz, araç ve ekip fotoğraflarınız, çalışma saatleriniz ve yorum cevaplarıyla düzenli bir profil.",
        benefits: ["\"Evden eve nakliyat\" aramasında öne çıkarsınız", "Araç ve ekip fotoğrafları güven verir", "Yorumlara düzenli cevap"],
      },
      {
        id: "whatsapp",
        desc: "Ev fotoğrafı isteyen hazır mesaj, teklif şablonu, mesai dışı otomatik cevap ve müşteri etiketleri.",
        benefits: ["Fotoğraftan hızlı ve net fiyat", "Akşam yazan müşteri cevapsız kalmaz", "Hangi müşteri hangi aşamada, belli"],
      },
      {
        id: "yorumqr",
        desc: "Taşıma bitince müşteriye bırakılan yorum kartı. Okutunca yorum sayfanız açılır.",
        benefits: ["Memnun müşteri hemen yorum yazar", "Yorumlar en güçlü reklamınız olur", "Baskıya hazır dosya"],
      },
      { id: "asistan", desc: "Yoldayken ya da taşımadayken gelen aramayı karşılar; tarih, adres ve ev tipini not alıp size iletir." },
    ],
    requestSystem: "Teklif talep sistemi (nereden–nereye, ev tipi, tarih)",
    waLabel: "nakliyat firmam",
    mock: { brand: "Kartal Nakliyat", headline: "Taşınmayı bize bırakın.", form: "Ücretsiz fiyat teklifi", fields: ["Nereden: Kadıköy", "Nereye: Ataşehir", "Ev tipi: 3+1 · 4. kat"], button: "Teklif iste" },
  },
  {
    slug: "oto",
    name: "Oto Servis & Ekspertiz",
    short: "Oto Servis",
    hint: "Mekanik, kaporta, ekspertiz, lastik",
    icon: "oto",
    headline: "Sanayide değil, haritada ilk bulunan servis olun.",
    lead: "Aracı bozulan müşteri haritaya bakar ve en düzgün görünen servise gider. Yeriniz kolay bulunsun, yaptığınız işler görünsün.",
    pains: [
      {
        title: "Yeriniz zor bulunuyor",
        desc: "Sanayi sitesinde doğru dükkânı bulmak zor. Haritada eksik konum ve saat, müşteriyi kapıdan çevirir.",
        fix: "harita",
      },
      {
        title: "Fiyat telefonda soruluyor, iş kaçıyor",
        desc: "Araç ve şikâyet bilinmeden fiyat verilemiyor; telefonda uzayan konuşma müşteriyi başka servise gönderiyor.",
        fix: "web",
      },
      {
        title: "Yaptığınız iş görünmüyor",
        desc: "İyi iş çıkaran servisi müşteri ancak yorumlardan ve fotoğraflardan anlar.",
        fix: "yorumqr",
      },
    ],
    services: [
      {
        id: "web",
        tag: "En çok tercih edilen",
        desc: "Hizmetleriniz (bakım, mekanik, kaporta, ekspertiz), iş fotoğrafları, yol tarifi ve araç–şikâyet bilgisi alan randevu formu.",
        benefits: ["Araç ve arıza bilgisi önceden elinizde", "Yaptığınız işler fotoğraflarla görünür", "Yol tarifi tek dokunuşta"],
      },
      {
        id: "harita",
        desc: "Doğru konum ve giriş fotoğrafı, hizmet listesi, çalışma saatleri ve yorum cevapları.",
        benefits: ["Sanayide yeriniz kolay bulunur", "\"Oto servis yakınımda\" aramasında öne çıkarsınız", "Yorumlara düzenli cevap"],
      },
      {
        id: "yorumqr",
        desc: "Araç tesliminde verilen yorum kartı ve kasa için QR standı.",
        benefits: ["Memnun müşteri teslimde yorum yazar", "Yorumlar yeni müşteriyi ikna eder", "Baskıya hazır dosya"],
      },
      { id: "whatsapp", desc: "Arıza fotoğrafı isteyen hazır mesajlar, \"aracınız hazır\" şablonu ve mesai dışı otomatik cevap." },
      { id: "asistan" },
    ],
    requestSystem: "Randevu / fiyat talep sistemi (araç, şikâyet)",
    waLabel: "oto servisim",
    mock: { brand: "Hız Oto", headline: "Aracınız emin ellerde.", form: "Randevu / fiyat", fields: ["Araç: 2018 · Dizel", "Şikâyet: Fren sesi", "Gün: Pazartesi"], button: "Randevu iste" },
  },
  {
    slug: "klinik",
    name: "Klinik & Sağlık",
    short: "Klinik & Sağlık",
    hint: "Diş, diyetisyen, fizyoterapi, psikolog",
    icon: "klinik",
    headline: "Araştıran hasta, güven veren kliniği seçer.",
    lead: "Hasta karar vermeden önce kliniği, hekimi ve yorumları inceler. Bilgilendirici bir site, düzgün bir profil ve kolay randevu bu kararı kolaylaştırır.",
    pains: [
      {
        title: "Hasta önce internette araştırıyor",
        desc: "Hekimleri, kliniği ve tedavileri göremeyen hasta, bilgisi açık olan başka bir kliniğe yöneliyor.",
        fix: "web",
      },
      {
        title: "Resepsiyon telefonlara yetişemiyor",
        desc: "Muayene saatlerinde çalan telefonlar cevapsız kalıyor; randevu almak isteyen hasta tekrar aramıyor.",
        fix: "asistan",
      },
      {
        title: "Profil ve yorumlar karar ettiriyor",
        desc: "Eksik saatler, eski fotoğraflar ve cevapsız yorumlar güven kaybettiriyor.",
        fix: "harita",
      },
    ],
    services: [
      {
        id: "web",
        tag: "En çok tercih edilen",
        desc: "Hekim kadrosu, tedaviler, klinik fotoğrafları ve online randevu talebi. Sağlık tanıtım kurallarına uygun, bilgilendirici dil.",
        benefits: ["Araştıran hasta güvenle karar verir", "Randevu talebi bilgileriyle gelir", "Mevzuata uygun içerik"],
      },
      {
        id: "harita",
        desc: "Branşlar, hekimler, çalışma saatleri, klinik fotoğrafları ve yorumlara uygun dilde cevaplar.",
        benefits: ["Haritada eksiksiz ve güncel görünürsünüz", "Yol tarifi ve arama tek dokunuşta", "Yorumlara düzenli cevap"],
      },
      { id: "asistan", desc: "Yoğun saatlerde aramaları karşılar, çalışma saatleri gibi sık soruları cevaplar, randevu talebini not alıp iletir." },
      {
        id: "yorumqr",
        desc: "Bekleme salonu ve kasa için şık QR standı. Memnun hasta okutur, yorum sayfanız açılır.",
        benefits: ["Memnun hasta yorumu unutmaz", "Yorum sayınız düzenli artar", "Kliniğinize uygun tasarım"],
      },
      { id: "whatsapp", desc: "Randevu hatırlatma şablonları, mesai dışı cevap, sık sorulan sorular için hazır yanıtlar." },
    ],
    requestSystem: "Online randevu talep sistemi",
    waLabel: "kliniğim",
    mock: { brand: "Klinik Dent", headline: "Gülüşünüz için doğru adres.", form: "Randevu talebi", fields: ["Bölüm: Muayene", "Gün: Salı", "Saat: 10.30"], button: "Randevu talebi gönder" },
  },
  {
    slug: "emlak",
    name: "Emlak Ofisi",
    short: "Emlak",
    hint: "Satılık, kiralık, danışmanlık",
    icon: "emlak",
    headline: "İlanlarınız sizin markanızla görünsün.",
    lead: "İlan sitelerinde müşteri bir tıkla rakibinize geçer. Portföyünüz kendi sitenizde dursun, talepler doğrudan size gelsin.",
    pains: [
      {
        title: "Portföy ilan sitelerinde, marka hiçbir yerde",
        desc: "Müşteri ilanı görür, ofisinizi hatırlamaz. Bir sonraki aramasında karşısına başka emlakçı çıkar.",
        fix: "web",
      },
      {
        title: "Aynı ilan için aynı sorular",
        desc: "\"Hâlâ satılık mı?\", \"Aidat ne kadar?\" Her ilan için onlarca kez tek tek cevaplıyorsunuz.",
        fix: "whatsapp",
      },
      {
        title: "Ofisiniz haritada eksik",
        desc: "Ofisini bulamayan ya da saatlerini göremeyen müşteri güvenini kaybeder.",
        fix: "harita",
      },
    ],
    services: [
      {
        id: "web",
        tag: "En çok tercih edilen",
        desc: "Portföy sayfaları, ilan başına \"Bu evi görmek istiyorum\" formu, ekip ve ofis tanıtımı.",
        benefits: ["Müşteri rakip ilanlara kaymadan sizinle kalır", "Portföy linkini tek seferde gönderirsiniz", "Talebin hangi ilan için olduğu belli olur"],
      },
      {
        id: "whatsapp",
        desc: "Portföy kataloğu, ilan bilgisi için hazır cevaplar, müşteri etiketleri (alıcı, kiracı, satıcı).",
        benefits: ["Sık sorular tek tuşla", "Müşteriler tipine göre düzenli", "Mesai dışında otomatik cevap"],
      },
      { id: "harita" },
      { id: "asistan", desc: "Gösterimdeyken gelen aramaları karşılar, hangi ilan için aradığını ve bütçeyi not alıp size iletir." },
    ],
    requestSystem: "İlan bazlı talep sistemi",
    waLabel: "emlak ofisim",
    mock: { brand: "Kale Emlak", headline: "Aradığınız ev burada.", form: "Bu evi görmek istiyorum", fields: ["İlan: 3+1 · Merkez", "Ad Soyad", "Telefon"], button: "Talep gönder" },
  },
  {
    slug: "yemek",
    name: "Restoran & Kafe",
    short: "Restoran & Kafe",
    hint: "Restoran, kafe, pastane, fırın",
    icon: "yemek",
    headline: "Menünüz telefonda, masalarınız dolu.",
    lead: "\"Yakınımda\" diye arayan müşteri menüye, fotoğraflara ve yorumlara bakıp karar verir. Menünüz güncel, profiliniz eksiksiz olsun.",
    pains: [
      {
        title: "Fiyat değişince menü yeniden basılıyor",
        desc: "Her zamda baskı masrafı; eski menü masada kalınca da tartışma çıkıyor.",
        fix: "qrmenu",
      },
      {
        title: "Google'da menü ve fotoğraf eksik",
        desc: "Menüsünü ve mekânını göremediği yeri müşteri denemek istemez.",
        fix: "harita",
      },
      {
        title: "Yorum sayısı yerinde sayıyor",
        desc: "Memnun müşteri kalkar gider; yorum yazmayı ancak hatırlatılırsa yapar.",
        fix: "yorumqr",
      },
    ],
    services: [
      {
        id: "qrmenu",
        tag: "En çok tercih edilen",
        desc: "Telefonda açılan fotoğraflı ve kategorili menü; masa QR'ları baskıya hazır. Fiyat değişince aynı gün güncellenir.",
      },
      {
        id: "harita",
        desc: "Menü bağlantısı, mekân ve yemek fotoğrafları, saatler, rezervasyon bilgisi ve yorum cevapları.",
        benefits: ["\"Yakınımdaki restoran\" aramasında öne çıkarsınız", "Fotoğraflar iştah açar", "Yorumlara düzenli cevap"],
      },
      {
        id: "yorumqr",
        desc: "Masa ve kasa için QR standı. Memnun müşteri hesabı öderken okutur, yorum sayfanız açılır.",
        benefits: ["Yorum sayınız her hafta artar", "Yeni müşteri yorumlara bakıp gelir", "Mekânınıza uygun tasarım"],
      },
      {
        id: "web",
        desc: "Menü, mekân fotoğrafları, rezervasyon formu, yol tarifi; organizasyon ve grup talepleri için ayrı bölüm.",
        benefits: ["Grup rezervasyonları önceden planlanır", "Menü, galeri ve iletişim tek yerde", "Kendi alan adınızla"],
      },
      { id: "whatsapp", desc: "Menü kataloğu, rezervasyon için hazır mesajlar, paket sipariş için hızlı cevaplar." },
    ],
    requestSystem: "Rezervasyon talep sistemi",
    waLabel: "restoran / kafem",
    mock: { brand: "Bahçe Kafe", headline: "Masanız hazır.", form: "Rezervasyon", fields: ["Kişi: 4", "Gün: Cuma", "Saat: 20.00"], button: "Rezervasyon yap" },
  },
  {
    slug: "diger",
    name: "Diğer Sektörler",
    short: "Diğer",
    hint: "Atölye, eğitim, mağaza, hizmet",
    icon: "diger",
    headline: "Müşterileriniz sizi internette bulabiliyor mu?",
    lead: "Sektörünüz ne olursa olsun müşteri önce telefonundan bakar. Bulunmanızı, güven vermenizi ve talebin size ulaşmasını kolaylaştırıyoruz.",
    pains: [
      {
        title: "Google'da eksik görünüyorsunuz",
        desc: "Saatleri, fotoğrafları ya da açıklaması eksik işletme listede atlanır.",
        fix: "harita",
      },
      {
        title: "Kapalıyken gelen talep kayboluyor",
        desc: "Akşam bakan müşteri ulaşacak yer bulamazsa ertesi gün başka yere gider.",
        fix: "web",
      },
      {
        title: "Aynı soruları tekrar tekrar cevaplıyorsunuz",
        desc: "Fiyat, adres, saat… Her gün aynı mesajlar, tek tek.",
        fix: "whatsapp",
      },
    ],
    services: [{ id: "web", tag: "En çok tercih edilen" }, { id: "harita" }, { id: "whatsapp" }, { id: "yorumqr" }, { id: "asistan" }],
    requestSystem: "Talep / randevu sistemi",
    waLabel: "işletmem",
    mock: { brand: "İşletmeniz", headline: "Size en yakın çözüm.", form: "Talep formu", fields: ["Ad Soyad", "Telefon", "Talebiniz"], button: "Gönder" },
  },
];

export const KART_BY_SLUG: Record<string, KartSector> = Object.fromEntries(KART_SECTORS.map((s) => [s.slug, s]));

/** Sektördeki hizmeti katalogla birleştirir. */
export function resolveService(sv: KartSectorService) {
  const base = KART_SERVICES[sv.id];
  return { ...base, name: sv.name ?? base.name, desc: sv.desc ?? base.desc, benefits: sv.benefits ?? base.benefits, tag: sv.tag };
}
export type ResolvedService = ReturnType<typeof resolveService>;

/* ------------------------------------------------------------------ */
/* Web sitesi paketleri (satis/paketler.html ile aynı)                 */
/* ------------------------------------------------------------------ */

export type KartPackage = {
  id: "baslangic" | "profesyonel" | "premium";
  name: string;
  forWho: string;
  price: string;
  items: string[];
  featured?: boolean;
};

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

export const KART_MAINTENANCE = "Fiyat, fotoğraf ve metin değişiklikleri, yedekleme, alan adı yenileme takibi.";

export const KART_STEPS: { title: string; desc: string }[] = [
  { title: "WhatsApp'tan yazın", desc: "İşletmenizin adını ve ilgilendiğiniz hizmeti yazmanız yeterli." },
  { title: "Ücretsiz taslak", desc: "Web sitesi için kendi bilgileriniz ve fotoğraflarınızla bir taslak hazırlarım." },
  { title: "Beğenirseniz başlarız", desc: "%50 ön ödemeyle işe başlarız. Beğenmezseniz hiçbir ücret yok." },
  { title: "Teslim", desc: "Site 3–5 iş gününde yayında; diğer kurulumlar genelde 1–2 iş günü. Kalan %50 teslimde." },
];

export const KART_FAQ: { q: string; a: string }[] = [
  { q: "Taslak gerçekten ücretsiz mi?", a: "Evet. Web sitesi taslağını görüp beğenmezseniz hiçbir ücret ödemezsiniz, hiçbir yükümlülüğünüz olmaz." },
  { q: "Hizmetleri ayrı ayrı alabilir miyim?", a: "Evet. Her hizmet tek başına alınabilir. Google Haritalar profili Profesyonel ve Premium web paketlerinde, yorum QR'ı Premium pakette zaten dahildir." },
  { q: "Site ve alan adı kimin olur?", a: "Sizin. Alan adı sizin adınıza kaydedilir; site her zaman sizindir." },
  { q: "Google'da birinci çıkar mıyım?", a: "Sıralamayı kimse garanti edemez. Profilinizi ve sitenizi Google'ın beklediği şekilde kurarız; görünme şansınızı artıran temel işleri eksiksiz yaparız." },
  { q: "Sonradan değişiklik yapılabilir mi?", a: "Evet. Aylık bakım (1.000 ₺/ay) ile fiyat, fotoğraf ve metin değişikliklerini WhatsApp'tan yazmanız yeterli." },
  { q: "Fiyatlara KDV dahil mi?", a: "Hayır, fiyatlara KDV dahil değildir. Web paketlerinde alan adı ilk yıl dahildir; sonraki yıllarda yıllık yenilenir." },
];

/* ------------------------------------------------------------------ */
/* WhatsApp bağlantıları                                               */
/* ------------------------------------------------------------------ */

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const wa = (msg: string) => `https://wa.me/${KART_PHONE}?text=${encodeURIComponent(msg)}`;
const HI = "Merhaba Ekrem Bey, kartvizitteki QR'dan geldim.";

/** Genel ya da sektöre göre ücretsiz taslak isteği */
export function kartWaLink(s?: KartSector): string {
  return s
    ? wa(`${HI} ${cap(s.waLabel)} için ücretsiz taslak site istiyorum. İşletmemin adı: `)
    : wa(`${HI} İşletmem için bilgi almak istiyorum. İşletmemin adı: `);
}

/** Belirli bir hizmet ya da web paketi için */
export function kartWaServiceLink(s: KartSector, serviceName: string, pkg?: string): string {
  if (pkg) return wa(`${HI} ${cap(s.waLabel)} için ${pkg} web sitesi paketiyle ilgileniyorum. İşletmemin adı: `);
  return wa(`${HI} ${cap(s.waLabel)} için "${serviceName}" hizmetiyle ilgileniyorum. İşletmemin adı: `);
}
