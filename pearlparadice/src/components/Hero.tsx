import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentSlide } from '@/store/uiSlice';
import { RootState } from '@/store';
import { HERO_SLIDES } from '@/utils/constants';
import { scrollToElement } from '@/utils/helpers';
import styles from '@/styles/components/Hero.module.scss';

const Hero: React.FC = () => {
  const dispatch = useDispatch();
  const currentSlide = useSelector((state: RootState) => state.ui.currentSlide);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(setCurrentSlide((currentSlide + 1) % HERO_SLIDES.length));
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, dispatch]);

  const handleSetSlide = (index: number) => {
    dispatch(setCurrentSlide(index));
  };

  return (
    <section className={styles.hero} id="hero">
      {/* Slideshow */}
      <div className={styles.slideshow}>
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
            style={{ backgroundImage: `url('${slide}')` }}
          />
        ))}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <span className={styles.subtitle}>Hotel Near Puri Beach</span>
        <h1 className={styles.title}>
          <span className={styles['title-line']}>
            <span className={`${styles['title-line-inner']} ${styles['line-one']}`}>
              A Comfortable Stay
            </span>
          </span>
          <span className={styles['title-line']}>
            <span
              className={`${styles['title-line-inner']} ${styles['line-two']} ${styles.italic}`}
            >
              Minutes From The Sea
            </span>
          </span>
        </h1>
        <p className={styles.description}>
          Air-conditioned rooms, warm hospitality, and the golden sands of Puri Beach —
          with easy access to the Shree Jagannath Temple. Welcome to Hotel Pearl Paradise.
        </p>
        <div className={styles.actions}>
          <button
            className={`${styles.button} ${styles.primary}`}
            onClick={() => scrollToElement('rooms')}
          >
            Explore Rooms
          </button>
          <button
            className={`${styles.button} ${styles.secondary}`}
            onClick={() => scrollToElement('about')}
          >
            Discover Hotel
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className={styles.indicators}>
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => handleSetSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
