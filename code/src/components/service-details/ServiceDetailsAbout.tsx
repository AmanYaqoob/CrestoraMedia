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

interface ServiceDetailsAboutProps {
  serviceData: ServiceData;
}

export default function ServiceDetailsAbout({ serviceData }: ServiceDetailsAboutProps) {
  return (
    <section className="section-service-content">
      {/* <!-- Section Space --> */}
      <div className="section-space-bottom">
        {/* <!-- Section Container --> */}
        <div className="container">
          {/* <!-- Service Content Area --> */}
          <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1fr_minmax(0,0.6fr)] xl:gap-x-20 xxl:grid-cols-[1fr_minmax(0,0.85fr)] xxl:gap-x-[100px]">
            {/* <!-- Service Content Left Block --> */}
            <div className="jos" data-jos_animation="fade-left">
              <h2 className="mb-6">
                Our Approach
                <span>
                  <img src="assets/img/elemnts/shape-light-lime-5-arms-star.svg" alt="shape-light-lime-5-arms-star" width="74" height="70" className="inline-block h-auto w-8 md:w-10 lg:w-[57px]" />
                </span>
              </h2>
              <p className="text-lg leading-[1.42] lg:text-[21px]">
                {serviceData.approach.description}
              </p>
              {/* <!-- Service Content List --> */}
              <ul className="mt-[50px] flex flex-col gap-y-6">
                {serviceData.approach.steps.map((step, index) => {
                  const icons = [
                    "assets/img/icons/icon-black-search.svg",
                    "assets/img/icons/icon-black-edit.svg",
                    "assets/img/icons/icon-black-rocket.svg"
                  ];
                  return (
                    <li key={index}>
                      <div className="flex gap-x-5">
                        <img src={icons[index]} alt={`icon-${index}`} width="38" height="40" className="h-10 w-auto" />
                        <h4 className="flex-1">
                          {step.title}
                        </h4>
                      </div>
                      <ul className="ml-20 mt-4 flex list-outside list-disc flex-col gap-y-[30px]">
                        <li>
                          {step.description}
                        </li>
                      </ul>
                    </li>
                  );
                })}
              </ul>
              {/* <!-- Service Content List --> */}
            </div>
            {/* <!-- Service Content Left Block --> */}

            {/* <!-- Service Content Right Block --> */}
            <div className="jos" data-jos_animation="fade-right">
              <div className="mx-auto max-w-[495px] overflow-hidden rounded-[25px] border-2 border-black lg:mx-0 lg:max-w-full lg:border-[5px]">
                <img src="assets/img/images/th-1/service-details-inner-img.jpg" alt="service-details-inner-img" width="548" height="632" className="h-auto w-full object-cover" />
              </div>
            </div>
            {/* <!-- Service Content Right Block --> */}
          </div>
          {/* <!-- Service Content Area --> */}
        </div>
        {/* <!-- Section Container --> */}
      </div>
      {/* <!-- Section Space --> */}
    </section>
  )
}
