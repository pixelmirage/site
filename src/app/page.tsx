import { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, FileText, ShieldCheck, BookOpen, ArrowRight } from "lucide-react";
import { SituationPicker } from "@/components/kira-landing/SituationPicker";
import { CallbackForm } from "@/components/kira-landing/CallbackForm";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { CTAs, PHONE } from "@/components/kira-landing/CTAs";
import { services as serviceData, serviceHref } from "@/lib/services";
import { LAWS, type LawKey } from "@/lib/laws";
import { GBP_URL, GBP_DIRECTIONS_URL, GBP_EMBED_URL } from "@/lib/gbp";
import Image from "next/image";
import { PHOTO, PHOTO_OBJECT, OFFICE_OBJECT, OFFICE_PHOTOS } from "@/lib/photo";
import { SITE_NAME } from "@/lib/site";
import { getIctihatPosts } from "@/lib/blog/ictihat";
import { getListedPosts, postHref } from "@/lib/blog/utils";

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

/** Ana sayfanın içeriği en son bu tarihte değişti (hizmet sayfalarının tarihinden bağımsız). */
const HOME_REVIEWED = "2026-12-08";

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
    const ictihatlar = getIctihatPosts();
    const ictihatCount = ictihatlar.length;
    const sonKararlar = ictihatlar.slice(0, 4);
    const blogCount = getListedPosts("blog").length;
    return (
        <div className="bg-white pb-16 lg:pb-0">
            <BreadcrumbSchema
                items={[
                    { name: "İzmir Kira Avukatı", url: "https://mertkagancetin.com/" },
                ]}
                page={{
                    "lastReviewed": HOME_REVIEWED,
                    "dateModified": HOME_REVIEWED,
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
                        <p className="mb-4 text-sm text-slate-500">Yazan: <Link href="/hakkimda/" rel="author" className="font-semibold text-primary underline-offset-2 hover:underline">Av. Mert Kağan Çetin</Link> (İzmir Barosu, Sicil No 15556) · Son güncelleme: <time dateTime={HOME_REVIEWED}>{trDate(HOME_REVIEWED)}</time></p>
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

            {/* Doğrulama (E-E-A-T: iddia yerine bağımsız olarak kontrol edilebilir bilgi) */}
            <section className="py-12 md:py-20" aria-labelledby="dogrulama">
                <div className="container mx-auto max-w-5xl px-4">
                    <h2 id="dogrulama" className={`${H2} mb-3 text-center`}>Bilgilerimi nasıl doğrulayabilirsiniz?</h2>
                    <p className="mx-auto mb-8 max-w-2xl text-center text-slate-600">Bu sitede yazan bilgilerin bir kısmını bağımsız kaynaklardan, bir kısmını da yayımlanan içeriklerin kendisinden kontrol edebilirsiniz.</p>
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <ShieldCheck className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Baro kaydı</h3><p className="text-slate-700">İzmir Barosu sicil numaram 15556, Türkiye Barolar Birliği sicil numaram 162439&apos;dur. Kayıt, <a href="https://www.barobirlik.org.tr/AvukatArama/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">TBB Avukat Arama</a> ve <a href="https://www.izmirbarosu.org.tr/BaroLevha.aspx" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">İzmir Barosu Baro Levhası</a> ekranlarından ad veya sicil numarasıyla sorgulanabilir.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <BookOpen className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Yayımlanan karar notları</h3><p className="text-slate-700">Sitede Yargıtay ve bölge adliye mahkemesi kararlarını inceleyen {ictihatCount} karar notu yayımlanmıştır. Her notta kararın künyesi (mahkeme, esas ve karar numarası, tarih) gösterilir. Tüm notlar <Link href="/kira-hukuku-ictihatlari/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">kira hukuku içtihatları</Link> sayfasındadır.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <FileText className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Kaynak gösterilen rehber yazılar</h3><p className="text-slate-700">{blogCount} rehber yazıda dayanılan kanun maddeleri parantez içinde gösterilir ve yazı sonunda mevzuat.gov.tr&apos;deki güncel metne bağlantı verilir. Yazılar <Link href="/blog/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">blog</Link> sayfasında listelenir.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 p-5">
                            <MapPin className="h-7 w-7 flex-shrink-0 text-secondary" aria-hidden="true" />
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Ofis adresi</h3><p className="text-slate-700">Ofis Bayraklı&apos;da, Dedemhan Plaza&apos;dadır. Adres ve konum <a href={GBP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">Google Haritalar</a> kaydından görüntülenebilir; özgeçmiş bilgileri <Link href="/hakkimda/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">Hakkımda</Link> sayfasındadır.</p></div>
                        </li>
                    </ul>
                </div>
            </section>

            {/* Deneyim (avukatın kendi gözlemleri; metin avukat tarafından onaylandı) */}
            <section className="pb-12 md:pb-20" aria-labelledby="deneyim">
                <div className="container mx-auto max-w-3xl px-4">
                    <h2 id="deneyim" className={`${H2} mb-6`}>Uygulamada sık karşılaştığım durumlar</h2>
                    <ul className="space-y-4 text-[1.0625rem] leading-8 text-slate-700">
                        <li className="border-l-4 border-secondary pl-4"><strong className="text-primary">Düşük kalan kira bedeli:</strong> Beş yıl geçtikten sonra kira bedelinin piyasanın çok gerisinde kalması.</li>
                        <li className="border-l-4 border-secondary pl-4"><strong className="text-primary">Boş tahliye taahhütnamesi:</strong> Kiracıya boş olarak imzalatılmış tahliye taahhütnameleri.</li>
                        <li className="border-l-4 border-secondary pl-4"><strong className="text-primary">Bölge adliye mahkemeleri arasındaki farklı kararlar:</strong> Dava açarken karşılaşılan en büyük güçlük, kira hukukunda bölge adliye mahkemesi daireleri arasındaki çelişkili kararlar. Aynı konuda İzmir&apos;deki daire bir yönde, İstanbul&apos;daki daire başka bir yönde karar verebiliyor.</li>
                        <li className="border-l-4 border-secondary pl-4"><strong className="text-primary">Değişen içtihat:</strong> Daireler görüşlerini de sık değiştirebiliyor. Bu nedenle güncel kararları takip etmek büyük önem taşıyor.</li>
                    </ul>
                </div>
            </section>

            {/* Son karar notları (özgün içerik ana sayfadan erişilebilir) */}
            <section className="pb-12 md:pb-20" aria-labelledby="son-kararlar">
                <div className="container mx-auto max-w-3xl px-4">
                    <h2 id="son-kararlar" className={`${H2} mb-6`}>Son karar notları</h2>
                    <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
                        {sonKararlar.map((p) => (
                            <li key={p.slug} className="p-5">
                                <Link href={postHref(p)} className="text-lg font-semibold text-primary underline-offset-4 hover:underline">{p.title}</Link>
                                {p.decision.court && (
                                    <p className="mt-1 text-sm text-slate-500">{p.decision.court}{p.decision.esas ? `, E. ${p.decision.esas}` : ""}{p.decision.karar ? `, K. ${p.decision.karar}` : ""}{p.decision.tarih ? `, ${p.decision.tarih}` : ""}</p>
                                )}
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-right"><Link href="/kira-hukuku-ictihatlari/" className="inline-flex items-center gap-1 font-semibold text-primary hover:text-secondary">Tüm karar notları <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
                </div>
            </section>

            {/* Seçerken (tarafsız kontrol listesi) */}
            <section id="secerken" className="border-y border-slate-200 bg-slate-50 py-12 md:py-20" aria-labelledby="secerken-baslik">
                <div className="container mx-auto max-w-3xl px-4">
                    <h2 id="secerken-baslik" className={`${H2} mb-8 text-center`}>İzmir&apos;de kira avukatı seçerken neleri kontrol edebilirsiniz?</h2>
                    <ol className="space-y-3">
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">1</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Baro kaydını doğrulayın</h3><p className="text-slate-700">Görüştüğünüz kişinin avukat olduğunu ve hangi baroya kayıtlı olduğunu Türkiye Barolar Birliği veya ilgili baronun levha ekranından ad ya da sicil numarasıyla kontrol edebilirsiniz.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">2</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Dosyanızı kimin takip edeceğini sorun</h3><p className="text-slate-700">Görüştüğünüz avukatın dosyanızla bizzat ilgilenip ilgilenmeyeceğini ve süreç boyunca kime ulaşacağınızı en başta netleştirin.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">3</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Ücret ve masrafları yazılı netleştirin</h3><p className="text-slate-700">Avukatlık ücreti, yargılama masrafları ve hangi aşamaların (arabuluculuk, dava, istinaf, icra) kapsamda olduğu yazılı avukatlık sözleşmesinde açıkça yer almalıdır.</p></div>
                        </li>
                        <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
                            <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white" aria-hidden="true">4</span>
                            <div><h3 className="mb-1 text-lg font-bold text-primary">Sonuç vaadine değil, değerlendirmeye bakın</h3><p className="text-slate-700">Hiçbir avukat dava sonucunu garanti edemez. Dosyanın süreleri, güçlü ve zayıf yönleri ile risklerinin açıkça anlatılmasını isteyin.</p></div>
                        </li>
                    </ol>
                    <p className="mt-5 text-slate-700">Vekâletnamede bulunması gereken yetkiler ve ilk görüşmeye hazırlanacak belgeler <Link href="/blog/izmir-kira-avukati-secerken/" className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-4 hover:text-secondary">avukatla çalışmadan önce kontrol listesi</Link> yazısında ayrıntılı olarak anlatılmıştır.</p>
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

            {/* İçerik ilkeleri (Google "Kim, nasıl, neden") */}
            <section className="py-12 md:py-16" aria-labelledby="icerik-ilkeleri">
                <div className="container mx-auto max-w-3xl px-4">
                    <h2 id="icerik-ilkeleri" className={`${H2} mb-4`}>Bu sitedeki içerikler nasıl hazırlanıyor?</h2>
                    <ul className="space-y-3 text-[1.0625rem] leading-8 text-slate-700">
                        {[
                            "Rehber yazılar ve karar notları Av. Mert Kağan Çetin tarafından yayımlanır ve yayından önce kontrol edilir.",
                            "Karar notları, kararın tam metni okunarak yazılır. Notta kararın künyesi gösterilir; taraf adları ve kimliği açığa çıkaracak bilgiler yer almaz.",
                            "Yazılarda dayanılan kanun maddeleri mevzuat.gov.tr'deki güncel metinle karşılaştırılır ve kaynak olarak bağlantı verilir.",
                            "Kanun değişikliği veya yeni bir karar bir yazıyı etkilediğinde yazı güncellenir. Son güncelleme tarihi yalnızca içerik değiştiğinde değişir.",
                            "İçerikler genel bilgilendirme amaçlıdır; somut bir uyuşmazlıkta süreler ve şartlar dosyadaki belgelere göre ayrıca değerlendirilir.",
                        ].map((t) => (
                            <li key={t} className="flex gap-3"><ShieldCheck className="mt-2 h-4 w-4 flex-shrink-0 text-secondary" aria-hidden="true" /><span>{t}</span></li>
                        ))}
                    </ul>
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
