"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Sparkles, Wheat, Cake } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="blurBottom"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "About Us",
          id: "about",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      button={{
        text: "Order Now",
        href: "#contact",
      }}
      brandName="Sweet Delights"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="Freshly Baked Goodness, Delivered Daily"
      description="Indulge in our artisan breads, delectable pastries, and custom cakes, crafted with love and the finest ingredients. Every bite is a celebration of flavor and tradition."
      buttons={[
        {
          text: "View Our Menu",
          href: "#menu",
        },
        {
          text: "Order Custom Cake",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-cup-with-sweet-buns-table_23-2148039800.jpg",
          imageAlt: "Assortment of freshly baked pastries and cakes on a bakery counter",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-sunflower-seeds-cob-bread-as-background_141793-5295.jpg",
          imageAlt: "Artisan sourdough bread on a rustic wooden board",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-french-macarons-with-candies-grey-space_140725-97876.jpg",
          imageAlt: "Colorful display of French macarons",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-chocolate-cake_23-2148604551.jpg",
          imageAlt: "Decadent chocolate cake slice with berries",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fruity-cakes-assortment_23-2148536843.jpg",
          imageAlt: "Fresh fruit tart with glistening glaze",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-croisants-breakfast_23-2147658663.jpg",
          imageAlt: "Croissant and coffee on a table, ready for breakfast",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Our Passion for Baking"
      description="At Sweet Delights, we believe in the magic of fresh ingredients and traditional recipes. Every item is baked from scratch daily, bringing joy to your table with every bite. We've been serving the community with love and dedication for over a decade, making every celebration a little sweeter."
      imageSrc="http://img.b2bpic.net/free-photo/man-baking-bread_1098-13790.jpg"
      imageAlt="Cozy and inviting interior of a traditional bakery"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Finest Ingredients",
          description: "We source only premium, fresh ingredients to ensure superior taste and quality in every product.",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-with-bunch-carrots-showing-thumbs-up_329181-673.jpg",
          imageAlt: "Basket of fresh farm ingredients",
          buttonIcon: Sparkles,
        },
        {
          title: "Artisanal Craftsmanship",
          description: "Our experienced bakers use traditional techniques and a passion for perfection in every batch.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-with-knife-cutting-dough_23-2148296905.jpg",
          imageAlt: "Baker kneading dough by hand",
          buttonIcon: Wheat,
        },
        {
          title: "Custom Creations",
          description: "From bespoke wedding cakes to personalized desserts, we bring your sweet visions to life.",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-sweet-buffet-with-cupcakes-cakepops-cookiies-glasses-other-desserts_501050-532.jpg",
          imageAlt: "Beautifully decorated custom cake",
          buttonIcon: Cake,
        },
      ]}
      title="Why Choose Sweet Delights?"
      description="Experience the difference of artisanal baking. We are committed to quality, flavor, and exceptional service to make your moments truly special."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      carouselMode="auto"
      products={[
        {
          id: "prod-croissant",
          name: "Buttery Croissant",
          price: "$3.50",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-croissant-plate-marble-background-high-quality-photo_114579-36500.jpg",
          imageAlt: "Golden, flaky croissant",
        },
        {
          id: "prod-cupcakes",
          name: "Assorted Cupcakes",
          price: "$4.00",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-decoration-with-tasty-muffins-glaze_23-2148425789.jpg",
          imageAlt: "Variety of colorful decorated cupcakes",
        },
        {
          id: "prod-eclairs",
          name: "Classic Chocolate Éclairs",
          price: "$5.25",
          imageSrc: "http://img.b2bpic.net/free-photo/long-eclair-topped-with-melted-chocolate-nuts_141793-1205.jpg",
          imageAlt: "Gourmet chocolate eclairs with glaze",
        },
        {
          id: "prod-cookies",
          name: "Gourmet Chocolate Chip Cookies",
          price: "$2.75",
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-chip-cookies_661915-218.jpg",
          imageAlt: "Stack of freshly baked chocolate chip cookies",
        },
      ]}
      title="Our Signature Treats"
      description="Discover a world of flavor with our most popular baked goods, from flaky croissants to rich chocolate cakes, all made with care."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="auto"
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "Local Resident",
          company: "Community Member",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-housewife-shirt-purple-cape-tired-housework-green_140725-30419.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "Event Planner",
          company: "Celebration Co.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-handsome-man-sitting-cafe-table_1262-975.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Small Business Owner",
          company: "Bloom Florals",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/baker-keeping-tray-baked-buns-shelf_1170-2238.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Food Critic",
          company: "Taste Magazine",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/chef-holding-prepared-dish-serving-restaurant_23-2147863779.jpg",
        },
        {
          id: "5",
          name: "Jessica Lee",
          role: "Daily Customer",
          company: "Coffee Lover",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cute-woman-cafe-eating-smiling_624325-1577.jpg",
        },
      ]}
      title="What Our Customers Say"
      description="Don't just take our word for it – hear from our satisfied customers who love our delicious creations and exceptional service."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get in Touch"
      title="Place Your Order or Ask a Question"
      description="We'd love to hear from you! Whether it's a custom cake request, catering inquiry, or just a question, our friendly team is ready to assist."
      buttons={[
        {
          text: "Call Us Now",
          href: "tel:+1234567890",
        },
        {
          text: "Send an Email",
          href: "mailto:info@sweetdelights.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Sweet Delights"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
