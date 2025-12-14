const products = [
    // GAMING SERIES
    {
        id: 1,
        name: "KINGPRO Ultra RTX 4090",
        category: "gaming",
        price: 89999,
        image: null,
        specs: {
            cpu: "Intel i9-13900KS",
            gpu: "RTX 4090 24GB",
            ram: "64GB DDR5",
            storage: "2TB NVMe SSD"
        },
        description: "Абсолютний король ігрового світу. Максимум FPS у будь-яких іграх на Ultra настройках.",
        series: "Ultra Gaming"
    },
    {
        id: 2,
        name: "GAMEPRO Elite RTX 4070",
        category: "gaming",
        price: 54500,
        image: null,
        specs: {
            cpu: "Intel i7-13700K",
            gpu: "RTX 4070 12GB",
            ram: "32GB DDR5",
            storage: "1TB SSD"
        },
        description: "Ідеальний баланс ціни та потужності. Легко тягне будь-які сучасні ігри.",
        series: "Pro Gaming"
    },
    {
        id: 3,
        name: "STREAMKING RTX 4070 Ti",
        category: "streaming",
        price: 64200,
        image: null,
        specs: {
            cpu: "Intel i7-13700KF",
            gpu: "RTX 4070 Ti 12GB",
            ram: "32GB DDR5 RGB",
            storage: "1TB SSD + 2TB HDD"
        },
        description: "Для стрімерів та контент-крейторів. RGB підсвітка та потужність для 4K трансляцій.",
        series: "Streaming"
    },
    {
        id: 4,
        name: "STARTGAMER RTX 4060",
        category: "gaming",
        price: 28900,
        image: null,
        specs: {
            cpu: "Intel i5-13600",
            gpu: "RTX 4060 8GB",
            ram: "16GB DDR5",
            storage: "512GB SSD"
        },
        description: "Бюджетний варіант для казуальних ігрів та повсякденних завдань.",
        series: "Budget Gaming"
    },
    {
        id: 5,
        name: "PROFRAME RTX 4080",
        category: "professional",
        price: 72400,
        image: null,
        specs: {
            cpu: "Intel i9-13900K",
            gpu: "RTX 4080 16GB",
            ram: "48GB DDR5",
            storage: "2TB SSD"
        },
        description: "Для відео монтажу та 3D рендерингу. 4K редагування без задумок.",
        series: "Professional"
    },
    {
        id: 6,
        name: "WORKMASTER RTX 6000 Ada",
        category: "workstation",
        price: 94900,
        image: null,
        specs: {
            cpu: "Intel Xeon W9-3595X",
            gpu: "RTX 6000 Ada 48GB",
            ram: "128GB DDR5 ECC",
            storage: "2TB NVMe Pro"
        },
        description: "Для професіонального 3D, AI та наукових розрахунків. Найпотужніший варіант.",
        series: "Workstation"
    },
    {
        id: 7,
        name: "GAMEPRO Beast RTX 4090 Ti",
        category: "gaming",
        price: 99999,
        image: null,
        specs: {
            cpu: "Intel i9-14900KS",
            gpu: "RTX 4090 Ti 24GB",
            ram: "128GB DDR5",
            storage: "4TB NVMe SSD"
        },
        description: "Топовий монстр для екстремальних ігор. 8K готівка!",
        series: "Ultra Gaming"
    },
    {
        id: 8,
        name: "PROFRAME RTX 5000",
        category: "professional",
        price: 85000,
        image: null,
        specs: {
            cpu: "AMD Ryzen 9 7950X3D",
            gpu: "RTX 5000 24GB",
            ram: "64GB DDR5",
            storage: "2TB SSD"
        },
        description: "Рендеринг у Blender та C4D набагато швидше. Для сумісності.",
        series: "Professional"
    },
    {
        id: 9,
        name: "BUDGET King RTX 4050",
        category: "gaming",
        price: 18900,
        image: null,
        specs: {
            cpu: "Intel i5-12400",
            gpu: "RTX 4050 6GB",
            ram: "16GB DDR4",
            storage: "256GB SSD"
        },
        description: "Мінімалістичний варіант для eSports та Indie ігор.",
        series: "Entry Level"
    },
    {
        id: 10,
        name: "STREAM Master RTX 4070 Super",
        category: "streaming",
        price: 59999,
        image: null,
        specs: {
            cpu: "Intel i7-13700K",
            gpu: "RTX 4070 Super 12GB",
            ram: "32GB DDR5 RGB",
            storage: "1TB SSD + 2TB HDD"
        },
        description: "Для професійних стрімерів. Рендеринг та гейм одночасно без лагів.",
        series: "Streaming"
    }
    ,
    {
        id: 11,
        name: "Dell XPS 13 (9370)",
        category: "laptop",
        price: 12500,
        image: null,
        specs: {
            cpu: "Intel Core i7-8550U",
            gpu: "Intel UHD 620",
            ram: "16GB DDR4",
            storage: "512GB SSD",
        },
        description: "Ноутбук у відмінному стані. Батарея тримає ~8-10 годин. Технічні характеристики в описі.",
        series: "Laptops"
    }
];
