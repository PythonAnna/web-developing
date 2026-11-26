import type { Product } from '../types/product.js';
export const products: Product[] = [
    {
        id: 1,
        title: 'Сухой корм для кошек',
        category: 'Food',
        price: 668,
        oldPrice: 699,
        rating: 4.8,
        inStock: false,
        imageUrl: './assets/images/img1.jpg',
        specs: {
            'brend': 'ProPlan',
            'weight': '400g',
            'pets': 'Cats'
        },
        description: 'Корм сухой для кошек подходит даже для самых привередливых питомцев благодаря рецептуре с повышенной вкусовой привлекательностью.'
    },
    {
        id: 2,
        title: 'Сухой корм для щенков',
        category: 'Food',
        price: 2740,
        rating: 4.2,
        inStock: true,
        imageUrl: './assets/images/img2.jpg',
        specs: {
            'brend': 'DarsiPuppy',
            'weight': '2.5kg',
            'pets': 'Dogs'
        },
        description: 'Полнорационный сухой корм с индейкой для щенков всех пород.'
    },
    {
        id: 3,
        title: 'Шампунь для котят',
        category: 'Grooming',
        price: 192,
        oldPrice: 250,
        rating: 4.6,        
        inStock: true,
        imageUrl: './assets/images/img3.jpeg',
        specs: {
            'brend': 'Barsik',
            'pets': 'Cats',
            'smell': 'chamomile'

        },
        description: 'Шампунь содержит кокосовое масло, смягчающий экстракт ромашки и витаминный комплекс.'
    },
    {
        id: 4,
        title: 'Домик для мелких животных деревянный',
        category: 'Housing',
        price: 434,
        oldPrice: 600,
        rating: 5.0,
        inStock: true,
        imageUrl: './assets/images/img4.webp',
        specs: {
            'brend': 'Gamma',
            'pets': 'small animals',
            'size': '135*130*85'
        },
        description: 'Изделие выполнено из натурального дерева без окрашивания.'
    },
    {
        id: 5,
        title: 'Игрушка для кошек',
        category: 'Toys',
        price: 550,
        oldPrice: 596,
        rating: 4.9,
        inStock: true,
        imageUrl: './assets/images/img5.jpeg',
        specs: {
            'brend': 'Petpark',
            'pets': 'Cats'
        },
        description: 'Игрушки бренда  изготовлены специально для активных и веселых игр.'
    },
    {
        id: 6,
        title: 'Поводок для маленьких пород',
        category: 'Walking',
        price: 290,
        rating: 4.5,
        inStock: true,
        imageUrl: './assets/images/img6.jpeg',
        specs: {
            'pets': 'Dogs',
            'size': '1,6*1100'
        },
        description: 'Поводок для маленьких пород'
    },
    {
        id: 7,
        title: 'Переноска для мелких животных',
        category: 'Walking',
        price: 681,
        rating: 4.9,
        inStock: true,
        imageUrl: './assets/images/img7.jpeg',
        specs: {
            'brend': 'Triol',
            'size': '215*115*140'
        },
        description: 'Переноска для животных. Подходит для транспортировки кошек, маленьких собак, грызунов.'
    },
    {
        id: 8,
        title: 'Лакомство для кроликов с фруктами',
        category: 'Food',
        price: 166,
        oldPrice: 200,
        rating: 5.0,
        inStock: true,
        imageUrl: './assets/images/img8.jpeg',
        specs: {
            'brend': 'Triol',
            'weight': '110g',
            'pets': 'Rabbit'
        },
        description: 'Лакомство для кроликов с фруктами 110г'
    },
    {
        id: 9,
        title: 'Игрушка для собак средних пород',
        category: 'Toys',
        price: 299,
        rating: 4.6,
        inStock: true,
        imageUrl: './assets/images/img9.jpg',
        specs: {
            'brend': 'PetHobby',
            'pets': 'Dogs',
            'size': '22х5,5'
        },
        description: 'Игрушка для собак от бренда Pet Hobby займёт вашего питомца и отвлечёт его от нежелательных игр с предметами интерьера.'
    },
    {
        id: 10,
        title: 'Расческа-щетка для кошек и собак с короткой и средней шерстью',
        category: 'Grooming',
        price: 677,
        rating: 4.3,
        inStock: true,
        imageUrl: './assets/images/img10.jpeg',
        specs: {
            'brend': 'Rurri',
            'size': '19х5,2'
        },
        description: 'Идеально разбирает даже очень спутанную шерсть.'
    }
];