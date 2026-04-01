import { useState, useRef, useEffect } from "react";
import AnimatedSection, { AnimatedItem } from "@/components/AnimatedSection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

const ContactSection = () => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [cookieConsent, setCookieConsent] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [gdprConsent, setGdprConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Check if cookies are accepted for Google Maps
    const consent = localStorage.getItem("cookie-consent");
    if (consent === "accepted") {
      setCookieConsent(true);
    }

    const handleConsentChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setCookieConsent(detail.consent === "accepted");
    };
    window.addEventListener("cookie-consent-change", handleConsentChange);
    return () => window.removeEventListener("cookie-consent-change", handleConsentChange);
  }, []);

  useEffect(() => {
    if (!mapRef.current || !cookieConsent) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(mapRef.current);
    return () => observer.disconnect();
  }, [cookieConsent]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!gdprConsent) {
      toast({
        title: "Απαιτείται συγκατάθεση",
        description: "Πρέπει να αποδεχτείτε την πολιτική απορρήτου για να υποβάλετε τη φόρμα.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("contact_submissions").insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        subject: formData.subject,
        message: formData.message,
        gdpr_consent: true,
        consent_timestamp: new Date().toISOString(),
      });

      if (error) throw error;

      toast({
        title: "Το μήνυμά σας εστάλη",
        description: "Θα επικοινωνήσουμε μαζί σας σύντομα.",
      });

      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setGdprConsent(false);
    } catch (err) {
      console.error("Contact form error:", err);
      toast({
        title: "Σφάλμα",
        description: "Κάτι πήγε στραβά. Δοκιμάστε ξανά.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="editorial-section" aria-labelledby="contact-heading">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24">
          {/* Left column: Info + Form */}
          <AnimatedSection className="flex flex-col gap-8">
            <AnimatedItem>
              <p className="editorial-label" aria-hidden="true">Επικοινωνία</p>
            </AnimatedItem>

            <AnimatedItem>
              <h2 id="contact-heading" className="editorial-heading-sm">
                Επικοινωνήστε μαζί μας
              </h2>
            </AnimatedItem>

            <AnimatedItem>
              <address className="not-italic flex flex-col gap-2">
                <p className="font-body text-base text-muted-foreground">Skoufa 5-7</p>
                <p className="font-body text-base text-muted-foreground">Athens, 10673</p>
                <p className="font-body text-base text-muted-foreground">Attica, Greece</p>
              </address>
            </AnimatedItem>

            <AnimatedItem>
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href="tel:+302107256523"
                  className="font-body text-base text-foreground hover:text-muted-foreground transition-colors duration-300"
                  aria-label="Καλέστε το γραφείο μας στο +30 210 72 56 523"
                >
                  +30 210 72 56 523
                </a>
                <a
                  href="mailto:info@selekos-gouskou.gr"
                  className="font-body text-base text-foreground hover:text-muted-foreground transition-colors duration-300"
                >
                  info@selekos-gouskou.gr
                </a>
              </div>
            </AnimatedItem>

            {/* Contact Form */}
            <AnimatedItem>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder="Ονοματεπώνυμο *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className="bg-background border-border"
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    maxLength={255}
                    className="bg-background border-border"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Τηλέφωνο"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={20}
                    className="bg-background border-border"
                  />
                  <Input
                    name="subject"
                    placeholder="Θέμα *"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    maxLength={200}
                    className="bg-background border-border"
                  />
                </div>
                <Textarea
                  name="message"
                  placeholder="Το μήνυμά σας *"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={2000}
                  rows={5}
                  className="bg-background border-border resize-none"
                />

                {/* GDPR Consent Checkbox */}
                <div className="flex items-start gap-3 pt-2">
                  <Checkbox
                    id="gdpr-consent"
                    checked={gdprConsent}
                    onCheckedChange={(checked) => setGdprConsent(checked === true)}
                    className="mt-1"
                    required
                  />
                  <label
                    htmlFor="gdpr-consent"
                    className="font-body text-sm text-muted-foreground leading-relaxed cursor-pointer"
                  >
                    Συμφωνώ με την επεξεργασία των προσωπικών μου δεδομένων σύμφωνα με την{" "}
                    <Link to="/privacy-policy" className="text-foreground underline" target="_blank">
                      Πολιτική Απορρήτου
                    </Link>{" "}
                    για τον σκοπό απάντησης στο αίτημά μου. *
                  </label>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || !gdprConsent}
                  className="self-start mt-2"
                >
                  {isSubmitting ? "Αποστολή..." : "Αποστολή Μηνύματος"}
                </Button>
              </form>
            </AnimatedItem>
          </AnimatedSection>

          {/* Right column: Map */}
          <AnimatedSection>
            <AnimatedItem>
              <div ref={mapRef} className="w-full h-[300px] sm:h-[400px] lg:h-[500px] bg-muted">
                {cookieConsent && mapLoaded ? (
                  <iframe
                    title="Selekos Gouskou & Co Law Offices location on Google Maps"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3145.2!2d23.7358!3d37.9795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1bd3ce79b1a0d%3A0x2c9e5e0f1a3b5c7d!2sSkoufa%205%2C%20Athina%20106%2073%2C%20Greece!5e0!3m2!1sen!2sgr!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted p-8 text-center">
                    <div>
                      <p className="font-body text-sm text-muted-foreground mb-2">
                        Ο χάρτης Google Maps απαιτεί αποδοχή cookies.
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        Αποδεχτείτε τα cookies για να δείτε τον χάρτη.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </AnimatedItem>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
