import React, { useState } from 'react';
import './NewsItemPage.css';
import { NavbarMobile } from '../../../components/navbarMobile/NavbarMobile';
import { Navbar } from '../../../components/navbar/Navbar';
import { Link } from 'react-router-dom';
import files from '../../../files/Программа круглого стола 2504.pdf'
import iconPdf from '../../../img/icon_pdf.png'


export const NewsItemPage = () => {
    const [fileUrl, setFileUrl] = useState('/src/files/Программа круглого стола 2504.pdf');
      // Функция для скачивания файла
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = files;
        link.setAttribute('download', encodeURIComponent('filename')); // Используем encodeURIComponent для кодирования имени файла
        document.body.appendChild(link);
        link.click();
    };

        const getFileExtension = () => {
            return fileUrl.split('.').pop().toLowerCase();
        };
        
        // Получить иконку файла в зависимости от расширения
        const getFileIcon = () => {
            const extension = getFileExtension();
            switch (extension) {
            case 'pdf':
                return iconPdf;
            case 'html':
                return '/path/to/html-icon.png'; 
            default:
                return null;
            }
        };

    return (
        <div className="resources">
            <NavbarMobile className='learnNavbarMobile' />
            <div className="wrapper">
                <Navbar className='learnNavbar'/>
                
                <div className="news_item">
                    <h1>Мероприятие интеграции детей с расстройствами аутистического спектра</h1>
                    <div className="small_info">
                        <p className="date">📅 27.04.2024</p>
                        <div className="tags">
                                <Link to="tags/1">#Инклюзия</Link>
                                <Link to="tags/2">#Социальная Адаптация</Link>
                                {/* data-tags="important" - это важное */}
                                <Link to="tags/3" >#Круглый Стол</Link>
                                <Link to="tags/3" >#Образование</Link>
                                <Link to="tags/3" >#Аутизм</Link>
                        </div>
                    </div>
                    <hr />
                    <div className="content">
                        <p>Все больше и больше людей заинтересованы в нашем проекте! Наша команда была приглашена на обсуждение вопросов создания инклюзивного общества в высших учебных заведениях, организатором которого является Казахский национальный педагогический университет имени Абая. Присоединяйтесь к  увлекательному круглому столу о теме «Инклюзия и социальная адаптация студентов»! 🌟</p>
                        <p>📅 Дата: 25 апреля 2024 г.</p>
                        <p>🕒 Время: 09:30-16:30</p>
                        <p>📍 Место: Казахский национальный педагогический университет имени Абая, г. Алматы, проспект Достык 13, конференц-зал 202</p>
                        <p>💻 Формат: офлайн/онлайн</p>
                        <p>🔍 В ходе мероприятия будут обсуждаться вопросы интеграции детей с расстройствами аутистического спектра в образовательную среду. Присоединяйтесь к выступлениям руководителя проекта Ляззат Кошербаевой, Айжан Самамбаевой и Лауры Кожагельдиевой из SDU, которые поделятся основными результатами своего проекта.</p>
                        <p>Присоединяйтесь к обсуждению важных тем над созданием более инклюзивной образовательной среды! Регистрация по ссылке в профиле.</p>
                    </div>
                    <h3>Ссылки и ресурсы</h3>
                    <div className="files">
                        <img src={getFileIcon()} alt="file-icon" className="file-icon" />
                        <div className="file-title"><p>Программа круглого стола 2504.pdf</p></div>
                        <div className="file-container">
                            <button onClick={handleDownload}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="M13 14.293l3.146-3.147a.5.5 0 01.708.708l-4 4a.5.5 0 01-.708 0l-4-4a.5.5 0 01.708-.708L12 14.293V3.5a.5.5 0 111 0v10.793zm7 1.207a.5.5 0 111 0v3a2.5 2.5 0 01-2.5 2.5h-12A2.5 2.5 0 014 18.5v-3a.5.5 0 111 0v3A1.5 1.5 0 006.5 20h12a1.5 1.5 0 001.5-1.5v-3z"/></svg></button>
                        </div>
                    </div>
                </div>

                
            </div>
        </div>
    );
}