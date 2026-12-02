import React, { Component } from 'react';
// Класовий компонент основного контенту
class Content extends Component {
    // Початковий стан компонента
    state = {
        element10Changed: false,
        element11Changed: false
    };
    // Зміна кольорів 10-го елемента
    changeElement10 = () => {
        this.setState(prevState => ({
            element10Changed: !prevState.element10Changed
        }));
    };
    // Зміна кольорів 11-го елемента
    changeElement11 = () => {
        this.setState(prevState => ({
            element11Changed: !prevState.element11Changed
        }));
    }
    render() {
        return (
            <main>
                <h2>Я - Усенко Вікторія Сергіївна.</h2>
                <p>
                    Народилась 12 травня 2007 року в місті Нікополь.
                </p>
                <p>
                    Спочатку закінчила Природничо-математичний
                    ліцей №26 НМР, а тепер вчусь в Київському
                    політехнічному інституті імені Ігоря Сікорського
                    на Факультеті інформатики та обчислювальної техніки.
                </p>
                <p style={{ color: 'cornflowerblue' }}>
                    <b>Мої хобі:</b>
                </p>
                <ul>
                    <li>Малювання картин</li>
                    <li>Повітряна гімнастика</li>
                    <li
                        id="element10"
                        className={
                            this.state.element10Changed ? 'changed' : ''
                        }
                        onClick={this.changeElement10}
                    >
                        Викладання повітряної гімнастики дітям
                    </li>
                    <li
                        className={
                            this.state.element11Changed
                                ? 'element11 changed'
                                : 'element11'
                        }
                        onClick={this.changeElement11}
                    >
                        Спорт
                    </li>
                    <li>Читання книжок</li>
                    <li>Стрільба з пістолета</li>
                    <li>
                        Завчасне планування своїх вправ
                        в онлайн-календарі
                    </li>
                </ul>
                <p style={{ color: 'cadetblue' }}>
                    <b>Топ-3 моїх улюблених книг:</b>
                </p>
                <ol>
                    <li>Тесс Ґеррітсен "Клуб Мефісто"</li>
                    <li>Тесс Ґеррітсен "Убивчий холод"</li>
                    <li>Тесс Ґеррітсен "Я знаю секрет"</li>
                </ol>
                <p>
                    Моє улюблене місто - це Ужгород, тому що
                    воно дуже гарне та там живуть мої родичі.
                    Особливо мені сподобалось гуляти набережною,
                    біля річки Уж.
                </p>
            </main>
        );
    }
}
export default Content;