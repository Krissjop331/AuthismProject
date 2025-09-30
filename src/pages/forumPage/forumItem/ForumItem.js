import React from 'react'
import './ForumItem.css'
import { NavbarMobile } from '../../../components/navbarMobile/NavbarMobile'
import { Navbar } from '../../../components/navbar/Navbar'
import { Link } from 'react-router-dom'
import authorImage from '../../../img/black_logo_mobile.svg';

export const ForumItem = () => {
  const imagePath = `${process.env.PUBLIC_URL}/static/media/black_logo_mobile.svg`;

  return (
    <div className='forum'>
      <NavbarMobile className='learnNavbarMobile' />
      <div className="wrapper vertical-flex">
        <Navbar className='learnNavbar'/>
        <h1>Название форума</h1>
        <p className='desc'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tenetur labore vitae dignissimos accusamus culpa quod in quaerat? Repellat aliquid nam exercitationem dolorem ad earum facere repellendus, impedit asperiores optio maxime fuga hic eveniet sint odit, corrupti officia in eligendi. Nobis voluptates optio, ut officiis eligendi ipsum iure exercitationem veritatis facere, illum mollitia nihil commodi, corrupti unde voluptatem eum sed dolore. Esse, sapiente iste dolores cupiditate, ipsam reiciendis dicta culpa et quas non, recusandae numquam ad aperiam. Repudiandae ea reiciendis voluptatum distinctio aperiam similique facere quam possimus ratione aliquid sit error ipsam, nihil, itaque quidem ipsa in unde. Fugit, earum fuga?</p>
        {/* <FilterBlock />    */}
        <hr />
        <div className="topics_container">
          <div className="topics">
              <div className="author">
                <img src={process.env.PUBLIC_URL + '/static/media/black_logo_mobile.svg'} alt="" />
                <div className="info_author">
                  <Link to="/topics/1"><p className="title_text">Заголовок</p></Link>
                  <div className="flex-gor">
                    <p className="small_text"><Link to='/user/1'>OWNER</Link> - 02.04.2024</p>
                  </div>
                  <p>Статус - <span>Открыто</span></p>
                </div>
              </div>
              <div className="info_topics">
                  <div>
                    <p>Комментарии: <span>1200</span></p>
                    <p>Просмотры: <span>87 тыс.</span></p>
                  </div>
                  <div>
                    <p>29 мин назад</p>
                    <Link to="/user/:id" className="small_text">Uxy</Link>
                  </div>
                  <img src={authorImage} alt="" />
                </div>
              <div className="info"></div>
          </div>

        </div>
        
      </div>
    </div>
  )
}
