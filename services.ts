import type { ServiceItem } from "../types/booking";

export const SERVICES: ServiceItem[] = [
    {
        id: '1',
        title: 'Рабочее место у окна',
        description: 'Просторный стол в светлой общей зоне с панорамным видом и естественным освещением. В стоимость входит безлимитный зерновой кофе, чай и доступ к зоне с принтером.',
        price: 600,
        durationMin: 120,
        imageUrl: './public/images/3.jpg'
    },
    {
        id: '2',
        title: 'Зона настольных игр и приставки',
        description: 'Уютный лаунж с мягкими диванами, большим экраном, консолью PlayStation 5 и коллекцией из 50+ настольных игр.',
        price: 900,
        durationMin: 180,
        imageUrl: './public/images/4.webp'
    },
    {
        id: '3',
        title: 'Слип-бокс «Тишина»',
        description: 'Приватная капсула с ортопедическим матрасом, системой климат-контроля, генератором белого шума и индивидуальным освещением.',
        price: 500,
        durationMin: 60,
        imageUrl: './public/images/5.jpg'
    },
    {
        id: '4',
        title: 'Индивидуальная кабина для учебы',
        description: 'Закрытый звукоизолированный бокс с эргономичным столом, регулируемой лампой, розетками и высокоскоростным Wi-Fi.',
        price: 450,
        durationMin: 90,
        imageUrl: './public/images/2.jpeg'
    },
]