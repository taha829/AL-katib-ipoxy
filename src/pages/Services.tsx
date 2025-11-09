import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Thermometer, Wrench, Shield, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import servicesHero from "@/assets/services-hero.jpg";
import waterproofingImg from "@/assets/service-waterproofing.jpg";
import thermalImg from "@/assets/service-thermal.jpg";
import maintenanceImg from "@/assets/service-maintenance.jpg";
import roofTankImg from "@/assets/service-roof-tank.jpg";

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Droplets,
      title: t("floorWaterproofingTitle"),
      description: t("floorWaterproofingFullDesc"),
      image: waterproofingImg,
      features: [
        t("advancedMembrane"),
        t("moistureBarrier"),
        t("leakDetection"),
        t("longLastingProtection"),
        t("suitableAllFloors"),
      ],
    },
    {
      icon: Thermometer,
      title: t("thermalInsulationTitle"),
      description: t("thermalInsulationFullDesc"),
      image: thermalImg,
      features: [
        t("energyCostReduction"),
        t("temperatureRegulation"),
        t("modernMaterials"),
        t("expertInstallation"),
        t("enhancedComfort"),
      ],
    },
    {
      icon: Wrench,
      title: t("floorMaintenanceRepair"),
      description: t("floorMaintenanceRepairDesc"),
      image: maintenanceImg,
      features: [
        t("crackRepair"),
        t("jointSealing"),
        t("surfaceRestoration"),
        t("preventiveMaintenance"),
        t("qualityWorkmanship"),
      ],
    },
    {
      icon: Shield,
      title: t("roofTankInsulationTitle"),
      description: t("roofTankInsulationFullDesc"),
      image: roofTankImg,
      features: [
        t("weatherproofCoating"),
        t("heatReflection"),
        t("waterTankProtection"),
        t("durabilityGuaranteed"),
        t("professionalApplication"),
      ],
    },
  ];

  return (
    <div>
      {/* Header with Hero Image */}
      <section className="relative h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={servicesHero}
            alt="Professional insulation services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">{t("specializedServicesTitle")}</h1>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            {t("specializedServicesPageDesc")}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-all hover:shadow-xl overflow-hidden">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                    />
                    <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                  </div>
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                      <p className="text-muted-foreground">{service.description}</p>
                    </div>

                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("whyChooseUs")}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("whyChooseUsDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t("premiumMaterials")}</h3>
              <p className="text-muted-foreground">{t("premiumMaterialsDesc")}</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t("skilledProfessionals")}</h3>
              <p className="text-muted-foreground">{t("skilledProfessionalsDesc")}</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{t("latestTechnology")}</h3>
              <p className="text-muted-foreground">{t("latestTechnologyDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-accent text-white border-none">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("readyToGetStarted")}</h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                {t("readyToGetStartedDesc")}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href="https://wa.me/962782633162" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90 border-none">
                    WhatsApp: +962 782633162
                  </Button>
                </a>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="bg-white/10 border-white hover:bg-white/20">
                    {t("contactForm")}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Services;
