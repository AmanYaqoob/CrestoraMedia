 
interface ServiceItem {
  id: number;
  title: string;
  description: string;
  image: string;
}
 
 
const service_data: ServiceItem[] = [
  {
    id: 1,
    title: "Video Editing",
    description: "Crafting high-quality and engaging videos that tell stories, promote brands, and capture attention. From promotional ads to social media content, we bring your vision to life with creativity and precision.",
    image: "assets/img/images/th-2/service-img-1.png",
  },
  {
    id: 2,
    title: "Digital & Social Media Marketing",
    description: "Building your online presence through strategic campaigns, content creation, and audience engagement. We help you grow your brand, increase followers, and drive real results across all social platforms.",
    image: "assets/img/images/th-2/service-img-2.png",
  },
  {
    id: 3,
    title: "Graphics Designing",
    description: "Designing stunning visuals and brand materials including logos, brochures, social media graphics, and layouts that communicate your identity and captivate your audience.",
    image: "assets/img/images/th-2/service-img-3.png",
  },
  {
    id: 4,
    title: "Personal Branding",
    description: "Developing a strong and consistent personal image across platforms. From visual identity to content strategy, we help you stand out, build trust, and grow your influence online.",
    image: "assets/img/images/th-2/service-img-4.png",
  },
];

export default service_data;
