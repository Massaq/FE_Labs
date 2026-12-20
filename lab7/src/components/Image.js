import React, { useState } from "react";

// Компонент Image реалізовано у вигляді function
function Image() {
    const [images, setImages] = useState([{ id: 1, width: 550 }]);

    const handleAdd = () => {
        setImages((prev) => [...prev, { id: Date.now(), width: 550 }]);
    };

    const handleZoomIn = () => {
        setImages((prev) => {
            if (prev.length === 0) return prev;
            return prev.map((img, idx) =>
                idx === prev.length - 1
                    ? { ...img, width: Math.min(1000, img.width + 50) }
                    : img
            );
        });
    };

    const handleZoomOut = () => {
        setImages((prev) => {
            if (prev.length === 0) return prev;
            return prev.map((img, idx) =>
                idx === prev.length - 1
                    ? { ...img, width: Math.max(150, img.width - 50) }
                    : img
            );
        });
    };

    const handleRemove = () => {
        setImages((prev) => prev.slice(0, -1));
    };

    return (
        <section className="image-section">
            <div className="image-list">
                {images.map((item) => (
                    <a
                        key={item.id}
                        href="https://lviv.travel/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img
                            src={`${process.env.PUBLIC_URL}/img/lviv.svg`}
                            alt="Панорама Львова — Площа Ринок"
                            width={item.width}
                            className="city-image"
                        />
                    </a>
                ))}
            </div>

            <div className="controls">
                <button type="button" onClick={handleAdd}>Додати</button>
                <button type="button" onClick={handleZoomIn}>Збільшити</button>
                <button type="button" onClick={handleZoomOut}>Зменшити</button>
                <button type="button" onClick={handleRemove}>Видалити</button>
            </div>
        </section>
    );
}

export default Image;
