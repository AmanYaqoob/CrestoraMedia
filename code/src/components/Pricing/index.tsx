 
import Breadcrumb from "../../common/Breadcrumb";
import FooterOne from "../../layouts/footers/FooterOne";
import HeaderOne from "../../layouts/headers/HeaderOne";
import Wrapper from "../../layouts/Wrapper";
import TextSliderHomeOne from "../homes/home/TextSliderHomeOne";
import { Link } from "react-router-dom";

export default function Pricing() {
  return (
    <Wrapper>
      <div className="bg-colorIvory">
        <div className="page-wrapper">
          <HeaderOne />
          <main className="main-wrapper">
            <Breadcrumb title="Video Editing Services" subtitle="Video Editing" />
            
            {/* Hero Section */}
            <section className="section-hero">
              <div className="bg-colorIvory">
                <div className="section-space">
                  <div className="container">
                    <div className="section-block mx-auto mb-10 max-w-[650px] text-center md:mb-[60px] xl:mb-20 xl:max-w-[856px]">
                      <h2 className="jos">
                        Your Vision, Masterfully Edited. The Power of
                        <span>
                          Post-Production
                          <img src="assets/img/elemnts/shape-light-lime-5-arms-star.svg" alt="shape" width="74" height="70" className="relative inline-block h-auto w-8 after:bg-black md:w-10 lg:w-[57px]" />
                        </span>
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Process Breakdown */}
            <section className="section-process">
              <div className="bg-white">
                <div className="section-space">
                  <div className="container">
                    <div className="section-block mx-auto mb-10 max-w-[650px] text-center md:mb-[60px] xl:mb-20">
                      <h2 className="jos">Our Video Editing Process</h2>
                    </div>
                    <ul className="grid grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-4">
                      <li className="jos group/process-item" data-jos_delay="0">
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-colorLightLime text-xl font-bold">1</div>
                          <h4 className="mb-4">Briefing & Concept</h4>
                          <p>Understanding your vision and project requirements</p>
                        </div>
                      </li>
                      <li className="jos group/process-item" data-jos_delay="0.3">
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-colorLightLime text-xl font-bold">2</div>
                          <h4 className="mb-4">Editing & Motion Graphics</h4>
                          <p>Professional editing with stunning visual effects</p>
                        </div>
                      </li>
                      <li className="jos group/process-item" data-jos_delay="0.6">
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-colorLightLime text-xl font-bold">3</div>
                          <h4 className="mb-4">Client Review & Revisions</h4>
                          <p>Collaborative feedback and refinement process</p>
                        </div>
                      </li>
                      <li className="jos group/process-item" data-jos_delay="0.9">
                        <div className="flex flex-col items-center text-center">
                          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black bg-colorLightLime text-xl font-bold">4</div>
                          <h4 className="mb-4">Final Delivery</h4>
                          <p>High-quality final video in your preferred format</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Service Offerings */}
            <section className="section-service">
              <div className="bg-colorIvory">
                <div className="section-space">
                  <div className="container">
                    <div className="section-block mx-auto mb-10 max-w-[650px] text-center md:mb-[60px] xl:mb-20">
                      <h2 className="jos">Our Video Editing Specializations</h2>
                    </div>
                    <ul className="grid grid-cols-1 gap-[30px] lg:grid-cols-2">
                      <li className="jos group/service-item" data-jos_delay="0">
                        <div className="shadow-bg group h-full">
                          <div className="flex h-full items-center overflow-hidden rounded-[20px] border-2 border-black bg-colorIvory p-[30px] transition duration-300 group-hover:bg-colorLightLime">
                            <div className="mr-6 h-4 w-4 rounded-full bg-black"></div>
                            <h4>Corporate & Training Videos</h4>
                          </div>
                        </div>
                      </li>
                      <li className="jos group/service-item" data-jos_delay="0.3">
                        <div className="shadow-bg group h-full">
                          <div className="flex h-full items-center overflow-hidden rounded-[20px] border-2 border-black bg-colorIvory p-[30px] transition duration-300 group-hover:bg-colorLightLime">
                            <div className="mr-6 h-4 w-4 rounded-full bg-black"></div>
                            <h4>Social Media Ad Campaigns (Short-form)</h4>
                          </div>
                        </div>
                      </li>
                      <li className="jos group/service-item" data-jos_delay="0.6">
                        <div className="shadow-bg group h-full">
                          <div className="flex h-full items-center overflow-hidden rounded-[20px] border-2 border-black bg-colorIvory p-[30px] transition duration-300 group-hover:bg-colorLightLime">
                            <div className="mr-6 h-4 w-4 rounded-full bg-black"></div>
                            <h4>Podcast/Webinar Editing</h4>
                          </div>
                        </div>
                      </li>
                      <li className="jos group/service-item" data-jos_delay="0.9">
                        <div className="shadow-bg group h-full">
                          <div className="flex h-full items-center overflow-hidden rounded-[20px] border-2 border-black bg-colorIvory p-[30px] transition duration-300 group-hover:bg-colorLightLime">
                            <div className="mr-6 h-4 w-4 rounded-full bg-black"></div>
                            <h4>Color Correction & Sound Design</h4>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Video Portfolio Showcase */}
            <section className="section-portfolio">
              <div className="bg-white">
                <div className="section-space">
                  <div className="container">
                    <div className="section-block mx-auto mb-10 max-w-[650px] text-center md:mb-[60px] xl:mb-20">
                      <h2 className="jos">Our Video Portfolio</h2>
                    </div>
                    <ul className="grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-3">
                      <li className="jos" data-jos_delay="0">
                        <div className="overflow-hidden rounded-[20px] border-2 border-black bg-white transition-all duration-300 hover:shadow-[5px_5px_0_0] hover:shadow-black">
                          <div className="aspect-video bg-colorIvory flex items-center justify-center">
                            <img src="assets/img/icons/icon-play.svg" alt="play" width="60" height="60" />
                          </div>
                          <div className="p-6">
                            <h4 className="mb-3">Corporate Training Video</h4>
                            <p className="text-sm">Enhanced employee onboarding experience for Fortune 500 company</p>
                          </div>
                        </div>
                      </li>
                      <li className="jos" data-jos_delay="0.3">
                        <div className="overflow-hidden rounded-[20px] border-2 border-black bg-white transition-all duration-300 hover:shadow-[5px_5px_0_0] hover:shadow-black">
                          <div className="aspect-video bg-colorIvory flex items-center justify-center">
                            <img src="assets/img/icons/icon-play.svg" alt="play" width="60" height="60" />
                          </div>
                          <div className="p-6">
                            <h4 className="mb-3">Social Media Campaign</h4>
                            <p className="text-sm">Viral marketing campaign that increased brand engagement by 300%</p>
                          </div>
                        </div>
                      </li>
                      <li className="jos" data-jos_delay="0.6">
                        <div className="overflow-hidden rounded-[20px] border-2 border-black bg-white transition-all duration-300 hover:shadow-[5px_5px_0_0] hover:shadow-black">
                          <div className="aspect-video bg-colorIvory flex items-center justify-center">
                            <img src="assets/img/icons/icon-play.svg" alt="play" width="60" height="60" />
                          </div>
                          <div className="p-6">
                            <h4 className="mb-3">Podcast Series</h4>
                            <p className="text-sm">Professional editing for weekly business podcast with 50K+ subscribers</p>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <TextSliderHomeOne />

            {/* CTA Section */}
            <section className="section-cta">
              <div className="bg-black">
                <div className="section-space">
                  <div className="container text-center">
                    <h2 className="jos mb-6 text-colorLightLime">Ready for Your Next Video? Let's Talk Scope.</h2>
                    <Link to="/contact" className="btn-primary jos">
                      Start Your Project
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <FooterOne />
        </div>
      </div>
    </Wrapper>
  )
}
