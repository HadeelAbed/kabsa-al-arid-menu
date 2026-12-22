// Menu data transcribed from "منيو كبسة العارض 2026.pdf" (14 pages, Google Drive link on the restaurant's Linktree).
// Every name and price below appears on that menu. Nothing here is estimated.

export type Option = { label: string; price: number };

export type Item = {
    id: string;
    name: string;
    note?: string;
    cat: string;
    photo?: string;
    options: Option[];
};

export const categories = [
    { id: 'chicken', name: 'أطباق الدجاج' },
    { id: 'meat', name: 'أطباق اللحم' },
    { id: 'feast', name: 'العزائم' },
    { id: 'sides', name: 'الشعبيات' },
    { id: 'idam', name: 'الإيدامات' },
    { id: 'salad', name: 'السلطات' },
    { id: 'dessert', name: 'الحلويات' },
    { id: 'drinks', name: 'المشروبات' },
];

const rice = (): Option[] => [
    { label: 'رز شعبي', price: 23 },
    { label: 'رز مندي', price: 24 },
    { label: 'رز بشاور', price: 25 },
    { label: 'رز مثلوثة', price: 27 },
];

export const items: Item[] = [
    { id: 'shwaya', name: 'دجاج شواية', note: 'نصف حبة دجاج، تختار نوع الرز', cat: 'chicken', photo: 'shwaya', options: rice() },
    { id: 'mandi', name: 'دجاج مندي', note: 'نصف حبة دجاج، تختار نوع الرز', cat: 'chicken', photo: 'mandi', options: rice() },
    { id: 'madhbi', name: 'دجاج مظبي', note: 'نصف حبة دجاج، تختار نوع الرز', cat: 'chicken', photo: 'madhbi', options: rice() },
    { id: 'charcoal', name: 'دجاج على الفحم', note: 'نصف حبة دجاج، تختار نوع الرز', cat: 'chicken', photo: 'charcoal', options: rice() },
    { id: 'madghout-chicken', name: 'مضغوط دجاج', note: 'نصف حبة دجاج مع رز أحمر أو أبيض', cat: 'chicken', photo: 'madghout', options: [{ label: 'رز أحمر', price: 23 }, { label: 'رز أبيض', price: 23 }] },

    { id: 'mandi-meat', name: 'مندي لحم', note: 'نفر لحم، تختار نوع الرز', cat: 'meat', photo: 'meat', options: [{ label: 'رز شعبي', price: 93 }, { label: 'رز مندي', price: 94 }, { label: 'رز بشاور', price: 95 }] },
    { id: 'madghout-meat', name: 'مضغوط لحم', note: 'نفر لحم مع رز أحمر أو أبيض', cat: 'meat', photo: 'madghout-meat', options: [{ label: 'نفر نعيمي بلدي', price: 85 }, { label: 'نفر حاشي بلدي', price: 65 }] },

    { id: 'tays', name: 'تيس', note: 'للعزائم والمناسبات', cat: 'feast', photo: 'feast', options: [{ label: 'ربع تيس', price: 375 }, { label: 'نص تيس', price: 750 }, { label: 'تيس كامل', price: 1500 }] },

    { id: 'jareesh', name: 'جريش', cat: 'sides', photo: 'jareesh', options: [{ label: 'حصة', price: 12 }] },
    { id: 'qursan', name: 'قرصان', cat: 'sides', options: [{ label: 'حصة', price: 12 }] },
    { id: 'mix-sides', name: 'مشكل جريش وقرصان', cat: 'sides', options: [{ label: 'حصة', price: 12 }] },

    { id: 'veg', name: 'مشكل خضار', cat: 'idam', options: [{ label: 'حصة', price: 10 }] },
    { id: 'oven', name: 'مشكل فرن', cat: 'idam', options: [{ label: 'حصة', price: 10 }] },
    { id: 'masqa', name: 'مصقع', cat: 'idam', options: [{ label: 'حصة', price: 10 }] },
    { id: 'mloukhia', name: 'ملوخية', cat: 'idam', options: [{ label: 'حصة', price: 10 }] },
    { id: 'soup', name: 'شوربة', cat: 'idam', options: [{ label: 'حصة', price: 9 }] },

    { id: 'green-salad', name: 'سلطة خضراء', cat: 'salad', photo: 'salad', options: [{ label: 'حصة', price: 7 }] },
    { id: 'hot-salad', name: 'سلطة حارة', cat: 'salad', options: [{ label: 'حصة', price: 3 }] },
    { id: 'cucumber-laban', name: 'خيار باللبن', cat: 'salad', options: [{ label: 'حصة', price: 6 }] },
    { id: 'tahini', name: 'طحينة', cat: 'salad', options: [{ label: 'حصة', price: 3 }] },
    { id: 'duqqus', name: 'دقوس', cat: 'salad', options: [{ label: 'حصة', price: 4 }] },

    { id: 'kunafa-pistachio', name: 'كنافة بستاشو', cat: 'dessert', photo: 'kanafa', options: [{ label: 'حصة', price: 11 }] },
    { id: 'kunafa-cream', name: 'كنافة قشطة', cat: 'dessert', options: [{ label: 'حصة', price: 10 }] },
    { id: 'kunafa-nutella', name: 'كنافة نوتيلا', cat: 'dessert', options: [{ label: 'حصة', price: 11 }] },
    { id: 'caramel', name: 'كريم كراميل', cat: 'dessert', options: [{ label: 'حصة', price: 7 }] },
    { id: 'mahalabia', name: 'مهلبية', cat: 'dessert', options: [{ label: 'حصة', price: 6 }] },

    { id: 'soft-drinks', name: 'مشروبات غازية', cat: 'drinks', options: [{ label: 'قارورة', price: 3 }] },
    { id: 'almarai-milk', name: 'لبن المراعي', cat: 'drinks', options: [{ label: 'علبة', price: 2 }] },
    { id: 'qariah-milk', name: 'لبن القرية', cat: 'drinks', options: [{ label: 'علبة', price: 3 }] },
    { id: 'water', name: 'ماء', cat: 'drinks', options: [{ label: 'قارورة', price: 1 }] },
];

export const restaurant = {
    name: 'كبسة العارض',
    phoneDisplay: '0539911334',
    phoneE164: '+966539911335',
    whatsapp: 'https://wa.me/966539911335',
    maps: 'https://maps.app.goo.gl/fC847KDdz1mWBMSc9',
    x: 'https://x.com/KabsaAlearid',
    snapchat: 'https://snapchat.com/t/dh7oSvZL',
    menuPdf: 'https://drive.google.com/file/d/1O4C9S4CNLr93W_cCUMzanzSQkQmcIfOx/view',
    linktree: 'https://linktr.ee/kabsat.alearid',
};

export const sar = (n: number) => `${n.toLocaleString('en-US')} ر.س`;
