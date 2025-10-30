import Breadcrumb from "../../common/Breadcrumb";
import FooterOne from "../../layouts/footers/FooterOne";
import HeaderOne from "../../layouts/headers/HeaderOne";
import Wrapper from "../../layouts/Wrapper";
import CaseStudiesArea from "./CaseStudiesArea";

export default function CaseStudies() {
  return (
    <Wrapper>
      <div className="bg-colorIvory">
        <div className="page-wrapper">
          <HeaderOne />
          <main className="main-wrapper">
            <Breadcrumb title="Case Studies" subtitle="Case Studies" />
            <CaseStudiesArea />          
          </main>
          <FooterOne />
        </div>
      </div>
    </Wrapper>
  );
}