import ProjectCard from "@/components/ProjectCard";
import educationImage from "@/assets/project-education.jpg";
import waterImage from "@/assets/project-water.jpg";
import healthImage from "@/assets/project-health.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Education for All",
      description: "Providing quality education to underprivileged children through schools, scholarships, and learning materials. We've built 50+ schools and supported over 20,000 students in their educational journey.",
      image: educationImage,
    },
    {
      title: "Clean Water Initiative",
      description: "Building wells and water purification systems in rural communities to ensure access to clean, safe drinking water. Over 150 water systems installed, serving 100,000+ people daily.",
      image: waterImage,
    },
    {
      title: "Healthcare Access Program",
      description: "Mobile health clinics and medical camps bringing essential healthcare services to remote areas. Conducted 1,500+ medical camps and provided free treatment to thousands of patients.",
      image: healthImage,
    },
    {
      title: "Women's Empowerment",
      description: "Skill development and microfinance programs empowering women to become financially independent. Trained 5,000+ women in various vocational skills and supported 200+ small businesses.",
      image: educationImage,
    },
    {
      title: "Nutrition & Food Security",
      description: "Community kitchens and nutrition programs ensuring no child goes to bed hungry. Serving 10,000+ nutritious meals daily to children and families in need.",
      image: waterImage,
    },
    {
      title: "Environmental Conservation",
      description: "Tree plantation drives and sustainability workshops promoting environmental awareness. Planted 100,000+ trees and conducted awareness programs in 50+ communities.",
      image: healthImage,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 animate-fade-in">Our Projects</h1>
          <p className="text-xl text-white/95 max-w-3xl mx-auto">
            Discover the initiatives transforming lives and building stronger communities
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  image={project.image}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Project Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">250+</div>
              <p className="text-muted-foreground text-sm">Active Projects</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">30</div>
              <p className="text-muted-foreground text-sm">Countries</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">500K+</div>
              <p className="text-muted-foreground text-sm">Lives Impacted</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1,000+</div>
              <p className="text-muted-foreground text-sm">Volunteers</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
