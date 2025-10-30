import { useSearchParams } from 'react-router-dom'
import ServiceDetailsArea from './ServiceDetailsArea'
import ServiceDetailsAbout from './ServiceDetailsAbout'
import TestimonialHomeOne from '../homes/home/TestimonialHomeOne'
import HeaderOne from '../../layouts/headers/HeaderOne'
import Breadcrumb from '../../common/Breadcrumb'
import FooterOne from '../../layouts/footers/FooterOne'
import Wrapper from '../../layouts/Wrapper'
import serviceDetailsData from '../../data/service_details_data'

export default function ServiceDetails() {
  const [searchParams] = useSearchParams()
  const serviceId = searchParams.get('service') || '1'
  const serviceData = serviceDetailsData.find(service => service.id === parseInt(serviceId)) || serviceDetailsData[0]

  return (
    <Wrapper>
    <div className="bg-colorIvory">
      <div className="page-wrapper">
        <HeaderOne />
        <main className="main-wrapper">
          <Breadcrumb title={serviceData.breadcrumbTitle} subtitle="Service Details" />
          <ServiceDetailsArea serviceData={serviceData} />
          <ServiceDetailsAbout serviceData={serviceData} />
          <TestimonialHomeOne />
        </main>
        <FooterOne />
      </div>
    </div>    
    </Wrapper>
  )
}
