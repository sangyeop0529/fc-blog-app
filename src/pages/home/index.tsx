import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

const Home = () => {
  return (
    <div>
      <Header />
      <div className="post__navigation">
        <div className="post__navigtion--active">전체</div>
        <div>나의 글</div>
      </div>
      <div className="post__list">
        {[...Array(10)].map((e, index) => (
          <div key={index} className="post__box">
            <Link to={"/posts/${index}"}>
              <div className="post__profile-box">
                <div className="post__profile" />
                <div className="post__author-name">김아무개</div>
                <div className="post__date">2025.09.09 토요일</div>
              </div>
              <div className="post__title">게시글 {index}</div>
              <div className="post__text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Expedita, magnam fugiat? Ad sequi quam repudiandae deserunt
                natus nemo, accusantium reiciendis, itaque vero molestiae fuga
                neque nam repellendus facere omnis commodi?
              </div>
              <div className="post__utils-box">
                <div className="post__delete">삭제</div>
                <div className="post__edit">수정</div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Home;
