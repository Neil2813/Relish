import React, { useState } from 'react';
import { Bed, Wifi, Car, Droplets, Tv, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useMenu } from '@/contexts/MenuContext';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

const roomAmenities = [
  { icon: Tv, label: 'TV' },
  { icon: Wifi, label: 'Wi-Fi' },
  { icon: Car, label: 'Parking' },
  { icon: Droplets, label: '24×7 Hot Water' },
];

export function Lodge() {
  const { menuData } = useMenu();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    roomType: 'Standard Non-AC',
    checkIn: '',
    checkOut: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Submit to our backend (Proxies to Google Sheets)
      const response = await fetch("http://localhost:5000/api/lodge/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: 'Enquiry Sent!',
          description: "We'll contact you shortly to confirm availability.",
        });
        setFormData({
          name: '',
          contact: '',
          roomType: 'Standard Non-AC',
          checkIn: '',
          checkOut: '',
          message: '',
        });
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      console.error("Error!", error);
      // Fallback/Simulated success for user to see UI interaction
      toast({
        title: 'Enquiry Sent (Demo)',
        description: "Please configure the Google App Script URL in the code. We'll contact you shortly.",
      });
    } finally {
      setLoading(false);
    }
  };

  const isValidContact = (value: string) => {
    const indianPhone = /^(\+91[\-\s]?)?[0]?(91)?[789]\d{9}$/;
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return indianPhone.test(value) || email.test(value);
  };

  return (
    <div className="min-h-screen py-8 bg-[var(--color-bg)] text-[var(--color-text)] font-poppins">
      <div className="container mx-auto px-4">
        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Bed className="h-8 w-8 text-[var(--color-accent)]" />
            <h1 className="md:text-5xl font-bold font-serif text-[#c2a35d] mb-2">Lodge Accommodation</h1>
            <Bed className="h-8 w-8 text-[var(--color-accent)]" />
          </div>
          <p>
            Retreat to the serene comfort of our lodge, where every room is a private
            haven of understated luxury. We've meticulously designed each space to be your
            peaceful escape, blending timeless elegance with modern amenities to ensure a
            truly restful and rejuvenating stay.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Room Types */}
          <div className="space-y-8 pr-2">
            <h2 className="text-2xl font-bold text-[#c2a35d] mb-6">Room Types</h2>


            {/* Standard Non-AC Room */}
            <RoomCard
              title="Standard Non-AC Room"
              badge="Budget Friendly"
              badgeVariant="outline"
              img="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800"
              amenities={roomAmenities.filter(a => a.label !== 'AC')}
            />

            {/* Deluxe AC Room */}
            <RoomCard
              title="Deluxe AC Room"
              badge="Premium"
              badgeVariant="solid"
              img="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
              amenities={roomAmenities}
            />
          </div>

          {/* Booking Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <Card className="rounded-2xl shadow-md bg-[#1a1a1a] border border-gray-700 sticky top-24 lg:mt-24">
              <CardHeader>
                <CardTitle className="text-[var(--color-text)] text-center">Book Your Stay</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    required
                    className="rounded-xl border-gray-700 bg-[#121212] text-[var(--color-text)] focus:border-[var(--color-accent)]"
                  />
                  <Input
                    placeholder="Email or Indian Phone"
                    value={formData.contact}
                    onChange={e => setFormData(p => ({ ...p, contact: e.target.value }))}
                    required
                    className="rounded-xl border-gray-700 bg-[#121212] text-[var(--color-text)] focus:border-[var(--color-accent)]"
                  />
                  {!isValidContact(formData.contact) && formData.contact.length > 0 && (
                    <p className="text-sm text-red-500">
                      Enter a valid Indian phone number or email address
                    </p>
                  )}
                  <select
                    value={formData.roomType}
                    onChange={e => setFormData(p => ({ ...p, roomType: e.target.value }))}
                    className="w-full rounded-xl border-gray-700 bg-[#121212] text-[var(--color-text)] p-3 focus:border-[var(--color-accent)]"
                  >
                    <option>Standard Non-AC</option>
                    <option>Deluxe AC</option>
                  </select>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      type="date"
                      value={formData.checkIn}
                      onChange={e => setFormData(p => ({ ...p, checkIn: e.target.value }))}
                      required
                      className="rounded-xl border-gray-700 bg-[#121212] text-[var(--color-text)] focus:border-[var(--color-accent)]"
                    />
                    <Input
                      type="date"
                      value={formData.checkOut}
                      onChange={e => setFormData(p => ({ ...p, checkOut: e.target.value }))}
                      required
                      className="rounded-xl border-gray-700 bg-[#121212] text-[var(--color-text)] focus:border-[var(--color-accent)]"
                    />
                  </div>
                  <Textarea
                    placeholder="Special requests..."
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    className="rounded-xl border-gray-700 bg-[#121212] text-[var(--color-text)] focus:border-[var(--color-accent)] min-h-[100px]"
                  />
                  <Button
                    type="submit"
                    disabled={!isValidContact(formData.contact) || loading}
                    className="w-full bg-[var(--color-accent)] hover:bg-[#b49552] text-[#121212] rounded-xl py-3 transition-transform duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Sending Enquiry...' : 'Send Enquiry'}
                  </Button>
                </form>

                {/* Direct phone contact */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <p className="text-center text-sm text-[var(--color-subtle)] mb-4">Or call us directly</p>
                  <div className="space-y-2">
                    {menuData?.meta.phones?.map((phone: string) => (
                      <Button
                        key={phone}
                        asChild
                        variant="outline"
                        className="w-full border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[#121212] rounded-xl"
                      >
                        <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center justify-center space-x-2">
                          <Phone className="h-4 w-4" />
                          <span>{phone}</span>
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Room Card Component
const RoomCard = ({ title, badge, badgeVariant, img, amenities }: any) => (
  <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
    <Card className="overflow-hidden rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 bg-[#1a1a1a] border border-gray-700">
      <div className="aspect-[16/9] overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
      </div>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <Badge
            className={
              badgeVariant === 'solid'
                ? 'bg-[var(--color-accent)] text-[#121212]'
                : 'text-[var(--color-accent)] border-[var(--color-accent)]'
            }
          >
            {badge}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {amenities.map((amenity: any) => (
            <div key={amenity.label} className="flex items-center space-x-2">
              <amenity.icon className="h-4 w-4 text-[var(--color-accent)]" />
              <span className="text-sm text-[var(--color-subtle)]">{amenity.label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </motion.div>
);
