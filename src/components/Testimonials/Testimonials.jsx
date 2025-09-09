import React from "react";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// Dummy testimonials data (replace with your real data file)
const testimonials = [
  {
    id: 1,
    name: "Sk Shahid",
    role: "CEO",
    company: "The Digital Access",
    content: "This service was amazing! Highly recommend it.",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=1",
  },
  {
    id: 2,
    name: "Sumit Dutta",
    role: "Marketing Manager",
    company: "Biz Solutions",
    content: "Professional and reliable team. Loved working with them.",
    rating: 4,
    avatar: "https://i.pravatar.cc/100?img=2",
  },
  {
    id: 3,
    name: "Iftekhar Adil",
    role: "Co-Founder",
    company: "Aleezah Laether",
    content: "Top-notch development and fast delivery!",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=3",
  },
  {
    id: 4,
    name: "Robin Malik",
    role: "CEO",
    company: "Conor.au",
    content: "Exceptional quality and expertise in development",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=4",
  },
  {
    id: 5,
    name: "Priya Banerjee",
    role: "Content Creator",
    company: "WebWork",
    content: "Cutting-edge development that exceeds expectations",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=5",
  },
  {
    id: 6,
    name: "Nazim",
    role: "Owner",
    company: "LacrestaInn",
    content: "Impeccable development with a focus on quality and excellence",
    rating: 5,
    avatar: "https://i.pravatar.cc/100?img=6",
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Voices of Satisfaction
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true, // ✅ pauses autoplay when hovered
          }}
          loop={true}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/10">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="text-yellow-400 fill-current"
                      size={20}
                    />
                  ))}
                </div>

                <p className="text-gray-300 mb-6 italic">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full border-2 border-cyan-400/30"
                  />
                  <div>
                    <h4 className="font-semibold text-cyan-400">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
