import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchCaseStudies, CaseStudy } from "../../services/hygraph";

export default function CaseStudiesArea() {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCaseStudies = async () => {
      try {
        const data = await fetchCaseStudies();
        setCaseStudies(data);
      } catch (error) {
        console.error('Failed to load case studies:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCaseStudies();
  }, []);

  if (loading) {
    return (
      <section className="section-portfolio">
        <div className="section-space">
          <div className="container">
            <div className="flex justify-center items-center min-h-[400px]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
                <p>Loading case studies...</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-portfolio">
      <div className="section-space">
        <div className="container">
          <div className="section-block mx-auto mb-10 max-w-[650px] text-center md:mb-[60px] xl:mb-20 xl:max-w-[856px]">
            <h2 className="jos">
              Our Case Studies
              <span>
                <img src="/assets/img/elemnts/shape-light-lime-5-arms-star.svg" alt="shape-light-lime-5-arms-star" width="74" height="70" className="relative inline-block h-auto w-8 after:bg-black md:w-10 lg:w-[57px]" />
              </span>
            </h2>
            <p className="section-para">
              Explore our successful projects and see how we've helped clients achieve their goals through innovative design solutions.
            </p>
          </div>

          {caseStudies.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-gray-600">No case studies available at the moment.</p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {caseStudies.map((caseStudy) => (
                <li key={caseStudy.id} className="jos">
                  <div className="group relative overflow-hidden rounded-[25px] border-2 border-black lg:border-[5px]">
                    <img 
                      src={caseStudy.mainImage.url} 
                      alt={caseStudy.title} 
                      width="626" 
                      height="390" 
                      className="h-full w-full object-cover transition-all duration-300 group-hover:scale-110" 
                    />

                    <div className="absolute bottom-0 z-10 flex w-full flex-col items-start justify-between gap-x-7 gap-y-8 p-6 transition-all duration-300 sm:flex-row sm:items-center lg:translate-y-full lg:group-hover:translate-y-0">
                      <div className="max-w-[520px] flex-1 text-colorButteryWhite">
                        <Link 
                          to={`/portfolio-details/${caseStudy.slug}`} 
                          className="mb-[10px] block font-syne text-2xl font-bold leading-[1.4] hover:text-colorLightLime md:text-3xl"
                        >
                          {caseStudy.title}
                        </Link>
                        <p className="line-clamp-2">
                          {caseStudy.shortDescription}
                        </p>
                        <p className="text-sm mt-2 opacity-80">
                          Client: {caseStudy.client}
                        </p>
                      </div>
                      <Link 
                        to={`/portfolio-details/${caseStudy.slug}`} 
                        className="relative hidden items-start justify-center overflow-hidden sm:inline-flex"
                      >
                        <img src="/assets/img/icons/icon-buttery-white-arrow-right.svg" alt="icon-buttery-white-arrow-right" width="34" height="28" className="translate-x-0 opacity-100 transition-all duration-300 group-hover:translate-x-full group-hover:opacity-0" />
                        <img src="/assets/img/icons/icon-light-lime-arrow-right.svg" alt="light-lime-arrow-right" width="34" height="28" className="absolute -translate-x-full opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black to-black/35 transition-all ease-in-out lg:translate-y-full lg:group-hover:translate-y-0"></div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}