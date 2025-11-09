import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Droplets, Thermometer, Wrench, CheckCircle, Phone, Quote, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { TypewriterText } from "@/components/TypewriterText";
import waterproofingImg from "@/assets/service-waterproofing.jpg";
import thermalImg from "@/assets/service-thermal.jpg";
import maintenanceImg from "@/assets/service-maintenance.jpg";
import roofTankImg from "@/assets/service-roof-tank.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import heroImage from "@/assets/hero-insulation.jpg";

const Home = () => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Professional insulation and floor maintenance services in Jordan"
            className="w-full h-full object-cover animate-[scale-in_1.5s_ease-out]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-secondary/50" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight min-h-[120px] md:min-h-[180px]">
              <TypewriterText text={t("heroTitle")} delay={50} />
            </h1>
            <p className="text-xl text-white/90 mb-8 animate-fade-in-up" style={{ animationDelay: "2s" }}>
              {t("heroDescription")}
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "2.5s" }}>
              <a href="https://wa.me/962782633162" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 text-lg px-8 shadow-lg hover:shadow-xl">
                  <Phone className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
                  {t("freeConsultation")}
                </Button>
              </a>
              <Link to="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 bg-white/10 border-white text-white hover:bg-white hover:text-secondary hover:scale-105 transition-all duration-300"
                >
                  {t("ourServices")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(24_95%_53%_/_0.05),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 shadow-lg hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-primary group backdrop-blur-sm bg-card/80 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <Shield className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{t("professionalQuality")}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("professionalQualityDesc")}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 shadow-lg hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-primary group backdrop-blur-sm bg-card/80 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <CheckCircle className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{t("trustedExpertsTitle")}</h3>
                  <p className="text-muted-foreground leading-relaxed">{t("trustedExpertsDesc")}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 shadow-lg hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-primary group backdrop-blur-sm bg-card/80 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <CardContent className="p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                    <Phone className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{t("freeEvaluation")}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("freeEvaluationDesc")}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("specializedServices")}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("specializedServicesDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card 
              className="group hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-primary overflow-hidden backdrop-blur-sm bg-card/50 animate-fade-in-up"
              style={{ animationDelay: '0s' }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={waterproofingImg}
                  alt={t("floorWaterproofing")}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 transform group-hover:scale-110 transition-transform duration-300">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-[0_10px_40px_-10px_hsl(24_95%_53%_/_0.6)]">
                    <Droplets className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <CardContent className="p-6 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{t("floorWaterproofing")}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("floorWaterproofingDesc")}
                </p>
              </CardContent>
            </Card>

            <Card 
              className="group hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-primary overflow-hidden backdrop-blur-sm bg-card/50 animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={thermalImg}
                  alt={t("thermalInsulation")}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 transform group-hover:scale-110 transition-transform duration-300">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-[0_10px_40px_-10px_hsl(24_95%_53%_/_0.6)]">
                    <Thermometer className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <CardContent className="p-6 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{t("thermalInsulation")}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t("thermalInsulationDesc")}
                </p>
              </CardContent>
            </Card>

            <Card 
              className="group hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-primary overflow-hidden backdrop-blur-sm bg-card/50 animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={maintenanceImg}
                  alt={t("floorMaintenance")}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 transform group-hover:scale-110 transition-transform duration-300">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-[0_10px_40px_-10px_hsl(24_95%_53%_/_0.6)]">
                    <Wrench className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <CardContent className="p-6 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{t("floorMaintenance")}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t("floorMaintenanceDesc")}</p>
              </CardContent>
            </Card>

            <Card 
              className="group hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-primary overflow-hidden backdrop-blur-sm bg-card/50 animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={roofTankImg}
                  alt={t("roofTankInsulation")}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 transform group-hover:scale-110 transition-transform duration-300">
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-[0_10px_40px_-10px_hsl(24_95%_53%_/_0.6)]">
                    <Shield className="w-7 h-7 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <CardContent className="p-6 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{t("roofTankInsulation")}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t("roofTankInsulationDesc")}</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-10">
            <Link to="/services">
              <Button size="lg" className="bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                {t("viewAllServices")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-muted/50 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,hsl(24_95%_53%_/_0.05),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("ourTeam")}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("ourTeamDesc")}
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                <CarouselItem className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="border-2 hover:border-primary transition-all duration-500 group hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.3)] backdrop-blur-sm bg-card/80">
                    <CardContent className="p-8 text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10">
                        <div className="w-28 h-28 bg-gradient-to-br from-primary via-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_10px_40px_-10px_hsl(24_95%_53%_/_0.5)] group-hover:scale-110 transition-transform duration-500 border-4 border-background">
                          <span className="text-4xl font-bold text-white">ط</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">م. طه الخطيب</h3>
                        <p className="text-primary font-semibold mb-4 text-sm">{t("teamMemberRole1")}</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          خبرة واسعة في مجال العزل والصيانة مع التزام بأعلى معايير الجودة
                        </p>
                        <div className="flex justify-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-accent text-accent transition-all duration-300 hover:scale-125" />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>

                <CarouselItem className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="border-2 hover:border-primary transition-all duration-500 group hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.3)] backdrop-blur-sm bg-card/80">
                    <CardContent className="p-8 text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10">
                        <div className="w-28 h-28 bg-gradient-to-br from-primary via-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_10px_40px_-10px_hsl(24_95%_53%_/_0.5)] group-hover:scale-110 transition-transform duration-500 border-4 border-background">
                          <span className="text-4xl font-bold text-white">م</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">موفق أبو السمن</h3>
                        <p className="text-primary font-semibold mb-4 text-sm">{t("teamMemberRole2")}</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          إدارة احترافية للمشاريع وضمان تنفيذ الأعمال في الوقت المحدد
                        </p>
                        <div className="flex justify-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-accent text-accent transition-all duration-300 hover:scale-125" />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>

                <CarouselItem className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="border-2 hover:border-primary transition-all duration-500 group hover:-translate-y-2 hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.3)] backdrop-blur-sm bg-card/80">
                    <CardContent className="p-8 text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10">
                        <div className="w-28 h-28 bg-gradient-to-br from-primary via-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_10px_40px_-10px_hsl(24_95%_53%_/_0.5)] group-hover:scale-110 transition-transform duration-500 border-4 border-background">
                          <span className="text-4xl font-bold text-white">ف</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">فادي الكردي</h3>
                        <p className="text-primary font-semibold mb-4 text-sm">{t("teamMemberRole3")}</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          قيادة استراتيجية ورؤية شاملة لتطوير الشركة وخدماتها
                        </p>
                        <div className="flex justify-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-accent text-accent transition-all duration-300 hover:scale-125" />
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="rtl:left-auto rtl:right-0 hover:bg-primary hover:text-primary-foreground transition-colors" />
              <CarouselNext className="rtl:right-auto rtl:left-0 hover:bg-primary hover:text-primary-foreground transition-colors" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("clientTestimonials")}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("clientTestimonialsDesc")}
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                <CarouselItem className="pl-2 md:pl-4 md:basis-1/2">
                  <Card className="border-2 hover:border-primary transition-all duration-500 h-full group hover:-translate-y-1 hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] backdrop-blur-sm bg-card/80">
                    <CardContent className="p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                      <div className="relative z-10">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <Quote className="w-8 h-8 text-primary" />
                        </div>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          "{t("testimonialText1")}"
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                          <div>
                            <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{t("testimonialClient1")}</h4>
                            <div className="flex gap-1 mt-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-accent text-accent transition-all duration-300 hover:scale-125" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>

                <CarouselItem className="pl-2 md:pl-4 md:basis-1/2">
                  <Card className="border-2 hover:border-primary transition-all duration-500 h-full group hover:-translate-y-1 hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] backdrop-blur-sm bg-card/80">
                    <CardContent className="p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                      <div className="relative z-10">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <Quote className="w-8 h-8 text-primary" />
                        </div>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          "{t("testimonialText2")}"
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                          <div>
                            <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{t("testimonialClient2")}</h4>
                            <div className="flex gap-1 mt-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-accent text-accent transition-all duration-300 hover:scale-125" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>

                <CarouselItem className="pl-2 md:pl-4 md:basis-1/2">
                  <Card className="border-2 hover:border-primary transition-all duration-500 h-full group hover:-translate-y-1 hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] backdrop-blur-sm bg-card/80">
                    <CardContent className="p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                      <div className="relative z-10">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <Quote className="w-8 h-8 text-primary" />
                        </div>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          "{t("testimonialText3")}"
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                          <div>
                            <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{t("testimonialClient3")}</h4>
                            <div className="flex gap-1 mt-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-accent text-accent transition-all duration-300 hover:scale-125" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>

                <CarouselItem className="pl-2 md:pl-4 md:basis-1/2">
                  <Card className="border-2 hover:border-primary transition-all duration-500 h-full group hover:-translate-y-1 hover:shadow-[0_20px_60px_-10px_hsl(24_95%_53%_/_0.25)] backdrop-blur-sm bg-card/80">
                    <CardContent className="p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
                      <div className="relative z-10">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <Quote className="w-8 h-8 text-primary" />
                        </div>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          "{t("testimonialText4")}"
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                          <div>
                            <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{t("testimonialClient4")}</h4>
                            <div className="flex gap-1 mt-2">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-accent text-accent transition-all duration-300 hover:scale-125" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="rtl:left-auto rtl:right-0 hover:bg-primary hover:text-primary-foreground transition-colors" />
              <CarouselNext className="rtl:right-auto rtl:left-0 hover:bg-primary hover:text-primary-foreground transition-colors" />
            </Carousel>
          </div>
        </div>
      </section>

{/* CTA Section */}
<section className="py-20 bg-gradient-to-b from-muted/50 to-background relative overflow-hidden">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(24_95%_53%_/_0.1),transparent_70%)] pointer-events-none" />
  <div className="container mx-auto px-4 relative z-10">
    <div className="bg-gradient-to-br from-primary via-primary to-accent text-white rounded-3xl p-8 md:p-14 lg:p-16 text-center shadow-[0_20px_80px_-20px_hsl(24_95%_53%_/_0.5)] overflow-hidden group animate-scale-in">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(0_0%_100%_/_0.1),transparent_60%)] 
                      group-hover:bg-[radial-gradient(circle_at_30%_50%,hsl(0_0%_100%_/_0.15),transparent_60%)] 
                      transition-all duration-700 pointer-events-none" />
      <div className="relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 drop-shadow-md leading-snug">
          {t("readyToProtect")}
        </h2>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-95 leading-relaxed">
          {t("readyToProtectDesc")}
        </p>
        <div className="flex justify-center">
          <a
            href="https://wa.me/962782633162"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              variant="outline"
              className="bg-white text-primary font-bold hover:bg-white/95 border-none text-lg px-10 py-5 md:px-12 md:py-6 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2" />
              {t("contactUsWhatsApp")}
            </Button>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>


    </div>
  );
};

export default Home;
