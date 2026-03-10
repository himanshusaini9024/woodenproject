import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import { ArrowRight } from 'lucide-react';
import React, { useEffect, useState } from 'react';

export const clientdata = [
  { id: '1', logo: '/images/hotel-furniture/aloof.jpg', alt: 'Aloof Stay Logo' },
  { id: '2', logo: '/images/hotel-furniture/tlc.jpg', alt: 'The Lotus County Logo' },
  { id: '3', logo: '/images/hotel-furniture/crimson-lotus.jpg', alt: 'Crimson Lotus Logo' },
  { id: '4', logo: '/images/hotel-furniture/cheetahgarh.jpg', alt: 'Cheetahgarh Resort Logo' },
  { id: '5', logo: '/images/hotel-furniture/chunda.jpg', alt: 'Chunda Palace Logo' },
  { id: '6', logo: '/images/hotel-furniture/tatsaraasa.jpg', alt: 'Tatsaraasa Resort & Spa Logo' },
  { id: '7', logo: '/images/hotel-furniture/tree-of-life.jpg', alt: 'Tree of Life Logo' },
  { id: '8', logo: '/images/hotel-furniture/qualia.jpg', alt: 'Qualia Logo' },
  { id: '9', logo: '/images/hotel-furniture/kananwas.jpg', alt: 'Kananwas Logo' },
  { id: '10', logo: '/images/hotel-furniture/kireina.jpg', alt: 'Kireina Logo' },
  { id: '11', logo: '/images/hotel-furniture/polo-tower.jpg', alt: 'Polo Tower Logo' },
  { id: '12', logo: '/images/hotel-furniture/the-purple.jpg', alt: 'The Purple Logo' }
];



const ProjectList = ({ project }: any) => {
  const [activeTab, setActiveTab] = useState<'Projects' | 'Clients'>('Projects');
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#our-clients') {
      setActiveTab('Clients');
    } else {
      setActiveTab('Projects');
    }
  }, []);
  return (
    <section className="py-10 md:pb-20" id="our-projects">
      <div className="container-fluid mx-auto">
        {/* Tabs */}
        <div className="mb-8 flex flex-wrap gap-3">
          {['Projects', 'Clients'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as 'Projects' | 'Clients')}
              className={`font-pangramregular border rounded-3xl px-4 py-2 transition-colors ${activeTab === tab
                ? 'border-primaryBg text-primaryBg'
                : 'border-secondary400 text-secondary700'
                }`}
            >
              {tab === 'Projects' ? 'Project Gallery' : 'Our Clients'}
            </button>
          ))}
        </div>

        {/* Project Gallery */}
        {activeTab === 'Projects' && (
          <div className="flex flex-wrap gap-x-[2%] gap-y-5 md:gap-y-10">
            {project.map((data: any) => (
              <CustomLink
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/hotel-furniture/our-projects/${data?.href}`}
                key={data.project_id}
                className="w-[49%] md:w-[32%] block text-center group"
              >
                <figure className='relative overflow-hidden min-h-28 md:min-h-72 mb-3 md:mb-5 rounded-sm transition-all'>
                  <WsImage
                    src={data?.cover_img}
                    alt={`${data?.alt ?? 'Projects Hotels'}`}
                    width={700}
                    height={700}
                    className="rounded-sm mb-2 md:mb-4 group-hover:scale-[1.08] transition-all h-full w-full absolute left-0 top-0"
                  />
                </figure>
                <p className="font-pangrammedium tracking-wide text-font14 md:text-font17 text-secondarytext">
                  {data?.title}
                </p>
                <span className="font-pangramregular text-secondary600 tracking-wide mt-1 text-font13 md:text-font14 group-hover:text-primaryBg flex justify-center items-center gap-1">
                  View More <ArrowRight className='w-4 h-4'></ArrowRight>
                </span>
              </CustomLink>
            ))}
          </div>
        )}

        {/* Our Clients */}
        {activeTab === 'Clients' && (
          <div className="flex flex-wrap justify-start gap-y-3 md:gap-y-8">
            {clientdata.map((client) => (
              <div
                key={client.id}
                className="w-1/2 px-1 md:w-1/4 md:px-2 text-center"
              >
                <WsStaticImage
                  src={client.logo}
                  alt={client.alt}
                  width={500}
                  height={500}
                  className="mx-auto rounded-sm md:mb-4"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectList;
