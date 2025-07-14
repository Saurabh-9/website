import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import emailjs from '@emailjs/browser';
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '@/lib/emailjsConfig';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSent(false);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSent(true);
      toast({ title: 'Message Sent!', description: 'Thank you for contacting us. We will get back to you soon.' });
      setFormData({ name: '', email: '', company: '', phone: '', subject: '', message: '' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to send message. Please try again later.', variant: 'destructive' });
    }
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="section-padding animate-on-scroll" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-in-out">
      <div className="container-custom">
        {/* Office Locations Block - Two Column Layout */}
        <div className="w-full flex flex-col md:flex-row gap-10 md:gap-24 justify-center mb-12 animate-on-scroll">
          {/* Mangaluru (HO) */}
          <div className="flex-1 min-w-[320px] max-w-xl bg-white rounded-2xl shadow-md p-8 border border-gray-200">
            <h3 className="text-2xl font-bold mb-4 text-[#F6A622]">Mangaluru (HO)</h3>
            <div className="text-xl font-semibold mb-2 text-gray-800">Beacon Global Foods</div>
            <div className="flex items-start gap-3 mb-2">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10.5C21 16.5 12 21 12 21S3 16.5 3 10.5a9 9 0 1 1 18 0Z"/><circle cx="12" cy="10.5" r="3.5"/></svg>
              <span className="text-lg text-gray-700 leading-snug">Near Red Camel School, Kelrai,<br/>Neermarga, Mangaluru, Karnataka 575029, India</span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.06a2 2 0 0 1-.45 2.11l-.27.27a16 16 0 0 0 6.29 6.29l.27-.27a2 2 0 0 1 2.11-.45c.99.35 2.01.59 3.06.72A2 2 0 0 1 21 16.91Z"/></svg>
              <span className="text-lg text-gray-900 font-semibold">+91 9731129776</span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <a href="https://wa.me/919731129776" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-[#25D366] text-white rounded-md font-medium text-base hover:bg-[#1ebe57] transition-colors">
                <svg className="mr-2" width="22" height="22" fill="white" viewBox="0 0 24 24"><path d="M20.52 3.48A12.07 12.07 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.12.55 4.19 1.6 6.01L0 24l6.18-1.62A12.13 12.13 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.22-1.26-6.24-3.48-8.52ZM12 22c-1.77 0-3.5-.46-5.01-1.33l-.36-.21-3.67.96.98-3.58-.23-.37A10.07 10.07 0 1 1 12 22Zm5.47-7.1c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.13 3.25 5.18 4.43.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
                Message us on WhatsApp
              </a>
            </div>
            <div className="flex items-center gap-3 mb-1">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 6-10 7L2 6"/></svg>
              <span className="text-lg text-gray-900">info@beaconglobalfood.com</span>
            </div>
            <div className="flex items-center gap-3">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 6-10 7L2 6"/></svg>
              <span className="text-lg text-gray-900">bonita@beaconglobalfood.com</span>
            </div>
          </div>
          {/* Noida (Regional) */}
          <div className="flex-1 min-w-[320px] max-w-xl bg-white rounded-2xl shadow-md p-8 border border-gray-200">
            <h3 className="text-2xl font-bold mb-4 text-[#F6A622]">Noida (Regional)</h3>
            <div className="text-xl font-semibold mb-2 text-gray-800">Beacon Global Foods</div>
            <div className="flex items-start gap-3 mb-2">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10.5C21 16.5 12 21 12 21S3 16.5 3 10.5a9 9 0 1 1 18 0Z"/><circle cx="12" cy="10.5" r="3.5"/></svg>
              <span className="text-lg text-gray-700 leading-snug">FF-51,Gaur City Centre,Noida, Uttar Pradesh 201306, India</span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.06a2 2 0 0 1-.45 2.11l-.27.27a16 16 0 0 0 6.29 6.29l.27-.27a2 2 0 0 1 2.11-.45c.99.35 2.01.59 3.06.72A2 2 0 0 1 21 16.91Z"/></svg>
              <span className="text-lg text-gray-900 font-semibold">+91 6364596825</span>
            </div>
            <div className="flex items-center gap-3 mb-2">
              <a href="https://wa.me/916364596825" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-[#25D366] text-white rounded-md font-medium text-base hover:bg-[#1ebe57] transition-colors">
                <svg className="mr-2" width="22" height="22" fill="white" viewBox="0 0 24 24"><path d="M20.52 3.48A12.07 12.07 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.12.55 4.19 1.6 6.01L0 24l6.18-1.62A12.13 12.13 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.22-1.26-6.24-3.48-8.52ZM12 22c-1.77 0-3.5-.46-5.01-1.33l-.36-.21-3.67.96.98-3.58-.23-.37A10.07 10.07 0 1 1 12 22Zm5.47-7.1c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.08 2.9 1.23 3.1.15.2 2.13 3.25 5.18 4.43.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
                Message us on WhatsApp
              </a>
            </div>
            <div className="flex items-center gap-3 mb-1">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 6-10 7L2 6"/></svg>
              <span className="text-lg text-gray-900">info@beaconglobalfood.com</span>
            </div>
            <div className="flex items-center gap-3">
              <svg width="28" height="28" fill="none" stroke="#222" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 6-10 7L2 6"/></svg>
              <span className="text-lg text-gray-900">dilip@beaconglobalfood.com</span>
            </div>
          </div>
        </div>
        {/* Header and Contact Form remain unchanged */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-[#FFA500] font-semibold text-sm uppercase tracking-wide">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
            Ready to <span className="gradient-text">Partner</span> With Us?
          </h2>
          <p className="font-sans text-[18px] text-[#4B5563] bg-transparent mb-4" style={{ fontFamily: 'Inter, sans-serif', backgroundColor: 'rgba(0,0,0,0)' }}>
            Let's discuss how Beacon Global Foods can optimize your supply chain and 
            elevate your food service operations. Get in touch today for a consultation.
          </p>
        </div>

        {/* Contact Form - now full width below office info */}
        <div className="w-full max-w-4xl mx-auto animate-on-scroll">
          <Card className="border-0 shadow-xl animate-on-scroll">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                      Company
                    </label>
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="Your Company"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full h-32 resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#FFA500] text-[#070432] font-semibold rounded-xl py-3 shadow hover:bg-[#ffb733] transition-colors duration-200 group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner mr-2" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
                {sent && (
                  <div className="text-green-600 text-center font-semibold mt-2">Message Sent!</div>
                )}
                <p className="text-sm text-gray-500 text-center">
                  * Required fields. We'll respond within 24 hours.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
