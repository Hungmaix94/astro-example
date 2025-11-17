import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    quote: "IT Outsourcing Co. đã giúp chúng tôi phát triển một ứng dụng di động tuyệt vời. Đội ngũ của họ rất chuyên nghiệp và tận tâm!",
    author: "Nguyễn Văn A",
    title: "CEO, Công ty XYZ",
  },
  {
    id: 2,
    quote: "Giải pháp đám mây của IT Outsourcing Co. đã tối ưu hóa đáng kể chi phí và hiệu suất hoạt động của chúng tôi. Rất khuyến khích!",
    author: "Trần Thị B",
    title: "CTO, Tập đoàn ABC",
  },
  {
    id: 3,
    quote: "Thiết kế UI/UX mà IT Outsourcing Co. cung cấp thực sự ấn tượng. Sản phẩm của chúng tôi trông hiện đại và rất dễ sử dụng.",
    author: "Lê Văn C",
    title: "Product Manager, Startup DEF",
  },
  {
    id: 4,
    quote: "Chúng tôi rất hài lòng với dịch vụ phát triển web của họ. Dự án được hoàn thành đúng thời hạn và vượt mong đợi.",
    author: "Phạm Thị D",
    title: "Founder, EFG Solutions",
  },
];

const Carousel = () => {
  return (
    <section className="py-16 bg-gray-100" data-aos="fade-up">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">Khách hàng nói gì về chúng tôi</h2>
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="mySwiper max-w-3xl mx-auto"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="p-8 bg-white rounded-xl shadow-lg mb-12">
              <p className="text-lg md:text-xl text-gray-700 italic mb-6">"{testimonial.quote}"</p>
              <p className="text-xl font-semibold text-gray-900">{testimonial.author}</p>
              <p className="text-blue-600 text-sm">{testimonial.title}</p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Carousel;
