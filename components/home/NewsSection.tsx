import Link from 'next/link';
import { Fa, SubTitle, wow } from './parts';
import { stories } from '@/lib/home-content';
import { pictureSize } from '@/lib/picture-size';

export default function NewsSection() {
  return (
    <section className="news-section section-padding fix" id="news">
      <div className="container">
        <div className="section-title text-center">
          <SubTitle className="sub-title justify-content-center">{stories.eyebrow}</SubTitle>
          <h2 className="split-title">{stories.title}</h2>
        </div>
        <div className="row">
          {stories.items.map((story, i) => (
            <div className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp" {...wow(`.${3 + i * 2}s`)} key={story.image}>
              <div className="news-box-main-area">
                <div className="news-box-items">
                  <img src={`/images/home/${story.image}.webp`} {...pictureSize(`/images/home/${story.image}.webp`)} fetchPriority="low" alt="" />
                  <div className="post-date">
                    <span className="date">{stories.date.day}</span>
                    <p>{stories.date.month}</p>
                  </div>
                  <div className="content">
                    <h3>
                      <Link href={`/news/${story.slug}`}>{story.title}</Link>
                    </h3>
                  </div>
                </div>
                <div className="news-hover-box-items">
                  <div className="post-date d-flex align-items-center justify-content-center">
                    <div className="date-items">
                      <span className="date">{stories.date.day}</span>
                      <p>{stories.date.month}</p>
                    </div>
                  </div>
                  <h3>
                    <Link href={`/news/${story.slug}`}>{story.title}</Link>
                  </h3>
                  <div className="line" />
                  <p className="news-text">{stories.excerpt}</p>
                  <Link href={`/news/${story.slug}`} className="link-btn">
                    Learn More <Fa className="far fa-arrow-right" name="arrow" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
