import React from "react";

// Компонент картки товару з передачею параметрів через props
function GoodsCard({ image, name, price }) {
    return (
        <article className="goods-card">
            <img src={image} alt={name} className="goods-image" />
            <h3 className="goods-name">{name}</h3>
            <p className="goods-price">Cost: {price} grn</p>
        </article>
    );
}

export default GoodsCard;
