import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Target, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import aboutImage from "@/assets/about-team.jpg";

const About = () => {
  const { t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="bg-secondary text-secondary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t("aboutAlMotakamela")}</h1>
          <p className="text-xl max-w-3xl mx-auto text-muted-foreground">
            {t("aboutPageDesc")}
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("whoWeAre")}</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>{t("whoWeAreDesc1")}</p>
                <p>{t("whoWeAreDesc2")}</p>
                <p>{t("whoWeAreDesc3")}</p>
              </div>
            </div>
            <div className="relative">
              <img
                src={aboutImage}
                alt="Professional insulation team at work in Jordan"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 bg-primary text-primary-foreground p-8 rounded-xl shadow-xl">
                <div className="text-4xl font-bold">15+</div>
                <div className="text-sm">{t("yearsOfExcellence")}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("coreValues")}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("coreValuesDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-none shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("qualityFirst")}</h3>
                <p className="text-muted-foreground">{t("qualityFirstDesc")}</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("precision")}</h3>
                <p className="text-muted-foreground">{t("precisionDesc")}</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("excellence")}</h3>
                <p className="text-muted-foreground">{t("excellenceDesc")}</p>
              </CardContent>
            </Card>

            <Card className="text-center border-none shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{t("customerFocus")}</h3>
                <p className="text-muted-foreground">{t("customerFocusDesc")}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{t("whyClientsChoose")}</h2>

            <div className="space-y-6">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{t("provenExpertise")}</h3>
                  <p className="text-muted-foreground">{t("provenExpertiseDesc")}</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{t("premiumMaterialsTitle")}</h3>
                  <p className="text-muted-foreground">{t("premiumMaterialsDesc2")}</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{t("advancedTechniques")}</h3>
                  <p className="text-muted-foreground">{t("advancedTechniquesDesc")}</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{t("comprehensiveService")}</h3>
                  <p className="text-muted-foreground">{t("comprehensiveServiceDesc")}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("readyToWorkTogether")}</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            {t("readyToWorkTogetherDesc")}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://wa.me/962782633162" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90 border-none">
                {t("whatsAppUs")}
              </Button>
            </a>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="bg-white/10 border-white hover:bg-white/20">
                {t("sendMessage")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
