import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import bookingHero from "@/assets/booking-hero.jpg";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarIcon, Clock, MapPin, FileText, CheckCircle2, Sparkles } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  phoneNumber: z.string().trim().min(10, "Phone number must be at least 10 digits").max(20),
  email: z.string().trim().email("Invalid email address").max(255),
  service: z.string().min(1, "Please select a service"),
  propertyType: z.string().min(1, "Please select property type"),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string().min(1, "Please select a time"),
  address: z.string().trim().min(5, "Address must be at least 5 characters").max(200),
  notes: z.string().trim().max(500).optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const Booking = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const isRTL = language === "ar";

  const [formData, setFormData] = useState<Partial<BookingFormData>>({
    fullName: "",
    phoneNumber: "",
    email: "",
    service: "",
    propertyType: "",
    time: "",
    address: "",
    notes: "",
  });

  const [date, setDate] = useState<Date>();
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});

  const services = [
    { value: "waterproofing", label: t("floorWaterproofing") },
    { value: "thermal", label: t("thermalInsulation") },
    { value: "maintenance", label: t("floorMaintenance") },
    { value: "roof-tank", label: t("roofTankInsulation") },
  ];

  const propertyTypes = [
    { value: "villa", label: t("villaProperty") },
    { value: "apartment", label: t("apartmentProperty") },
    { value: "commercial", label: t("commercialBuildingProperty") },
    { value: "industrial", label: t("industrialFacilityProperty") },
    { value: "other", label: t("otherProperty") },
  ];

  const timeSlots = [
    { value: "morning", label: t("morning") },
    { value: "afternoon", label: t("afternoon") },
    { value: "evening", label: t("evening") },
  ];

  const handleInputChange = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const dataToValidate = {
      ...formData,
      date,
    };

    try {
      const validatedData = bookingSchema.parse(dataToValidate);
      
      const serviceName = services.find((s) => s.value === validatedData.service)?.label;
      const propertyTypeName = propertyTypes.find((p) => p.value === validatedData.propertyType)?.label;
      const timeName = timeSlots.find((t) => t.value === validatedData.time)?.label;
      
      const message = language === "ar"
        ? `مرحباً، أود حجز موعد مجاني:\n\n` +
          `الاسم: ${validatedData.fullName}\n` +
          `الهاتف: ${validatedData.phoneNumber}\n` +
          `البريد الإلكتروني: ${validatedData.email}\n` +
          `الخدمة: ${serviceName}\n` +
          `نوع العقار: ${propertyTypeName}\n` +
          `التاريخ المفضل: ${format(validatedData.date, "PPP")}\n` +
          `الوقت المفضل: ${timeName}\n` +
          `العنوان: ${validatedData.address}\n` +
          (validatedData.notes ? `ملاحظات: ${validatedData.notes}` : "")
        : `Hello, I would like to book a free appointment:\n\n` +
          `Name: ${validatedData.fullName}\n` +
          `Phone: ${validatedData.phoneNumber}\n` +
          `Email: ${validatedData.email}\n` +
          `Service: ${serviceName}\n` +
          `Property Type: ${propertyTypeName}\n` +
          `Preferred Date: ${format(validatedData.date, "PPP")}\n` +
          `Preferred Time: ${timeName}\n` +
          `Address: ${validatedData.address}\n` +
          (validatedData.notes ? `Notes: ${validatedData.notes}` : "");

      const whatsappUrl = `https://wa.me/962782633162?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");

      toast({
        title: language === "ar" ? "جاري فتح واتساب" : "Opening WhatsApp",
        description: language === "ar" ? "سيتم تأكيد موعدك قريباً" : "Your appointment will be confirmed shortly",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof BookingFormData, string>> = {};
        error.errors.forEach((err) => {
          const field = err.path[0] as keyof BookingFormData;
          newErrors[field] = err.message;
        });
        setErrors(newErrors);
        
        toast({
          title: language === "ar" ? "خطأ في النموذج" : "Form Error",
          description: language === "ar" ? "الرجاء ملء جميع الحقول المطلوبة" : "Please fill all required fields correctly",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Hero Section with Image */}
      <section className="relative h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={bookingHero}
            alt="Book your free consultation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-white px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">{t("freeConsultation")}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            {t("bookAppointment")}
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            {t("bookingPageDesc")}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">{t("appointmentDetails")}</CardTitle>
                  <CardDescription>{t("formWillOpenWhatsApp")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Info */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">{t("fullName")} *</Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange("fullName", e.target.value)}
                          placeholder={t("yourName")}
                          className={errors.fullName ? "border-destructive" : ""}
                        />
                        {errors.fullName && (
                          <p className="text-sm text-destructive">{errors.fullName}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phoneNumber">{t("phoneNumber")} *</Label>
                        <Input
                          id="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                          placeholder={t("phonePlaceholder")}
                          className={errors.phoneNumber ? "border-destructive" : ""}
                        />
                        {errors.phoneNumber && (
                          <p className="text-sm text-destructive">{errors.phoneNumber}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">{t("emailAddress")} *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder={t("emailPlaceholder")}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email}</p>
                      )}
                    </div>

                    {/* Service Selection */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("selectService")} *</Label>
                        <Select
                          value={formData.service}
                          onValueChange={(value) => handleInputChange("service", value)}
                        >
                          <SelectTrigger className={errors.service ? "border-destructive" : ""}>
                            <SelectValue placeholder={t("selectServicePlaceholder")} />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service.value} value={service.value}>
                                {service.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.service && (
                          <p className="text-sm text-destructive">{errors.service}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label>{t("propertyTypeBooking")} *</Label>
                        <Select
                          value={formData.propertyType}
                          onValueChange={(value) => handleInputChange("propertyType", value)}
                        >
                          <SelectTrigger className={errors.propertyType ? "border-destructive" : ""}>
                            <SelectValue placeholder={t("selectPropertyTypeBooking")} />
                          </SelectTrigger>
                          <SelectContent>
                            {propertyTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.propertyType && (
                          <p className="text-sm text-destructive">{errors.propertyType}</p>
                        )}
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("preferredDate")} *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground",
                                errors.date && "border-destructive"
                              )}
                            >
                              <CalendarIcon className={`${isRTL ? "ml-2" : "mr-2"} h-4 w-4`} />
                              {date ? format(date, "PPP") : <span>{t("selectDate")}</span>}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={(newDate) => {
                                setDate(newDate);
                                if (errors.date) {
                                  setErrors((prev) => ({ ...prev, date: undefined }));
                                }
                              }}
                              disabled={(date) => date < new Date()}
                              initialFocus
                              className="pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                        {errors.date && (
                          <p className="text-sm text-destructive">{errors.date}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label>{t("preferredTime")} *</Label>
                        <Select
                          value={formData.time}
                          onValueChange={(value) => handleInputChange("time", value)}
                        >
                          <SelectTrigger className={errors.time ? "border-destructive" : ""}>
                            <SelectValue placeholder={t("selectTime")} />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot.value} value={slot.value}>
                                {slot.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.time && (
                          <p className="text-sm text-destructive">{errors.time}</p>
                        )}
                      </div>
                    </div>

                    {/* Address */}
                    <div className="space-y-2">
                      <Label htmlFor="address">{t("addressLocation")} *</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        placeholder={t("addressLocationPlaceholder")}
                        className={errors.address ? "border-destructive" : ""}
                      />
                      {errors.address && (
                        <p className="text-sm text-destructive">{errors.address}</p>
                      )}
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <Label htmlFor="notes">{t("additionalNotesBooking")}</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => handleInputChange("notes", e.target.value)}
                        placeholder={t("notesBookingPlaceholder")}
                        rows={4}
                        maxLength={500}
                      />
                      <p className="text-xs text-muted-foreground">
                        {formData.notes?.length || 0}/500 {t("characters")}
                      </p>
                    </div>

                    {/* Submit Button */}
                    <Button type="submit" size="lg" className="w-full">
                      {t("confirmBooking")}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Why Book With Us */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>{t("whyBookWithUs")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t("freeNoObligation")}</h4>
                      <p className="text-sm text-muted-foreground">{t("freeNoObligationDesc")}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t("expertAssessment")}</h4>
                      <p className="text-sm text-muted-foreground">{t("expertAssessmentDesc")}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t("customSolutions")}</h4>
                      <p className="text-sm text-muted-foreground">{t("customSolutionsDesc")}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{t("quickResponse")}</h4>
                      <p className="text-sm text-muted-foreground">{t("quickResponseDesc")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="shadow-lg bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle>{t("contactUs")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5" />
                    <span className="text-sm">{t("available7Days")}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5" />
                    <span className="text-sm">{t("servingAllRegions")}</span>
                  </div>
                  <a
                    href="https://wa.me/962775270064"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button variant="secondary" size="lg" className="w-full mt-4">
                      {t("chatWhatsApp")}
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
