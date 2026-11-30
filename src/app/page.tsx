import { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, FileText, ShieldCheck, Scale, BookOpen, UserCheck, ArrowRight } from "lucide-react";
import { SituationPicker } from "@/components/kira-landing/SituationPicker";
import { CallbackForm } from "@/components/kira-landing/CallbackForm";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { CTAs, PHONE } from "@/components/kira-landing/CTAs";
import { services as serviceData, serviceHref, SERVICES_REVIEWED } from "@/lib/services";
import { LAWS, type LawKey } from "@/lib/laws";
import { GBP_URL, GBP_DIRECTIONS_URL, GBP_EMBED_URL } from "@/lib/gbp";
import Image from "next/image";
import { PHOTO, PHOTO_OBJECT, OFFICE_OBJECT, OFFICE_PHOTOS } from "@/lib/photo";
import { SITE_NAME } from "@/lib/site";

const pageTitle = "İzmir Kira Avukatı | Av. Mert Kağan Çetin";
const pageDescription = "İzmir kira avukatı Av. Mert Kağan Çetin: tahliye, kira tespit, kira uyarlama, kira alacağı ve icra takibi. İzmir genelinde. Tel: 0544 585 46 45";

export const metadata: Metadata = {
    title: { absolute: pageTitle },
    description: pageDescription,
    openGraph: { siteName: SITE_NAME,
        title: pageTitle,
        description: pageDescription,
        url: "https://mertkagancetin.com/",
        type: "website",
        locale: "tr_TR",
        images: [{ url: "/images/izmir-kira-avukati-mert-kagan-cetin-og.jpg", width: 1200, height: 630, alt: "Av. Mert Kağan Çetin, Bayraklı'daki hukuk bürosunda" }],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: ["/images/izmir-kira-avukati-mert-kagan-cetin-og.jpg"],
    },
    alternates: { canonical: "https://mertkagancetin.com/" },
};

const services = serviceData.map((x) => ({ name: x.name, desc: x.cardDesc, url: serviceHref(x), h1: x.h1 }));

const steps = [
    { title: "Telefonla ön görüşme", desc: "Durum telefonda dinlenir, izlenebilecek hukuki yollar konuşulur." },
    { title: "Belge inceleme", desc: "Sözleşme, ihtarname ve ödeme kayıtları incelenir; süreler ve riskler belirlenir." },
    { title: "Süreç takibi", desc: "Arabuluculuk, dava veya icra aşamaları takip edilir, her adımda bilgi verilir." },
];

const documents = [
    "Kira sözleşmesi (yazılı değilse, kira ilişkisini gösteren yazışmalar)",
    "Kira ödeme dekontları",
    "Gönderilen veya alınan ihtarnameler, bildirimler",
    "Varsa tahliye taahhütnamesi",
    "Tapu bilgisi (ev sahibiyseniz) veya satış bilgisi (ev satıldıysa)",
    "Depozito ödemesini gösteren belge",
];

const faqs = [
    { question: "Size nasıl ulaşabilirim?", answer: "Telefonla (0544 585 46 45) veya WhatsApp üzerinden ulaşabilirsiniz. Sayfadaki form doldurulursa telefonla geri dönüş yapılır. Ön görüşme telefonla yapılır." },
    { question: "Hangi bölgelerde hizmet veriyorsunuz?", answer: "İzmir’in tüm ilçelerindeki kira uyuşmazlıklarında hizmet veriyorum. Ofisim Bayraklı’dadır; ön görüşme telefonla yapılabilir." },
    { question: "Görüşmeye hangi belgelerle gelmeliyim?", answer: "Kira sözleşmesi, ödeme dekontları, ihtarnameler ve varsa tahliye taahhütnamesi yeterlidir. Elinizde olmayan belge ön görüşmeye engel değildir." },
    { question: "Ofise gelmem gerekiyor mu?", answer: "Ön görüşme telefonla yapılır. Belgeler WhatsApp veya e-posta ile iletilebilir; yüz yüze görüşme Bayraklı'daki ofiste randevuyla yapılır." },
    { question: "Kira davası açmadan önce arabulucuya gitmek zorunlu mu?", answer: "Evet. Kira ilişkisinden doğan uyuşmazlıklarda dava açmadan önce arabulucuya başvurmak dava şartıdır (HUAK m. 18/B). Arabuluculukta anlaşma sağlanamazsa sulh hukuk mahkemesinde dava açılabilir; arabuluculuk görüşmelerine avukatla katılmak mümkündür. İcra yoluyla tahliye talepleri bu şartın dışındadır." },
    { question: "Kira davalarında mahkeme masraflarını ve avukatlık ücretini kim öder?", answer: "Harç, tebligat ve bilirkişi gibi yargılama giderleri ile karşı tarafın vekâlet ücreti, mahkeme tarafından davayı kaybeden tarafa yükletilir; dava kısmen kabul edilirse giderler haklılık oranına göre paylaştırılır (HMK m. 326). Mahkemenin hükmettiği vekâlet ücreti Avukatlık Asgari Ücret Tarifesi'ne göre belirlenir ve avukata aittir (Av. K. m. 164); avukat ile müvekkil arasındaki ücret ise ayrıca kararlaştırılır." },
    { question: "Kira avukatlık ücreti ne kadar?", answer: "Kira avukatlık ücreti; tahliye, kira tespiti, arabuluculuk veya icra takibi gibi işin türüne, dosyanın kapsamına ve yapılacak işlemlere göre belirlenir. Ücret, Türkiye Barolar Birliği tarafından her yıl yayımlanan Avukatlık Asgari Ücret Tarifesi'nin altında olamaz ve yazılı avukatlık sözleşmesiyle kararlaştırılır. Somut dosyaya ilişkin ücret ve masraf bilgisi, belgeler incelendikten sonra telefonla ön görüşmede paylaşılabilir." },
    { question: "Kira anlaşmazlıklarına hangi avukat bakar?", answer: "Kira anlaşmazlıklarına kira hukuku alanında çalışan avukat bakar. Tahliye, kira tespiti, kira uyarlaması, kira alacağı icra takibi, tahliye taahhüdü ve zorunlu arabuluculuk gibi uyuşmazlıklar bu kapsamdadır. İzmir'de kira uyuşmazlıkları sulh hukuk mahkemelerinde görülür; dava açılmadan önce çoğu dosyada arabuluculuğa başvurulması gerekir." },
    { question: "İzmir'de avukat danışma ücreti ne kadar?", answer: "Danışma ücreti, görüşmenin kapsamına ve incelenecek konulara göre belirlenir; Avukatlık Asgari Ücret Tarifesi'nin altında kararlaştırılamaz. İlk telefon görüşmesinde durum dinlenir, izlenebilecek hukuki yollar konuşulur; ücret ve masraflar yazılı avukatlık sözleşmesiyle netleştirilir. Somut dosyaya ilişkin bilgi, belgeler incelendikten sonra paylaşılabilir." },
    { question: "2027 yılında kiracı tahliye davası için avukat ücreti ne kadar?", answer: "Tahliye davası avukatlık ücreti; tahliye sebebine, dosyanın kapsamına ve yapılacak işlemlere göre belirlenir. Ücret, ilgili yılda yürürlükte olan Avukatlık Asgari Ücret Tarifesi'nin altında olamaz ve yazılı avukatlık sözleşmesiyle kararlaştırılır. Harç, tebligat ve bilirkişi gibi yargılama giderleri ayrıca doğar. Somut tahliye dosyasına ilişkin ücret ve masraf bilgisi, belgeler incelendikten sonra telefonla ön görüşmede paylaşılabilir." },
];

const H2 = "text-2xl md:text-4xl font-playfair font-bold text-primary";

/** Ana sayfa metninde atıf yapılan mevzuat (GEO: görünür Kaynaklar + WebPage.citation). */
const HOME_SOURCES: { law: LawKey; articles: string }[] = [
    { law: "TBK", articles: "m. 339-356 (özellikle m. 347, 350-352)" },
    { law: "HUAK", articles: "m. 18/B" },
    { law: "HMK", articles: "m. 4, 326" },
    { law: "AVK", articles: "m. 164" },
];

/** "2026-11-24" -> "24 Kasım 2026" */
function trDate(iso: string): string {
    const [y, m, d] = iso.split("-").map(Number);
    const ay = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"][m - 1];
    return `${d} ${ay} ${y}`;
}

export default function Home() {
    return (
        <div className="bg-white pb-16 lg:pb-0">
            <BreadcrumbSchema
                items={[
                    { name: "İzmir Kira Avukatı", url: "https://mertkagancetin.com/" },
                ]}
                page={{
                    "lastReviewed": SERVICES_REVIEWED,
                    "dateModified": SERVICES_REVIEWED,
                    "reviewedBy": { "@id": "https://mertkagancetin.com/#person" },
                    "author": { "@id": "https://mertkagancetin.com/#person" },
                    "citation": HOME_SOURCES.map((src) => ({ "@type": "Legislation", "name": LAWS[src.law].name, "url": LAWS[src.law].url })),
                }}
            />
            <FAQSchema faqs={faqs} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "LegalService",
                            "@id": "https://mertkagancetin.com/#kira-service",
                            "name": "İzmir Kira Avukatı – Av. Mert Kağan Çetin",
                            "serviceType": "Kira hukuku avukatlığı",
                            "url": "https://mertkagancetin.com/",
                            "telephone": "+905445854645",
                            "provider": { "@id": "https://mertkagancetin.com/#attorney" },
                            "image": [PHOTO_OBJECT, OFFICE_OBJECT],
                            "hasMap": GBP_URL,
                            "address": { "@type": "PostalAddress", "streetAddress": "Mansuroğlu Mah. 286/3 Sk. Dedemhan Plaza D:17", "addressLocality": "Bayraklı", "addressRegion": "İzmir", "postalCode": "35000", "addressCountry": "TR" },
                            "areaServed": [
                                { "@type": "City", "name": "İzmir" },
                            ],
                            "hasOfferCatalog": {
                                "@type": "OfferCatalog",
                                "name": "Kira hukuku hizmetleri",
                                "itemListElement": services.map((s) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": s.name, "url": `https://mertkagancetin.com${s.url}` } })),
                            },
                        },
                    ],
                }) }}
            />


            {/* Hero */}
            <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
                <div className="container mx-auto px-4 pt-10 pb-12 md:pt-14 md:pb-20">
                    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-12">
                    <div className="flex flex-col items-center text-center">
                        {/* Mobil: büyük hero fotoğrafı yerine portre (LCP metinde kalır, yüz ilk ekranda görünür) */}
                        <Image
                            src={PHOTO.avatar}
                            alt="Av. Mert Kağan Çetin"
                            width={256}
                            height={256}
                            sizes="88px"
                            loading="eager"
                            className="mb-4 h-[88px] w-[88px] rounded-full object-cover ring-2 ring-secondary/60 md:hidden"
                        />
                        <h1 className="mb-3 font-playfair text-4xl font-bold leading-tight md:text-6xl">İzmir Kira Avukatı</h1>
                        <p className="mb-6 font-playfair text-xl font-semibold tracking-wide text-secondary md:text-3xl">Av. Mert Kağan Çetin</p>
                        <p className="mb-8 text-lg leading-relaxed text-slate-300 md:text-2xl">
                            Ev sahibi ve kiracılar için İzmir kira avukatı desteği: tahliye, kira bedeli ve kira alacağı uyuşmazlıklarında dava ve icra takibi.
                        </p>
                        <CTAs />
                        <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-slate-300">
                            <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-secondary" aria-hidden="true" />İzmir Barosu · Sicil 15556</li>
                            <li className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />Bayraklı ofis</li>
                            <li>İzmir genelinde</li>
                        </ul>
                    </div>
                    <figure className="mx-auto hidden w-full max-w-md md:block md:max-w-none">
                        <Image
                            src={PHOTO.src}
                            alt={PHOTO.alt}
                            width={PHOTO.width}
                            height={PHOTO.height}
                            preload
                            loading="eager"
                            fetchPriority="high"
                            sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 1px"
                            className="h-auto w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/10"
                        />
                    </figure>
                    </div>
                </div>
            </section>

            {/* Durumunuzu seçin */}
            <section className="py-12 md:py-20" aria-labelledby="durum">
                <div className="container mx-auto max-w-4xl px-4">
                    <h2 id="durum" className={`${H2} mb-2 text-center`}>Durumunuzu seçin</h2>
                    <p className="mb-8 text-center text-slate-600">Size uyan durumu seçin, telefonla veya WhatsApp üzerinden ulaşın.</p>
                    <SituationPicker />
                </div>
            </section>

            {/* Kısaca (GEO: alıntılanabilir varlık özeti) */}
            <section className="pb-4" aria-labelledby="kisaca">
                <div className="container mx-auto max-w-3xl px-4">
                    <div className="rounded-2xl border border-secondary/40 bg-secondary/5 p-6">
                        <h2 id="kisaca" className="mb-2 font-playfair text-xl font-bold text-primary md:text-2xl">Kısaca</h2>
                        <p className="mb-4 text-sm text-slate-500">Yazan: <Link href="/hakkimda/" rel="author" className="font-semibold text-primary underline-offset-2 hover:underline">Av. Mert Kağan Çetin</Link> (İzmir Barosu, Sicil No 15556) · Son güncelleme: <time dateTime={SERVICES_REVIEWED}>{trDate(SERVICES_REVIEWED)}</time></p>
                        <ul className="space-y-3 text-slate-700">
                            {[
                                "Av. Mert Kağan Çetin, İzmir Barosu'na 15556 sicil numarasıyla kayıtlı, ofisi Bayraklı'da (Dedemhan Plaza) bulunan ve çalışmalarını kira hukukuna odaklayan avukattır.",
                                "Ev sahibi ve kiracı tarafında kiracı tahliye davası, kira tespit ve kira uyarlama davası, kira alacağı icra takibi, tahliye taahhüdüne dayalı icra, kira sözleşmesi ve kira arabuluculuğu işlerini takip eder.",
                                "İzmir'de kira davalarına sulh hukuk mahkemeleri bakar; dava açmadan önce arabulucuya başvurmak dava şartıdır, ilamsız icra yoluyla tahliye talepleri ise bu şartın dışındadır (HMK m. 4, HUAK m. 18/B).",
                                "Konut ve çatılı işyeri kiralarında sözleşme süresinin bitmesi tek başına tahliye sebebi değildir; tahliye ancak kanunda sayılan sebeplerle ve süresi içinde istenebilir (TBK m. 347, 350-352).",
                                "Ön görüşme telefonla yapılır (0544 585 46 45); belgeler WhatsApp veya e-posta ile iletilebilir, yüz yüze görüşme Bayraklı'daki ofiste randevuyla yapılır.",
                            ].map((t) => (
                                <li key={t} className="flex gap-3"><ShieldCheck className="mt-1 h-4 w-4 flex-shrink-0 text-secondary" aria-hidden="true" /><span>{t}</span></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Hizmetler */}
            <section className="border-y border-slate-200 bg-slate-50 py-12 md:py-16" aria-labelledby="hizmetler">
                <div className="container mx-auto max-w-4xl px-4">
                    <h2 id="hizmetler" className={`${H2} mb-3 text-center`}>Takip edilen kira hukuku işleri</h2>
                    <p className="mx-auto mb-8 max-w-3xl text-center text-slate-700">Av. Mert Kağan Çetin&apos;in İzmir&apos;de takip ettiği kira hukuku işleri aşağıda yer alır. Her hizmetin hukuki çerçevesi ve sürecin işleyişi ayrı sayfasında anlatılmıştır.</p>
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {services.map((s) => (
                            <li key={s.name}>
                                <Link href={s.url} className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-secondary hover:shadow-md">
                                    <h3 className="mb-1 text-lg font-bold text-primary">{s.name}</h3>
                                    <p className="flex-1 text-slate-700">{s.desc}</p>
                                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary underline decoration-secondary decoration-2 underline-offset-4">{s.h1}<ArrowRight className="h-4 w-4 text-secondary transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>


            {/* Kira hukuku çerçevesi */}
            <section className="py-12 md:py-16" aria-labelledby="cerceve">
                <div className="container mx-auto max-w-3xl space-y-4 px-4 text-[1.0625rem] leading-8 text-slate-700">
                    <h2 id="cerceve" className={`${H2} mb-2`}>İzmir&apos;de kira uyuşmazlıklarında hukuki süreç</h2>
                    <p>Konut ve çatılı işyeri kiraları Türk Borçlar Kanunu&apos;nun (TBK m. 339-356) kiracıyı koruyan emredici hükümlerine tabidir. Kiraya veren, sözleşme süresi bitti diye kiracıyı çıkaramaz; tahliye ancak <Link href="/izmir-kiraci-tahliye-davasi-avukati/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">kiracı tahliye davası</Link> için kanunda sayılan sebeplerle, çoğu zaman bir aylık dava süresi içinde istenebilir. Kira bedeline ilişkin uyuşmazlıklar <Link href="/izmir-kira-tespit-davasi-avukati/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">kira tespit davası</Link> veya olağanüstü değişikliklerde <Link href="/izmir-kira-uyarlama-davasi-avukati/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">kira uyarlama davası</Link> ile çözülür.</p>
                    <p>Ödenmeyen kira için <Link href="/izmir-kira-alacagi-icra-takibi-avukati/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">kira alacağı icra takibi</Link>, geçerli bir yazılı taahhüt varsa <Link href="/izmir-tahliye-taahhudu-icra-avukati/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">tahliye taahhüdüne dayalı icra</Link> yoluna dava açmadan başvurulabilir. Dava yoluyla ileri sürülecek kira uyuşmazlıklarında ise önce <Link href="/izmir-kira-arabuluculuk-avukati/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">zorunlu arabuluculuk</Link> aşaması tamamlanır. Uyuşmazlık çıkmadan önce <Link href="/izmir-kira-sozlesmesi-avukati/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">kira sözleşmesinin</Link> kanuna uygun hazırlanması pek çok sorunu önler.</p>
                    <p>Kira davalarına İzmir&apos;deki sulh hukuk mahkemelerinde, icra yoluyla tahliye ve alacak taleplerine icra daireleri ve icra mahkemelerinde bakılır. Bu aşamaların her birinde süreler hak düşürücü olabildiğinden, dosyanın baştan bir avukatla değerlendirilmesi hak kaybını önler. Ofis Bayraklı&apos;dadır; İzmir genelindeki dosyalarda ön görüşme telefonla yapılabilir.</p>
                </div>
            </section>

            {/* Neden */}
            <section className="py-12 md:py-20" aria-labelledby="neden">
                <div className="container mx-auto max-w-5xl px-4">
                    <h2 id="neden" className={`${H2} mb-8 text-center`}>Neden Av. Mert Kağan Çetin ile çalışmalısınız?</h2>
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <Scale className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Kira uyuşmazlıklarına odaklı çalışma</h3><p className="text-slate-700">Çalışmalarımın ağırlıklı kısmını kira hukuku oluşturur. Tahliye, kira tespit, kira uyarlama ve kira alacağı dosyalarında sürecin her aşamasını ve dikkat edilmesi gereken usul kurallarını yakından takip ederim.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <FileText className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Dosyanıza özel strateji</h3><p className="text-slate-700">Her dosyada önce sözleşmeyi, ihtarları ve süreleri incelerim. Hak kaybına yol açabilecek süre ve usul hatalarını baştan tespit eder, dosyanız için net bir yol haritası çıkarırım.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <BookOpen className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Güncel içtihada dayalı değerlendirme</h3><p className="text-slate-700">Hukuki değerlendirmelerimi Yargıtay ve Bölge Adliye Mahkemelerinin güncel kira kararlarına dayandırırım; böylece dosyanız mahkemelerin bugün uyguladığı ölçütlere göre hazırlanır.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <UserCheck className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Bizzat takip, açık iletişim</h3><p className="text-slate-700">Dosyanızla doğrudan ben ilgilenirim. Her aşamada ne yapıldığını, sıradaki adımı ve olası sonuçları size açıkça bildiririm.</p></div>
                        </li>
                    </ul>
                </div>
            </section>

            {/* Seçerken */}
            <section id="secerken" className="border-y border-slate-200 bg-slate-50 py-12 md:py-20" aria-labelledby="secerken-baslik">
                <div className="container mx-auto max-w-3xl px-4">
                    <h2 id="secerken-baslik" className={`${H2} mb-8 text-center`}>İzmir kira avukatı seçerken nelere dikkat etmelisiniz?</h2>
                    <ol className="space-y-3">
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">1</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Kira hukukunda ne kadar yoğun çalıştığına bakın</h3><p className="text-slate-700">Kira davalarında ihtar süreleri, dava açma süreleri ve zorunlu arabuluculuk gibi usul kuralları sonucu doğrudan belirler. Bu alanda düzenli dosya takip eden bir avukat, süre ve usul hatalarını baştan önler.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">2</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Dosyanızı kimin takip edeceğini sorun</h3><p className="text-slate-700">Görüşme yaptığınız avukatın dosyanızla bizzat ilgilenip ilgilenmeyeceğini ve kime ulaşacağınızı en başta netleştirin.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">3</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Ücret ve masrafları baştan netleştirin</h3><p className="text-slate-700">Avukatlık ücreti, yargılama masrafları ve ödeme şekli işe başlamadan önce açıkça konuşulmalı; süreçte hangi kalemlerin çıkabileceğini önceden bilmelisiniz.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">4</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Size gerçekçi bir değerlendirme sunulmasını bekleyin</h3><p className="text-slate-700">Hiçbir avukat dava sonucunu garanti edemez. Dosyanızın güçlü ve zayıf yönlerini açıkça anlatan, riskleri saklamayan bir değerlendirme isteyin.</p></div>
                        </li>
                    </ol>
                    <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-br from-primary to-slate-800 p-6 text-center text-white">
                        <p className="text-lg font-semibold">Dosyanızı telefonla ön görüşmede birlikte değerlendirelim.</p>
                        <CTAs />
                    </div>
                </div>
            </section>

            {/* Süreç */}
            <section className="py-12 md:py-20" aria-labelledby="surec">
                <div className="container mx-auto max-w-5xl px-4">
                    <h2 id="surec" className={`${H2} mb-8 text-center`}>Süreç nasıl işler?</h2>
                    <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {steps.map((s, i) => (
                            <li key={s.title} className="flex gap-4 rounded-xl border border-slate-200 p-5 md:flex-col">
                                <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">{i + 1}</span>
                                <div>
                                    <h3 className="mb-1 text-lg font-bold text-primary">{s.title}</h3>
                                    <p className="text-slate-700">{s.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Belgeler + Form */}
            <section className="border-y border-slate-200 bg-slate-50 py-12 md:py-20">
                <div className="container mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 md:grid-cols-2">
                    <div aria-labelledby="belgeler">
                        <h2 id="belgeler" className={`${H2} mb-5`}>Görüşmeye gelirken hazırlayın</h2>
                        <ul className="space-y-3">
                            {documents.map((d) => (
                                <li key={d} className="flex gap-3 text-slate-700"><FileText className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />{d}</li>
                            ))}
                        </ul>
                        <p className="mt-4 text-sm text-slate-600">Hepsi elinizde olmasa da ön görüşme yapılabilir.</p>
                    </div>
                    <div id="geri-arama" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7" aria-labelledby="form-baslik">
                        <h2 id="form-baslik" className="mb-1 font-playfair text-2xl font-bold text-primary">Sizi arayalım</h2>
                        <p className="mb-5 text-slate-600">Bilgilerinizi bırakın, telefonla dönüş yapılır.</p>
                        <CallbackForm source="/" />
                    </div>
                </div>
            </section>

            {/* Ofis */}
            <section className="py-12 md:py-20" aria-labelledby="ofis">
                <div className="container mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 md:grid-cols-2">
                    <div>
                        <h2 id="ofis" className={`${H2} mb-5`}>Ofis ve iletişim</h2>
                        <ul className="space-y-3 text-slate-700">
                            <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />Mansuroğlu Mah. 286/3 Sk. Dedemhan Plaza D:17 Bayraklı/İzmir</li>
                            <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" /><a href={PHONE} className="font-bold text-primary hover:text-secondary">0544 585 46 45</a></li>
                            <li className="flex gap-3"><ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />Av. Mert Kağan Çetin · İzmir Barosu Sicil No: 15556</li>
                        </ul>
                        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                            <a href={GBP_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-secondary underline-offset-4 hover:text-secondary">Yol tarifi al</a>
                            <a href={GBP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-secondary underline-offset-4 hover:text-secondary">Google profilini görüntüle</a>
                        </p>
                        <p className="mt-4 text-slate-700">Hizmet bölgesi: İzmir&apos;in tüm ilçeleri (Bayraklı, Bornova, Karşıyaka, Buca, Konak ve diğerleri).</p>
                        <figure className="mt-6 max-w-xs">
                            <Image
                                src={OFFICE_PHOTOS.giris.src}
                                alt={OFFICE_PHOTOS.giris.alt}
                                width={OFFICE_PHOTOS.giris.width}
                                height={OFFICE_PHOTOS.giris.height}
                                loading="lazy"
                                sizes="320px"
                                className="aspect-[4/3] h-auto w-full rounded-xl object-cover shadow"
                                style={{ objectPosition: OFFICE_PHOTOS.giris.pos }}
                            />
                            <figcaption className="mt-2 text-sm text-slate-500">{OFFICE_PHOTOS.giris.caption}</figcaption>
                        </figure>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-slate-200">
                        <iframe
                            title="İzmir Kira Avukatı Mert Kağan Çetin – Google Haritalar"
                            src={GBP_EMBED_URL}
                            className="block h-64 w-full border-0 md:h-full md:min-h-72"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>

            {/* SSS */}
            <section className="border-t border-slate-200 bg-slate-50 py-12 md:py-20" aria-labelledby="sss">
                <div className="container mx-auto max-w-3xl px-4">
                    <h2 id="sss" className={`${H2} mb-6 text-center`}>İzmir kira avukatı hakkında sık sorulan sorular</h2>
                    <div className="space-y-3">
                        {faqs.map((f) => (
                            <details key={f.question} className="group rounded-xl border border-slate-200 bg-white px-5 py-4">
                                <summary className="cursor-pointer list-none font-bold text-primary marker:hidden">{f.question}</summary>
                                <p className="mt-2 leading-7 text-slate-600">{f.answer}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Kaynaklar (mevzuat) */}
            <section className="py-12" aria-labelledby="kaynaklar">
                <div className="container mx-auto max-w-3xl px-4">
                    <h2 id="kaynaklar" className={`${H2} mb-4`}>Kaynaklar</h2>
                    <ul className="space-y-2 text-slate-700">
                        {HOME_SOURCES.map((src) => (
                            <li key={src.law} className="flex gap-3"><BookOpen className="mt-1 h-4 w-4 flex-shrink-0 text-secondary" aria-hidden="true" /><span><a href={LAWS[src.law].url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">{LAWS[src.law].name}</a>, {src.articles}</span></li>
                        ))}
                    </ul>
                    <p className="mt-3 text-sm text-slate-500">Bu sayfa genel bilgilendirme amaçlıdır; mevzuat değişiklikleri ve somut dosyanın özellikleri sonucu etkileyebilir.</p>
                </div>
            </section>

            {/* Son CTA */}
            <section className="bg-gradient-to-br from-primary to-slate-800 py-12 text-white md:py-16">
                <div className="container mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
                    <h2 className="mb-3 font-playfair text-2xl font-bold md:text-4xl">Kira uyuşmazlığınızı telefonla görüşelim</h2>
                    <p className="mb-8 text-slate-300">Av. Mert Kağan Çetin ile ön görüşme telefonla yapılır; belgeler sonrasında birlikte incelenir.</p>
                    <CTAs />
                </div>
            </section>

            {/* Kaynaklar */}
            <nav aria-label="Kira hukuku kaynakları" className="container mx-auto max-w-4xl px-4 py-8 text-sm">
                <span className="mr-2 font-bold text-primary">Ayrıca bakınız:</span>
                {[
                    ["Kira sözleşmesi örneği", "/kira-sozlesmesi-ornegi/"],
                    ["Tahliye taahhütnamesi örneği", "/tahliye-taahhutnamesi/"],
                    ["Makaleler", "/blog/"],
                ].map(([t, u], i) => (
                    <span key={u}>{i > 0 && <span className="mx-1 text-slate-400" aria-hidden="true">·</span>}<Link href={u} className="text-slate-700 underline-offset-2 hover:text-secondary hover:underline">{t}</Link></span>
                ))}
            </nav>
        </div>
    );
}
