"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import TestimonialCardFifteen from "@/components/sections/testimonial/TestimonialCardFifteen";
import { Sparkles, Star, Droplet, Car, ShieldCheck, Clock, Award } from "lucide-react";

export default function YuganCarCarePage() {
  return (
    <ThemeProvider 
      defaultButtonVariant="text-stagger" 
      defaultTextAnimation="entrance-slide" 
      borderRadius="rounded" 
      contentWidth="medium" 
      sizing="medium" 
      background="circleGradient" 
      cardStyle="glass-elevated" 
      primaryButtonStyle="gradient" 
      secondaryButtonStyle="glass" 
      headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            brandName="Yugan Car Care"
            navItems={[
              { name: "Services", id: "services" },
              { name: "Testimonials", id: "testimonials" },
              { name: "About", id: "about" },
              { name: "Contact", id: "contact" },
            ]}
            button={{ text: "Tap to Call", href: "tel:09585500400" }}
          />
        </div>
        <div id="hero" data-section="hero">
          <HeroSplitDoubleCarousel
            title="Excellence in Every Detail"
            description="At Yugan Car Care, we treat your vehicle with the precision it deserves. From RO water washing to professional interior detailing in Vellakoil."
            tag="Premium Auto Care"
            tagIcon={Sparkles}
            background={{ variant: "canvas-reveal" }}
            buttons={[
              { text: "Book Service", href: "#contact" },
              { text: "Our Services", href: "#services" },
            ]}
            leftCarouselItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/robot-washing-car_1048-3601.jpg", imageAlt: "Luxury car detailing" },
              { imageSrc: "http://img.b2bpic.net/free-photo/person-working-car-wrapping_23-2149342625.jpg", imageAlt: "Professional car wash" },
            ]}
            rightCarouselItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/comfortable-leather-seats-add-elegance-driving-generated-by-ai_188544-27222.jpg", imageAlt: "Interior cleaning" },
              { imageSrc: "http://img.b2bpic.net/free-photo/man-polish-car-garage_1157-36590.jpg", imageAlt: "Car polishing" },
            ]}
          />
        </div>
        <div id="features" data-section="features">
          <FeatureBento
            title="Comprehensive Care"
            description="We ensure every minute detail is handled with care using high-quality supplies."
            textboxLayout="default"
            animationType="slide-up"
            useInvertedBackground={false}
            features={[
              {
                title: "Advanced Cleaning",                description: "We use RO water for car wash to prevent mineral stains and ensure a streak-free shine.",                bentoComponent: "media-stack",                items: [
                  { imageSrc: "http://img.b2bpic.net/free-photo/car-wash-service_23-2149342625.jpg", imageAlt: "RO Water Wash" },
                  { imageSrc: "http://img.b2bpic.net/free-photo/cleaning-foam-car_1234-5678.jpg", imageAlt: "Foam Cleaning" },
                  { imageSrc: "http://img.b2bpic.net/free-photo/car-polishing_9876-5432.jpg", imageAlt: "Finishing Polish" }
                ]
              },
              {
                title: "Interior Restoration",                description: "Deep dry cleaning, upholstery care, and leather conditioning to make your car feel brand new.",                bentoComponent: "reveal-icon",                icon: Car,
              },
              {
                title: "External Detailing",                description: "Expert scratch removal, clay bar treatments, and premium car waxing for a mirror-like finish.",                bentoComponent: "reveal-icon",                icon: ShieldCheck,
              }
            ]}
          />
        </div>
        <div id="metrics" data-section="metrics">
          <MetricCardOne
            title="Quality Assured"
            description="Trusted by car owners in Vellakoil for honest service and expert workmanship."
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            metrics={[
              { id: "quality", value: "100%", title: "Quality Work", description: "Perfection in every job", icon: Star },
              { id: "punctual", value: "On Time", title: "Punctual", description: "Deadlines met consistently", icon: Clock },
              { id: "trust", value: "Honest", title: "Service", description: "Fair advice and transparent pricing", icon: Award },
            ]}
          />
        </div>
        <div id="testimonials" data-section="testimonials">
          <TestimonialCardFifteen
            testimonial="Excellent service! The owner is very friendly and gave me some really helpful advice regarding my spoiler work. They finished the job perfectly and on time. If you want quality work and honest service, this is the place to go."
            rating={5}
            author="— Happy Customer, Vellakoil"
            avatars={[{ src: "http://img.b2bpic.net/free-photo/happy-beautiful-blonde-woman-wearing-white-shirt-standing-co-working-space-leaning-desk_74855-15151.jpg", alt: "Customer" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>
        <div id="contact" data-section="contact">
          <ContactCTA
            tag="Book Today"
            title="Ready for a Professional Detail?"
            description="Visit us at Yugan's Park, 19/735, Muthur Rd, Kongu Nagar, Vellakoil, Tamil Nadu. Or call us to schedule your service."
            buttons={[
              { text: "Tap to Call", href: "tel:09585500400" },
              { text: "Get Directions", href: "https://maps.google.com/?q=XP68+HXQ+Yugan's+Park+Vellakoil" }
            ]}
            background={{ variant: "rotated-rays-animated" }}
            useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterBase
            logoText="Yugan Car Care"
            copyrightText="© 2025 Yugan Car Care"
            columns={[
              {
                title: "Services",                items: [
                  { label: "Auto Detailing", href: "#" },
                  { label: "Car Polishing", href: "#" },
                  { label: "Interior Cleaning", href: "#" },
                  { label: "Scratch Removal", href: "#" }
                ]
              },
              {
                title: "Location",                items: [
                  { label: "XP68+HXQ, Vellakoil", href: "#" },
                  { label: "Muthur Rd, Kongu Nagar", href: "#" }
                ]
              }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}