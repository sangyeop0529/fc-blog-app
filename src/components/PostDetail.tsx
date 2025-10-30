const PostDetail = () => {
  return (
    <div>
      <div className="post__detail">
        <div className="post__box">
          <div className="post__title">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          </div>

          <div className="post__profile-box">
            <div className="post__profile" />
            <div className="post__author-name">김아무개</div>
            <div className="post__date">2025.09.09 토요일</div>
          </div>

          <div className="post__utils-box">
            <div className="post__delete">삭제</div>
            <div className="post__edit">수정</div>
          </div>

          <div className="post__text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita,
            magnam fugiat? Ad sequi quam repudiandae deserunt natus nemo,
            accusantium reiciendis, itaque vero molestiae fuga neque nam
            repellendus facere omnis commodi?
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
