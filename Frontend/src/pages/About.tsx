import React from "react";
import { Heart, Users, Award, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMenu } from "@/contexts/MenuContext";
import { motion } from "framer-motion";

const storyHighlights = [
  {
    icon: Heart,
    title: "Family Tradition",
    description: "Three generations of culinary excellence and warm hospitality",
  },
  {
    icon: Users,
    title: "Community Focus",
    description: "Bringing people together through authentic flavors and experiences",
  },
  {
    icon: Award,
    title: "Quality Promise",
    description: "Fresh ingredients, traditional recipes, and modern comfort",
  },
];

// Uniform gallery placeholders
const galleryImages = Array(6).fill(
  "https://placehold.co/400x400/1a1a1a/c2a35d?text=Gallery"
);

export default function About() {
  const { menuData } = useMenu();

  const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };
  const fadeLeft = { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } };
  const fadeRight = { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } };

  return (
    <div className="min-h-screen py-12 bg-[#121212] text-[#f5f5f5]">
      <div className="container mx-auto px-4">

        {/* Hero Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#c2a35d] mb-4">
            Our Story
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
             At <strong className="text-[#c2a35d]">RELISH</strong> we offer exquisite dining, an intimate bar, and luxurious rooms. We'll also help you discover cultural adventures, all curated to give you an unforgettable experience.
 Lodge Family Restaurants & Bar has been a cornerstone of hospitality, 
            where tradition meets innovation to create memorable experiences for every guest.
          </p>
        </motion.div>

        {/* Story + Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Story */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeLeft}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-serif font-bold text-[#c2a35d] mb-4">
              A Legacy of Flavor
            </h2>
            <p>
  What began as a small family venture has blossomed into a beloved destination,
  where the genuine warmth of a home kitchen meets the sophistication of modern
  dining, a vibrant bar scene, and the comfort of a luxurious lodge. Our story
  is not just about a building or a business; it’s a living testament to a
  simple yet powerful vision: to share our passion for exceptional food and
  heartfelt hospitality with every person who walks through our doors.
</p>
<br />
<p>
  It all started with a single dream a dream born in a bustling family kitchen
  filled with the aroma of simmering sauces and the sound of laughter. Our
  founders, driven by a deep love for honest, good food, set out to create a
  place that felt like home. A place where classic recipes, passed down through
  generations, could be celebrated, and where the act of sharing a meal was a
  moment to be cherished. This simple vision was the seed from which everything
  else grew.
</p>
<br />
<p>
  Over the years, that seed has flourished. We expanded our culinary horizons,
  introducing a modern flair to our traditional recipes. The same dedication to
  quality that defined our early days now guides our talented chefs as they
  craft each dish, blending bold, innovative flavors with time honored
  techniques. The restaurant became a place of discovery, a culinary journey for
  our guests.
</p>
<br />
<p>
  But our journey didn’t stop there. We understood that a great meal deserved a
  great companion. That's how our bar was born a lively, yet intimate space
  where perfectly crafted cocktails and a thoughtfully selected wine list could
  enhance the dining experience. It became the heart of our establishment, a
  place for celebration, conversation, and quiet reflection.
</p>
<br />
<p>
  Finally, we wanted to offer more than just a passing experience. We wanted to
  create a complete sanctuary. Our lodge, the final piece of our vision, was
  designed to be an extension of our hospitality a place of serene comfort and
  understated luxury. Each room was meticulously prepared to provide a peaceful
  retreat, a place where our guests could truly rest and rejuvenate.
</p>
<br />
<p>
  We’ve grown, but our core values remain the same. Our unwavering commitment to
  quality from the fresh, local ingredients we source for our kitchen to the
  perfectly balanced drinks at our bar and the serene comfort of our rooms is at
  the heart of everything we do. Our team, many of whom have been with us for
  years, embodies this spirit, offering a level of service that is both
  professional and genuinely warm. We don't just serve food or provide a room;
  we create an experience.
</p>
<br />
<p>
  This dedication is our promise to you. We are honored to continue our journey
  and invite you to become a part of our story, ensuring that every visit is not
  just a meal or a stay, but a truly memorable experience that feels personal
  and genuine. Thank you for choosing us; we can’t wait to welcome you.
</p>
          </motion.div>

          {/* Gallery */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeRight}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl aspect-square cursor-pointer shadow-lg hover:shadow-2xl"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Story Highlights */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-serif font-bold text-center text-[#c2a35d] mb-8">
            What Makes Us Special
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {storyHighlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Card className="rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-[#1a1a1a] border border-gray-700 text-center cursor-pointer">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 mx-auto mb-4 bg-[#c2a35d] rounded-2xl flex items-center justify-center transition-all duration-300 hover:bg-[#b49552]">
                        <Icon className="h-8 w-8 text-[#121212]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#f5f5f5] mb-2">
                        {highlight.title}
                      </h3>
                      <p className="text-gray-400">{highlight.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Location Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-6">
            <h2 className="text-3xl font-serif font-bold text-[#c2a35d] mb-2 inline-flex items-center justify-center gap-2">
              <MapPin className="h-6 w-6 text-[#c2a35d]" />
              Find Us
            </h2>
            <p className="text-gray-400">
              Located in the heart of the city, easily accessible and welcoming.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.572809080007!2d74.84347322507806!3d13.062841687261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba353c9d61656a9%3A0xaa965fd8ea2eaca9!2sRELISH%20LODGE%20FAMILY%20RESTAURANTS%20%26%20BAR!5e0!3m2!1sen!2sin!4v1756740787533!5m2!1sen!2sin&maptype=roadmap&style=feature:all|element:labels|visibility:off&style=feature:road|element:geometry|color:0x1a1a1a&style=feature:water|element:geometry|color:0x111111"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RELISH Lodge Location"
            />
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="rounded-2xl shadow-lg bg-[#1a1a1a] border border-gray-700">
            <CardContent className="p-6 text-center">
              <h3 className="text-2xl font-bold text-[#c2a35d] mb-6">Get in Touch</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                {menuData?.meta?.phones?.map((phone) => (
                  <Button
                    key={phone}
                    asChild
                    className="bg-[#c2a35d] hover:bg-[#b49552] text-[#121212] rounded-xl py-3 transition-all duration-300 hover:scale-105"
                  >
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="flex items-center justify-center space-x-2"
                    >
                      <Phone className="h-4 w-4" />
                      <span>{phone}</span>
                    </a>
                  </Button>
                ))}
              </div>
              <p className="text-gray-400 mt-2">Open daily from 11:00 AM to 11:00 PM</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
