import { CaseStudy } from "../../services/hygraph";

interface PortfolioDetailsAreaProps {
  caseStudy: CaseStudy;
}

export default function PortfolioDetailsArea({ caseStudy }: PortfolioDetailsAreaProps) {
  return (
    <>
      <section className="section-portfolio">
        <div className="section-space">
          <div className="container">
            <div className="overflow-hidden rounded-[31px] border-[5px] border-black">
              <img 
                src={caseStudy.mainImage.url} 
                alt={caseStudy.title} 
                className="h-auto w-full object-cover" 
              />
            </div>

            <ul className="mb-10 mt-10 flex flex-wrap justify-between gap-x-5 gap-y-2 md:mb-[60px] lg:mb-20">
              <li className="flex items-center gap-x-4">
                <h4>Client:</h4>
                <span>{caseStudy.client}</span>
              </li>
              <li className="flex items-center gap-x-4">
                <h4>Project:</h4>
                <span>{caseStudy.title}</span>
              </li>
              <li className="flex items-center gap-x-4">
                <h4>Status:</h4>
                <span>Completed</span>
              </li>
            </ul>

            <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_minmax(0,440px)]">
              <div>
                <div className="section-block mb-10">
                  <h2 className="jos mb-6">
                    Project Overview
                    <span>
                      <img src="/assets/img/elemnts/shape-light-lime-5-arms-star.svg" alt="shape-light-lime-5-arms-star" width="74" height="70" className="relative inline-block h-auto w-8 after:bg-black md:w-10 lg:w-[57px]" />
                    </span>
                  </h2>

                  <p className="section-para">
                    {caseStudy.shortDescription}
                  </p>
                </div>

                <div className="prose max-w-none">
                  <h4 className="mb-4">Project Details:</h4>
                  <div className="whitespace-pre-line">
                    {caseStudy.longDescription.text}
                  </div>
                </div>
              </div>
              
              <div className="mx-auto max-w-[450px] overflow-hidden rounded-[23px] border-[5px] border-black lg:mx-0 lg:max-w-full">
                <img 
                  src={caseStudy.mainImage.url} 
                  alt={`${caseStudy.title} detail`} 
                  width="456" 
                  height="736" 
                  className="h-auto w-full object-cover lg:h-full" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="horizontal-line bg-[#E6E6E6]"></div>
    </>
  );
}
