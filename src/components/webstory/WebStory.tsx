import Head from 'next/head';
import Link from 'next/link';
// import { useRouter } from "next/navigation";

export const config = { amp: true };

const Webstory = ({ data }: { data: any }) => {
  const webStoryData = data?.data?.webStoryImage ?? [];
  console.log('webStoryData', webStoryData);
  const woodenStreetBase3 = `${process.env.NEXT_PUBLIC_PRODUCT_S3_BUCKET_BASE_URL}image/`;
  // const router = useRouter();

  // function extractYouTubeID(url: string): string {
  //   const regExp =
  //     /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i;
  //   const match = url.match(regExp);
  //   return match ? match[1] : '';
  // }
  return (
    <div>
      <Head>
        <script async src="https://cdn.ampproject.org/v0.js"></script>
        <script
          async
          custom-element="amp-video"
          src="https://cdn.ampproject.org/v0/amp-video-0.1.js"
        ></script>
        <script
          async
          custom-element="amp-story"
          src="https://cdn.ampproject.org/v0/amp-story-1.0.js"
        ></script>
        <script
          async
          custom-element="amp-youtube"
          src="https://cdn.ampproject.org/v0/amp-youtube-0.1.js"
        ></script>
        <script
          async
          custom-element="amp-story-cta-layer"
          src="https://cdn.ampproject.org/v0/amp-story-cta-layer-0.1.js"
        ></script>
      </Head>
      {/* Cross button */}
      <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 999 }}>
        <Link
          href="/webstory"
          style={{
            textDecoration: 'none',
            fontSize: '32px',
            padding: '4px 8px',
            borderRadius: '4px',
          }}
        >
          &#10005;
        </Link>
      </div>

      <amp-story
        standalone
        title="Joy of Pets"
        publisher="AMP tutorials"
        publisher-logo-src="/assets/AMP-Brand-White-Icon.svg"
        poster-portrait-src="/assets/cover.jpg"
      >
        {webStoryData.map((item: any, index: number) => (
          <amp-story-page
            key={index}
            id={`page-${index}`}
            auto-advance-after="7s"
          >
            {/* Background image / video */}
            <amp-story-grid-layer template="fill">
              {item.youtubeUrl ? (
                <amp-youtube
                  data-videoid={item.youtubeUrl}
                  width="720"
                  height="1280"
                  layout="responsive"
                >
                  <amp-img
                    src={`https://i.ytimg.com/vi/${item.youtubeUrl}/hqdefault.jpg`}
                    placeholder
                    layout="fill"
                  />
                </amp-youtube>
              ) : item.image ? (
                <amp-img
                  src={`${woodenStreetBase3}${item.image}`}
                  width="600"
                  height="1100"
                  layout="responsive"
                  alt={item.alt ?? ''}
                />
              ) : null}
            </amp-story-grid-layer>

            {/* CTA Button */}
            {item.btnlink && item.btnname && (
              <amp-story-cta-layer>
                <a
                  href={item.btnlink}
                  class="bg-white text-black px-6 py-3 rounded-lg font-bold no-underline text-lg"
                >
                  {item.btnname}
                </a>
              </amp-story-cta-layer>
            )}

            <amp-story-bookend
              src="/webstory-share/bookend.json"
              layout="nodisplay"
            ></amp-story-bookend>
          </amp-story-page>
        ))}
      </amp-story>
    </div>
  );
};

export default Webstory;
