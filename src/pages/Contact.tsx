import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { z } from "zod";
import contactHero from "@/assets/contact-hero.jpg";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(1, "Phone number is required").max(20, "Phone must be less than 20 characters"),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message must be less than 1000 characters"),
});

const Contact = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const validatedData = contactSchema.parse(formData);

      const whatsappMessage = 
        language === "en"
          ? `New Contact Form Submission:\n\nName: ${validatedData.name}\nEmail: ${validatedData.email}\nPhone: ${validatedData.phone}\nMessage: ${validatedData.message}`
          : `طلب تواصل جديد:\n\nالاسم: ${validatedData.name}\nالبريد: ${validatedData.email}\nالهاتف: ${validatedData.phone}\nالرسالة: ${validatedData.message}`;
      
      const whatsappUrl = `https://wa.me/962782633162?text=${encodeURIComponent(whatsappMessage)}`;
      
      window.open(whatsappUrl, "_blank");

      toast({
        title: language === "en" ? "Success!" : "نجح!",
        description: language === "en" ? "Opening WhatsApp to send your message..." : "جاري فتح واتساب لإرسال رسالتك...",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: language === "en" ? "Validation Error" : "خطأ في التحقق",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: language === "en" ? "Error" : "خطأ",
          description: language === "en" ? "Something went wrong. Please try again." : "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      {/* Header with Hero Image */}
      <section className="relative h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={contactHero}
            alt="Contact our insulation experts"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">{t("contactUsTitle")}</h1>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            {t("contactPageDesc")}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">{t("getInTouch")}</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  {t("getInTouchDesc")}
                </p>
              </div>

              <div className="space-y-6">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">{t("phoneWhatsApp")}</h3>
                      <a
                        href="tel:+962775270064"
                        className="text-primary hover:underline block"
                        aria-label="Call +962 775270064"
                      >
                        +962 775270064
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">{t("available7Days")}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">{t("email")}</h3>
                      <a
                        href="mailto:info@almotakamela.com"
                        className="text-primary hover:underline block"
                        aria-label="Email info@almotakamela.com"
                      >
                        info@almotakamela.com
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">{t("respondWithin24")}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">{t("location")}</h3>
                      <p className="text-muted-foreground">{t("jordan")}</p>
                      <p className="text-sm text-muted-foreground mt-1">{t("servingAllRegions")}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-primary text-primary-foreground border-none">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <MessageCircle className="w-12 h-12" />
                    <div>
                      <h3 className="font-bold text-lg mb-1">{t("quickResponseWhatsApp")}</h3>
                      <p className="text-sm opacity-90 mb-3">{t("instantAnswers")}</p>
                      <a href="https://wa.me/962775270064" target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="bg-white text-primary hover:bg-white/90 border-none">
                          {t("chatWhatsApp")}
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{t("sendUsMessage")}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">{t("fullName")} *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t("yourName")}
                      required
                      maxLength={100}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">{t("emailAddress")} *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t("emailPlaceholder")}
                      required
                      maxLength={255}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">{t("phoneNumber")} *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t("phonePlaceholder")}
                      required
                      maxLength={20}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">{t("yourMessage")} *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t("messagePlaceholder")}
                      required
                      maxLength={1000}
                      rows={6}
                      className="mt-2"
                    />
                    <p className="text-xs text-muted-foreground mt-1">{formData.message.length}/1000 {t("characters")}</p>
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                    {isSubmitting ? t("sending") : t("sendMessageWhatsApp")}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    {t("formWillOpenWhatsApp")}
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map or Additional CTA */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">{t("freeOnSiteConsultation")}</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t("freeOnSiteDesc")}
          </p>
          <a href="https://wa.me/962775270064" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              {t("scheduleFreeInspection")}
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
