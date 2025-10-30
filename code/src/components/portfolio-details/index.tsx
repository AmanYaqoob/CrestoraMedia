import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Breadcrumb from "../../common/Breadcrumb";
import FooterOne from "../../layouts/footers/FooterOne";
import HeaderOne from "../../layouts/headers/HeaderOne";
import Wrapper from "../../layouts/Wrapper";
import PortfolioDetailsArea from "./PortfolioDetailsArea";
import PortfolioSlider from "./PortfolioSlider";
import { fetchCaseStudyBySlug, CaseStudy } from "../../services/hygraph";

export default function PortfolioDetails() {
  const { slug } = useParams<{ slug: string }>();
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCaseStudy = async () => {
      if (!slug) {
        setError('No case study slug provided');
        setLoading(false);
        return;
      }

      try {
        const data = await fetchCaseStudyBySlug(slug);
        if (data) {
          setCaseStudy(data);
        } else {
          setError('Case study not found');
        }
      } catch (err) {
        setError('Failed to load case study');
      } finally {
        setLoading(false);
      }
    };

    loadCaseStudy();
  }, [slug]);

  if (loading) {
    return (
      <Wrapper>
        <div className="bg-colorIvory">
          <div className="page-wrapper">
            <HeaderOne />
            <main className="main-wrapper">
              <div className="flex justify-center items-center min-h-[400px]">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
                  <p>Loading case study...</p>
                </div>
              </div>
            </main>
            <FooterOne />
          </div>
        </div>
      </Wrapper>
    );
  }

  if (error || !caseStudy) {
    return (
      <Wrapper>
        <div className="bg-colorIvory">
          <div className="page-wrapper">
            <HeaderOne />
            <main className="main-wrapper">
              <div className="flex justify-center items-center min-h-[400px]">
                <div className="text-center">
                  <h2 className="text-2xl font-bold mb-4">Case Study Not Found</h2>
                  <p className="text-gray-600 mb-6">{error || 'The requested case study could not be found.'}</p>
                  <a href="/portfolio-1" className="btn-primary">Back to Portfolio</a>
                </div>
              </div>
            </main>
            <FooterOne />
          </div>
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <div className="bg-colorIvory">
        <div className="page-wrapper">
          <HeaderOne />
          <main className="main-wrapper">
            <Breadcrumb 
              title={caseStudy.title} 
              subtitle="Portfolio Single" 
              subtitlelink="portfolio-1" 
              subtitlelinktitle="Portfolio" 
            />
            <PortfolioDetailsArea caseStudy={caseStudy} />
            <PortfolioSlider />
          </main>
          <FooterOne />
        </div>
      </div>
    </Wrapper>
  );
}
