import { useState } from 'react';

export default function ContactArea() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create URL with form data as parameters
    const params = new URLSearchParams({
      name: formData.name,
      email: formData.email,
      a1: formData.message // Calendly uses 'a1' for additional info
    });
    
    const calendlyUrl = `https://calendly.com/crestoramedia/30min?${params.toString()}`;
    window.open(calendlyUrl, '_blank');
  };
  return (
    <section className="section-contact-form">
      {/* <!-- Section Space --> */}
      <div className="section-space">
        {/* <!-- Section Container --> */}
        <div className="container">
          {/* <!-- Contact Form Area --> */}
          <div className="grid grid-cols-1 items-end gap-x-20 gap-y-10 lg:grid-cols-[1fr_minmax(0,420px)]">
            {/* <!-- Contact Form Left Block - Form--> */}
            <div className="jos" data-jos_animation="fade-left">
              {/* <!-- Section Block --> */}
              <div className="section-block mb-10 md:mb-[60px] xl:mb-20">
                <h2>
                  Contact us for a {' '}
                  <span>
                    <img src="assets/img/elemnts/shape-light-lime-5-arms-star.svg" alt="shape-light-lime-5-arms-star" width="74" height="70" className="relative inline-block h-auto w-8 after:bg-black md:w-10 lg:w-[57px]" />
                  </span>
                 {' '} personal experience
                </h2>
              </div>
              {/* <!-- Section Block --> */}

              {/* <!-- Contact Form --> */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-y-6 rounded-[30px] border border-black p-[30px]">
                {/* <!-- Form Group --> */}
                <div>
                  <label htmlFor="contact-name" className="mb-3 block pl-6 text-base font-bold">Your name</label>
                  <input 
                    type="text" 
                    name="name" 
                    id="contact-name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full rounded-[50px] border border-black bg-colorIvory px-8 py-4 text-base font-bold" 
                    required 
                  />
                </div>
                {/* <!-- Form Group --> */}
                {/* <!-- Form Group --> */}
                <div>
                  <label htmlFor="contact-email" className="mb-3 block pl-6 text-base font-bold">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    id="contact-email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full rounded-[50px] border border-black bg-colorIvory px-8 py-4 text-base font-bold" 
                    required 
                  />
                </div>
                {/* <!-- Form Group --> */}

                {/* <!-- Form Group --> */}
                <div>
                  <label htmlFor="contact-massage" className="mb-3 block pl-6 text-base font-bold">Write your message here...</label>
                  <textarea 
                    name="message" 
                    id="contact-massage" 
                    value={formData.message}
                    onChange={handleInputChange}
                    className="min-h-52 w-full rounded-[20px] border border-black bg-colorIvory px-8 py-4 text-base font-bold"
                  ></textarea>
                </div>
                {/* <!-- Form Group --> */}
                {/* <!-- Form Group --> */}
                <div>
                  <button type="submit" className="btn-primary w-full">
                    Book a Call
                  </button>
                </div>
                {/* <!-- Form Group --> */}
                
                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    Sorry, there was an error sending your message. Please try again.
                  </div>
                )}
              </form>
              {/* <!-- Contact Form --> */}
            </div>
            {/* <!-- Contact Form Left Block - Form--> */}

            {/* <!-- Contact Form Right Block - Image--> */}
            <div className="jos hidden overflow-hidden rounded-[20px] border-2 border-black lg:block lg:border-[5px]" data-jos_animation="fade-right">
              <img src="assets/img/images/th-1/contact-img.jpg" alt="contact-img" width="456" height="731" className="h-full w-full object-cover" />
            </div>
            {/* <!-- Contact Form Right Block - Image--> */}
          </div>
          {/* <!-- Contact Form Area --> */}
        </div>
        {/* <!-- Section Container --> */}
      </div>
      {/* <!-- Section Space --> */}
    </section>
  )
}
