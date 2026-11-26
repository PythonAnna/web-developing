# Краткое описание проекта

## Цель проекта
Разработать интерактивный каталог товаров с системой мультифильтрации на чистом TypeScript

## Стек технологий
- TypeScript
- ES-модули
- HTML5
- CSS
- Live Server в VS Code

## Архитектура модулей
catalog-ts/
├── index.html               
├── tsconfig.json             
├── css/
│   ├── reset.css              
│   └── style.css              
├── assets/
│   └── images/              
└── src/
    ├── types/
    │   └── product.ts         
    ├── data/
    │   └── mockProducts.ts    
    ├── components/
    │   ├── ProductCard.ts   
    │   ├── FilterPanel.ts     
    │   └── Modal.ts          
    ├── utils/
    │   ├── filterLogic.ts     
    │   ├── renderCatalog.ts  
    │   └── main.ts           
    └── dist/                  

## Инструкция по сборке и запуску
1. Установка окружения
npm install -g typescript

2. Инициализация проекта
tsc --init

3. Настройка tsconfig.json

4. Компиляция
tsc

5. Запуск
Live Server в VS Code → Open with Live Server