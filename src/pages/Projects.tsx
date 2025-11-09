import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import projectsHero from "@/assets/projects-hero.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";

const Projects = () => {
  const { t } = useLanguage();

  const projects = [
    {
      title: t("luxuryVilla"),
      location: t("ammanJordan"),
      type: t("residential"),
      services: [t("waterproofing"), t("thermalInsulation")],
      description: t("luxuryVillaDesc"),
      image: project1,
    },
    {
      title: t("commercialCenter"),
      location: t("ammanJordan"),
      type: t("commercial"),
      services: [t("floorMaintenance"), t("roofTankInsulation")],
      description: t("commercialCenterDesc"),
      image: project2,
    },
    {
      title: t("industrialFacility"),
      location: t("sahabJordan"),
      type: t("industrial"),
      services: [t("thermalInsulation"), t("floorMaintenance")],
      description: t("industrialFacilityDesc"),
      image: project3,
    },
    {
      title: t("residentialComplex"),
      location: t("ammanJordan"),
      type: t("residential"),
      services: [t("waterproofing"), t("roofTankInsulation")],
      description: t("residentialComplexDesc"),
      image: project4,
    },
    {
      title: t("officeBuilding"),
      location: t("ammanJordan"),
      type: t("commercial"),
      services: [t("floorMaintenance"), t("thermalInsulation")],
      description: t("officeBuildingDesc"),
      image: project5,
    },
    {
      title: t("privateVilla"),
      location: t("ammanJordan"),
      type: t("residential"),
      services: [t("waterproofing"), t("floorMaintenance")],
      description: t("privateVillaDesc"),
      image: project6,
    },
  ];

  return (
    <div>
      {/* Header with Hero Image */}
      <section className="relative h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={projectsHero}
            alt="Our insulation projects portfolio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">{t("ourProjects")}</h1>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            {t("ourProjectsDesc")}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} - professional insulation project in Jordan`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4">
                    <Badge className="bg-primary text-primary-foreground">{project.type}</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">📍 {project.location}</p>
                  <p className="text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">{t("completedProjects")}</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">15+</div>
              <p className="text-muted-foreground">{t("yearsExperience")}</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">{t("clientSatisfaction")}</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">{t("expertTeamMembers")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t("startProjectToday")}</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t("startProjectTodayDesc")}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://wa.me/962782633162" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                {t("getFreeConsultation")}
              </Button>
            </a>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                {t("contactUs")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
