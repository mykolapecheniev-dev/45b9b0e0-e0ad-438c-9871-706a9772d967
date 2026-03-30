"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Crown, Moon, Music, Wine, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Events",
          id: "#events",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Flamingo Club"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "gradient-bars",
      }}
      title="Experience the Rhythm at Flamingo"
      description="Step into the ultimate nightlife destination where every beat tells a story. Join the dance floor tonight."
      avatars={[
        {
          src: "https://pixabay.com/get/gb8c22672c9e97c8b704e72ad56da991b29433948b1435cca6e03239fb2e4c8fc4f715e39890fb5daaf65b6b9c6d46198e9354f851d1f075fff326499d115bec9_1280.jpg",
          alt: "Guest 1",
        },
        {
          src: "https://pixabay.com/get/gf6a6b6c1f452b9fa4db5b8a1593894bcbee52ce1b6d1b9bcd55ca55faaf198fe49117d7a9902bbb3d425ff7bb64a55841f77edae6e4f3a6f0bf707fa8f7ba1b4_1280.jpg",
          alt: "Guest 2",
        },
        {
          src: "https://pixabay.com/get/gc1199310e56d632099cf0301922f252ee03ae17ecae3b28b736975e42cbb12afb1fdace581cb1b6f82073ffe3070334e90cd5b191e859e65827ad084fb0252b6_1280.jpg",
          alt: "Guest 3",
        },
        {
          src: "https://pixabay.com/get/ga8704579f90a00095c8ac12353d81c66dfdf678872cb09e2b4112d5363919c426f6276768a739069d1407a16e22824439e5cba186960941325c8da3efda48189_1280.jpg",
          alt: "Guest 4",
        },
        {
          src: "https://pixabay.com/get/gb8c22672c9e97c8b704e72ad56da991b29433948b1435cca6e03239fb2e4c8fc4f715e39890fb5daaf65b6b9c6d46198e9354f851d1f075fff326499d115bec9_1280.jpg",
          alt: "Guest 5",
        },
      ]}
      buttons={[
        {
          text: "Book Your Table",
          href: "#contact",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "World-Class DJs",
          icon: Music,
        },
        {
          type: "text-icon",
          text: "Exclusive VIP Areas",
          icon: Crown,
        },
        {
          type: "text-icon",
          text: "Neon Atmosphere",
          icon: Zap,
        },
        {
          type: "text-icon",
          text: "Signature Cocktails",
          icon: Wine,
        },
        {
          type: "text-icon",
          text: "Unforgettable Nights",
          icon: Moon,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Redefining Nightlife"
      description={[
        "Flamingo Dance Club is more than a venue; it's a sensory experience designed for those who live for the night.",
        "Featuring world-class sound, signature cocktails, and a dance floor that never sleeps, we invite you to be part of something legendary.",
      ]}
    />
  </div>

  <div id="events" data-section="events">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "e1",
          name: "Midnight Beats",
          price: "VIP Entry",
          imageSrc: "https://pixabay.com/get/gbf8452f1a3f6554bc51cc6fd687b57c2031ff36e1b1671c1221c87c19bf9dab56222cc995e8ab923340e46f2aa7381ebdc106241888512e12aba251e9b87634e_1280.jpg?_wi=1",
        },
        {
          id: "e2",
          name: "Neon Cocktails",
          price: "Open Bar",
          imageSrc: "https://pixabay.com/get/g37e6197e2f96aa585f0d271f01a497392d18b93b65e6eb5ac181a9f9848af3d919be9d73d7135f9a8854832687d3788ef8ded5aff5379231f89ac3c30d4e9b77_1280.jpg?_wi=1",
        },
        {
          id: "e3",
          name: "Flamingo Gala",
          price: "Exclusive",
          imageSrc: "https://pixabay.com/get/gec75d69636468bd8e7d34d4841f5fef525a4ac240f16651712d4b5c7f51c0320d31dc679d5b99371f51eff7ab52755564466ecc8ef3614e1e279bc020f6e884e_1280.jpg?_wi=1",
        },
      ]}
      title="Upcoming Club Nights"
      description="Don't miss our legendary curated experiences and special DJ sets."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Elena R.",
          date: "Oct 2023",
          title: "Incredible energy!",
          quote: "The best sound system in the city. Flamingo never disappoints.",
          tag: "Regular",
          avatarSrc: "https://pixabay.com/get/gb8c22672c9e97c8b704e72ad56da991b29433948b1435cca6e03239fb2e4c8fc4f715e39890fb5daaf65b6b9c6d46198e9354f851d1f075fff326499d115bec9_1280.jpg",
          imageSrc: "https://pixabay.com/get/g8cf77cb20bb44de4b86adcdf6bc39ab0d7f5daca063f3f040468bac1c1f297a59a332e3b584f93e9614dd49e1bbe6a4b551d0928883be5d94130cc2dfa72c1ce_1280.jpg",
          imageAlt: "neon dance club lights",
        },
        {
          id: "t2",
          name: "Mark S.",
          date: "Sep 2023",
          title: "Top tier!",
          quote: "Signature cocktails are absolute fire. Great atmosphere.",
          tag: "VIP",
          avatarSrc: "https://pixabay.com/get/gf6a6b6c1f452b9fa4db5b8a1593894bcbee52ce1b6d1b9bcd55ca55faaf198fe49117d7a9902bbb3d425ff7bb64a55841f77edae6e4f3a6f0bf707fa8f7ba1b4_1280.jpg",
          imageSrc: "https://pixabay.com/get/g6f606ab50d7892909ef11d0d29921b909dbe87ef0e90ea95070b0e365fcfec47e68796294b28d09e48b64d956473d4a4e1fdb02a2f5814329d9461c7ce8660c9_1280.jpg",
          imageAlt: "dance club luxury interior",
        },
        {
          id: "t3",
          name: "Sophie L.",
          date: "Aug 2023",
          title: "Electric!",
          quote: "The light show is mesmerizing. I dance until I drop every time!",
          tag: "Clubber",
          avatarSrc: "https://pixabay.com/get/gc1199310e56d632099cf0301922f252ee03ae17ecae3b28b736975e42cbb12afb1fdace581cb1b6f82073ffe3070334e90cd5b191e859e65827ad084fb0252b6_1280.jpg",
          imageSrc: "https://pixabay.com/get/gbf8452f1a3f6554bc51cc6fd687b57c2031ff36e1b1671c1221c87c19bf9dab56222cc995e8ab923340e46f2aa7381ebdc106241888512e12aba251e9b87634e_1280.jpg?_wi=2",
          imageAlt: "dj spinning at club",
        },
        {
          id: "t4",
          name: "David V.",
          date: "Jul 2023",
          title: "The place to be.",
          quote: "If you love electronic music, this is your home.",
          tag: "Local",
          avatarSrc: "https://pixabay.com/get/ga8704579f90a00095c8ac12353d81c66dfdf678872cb09e2b4112d5363919c426f6276768a739069d1407a16e22824439e5cba186960941325c8da3efda48189_1280.jpg",
          imageSrc: "https://pixabay.com/get/g37e6197e2f96aa585f0d271f01a497392d18b93b65e6eb5ac181a9f9848af3d919be9d73d7135f9a8854832687d3788ef8ded5aff5379231f89ac3c30d4e9b77_1280.jpg?_wi=2",
          imageAlt: "cocktail bar night party",
        },
        {
          id: "t5",
          name: "Maya K.",
          date: "Aug 2023",
          title: "Absolute legend!",
          quote: "I've never had a bad night here. Highly recommend the VIP experience.",
          tag: "VIP",
          avatarSrc: "https://pixabay.com/get/gf6a6b6c1f452b9fa4db5b8a1593894bcbee52ce1b6d1b9bcd55ca55faaf198fe49117d7a9902bbb3d425ff7bb64a55841f77edae6e4f3a6f0bf707fa8f7ba1b4_1280.jpg",
          imageSrc: "https://pixabay.com/get/gec75d69636468bd8e7d34d4841f5fef525a4ac240f16651712d4b5c7f51c0320d31dc679d5b99371f51eff7ab52755564466ecc8ef3614e1e279bc020f6e884e_1280.jpg?_wi=2",
          imageAlt: "dance performance club show",
        },
      ]}
      title="What Guests Are Saying"
      description="Hear from the heart of our community."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Join the Guestlist"
      description="Secure your spot at our next exclusive event. Fill out the form below."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Special requests or VIP table inquiry?",
      }}
      imageSrc="https://pixabay.com/get/g3719d19e520fb4dbf4629e6f067098131ecff30510227f7a4c2b4b6f8251623a4d7f3a8d3baac329c2959117d03df25d83f6f96ca8b2b42aa29bd8f2593e9b58_1280.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Flamingo"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms & Conditions",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
