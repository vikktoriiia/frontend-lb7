import React, { useState } from 'react';
// Функціональний компонент для роботи із зображеннями
function Image() {
    // Посилання на фотографію міста
    const imageSrc =
        'https://www.journeys6senses.com/wp-content/uploads/2022/10/DSCF8292-1024x682.jpg';
    const imageLink =
        'https://www.journeys6senses.com/uzhgorod-velykiy-gaid/';
    // Початковий стан зображень
    const [images, setImages] = useState([
        { id: 1, width: 1024 }
    ]);
    // Додавання нового зображення
    const addImage = () => {
        setImages(prevImages => [
            ...prevImages,
            { id: Date.now(), width: 500 }
        ]);
    };
    // Збільшення всіх зображень на 50 пікселів
    const increaseImages = () => {
        setImages(prevImages =>
            prevImages.map(image => ({
                ...image,
                width: image.width + 50
            }))
        );
    };
    // Зменшення всіх зображень на 50 пікселів
    const decreaseImages = () => {
        setImages(prevImages =>
            prevImages.map(image => ({
                ...image,
                width: Math.max(100, image.width - 50)
            }))
        );
    };
    // Видалення останнього зображення
    const deleteImage = () => {
        setImages(prevImages => prevImages.slice(0, -1));
    };
    return (
        <section>
            <div id="image-container">
                {images.map(image => (
                    <a
                        key={image.id}
                        href={imageLink}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img
                            src={imageSrc}
                            alt="Місто Ужгород"
                            style={{ width: `${image.width}px` }}
                        />
                    </a>
                ))}
            </div>
            <div className="buttons">
                <button onClick={addImage}>
                    Додати
                </button>
                <button onClick={increaseImages}>
                    Збільшити
                </button>
                <button onClick={decreaseImages}>
                    Зменшити
                </button>
                <button onClick={deleteImage}>
                    Видалити
                </button>
            </div>
        </section>
    );
}
export default Image;