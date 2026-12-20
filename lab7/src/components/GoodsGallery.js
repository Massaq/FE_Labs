import React from "react";
import GoodsCard from "./GoodsCard";

const GOODS_DATA = [
    { id: 1, name: "Apple", price: 25, image: `${process.env.PUBLIC_URL}/img/apple.svg` },
    { id: 2, name: "Pear", price: 32, image: `${process.env.PUBLIC_URL}/img/pear.svg` },
    { id: 3, name: "Grape", price: 65, image: `${process.env.PUBLIC_URL}/img/grape.svg` },
    { id: 4, name: "Peach", price: 48, image: `${process.env.PUBLIC_URL}/img/peach.svg` },
    { id: 5, name: "Orange", price: 40, image: `${process.env.PUBLIC_URL}/img/orange.svg` },
    { id: 6, name: "Cherry", price: 75, image: `${process.env.PUBLIC_URL}/img/cherry.svg` }
];

function GoodsGallery() {
    return (
        <section className="gallery-section">
            <h2>Завдання 2. Галерея товарів (GoodsCard + props)</h2>
            <div className="goods-grid">
                {GOODS_DATA.map((item) => (
                    <GoodsCard
                        key={item.id}
                        image={item.image}
                        name={item.name}
                        price={item.price}
                    />
                ))}
            </div>
        </section>
    );
}

export default GoodsGallery;
