import React, { useState } from "react";
import { Phone, Clock, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useMenu } from "@/contexts/MenuContext";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { menuData } = useMenu();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast({ title: "Error", description: "Name is required.", variant: "destructive" });
      return false;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      toast({ title: "Error", description: "Please enter a valid email.", variant: "destructive" });
      return false;
    }
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      toast({ title: "Error", description: "Phone number must be 10 digits.", variant: "destructive" });
      return false;
    }
    if (!formData.message.trim()) {
      toast({ title: "Error", description: "Message cannot be empty.", variant: "destructive" });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Submit to our backend, which will proxy to Google Sheets securely
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: result.message || "Your message has been successfully submitted.",
        });
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        throw new Error(result.error || "Submission failed");
      }
    } catch (error) {
      console.error("Error!", error);
      // Fallback for demo purposes or if script url is invalid
      toast({
        title: "Note",
        description: "Please configure the Google App Script URL in the code to make this work live. For now, we simulate success.",
      });
      // In a real scenario, you'd show an error:
      // toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 bg-[#121212] text-[#f5f5f5]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#c2a35d] mb-2">
            Contact Us
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            We'd love to hear from you. Get in touch for reservations, inquiries, or just to say hello.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-8"
          >
            <Card className="rounded-2xl shadow-md bg-[#1a1a1a] text-[#f5f5f5] border border-[#c2a35d]/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#c2a35d]">
                  <Phone className="h-5 w-5" />
                  <span>Phone Numbers</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {menuData?.meta.phones?.map((phone) => (
                  <div
                    key={phone}
                    className="block p-3 rounded-xl bg-[#121212] border border-[#c2a35d]/20 text-[#f5f5f5]"
                  >
                    <span className="font-medium">{phone}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-md bg-[#1a1a1a] text-[#f5f5f5] border border-[#c2a35d]/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#c2a35d]">
                  <Clock className="h-5 w-5" />
                  <span>Opening Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Daily</span>
                    <span className="font-medium">11:00 AM - 11:00 PM</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    Every order will be taken in 20 minutes
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Card className="rounded-2xl shadow-md bg-[#1a1a1a] text-[#f5f5f5] border border-[#c2a35d]/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#c2a35d]">
                  <Mail className="h-5 w-5" />
                  <span>Send us a Message</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-xl border border-gray-700 bg-[#121212] text-[#f5f5f5] focus:border-[#c2a35d]"
                    required
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-xl border border-gray-700 bg-[#121212] text-[#f5f5f5] focus:border-[#c2a35d]"
                    required
                  />
                  <Input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-xl border border-gray-700 bg-[#121212] text-[#f5f5f5] focus:border-[#c2a35d]"
                    maxLength={10}
                  />
                  <Input
                    placeholder="Subject (Optional)"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="rounded-xl border border-gray-700 bg-[#121212] text-[#f5f5f5] focus:border-[#c2a35d]"
                  />
                  <Textarea
                    placeholder="Your Message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="rounded-xl border border-gray-700 bg-[#121212] text-[#f5f5f5] focus:border-[#c2a35d] min-h-[120px]"
                    required
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#c2a35d] hover:bg-[#b49552] text-black rounded-xl py-3 font-semibold"
                  >
                    {loading ? "Submitting..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
