import React, { useState } from 'react';
import './NewsPage.css';
import { Navbar } from '../../components/navbar/Navbar';
import { NavbarMobile } from '../../components/navbarMobile/NavbarMobile';
import { Link } from 'react-router-dom';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export const NewsPage = () => {

    const [selectedTags, setSelectedTags] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedOptions, setSelectedOptions] = useState([]);

    const truncateText = (text, maxLength) => {
        if (text.length <= maxLength) {
            return text;
        }
        return text.substr(0, maxLength);
    };

    const truncateAndAddReadMore = (text, maxLength) => {
        const hasTruncated = text.length > maxLength;
        const truncatedText = hasTruncated ? text.substring(0, maxLength) : text;
        const lastSpaceIndex = truncatedText.lastIndexOf(' ');
        const truncatedTextWithReadMore = truncatedText.substring(0, lastSpaceIndex);
        const readMoreLink = hasTruncated && <Link to="/news/1">... Далее</Link>;
    
        // Разделение текста на строки с использованием '<br />'
        const splitText = truncatedTextWithReadMore.split('\n').map((line, index, array) => (
            <React.Fragment key={index}>
                {line}
                {index !== array.length - 1 && <br />} {/* Добавить <br /> после каждой строки, кроме последней */}
            </React.Fragment>
        ));
    
        return (
            <>
                {splitText}
                {readMoreLink}
            </>
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Фильтрация новостей и отправка запроса на сервер
        const filteredNews = filterNews(selectedTags, selectedDate);
        console.log(filteredNews);
    };

    const filterNews = (tags, date) => {
        // Логика фильтрации новостей
        // Например, можно использовать fetch для отправки запроса на сервер с выбранными параметрами и получить отфильтрованные новости
    };
    
    const options = [
        { value: 'event', label: 'Мероприятия' },
        { value: 'courses', label: 'Курсы' },
        { value: 'important', label: 'Важное' },
    ];

    return (
        <div className="news_container">
            <NavbarMobile className='learnNavbarMobile' />
            <div className="wrapper">
                <Navbar className='learnNavbar'/>
                <h1 data-title>Новости</h1>

                <div className="filtersS">
                    <div className="zag">
                        <svg width="30px" height="40px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 3H5C3.58579 3 2.87868 3 2.43934 3.4122C2 3.8244 2 4.48782 2 5.81466V6.50448C2 7.54232 2 8.06124 2.2596 8.49142C2.5192 8.9216 2.99347 9.18858 3.94202 9.72255L6.85504 11.3624C7.49146 11.7206 7.80967 11.8998 8.03751 12.0976C8.51199 12.5095 8.80408 12.9935 8.93644 13.5872C9 13.8722 9 14.2058 9 14.8729L9 17.5424C9 18.452 9 18.9067 9.25192 19.2613C9.50385 19.6158 9.95128 19.7907 10.8462 20.1406C12.7248 20.875 13.6641 21.2422 14.3321 20.8244C15 20.4066 15 19.4519 15 17.5424V14.8729C15 14.2058 15 13.8722 15.0636 13.5872C15.1959 12.9935 15.488 12.5095 15.9625 12.0976C16.1903 11.8998 16.5085 11.7206 17.145 11.3624L20.058 9.72255C21.0065 9.18858 21.4808 8.9216 21.7404 8.49142C22 8.06124 22 7.54232 22 6.50448V5.81466C22 4.48782 22 3.8244 21.5607 3.4122C21.1213 3 20.4142 3 19 3Z" stroke="#192E47" strokeWidth="1.5"/>
                        </svg>
                        <h3>Фильтр</h3>
                    </div>
                    <div className="content">
                        <form className="custom-form" action="/submit" method="POST" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="custom-select-tags">Тип</label>
                                <Select
                                    id="custom-select-tags"
                                    options={options}
                                    isMulti
                                    className="custom-select"
                                    classNamePrefix="custom-select"
                                    value={selectedOptions}
                                    onChange={setSelectedOptions}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="custom-date-picker">Дата</label>
                                <DatePicker
                                    id="custom-date-picker"
                                    selected={selectedDate}
                                    onChange={date => setSelectedDate(date)}
                                    dateFormat="dd.MM.yyyy"
                                    className="custom-date-picker"
                                />
                            </div>
                            <button type="submit">Submit</button>
                        </form>
                    </div>
                </div>

                <div className="news">
                    <div className="news_blocked">
                        {/* data-import - означает что если есть этот атрибут есть, но новость важная  */}
                        <div className="news-block" data-import>
                            <div className='titles'>
                                <h3>Мероприятие интеграции детей с расстройствами аутистического спектра</h3>
                                <p className="date">📅 27.04.2024</p>
                            </div>
                            <div className="tags">
                                <Link to="tags/1">#Инклюзия</Link>
                                <Link to="tags/2">#Социальная Адаптация</Link>
                                {/* data-tags="important" - это важное */}
                                <Link to="tags/3" >#Круглый Стол</Link>
                                <Link to="tags/3" >#Образование</Link>
                                <Link to="tags/3" >#Аутизм</Link>
                            </div>
                            <div className="content">
                                {/* Используем функцию truncateText для обрезания текста */}
                                
                                <p>{truncateAndAddReadMore(`
                                    Все больше и больше людей заинтересованы в нашем проекте! Наша команда была приглашена на обсуждение вопросов создания инклюзивного общества в высших учебных заведениях, организатором которого является Казахский национальный педагогический университет имени Абая. Присоединяйтесь к увлекательному круглому столу о теме «Инклюзия и социальная адаптация студентов»! 🌟\n
                                    📅 Дата: 25 апреля 2024 г.\n
                                    🕒 Время: 09:30-16:30\n
                                    📍 Место: Казахский национальный педагогический университет имени Абая, г. Алматы, проспект Достык 13, конференц-зал 202\n
                                    💻 Формат: офлайн/онлайн\n
                                    🔍 В ходе мероприятия будут обсуждаться вопросы интеграции детей с расстройствами аутистического спектра в образовательную среду. Присоединяйтесь к выступлениям руководителя проекта Ляззат Кошербаевой, Айжан Самамбаевой и Лауры Кожагельдиевой из SDU, которые поделятся основными результатами своего проекта.\n
                                    Присоединяйтесь к обсуждению важных тем над созданием более инклюзивной образовательной среды! Регистрация по ссылке в профиле.
                                `, 1500)}</p>
                            </div>
                            <div className='buttons'>
                                <Link to="/news/1"><button><p>Подробнее</p></button></Link>
                            </div>
                        </div>
                    </div>
                    <div className="news_filter">
                        <div className="filters">
                            <div className="filter">
                                <h3>Фильтр</h3>
                                <hr />
                                <form className="custom-form" action="/submit" method="POST" onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label htmlFor="custom-select-tags">Тип</label>
                                        <Select
                                        id="custom-select-tags"
                                        options={options}
                                        isMulti
                                        className="custom-select"
                                        classNamePrefix="custom-select"
                                        value={selectedOptions}
                                        onChange={setSelectedOptions}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="custom-date-picker">Дата</label>
                                        <DatePicker
                                        id="custom-date-picker"
                                        selected={selectedDate}
                                        onChange={date => setSelectedDate(date)}
                                        dateFormat="dd.MM.yyyy"
                                        className="custom-date-picker"
                                        />
                                    </div>
                                    <button type="submit">Submit</button>
                                </form>
                            </div>
                        </div>
                        <div className="imports">
                            <h3>Важные новости</h3>
                            <hr />
                            <div className="news_import">
                                <Link to="1">
                                    <div className="news__import-item">
                                        <h4>Мероприятие интеграции детей с расстройствами аутистического спектра</h4>
                                        <p className="date">📅 27.04.2024</p>
                                        <p className='content'>{truncateAndAddReadMore(`
                                    Все больше и больше людей заинтересованы в нашем проекте! Наша команда была приглашена на обсуждение вопросов создания инклюзивного общества в высших учебных заведениях, организатором которого является Казахский национальный педагогический университет имени Абая. Присоединяйтесь к увлекательному круглому столу о теме «Инклюзия и социальная адаптация студентов»! 🌟\n
                                    📅 Дата: 25 апреля 2024 г.\n
                                    🕒 Время: 09:30-16:30\n
                                    📍 Место: Казахский национальный педагогический университет имени Абая, г. Алматы, проспект Достык 13, конференц-зал 202\n
                                    💻 Формат: офлайн/онлайн\n
                                    🔍 В ходе мероприятия будут обсуждаться вопросы интеграции детей с расстройствами аутистического спектра в образовательную среду. Присоединяйтесь к выступлениям руководителя проекта Ляззат Кошербаевой, Айжан Самамбаевой и Лауры Кожагельдиевой из SDU, которые поделятся основными результатами своего проекта.\n
                                    Присоединяйтесь к обсуждению важных тем над созданием более инклюзивной образовательной среды! Регистрация по ссылке в профиле.
                                `, 150)}</p>
                                    </div>
                                </Link>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}