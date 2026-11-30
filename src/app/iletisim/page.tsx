import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Send, MessageCircle } from "lucide-react";
import { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { GBP_DIRECTIONS_URL, GBP_EMBED_URL } from "@/lib/gbp";
import Image from "next/image";
import { OFFICE, PHOTO, OFFICE_PHOTOS } from "@/lib/photo";
import { SITE_NAME } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = {
    title: "İletişim | İzmir Kira Avukatı",
    description: "İzmir kira avukatı Av. Mert Kağan Çetin iletişim bilgileri: 0544 585 46 45, Dedemhan Plaza D:17 Bayraklı/İzmir. Ön görüşme telefonla yapılabilir.",
    alternates: {
        canonical: "https://mertkagancetin.com/iletisim/",
    },
    openGraph: { siteName: SITE_NAME,
        images: ["/images/izmir-kira-avukati-mert-kagan-cetin-og.jpg"],
        title: "İletişim | İzmir Kira Avukatı Av. Mert Kağan Çetin",
        description: "İzmir kira avukatı Av. Mert Kağan Çetin iletişim bilgileri: 0544 585 46 45, Dedemhan Plaza D:17 Bayraklı/İzmir. Ön görüşme telefonla yapılabilir.",
        url: "https://mertkagancetin.com/iletisim/",
    },
};

export default function ContactPage() {
    return (
        <div className="bg-white">
            <BreadcrumbSchema
                items={[
                    { name: "Ana Sayfa", url: "https://mertkagancetin.com/" },
                    { name: "İletişim", url: "https://mertkagancetin.com/iletisim/" },
                ]}
            />
            {/* Hero Section */}
            <section className="bg-primary py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl md:text-6xl font-playfair font-bold text-white mb-6">İletişim</h1>
                        <p className="text-xl text-primary-foreground/80">
                            İzmir&apos;deki kira uyuşmazlıkları için ön görüşme telefonla yapılır. Kira sözleşmesi, ihtarname ve ödeme belgeleri WhatsApp veya e-posta ile iletilebilir; yüz yüze görüşme Bayraklı&apos;daki ofiste randevuyla yapılır.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-16">
                        {/* Contact Details */}
                        <div className="lg:w-1/3 space-y-12">
                            <figure>
                                <Image
                                    src={PHOTO.src}
                                    alt="Av. Mert Kağan Çetin, Bayraklı'daki hukuk bürosunda – İzmir kira avukatı"
                                    width={PHOTO.width}
                                    height={PHOTO.height}
                                    sizes="(min-width: 1024px) 380px, 100vw"
                                    className="h-auto w-full rounded-2xl object-cover shadow-lg"
                                />
                                <figcaption className="mt-3 text-sm text-muted-foreground">Av. Mert Kağan Çetin, Bayraklı&apos;daki hukuk bürosunda</figcaption>
                            </figure>
                            <div>
                                <h2 className="text-3xl font-playfair font-bold text-primary mb-8">Bize Ulaşın</h2>
                                <figure className="mb-8">
                                    <Image
                                        src={OFFICE.src}
                                        alt="Bayraklı Dedemhan Plaza'daki büroda görüşme alanı ve çalışma masası"
                                        width={OFFICE.width}
                                        height={OFFICE.height}
                                        loading="lazy"
                                        sizes="(min-width: 1024px) 380px, 100vw"
                                        className="aspect-[4/3] h-auto w-full rounded-2xl object-cover object-[50%_60%] shadow-lg"
                                    />
                                    <figcaption className="mt-2 text-sm text-muted-foreground">Dedemhan Plaza D:17, Bayraklı</figcaption>
                                </figure>
                                <div className="space-y-8">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0">
                                            <MapPin className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-serif tracking-tight font-bold text-primary mb-1">Ofis Adresi</p>
                                            <p className="text-muted-foreground text-sm leading-relaxed">
                                                Mansuroğlu Mah. 286/3 Sk. Dedemhan Plaza D:17, <br />
                                                Bayraklı/İzmir
                                            </p>
                                            <a href={GBP_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-secondary-ink hover:text-primary transition-colors mt-1 inline-block">
                                                Google Maps'te Yol Tarifi Al &rarr;
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0">
                                            <Phone className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-serif tracking-tight font-bold text-primary mb-1">Telefon</p>
                                            <a href="tel:+905445854645" className="text-muted-foreground text-sm hover:text-primary">0544 585 46 45</a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0">
                                            <Mail className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-serif tracking-tight font-bold text-primary mb-1">E-posta</p>
                                            <a href="mailto:mertkagancetin@gmail.com" className="text-muted-foreground text-sm hover:text-primary">mertkagancetin@gmail.com</a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 italic text-muted-foreground text-sm leading-relaxed">
                                "Ofisimiz İzmir Adliyesi'ne yürüme mesafesinde, merkezi bir konumdadır. Randevu alarak gelmeniz, size daha iyi hizmet vermemizi sağlar."
                            </div>

                            <div className="text-sm leading-relaxed text-muted-foreground">
                                <p className="mb-2 font-serif font-bold text-primary">Görüşmeden önce</p>
                                <p>Kira davalarının hangi adliyede görüleceği <Link href="/blog/izmir-kira-davasi-hangi-adliye/" className="text-secondary-ink underline underline-offset-2 hover:text-primary">bu rehberde</Link>, takip edilen işler ise <Link href="/" className="text-secondary-ink underline underline-offset-2 hover:text-primary">kira hukuku hizmetleri</Link> sayfasında anlatılmıştır. Hazırlanacak belgeler: kira sözleşmesi, ödeme dekontları, ihtarnameler ve varsa tahliye taahhütnamesi.</p>
                            </div>

                            <Button className="w-full bg-[#1c8549] hover:bg-[#1a7a43] text-white gap-2 h-14 text-lg font-bold" asChild>
                                <a href="https://wa.me/905445854645" target="_blank" rel="noopener noreferrer">
                                    <MessageCircle className="w-6 h-6" />
                                    WhatsApp ile Yazın
                                </a>
                            </Button>
                        </div>

                        {/* Inquiry Form */}
                        <div className="lg:w-2/3">
                            <Card className="border-none shadow-2xl bg-white">
                                <CardContent className="p-8 md:p-12">
                                    <h2 className="text-3xl font-playfair font-bold text-primary mb-4">Hukuki Danışmanlık Formu</h2>
                                    <p className="text-muted-foreground mb-8">
                                        Aşağıdaki formu doldurarak durumunuz hakkında ön bilgi iletebilirsiniz. Mesajınıza en kısa sürede dönüş sağlanacaktır.
                                    </p>

                                    <form
                                        action="https://formspree.io/f/mlglyrzp"
                                        method="POST"
                                        className="space-y-6"
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label htmlFor="iletisim-ad-soyad" className="text-sm font-bold text-primary ml-1 uppercase tracking-wider">Ad Soyad</label>
                                                <Input id="iletisim-ad-soyad" name="ad-soyad" placeholder="Adınız ve Soyadınız" required className="h-12 bg-slate-50 border-transparent focus:bg-white focus:border-primary/20" />
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="iletisim-telefon" className="text-sm font-bold text-primary ml-1 uppercase tracking-wider">Telefon</label>
                                                <Input id="iletisim-telefon" name="telefon" placeholder="05XX XXX XX XX" required className="h-12 bg-slate-50 border-transparent focus:bg-white focus:border-primary/20" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="iletisim-email" className="text-sm font-bold text-primary ml-1 uppercase tracking-wider">E-posta</label>
                                            <Input id="iletisim-email" name="email" type="email" placeholder="ornek@mail.com" required className="h-12 bg-slate-50 border-transparent focus:bg-white focus:border-primary/20" />
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="iletisim-konu" className="text-sm font-bold text-primary ml-1 uppercase tracking-wider">Konu / Hizmet</label>
                                            <select id="iletisim-konu" name="konu" className="flex h-12 w-full rounded-md border border-transparent bg-slate-50 px-3 py-2 text-base font-sans">
                                                <option>Tahliye Davası</option>
                                                <option>Kira Tespit Davası</option>
                                                <option>Kira Uyarlama Davası</option>
                                                <option>Kira Alacağı / İcra Takibi</option>
                                                <option>Tahliye Taahhüdü</option>
                                                <option>Kira Sözleşmesi</option>
                                                <option>Arabuluculuk</option>
                                                <option>Diğer</option>
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="iletisim-mesaj" className="text-sm font-bold text-primary ml-1 uppercase tracking-wider">Mesajınız</label>
                                            <Textarea id="iletisim-mesaj" name="mesaj" placeholder="Hukuki uyuşmazlığınızı kısaca özetleyin..." required className="min-h-[150px] bg-slate-50 border-transparent focus:bg-white focus:border-primary/20" />
                                        </div>

                                        <input type="hidden" name="_replyto" value="mertkagancetin@gmail.com" />
                                        <input type="hidden" name="_subject" value="Yeni Web Sitesi İletişim Mesajı" />

                                        <Button type="submit" className="w-full bg-primary text-white hover:bg-primary/90 h-14 text-lg font-bold gap-2">
                                            <Send className="w-5 h-5" />
                                            Gönder
                                        </Button>
                                        <p className="text-[10px] text-center text-muted-foreground mt-4">
                                            * Gönder tuşuna basarak kişisel verilerinizin Aydınlatma Metni kapsamında işlenmesini kabul etmiş olursunuz.
                                        </p>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ofise nasıl gelinir */}
            <section className="border-t border-slate-200 bg-slate-50 py-16" aria-labelledby="ulasim">
                <div className="container mx-auto max-w-5xl px-4">
                    <h2 id="ulasim" className="mb-3 text-3xl font-playfair font-bold text-primary">Ofise nasıl gelinir?</h2>
                    <p className="mb-8 max-w-3xl text-muted-foreground leading-relaxed">
                        Büro, Bayraklı Mansuroğlu Mahallesi&apos;ndeki Dedemhan Plaza&apos;nın 17 numaralı dairesindedir. Bina girişi ve lobi aşağıdaki fotoğraflarda görülebilir; yüz yüze görüşmeler randevuyla yapılır.
                    </p>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {[OFFICE_PHOTOS.giris, OFFICE_PHOTOS.lobi].map((ph) => (
                            <figure key={ph.src}>
                                <Image
                                    src={ph.src}
                                    alt={ph.alt}
                                    width={ph.width}
                                    height={ph.height}
                                    loading="lazy"
                                    sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
                                    className="aspect-[3/4] h-auto w-full rounded-2xl object-cover shadow-lg"
                                    style={{ objectPosition: ph.pos }}
                                />
                                <figcaption className="mt-2 text-sm text-muted-foreground">{ph.caption}</figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[500px] w-full bg-slate-200 border-t border-slate-300">
                <iframe
                    src={GBP_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="İzmir Kira Avukatı Mert Kağan Çetin – Google Haritalar"
                ></iframe>
            </section>
        </div>
    );
}
