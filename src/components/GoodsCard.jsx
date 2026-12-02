import React from 'react';
// Функціональний компонент картки товару
function GoodsCard(props) {
    return (
        <div className="goods-card">
            {/* Зображення товару */}
            <img
                src={props.image}
                alt={props.name}
                className="goods-image"
            />
            {/* Назва товару */}
            <h3>{props.name}</h3>
            {/* Ціна товару */}
            <p className="goods-price">
                {props.price} грн
            </p>
        </div>
    );
}
export default GoodsCard;