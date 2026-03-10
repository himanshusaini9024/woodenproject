'use client';

import Product from '@/components/category/category-products/product';
import styles from '@/components/product-detail/main/similar-products/style.module.scss';
import { decodeHTMLEntities } from '@/utils/common';
import React from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { SectionHeader } from "../ui/typography";

interface ProductSliderSectionProps {
    title?: string;
    products?: any[];
}

const ProductSliderSection: React.FC<ProductSliderSectionProps> = ({
    title,
    products,
}) => {
    if (!products || products.length === 0) return null;

    return (
        <section className={styles['similar-section']}>
            <div className="container-fluid px-sm-0">
                <SectionHeader className={styles['heading-product']}>
                    {title ? decodeHTMLEntities(title) : 'Explore The Sets, Elevate Your Experience With This Product!'}
                </SectionHeader>
                <div className={styles['similar-content']}>
                    <div className="similar-modal-slider similar-vis-slider disabled-slider-arrow">
                        <Swiper
                            slidesPerView={1.5}
                            spaceBetween={10}
                            navigation={true}
                            breakpoints={{
                                768: {
                                    slidesPerView: 4,
                                    spaceBetween: 10,
                                },
                            }}
                            modules={[Navigation]}
                        >
                            {products.map((product, index) => (
                                <SwiperSlide key={index}>
                                    <Product product={product} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductSliderSection;
