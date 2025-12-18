import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Clock, MapPin } from "lucide-react";
import { useMenu } from "@/contexts/MenuContext";

export function Footer() {
  const { menuData } = useMenu();
  const { scrollYProgress } = useScroll();
  const yTransform = useTransform(scrollYProgress, [0, 1], [0, 15]);

  return (
    <motion.footer
      style={{ y: yTransform }}
      className="relative overflow-hidden bg-[#121212] text-[#e0e0e0]"
    >
      <div className="container mx-auto px-6 py-16 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {/* Column A: Brand & Contact */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-[#c2a35d] mb-2">
              RELISH
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Where tradition meets taste, creating memories one meal at a time.
            </p>
            <div className="space-y-2">
              {menuData?.meta.phones?.map((phone) => (
                <motion.a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  whileHover={{ scale: 1.05, color: "#c2a35d" }}
                  transition={{ type: "spring", stiffness: 150 }}
                  className="flex items-center space-x-2 text-gray-400 text-sm"
                >
                  <Phone className="h-4 w-4" />
                  <span>{phone}</span>
                </motion.a>
              ))}
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <Clock className="h-4 w-4" />
              <span>Open daily 11:00 – 23:00</span>
            </div>
          </div>

          {/* Column B: Navigation */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#c2a35d]">Explore</h4>
            <div className="flex flex-col space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/lodge", label: "Lodge Stays" },
                { href: "/tourist", label: "Tourist Attractions" },
                { href: "/contact", label: "Contact Us" },
                { href: "/about", label: "About Relish" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 5, color: "#c2a35d" }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-gray-400 text-sm hover:text-[#c2a35d] transition-colors w-fit"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column C: Location */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#c2a35d]">Find Us</h4>
            <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.572809080007!2d74.84347322507806!3d13.062841687261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba353c9d61656a9%3A0xaa965fd8ea2eaca9!2sRELISH%20LODGE%20FAMILY%20RESTAURANTS%20%26%20BAR!5e0!3m2!1sen!2sin!4v1756740787533!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="RELISH Lodge Location"
              />
            </div>
            <div className="flex items-start space-x-2 text-gray-400">
              <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
              <span className="text-sm">
                RELISH Lodge Family Restaurants & Bar
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="border-t border-white/10 mt-10 pt-6 text-center text-gray-400 text-sm"
        >
          © 2025 RELISH Lodge Family Restaurants & Bar. All rights reserved.
        </motion.div>
      </div>
    </motion.footer>
  );
}
