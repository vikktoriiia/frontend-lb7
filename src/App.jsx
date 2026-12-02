import React from 'react';
import Header from './components/Header.jsx';
import Content from './components/Content.jsx';
import Image from './components/Image.jsx';
import GoodsCard from './components/GoodsCard.jsx';
// Масив товарів для галереї
const goods = [
    {
        id: 1,
        name: 'Крем для обличчя',
        price: 450,
        image: './images/cream.png'
    },
    {
        id: 2,
        name: 'Сироватка для обличчя',
        price: 620,
        image: './images/serum.png'
    },
    {
        id: 3,
        name: 'Гель для вмивання',
        price: 350,
        image: './images/gel.png'
    },
    {
        id: 4,
        name: 'Тонік для обличчя',
        price: 380,
        image: './images/toner.png'
    },
    {
        id: 5,
        name: 'Маска для обличчя',
        price: 290,
        image: './images/mask.png'
    },
    {
        id: 6,
        name: 'Бальзам для губ',
        price: 250,
        image: './images/balm.png'
    }
];
// Головний компонент застосунку
function App() {
    return (
        <div className="app">

            {/* Завдання 1 */}
            <Header />
            <Content />
            <Image />
            {/* Завдання 2 */}
            <section className="goods-section">
                <h2>Галерея косметичних товарів</h2>
                <div className="goods-gallery">
                    {goods.map(good => (
                        <GoodsCard
                            key={good.id}
                            image={good.image}
                            name={good.name}
                            price={good.price}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}
export default App;