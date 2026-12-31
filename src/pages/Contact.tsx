import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import Seo from '@/components/Seo';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // For now, we'll just show a success message
      // In a real implementation, this would send to the backend
      
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      
      setIsSubmitted(true);
      setFormData(initialFormData);
      
    } catch (error) {
      toast({
        title: "Message Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <Seo
        title="Contact MRS Car Rental — Lagos & Abuja"
        description="Get in touch with MRS Car Rental for bookings and enquiries. Call, WhatsApp or email us 24/7 for chauffeur-driven car hire in Lagos & Abuja."
        path="/contact"
      />
      {/* Hero Section */}
      <section className="bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-3xl">
            <p className="site-kicker mb-4">We’re here to help</p>
            <h1 className="font-display text-5xl leading-tight sm:text-6xl">Let’s make your next journey simple.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-secondary-foreground/70 sm:text-lg">Talk with MRS about bookings, vehicle options or the details of your trip across Lagos and Abuja.</p>
            <a href="tel:+2348026149390" className="btn-primary mt-8">Call MRS <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            {/* Contact Information */}
            <div>
              <p className="site-kicker mb-3">Contact MRS</p>
              <h2 className="font-display text-4xl font-semibold text-foreground mb-8">
                We’d love to hear from you.
              </h2>
              
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-foreground">
                      Our Location
                    </h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      2 Akin Adesola Street<br />
                      Victoria Island, Lagos<br />
                      Lagos 101241, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-foreground">
                      Phone Numbers
                    </h3>
                    <div className="space-y-1">
                      <a
                        href="tel:+2348026149390"
                        className="block text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        +234 802 614 9390
                      </a>
                      <a
                        href="tel:+2348033647423"
                        className="block text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        +234 803 364 7423
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-foreground">
                      Email Address
                    </h3>
                    <a
                      href="mailto:info@mrscarrental.com"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      info@mrscarrental.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-foreground">
                      Operating Hours
                    </h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      24 hours a day<br />
                      7 days a week<br />
                      365 days a year
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-7 rounded-2xl border border-border/70 bg-card p-5 shadow-card">
                <h3 className="mb-4 font-semibold text-foreground">
                  Quick Actions
                </h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/2348026149390"
                    className="whatsapp-btn justify-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Us
                  </a>
                  <Link to="/#booking-form" className="btn-outline justify-center">
                    Book Online
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-3xl border border-border/70 bg-card p-5 text-card-foreground shadow-elegant sm:p-8">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success-green/10">
                    <CheckCircle className="h-8 w-8 text-success-green" />
                  </div>
                  <h3 className="mb-4 font-display text-2xl font-semibold text-foreground">
                    Message Sent Successfully!
                  </h3>
                  <p className="mb-6 text-muted-foreground">
                    Thank you for contacting us. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-outline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h2 className="mb-2 font-display text-3xl font-semibold text-foreground">
                      Send us a Message
                    </h2>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Fill out the form below and we'll respond as soon as possible
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-semibold text-foreground">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-foreground">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="Enter your email address"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-foreground">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="form-input"
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-foreground">
                          Subject
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="form-select"
                        >
                          <option value="">Select a subject</option>
                          <option value="booking">Booking Inquiry</option>
                          <option value="quote">Request Quote</option>
                          <option value="complaint">Complaint</option>
                          <option value="compliment">Compliment</option>
                          <option value="corporate">Corporate Services</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-semibold text-foreground">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={6}
                        className="form-input resize-none"
                        placeholder="Enter your message here..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary min-h-12 w-full"
                    >
                      <Send className="h-5 w-5" />
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-muted px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 text-center">
            <p className="site-kicker mb-3">Visit MRS</p>
            <h2 className="mb-4 font-display text-4xl font-semibold text-foreground">
              Find Us Here
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Located in the heart of Victoria Island, Lagos
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-card">
            <div className="h-[320px] sm:h-[440px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.8397448506283!2d3.4277179!3d6.428847499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bf52b3b8e9aeb%3A0x4e5b1d1c9a2b8c3d!2s2%20Akin%20Adesola%20St%2C%20Victoria%20Island%2C%20Lagos%20101241%2C%20Lagos!5e0!3m2!1sen!2sng!4v1638360000000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MRS Car Rental Location - 2 Akin Adesola Street, Victoria Island, Lagos"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 font-display text-4xl sm:text-5xl">
            Book Your Car Hire in Lagos or Abuja Today
          </h2>
          <p className="mb-8 text-base leading-7 text-secondary-foreground/70 sm:text-lg">
            Don't wait — book your car rental in Lagos and Abuja today and discover why 
            MRS Car Rental is the most trusted car hire service in Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/#booking-form" className="btn-primary">
              Book Your Ride Now
            </Link>
            <Link to="/inventory" className="btn-secondary btn-secondary-on-dark">
              View Our Fleet
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}