interface ServiceData {
  id: number;
  title: string;
  breadcrumbTitle: string;
  mainHeading: string;
  subHeading: string;
  description: string[];
  section1: {
    title: string;
    items: string[];
  };
  section2: {
    title: string;
    items: string[];
  };
  approach: {
    description: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
}

interface ServiceDetailsAreaProps {
  serviceData: ServiceData;
}

export default function ServiceDetailsArea({ serviceData }: ServiceDetailsAreaProps) {
  return (
    <section className="section-service">
      {/* <!-- Section Space --> */}
      <div className="section-space">
        {/* <!-- Section Container --> */}
        <div className="container">
          {/* <!-- Service Details Article --> */}
          <article>
            <div className="mb-20 block overflow-hidden rounded-[35px] border-2 border-black lg:border-[5px]">
              <img src="assets/img/images/th-1/service-details-img.jpg" alt="service-details-img." width="1286" height="590" className="h-auto w-full object-cover" />
            </div>
            <div className="max-w-[650px] md:mb-[60px] xl:max-w-[856px]">
              <h2>
                {serviceData.mainHeading}
                <span>
                  modern
                  <img src="assets/img/elemnts/shape-light-lime-5-arms-star.svg" alt="shape-light-lime-5-arms-star" width="74" height="70" className="inline-block h-auto w-8 md:w-10 lg:w-[57px]" />
                </span>
                {serviceData.subHeading}
              </h2>
              <div className="rich-text mt-6 text-lg leading-[1.4] lg:text-[21px]">
                {serviceData.description.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </article>
          {/* <!-- Service Details Article --> */}

          {/* <!-- Service Info Block --> */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-2">
            <div>
              <h4>{serviceData.section1.title}</h4>
              <ul className="ml-4 mt-4 flex list-outside list-disc flex-col gap-y-[30px]">
                {serviceData.section1.items.map((item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{serviceData.section2.title}</h4>
              <ul className="ml-4 mt-4 flex list-outside list-disc flex-col gap-y-[30px]">
                {serviceData.section2.items.map((item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* <!-- Service Info Block --> */}
        </div>
        {/* <!-- Section Container --> */}
      </div>
      {/* <!-- Section Space --> */}
    </section>
  )
}
