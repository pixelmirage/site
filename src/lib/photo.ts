// Real office portrait of Av. Mert Kağan Çetin (not AI-generated). Metadata (XMP/IPTC) embedded in the files.
export const PHOTO = {
    src: "/images/izmir-kira-avukati-mert-kagan-cetin.webp",
    jpg: "/images/izmir-kira-avukati-mert-kagan-cetin.jpg",
    og: "/images/izmir-kira-avukati-mert-kagan-cetin-og.jpg",
    avatar: "/images/izmir-kira-avukati-mert-kagan-cetin-avatar.webp",
    width: 1200,
    height: 900,
    alt: "İzmir Kira Avukatı Av. Mert Kağan Çetin hukuk bürosunda",
};

const SITE = "https://mertkagancetin.com";

/** Google Görsel meta verisi: sitedeki her ImageObject'e eklenir. */
export const IMAGE_RIGHTS = {
    "creditText": "Av. Mert Kağan Çetin",
    "creator": { "@id": `${SITE}/#person` },
    "copyrightNotice": "© Av. Mert Kağan Çetin",
    "license": `${SITE}/iletisim/`,
    "acquireLicensePage": `${SITE}/iletisim/`,
};

/**
 * Site görseli için ImageObject. Göreli yol mutlak URL'ye çevrilir.
 * Harici (başka alan adındaki) görseller bize ait olmadığından düz URL olarak bırakılır.
 */
export function imageObject(src: string, extra: Record<string, unknown> = {}) {
    const url = src.startsWith("/") ? `${SITE}${src}` : src;
    if (!url.startsWith(SITE)) return url;
    return { "@type": "ImageObject", "url": url, "contentUrl": url, ...extra, ...IMAGE_RIGHTS };
}

/** Gerçek büro odası fotoğrafı (Dedemhan Plaza, Bayraklı). EXIF/GPS temizlendi. */
export const OFFICE = {
    src: "/images/izmir-kira-avukati-ofis-dedemhan-plaza.webp",
    width: 1200,
    height: 1600,
};

export const OFFICE_OBJECT = {
    "@type": "ImageObject",
    "@id": "https://mertkagancetin.com/#office-photo",
    "url": `https://mertkagancetin.com${OFFICE.src}`,
    "contentUrl": `https://mertkagancetin.com${OFFICE.src}`,
    "caption": "Av. Mert Kağan Çetin'in Bayraklı Dedemhan Plaza'daki büro odası",
    "width": OFFICE.width,
    "height": OFFICE.height,
    ...IMAGE_RIGHTS,
};

/** 1200x630 portre: kişi ve kurum sayfalarının paylaşım görseli (og:image) ve Person.image ikinci görseli. */
export const PHOTO_OG = { src: PHOTO.og, width: 1200, height: 630, alt: "Av. Mert Kağan Çetin, Bayraklı'daki hukuk bürosunda" };

export const PHOTO_OBJECT = {
    "@type": "ImageObject",
    "@id": "https://mertkagancetin.com/#photo",
    "url": `https://mertkagancetin.com${PHOTO.jpg}`,
    "contentUrl": `https://mertkagancetin.com${PHOTO.jpg}`,
    "caption": "İzmir kira avukatı Av. Mert Kağan Çetin, İzmir'deki hukuk bürosunda",
    "width": PHOTO.width,
    "height": PHOTO.height,
    ...IMAGE_RIGHTS,
};

/** Gerçek bina ve büro fotoğrafları (Dedemhan Plaza, Bayraklı). Meta veri temizlendi, 900x1200 WebP. */
export type SitePhoto = { src: string; width: number; height: number; alt: string; caption: string; pos: string };
export const OFFICE_PHOTOS = {
    giris: { src: "/images/dedemhan-plaza-giris-bayrakli.webp", width: 900, height: 1200, alt: "Bayraklı'daki Dedemhan Plaza'nın bina girişi ve tabelası", caption: "Dedemhan Plaza girişi, Mansuroğlu Mah. 286/3 Sk., Bayraklı", pos: "50% 45%" },
    lobi: { src: "/images/dedemhan-plaza-lobi-bayrakli.webp", width: 900, height: 1200, alt: "Dedemhan Plaza lobisi ve danışma bankosu", caption: "Dedemhan Plaza lobisi", pos: "50% 40%" },
    calismaMasasi: { src: "/images/izmir-kira-avukati-ofis-calisma-masasi.webp", width: 900, height: 1200, alt: "Av. Mert Kağan Çetin'in bürosunda çalışma masası, görüşme koltukları ve hukuk kitapları", caption: "Büroda çalışma masası, görüşme koltukları ve hukuk kitaplığı", pos: "50% 55%" },
    gorusmeAlani: { src: "/images/izmir-kira-avukati-ofis-gorusme-alani.webp", width: 900, height: 1200, alt: "Büroda müvekkil görüşme alanı ve avukatın çalışma masası", caption: "Büroda görüşme alanı", pos: "50% 60%" },
    masa: { src: "/images/izmir-kira-avukati-ofis-masa.webp", width: 900, height: 1200, alt: "Bayraklı'daki büroda avukatın çalışma masası ve görüşme koltukları", caption: "Bayraklı Dedemhan Plaza'daki büro", pos: "50% 50%" },
    buro: { src: OFFICE.src, width: OFFICE.width, height: OFFICE.height, alt: "Av. Mert Kağan Çetin'in Bayraklı Dedemhan Plaza'daki büro odası", caption: "Bayraklı Dedemhan Plaza'daki büro", pos: "50% 60%" },
} satisfies Record<string, SitePhoto>;

/** Şema için ImageObject listesi (telif ve yazar bilgisiyle). Görüşme alanı, OFFICE ile aynı karenin yakın çekimi olduğundan listede yok. */
export const OFFICE_PHOTO_OBJECTS = [OFFICE_PHOTOS.giris, OFFICE_PHOTOS.lobi, OFFICE_PHOTOS.calismaMasasi, OFFICE_PHOTOS.masa]
    .map((p) => imageObject(p.src, { "width": p.width, "height": p.height, "caption": p.caption }));
