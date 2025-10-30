import { Link } from "react-router-dom";

interface ServiceItem {
  id: number;
  icon: string;
  title: string;
  description: string;
  link: string;
  delay?: number;
}

const service_data: ServiceItem[] = [
  {
    id: 1,
    icon: "assets/img/icons/th-1-service-icon-1.svg",
    title: "Video Editing",
    description:
      "Crafting high-quality and engaging videos that tell stories, promote brands, and capture attention. From promotional ads to social media content, we bring your vision to life with creativity and precision.",
    link: "/service-details",
    delay: 0,
  },
  {
    id: 2,
    icon: "assets/img/icons/th-1-service-icon-2.svg",
    title: "Digital & Social Media Marketing",
    description:
      "Building your online presence through strategic campaigns, content creation, and audience engagement. We help you grow your brand, increase followers, and drive real results across all social platforms.",
    link: "/service-details",
    delay: 0.3,
  },
  {
    id: 3,
    icon: "assets/img/icons/th-1-service-icon-3.svg",
    title: "Graphics Designing",
    description:
      "Designing stunning visuals and brand materials including logos, brochures, social media graphics, and layouts that communicate your identity and captivate your audience.",
    link: "/service-details",
    delay: 0.6,
  },
  {
    id: 4,
    icon: "assets/img/icons/th-1-service-icon-4.svg",
    title: "Personal Branding",
    description:
      "Developing a strong and consistent personal image across platforms. From visual identity to content strategy, we help you stand out, build trust, and grow your influence online.",
    link: "/service-details",
    delay: 0.9,
  },
];


export default function SeviceArea() {
  return (

    <section className="section-service">
      {/* <!-- Section Background --> */}
      <div className="bg-colorIvory">
        {/* <!-- Section Space --> */}
        <div className="section-space">
          {/* <!-- Section Container --> */}
          <div className="container">
            {/* <!-- Section Block --> */}
            <div className="section-block mx-auto mb-10 max-w-[650px] text-center md:mb-[60px] xl:mb-20 xl:max-w-[856px]">
              <h2 className="jos">
                We provide effective
                <span>
                  solutions
                  <img src="assets/img/elemnts/shape-light-lime-5-arms-star.svg" alt="shape-light-lime-5-arms-star" width="74" height="70" className="relative inline-block h-auto w-8 after:bg-black md:w-10 lg:w-[57px]" />
                </span>
              </h2>
            </div>
            {/* <!-- Section Block --> */}

            {/* <!-- Service List --> */}
            <ul className="grid grid-cols-1 gap-[30px] lg:grid-cols-2">
              {/* <!-- Service Item --> */}
              {service_data.map((item, i) => (
                <li key={i} className="jos group/team-item" data-jos_delay={item.delay}>
                  <div className="shadow-bg group h-full">
                    <div className="flex h-full flex-col items-start overflow-hidden rounded-[20px] border-2 border-black bg-colorIvory p-[30px] transition duration-300 group-hover:bg-colorLightLime">
                      <img src={item.icon} alt="th-1-service-icon-1" width="64" height="70" className="h-[70px] w-auto" />
                      <h4 className="mb-[15px] mt-[30px]">{item.title}</h4>
                      <p className="mb-7">
                        {item.description}
                      </p>
                      <Link to={`/service-details?service=${item.id}`} className="mt-auto inline-block translate-x-0 transition-all duration-300 group-hover:translate-x-5"><img src="assets/img/icons/icon-black-arrow-right.svg" alt="icon-black-arrow-right" width="34" height="28" /></Link>
                    </div>
                  </div>
                </li>
              ))}
              {/* <!-- Service Item --> */}
            </ul>
            {/* <!-- Service List --> */}
          </div>
          {/* <!-- Section Container --> */}
        </div>
        {/* <!-- Section Space --> */}
      </div>
      {/* <!-- Section Background --> */}
    </section>

  )
}
