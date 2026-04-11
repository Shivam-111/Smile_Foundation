import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Globe, Target, Quote } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import educationImage from "@/assets/project-education.jpg";
import waterImage from "@/assets/project-water.jpg";
import healthImage from "@/assets/project-health.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Bringing Smiles to Lives
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-2xl mx-auto">
            Empowering communities through education, healthcare, and sustainable development
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-lg px-8">
              <Link to="/donate">Donate Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg px-8">
              <Link to="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4 text-foreground">About Smile Foundation</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              We are dedicated to transforming lives and building sustainable communities through 
              impactful programs in education, healthcare, and community development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Our Mission</h3>
                <p className="text-muted-foreground text-sm">
                  Creating positive change through compassionate action and sustainable solutions
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Community Focus</h3>
                <p className="text-muted-foreground text-sm">
                  Working directly with communities to identify needs and create lasting impact
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-2">Global Reach</h3>
                <p className="text-muted-foreground text-sm">
                  Serving communities across multiple countries with tailored programs
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Measurable Impact</h3>
                <p className="text-muted-foreground text-sm">
                  Track progress and outcomes to ensure every contribution makes a difference
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Our Impact Projects</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Explore the programs making a real difference in communities worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-card transition-all duration-300 hover:-translate-y-1 group">
              <div className="overflow-hidden h-48">
                <img
                  src={educationImage}
                  alt="Education for All"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  Education for All
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Providing quality education and learning resources to underprivileged children
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-card transition-all duration-300 hover:-translate-y-1 group">
              <div className="overflow-hidden h-48">
                <img
                  src={waterImage}
                  alt="Clean Water Initiative"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  Clean Water Initiative
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Building wells and water systems to provide clean drinking water to rural communities
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-card transition-all duration-300 hover:-translate-y-1 group">
              <div className="overflow-hidden h-48">
                <img
                  src={healthImage}
                  alt="Healthcare Access"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  Healthcare Access
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Delivering essential medical services and health education to underserved areas
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Voices of Change</h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Hear from the people whose lives have been transformed by your support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-muted-foreground mb-4 italic">
                  "Thanks to Smile Foundation, my children now have access to quality education. 
                  Their future looks brighter than ever."
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-bold">Maria Santos</p>
                  <p className="text-sm text-muted-foreground">Parent, Philippines</p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-secondary mb-4" />
                <p className="text-muted-foreground mb-4 italic">
                  "The clean water project has changed our village completely. We no longer have to 
                  walk hours for water. It's a miracle."
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-bold">Kofi Mensah</p>
                  <p className="text-sm text-muted-foreground">Village Elder, Ghana</p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-accent mb-4" />
                <p className="text-muted-foreground mb-4 italic">
                  "The mobile health clinic saved my daughter's life. We are forever grateful 
                  for this amazing organization."
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-bold">Priya Sharma</p>
                  <p className="text-sm text-muted-foreground">Mother, India</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Join Us in Making a Difference
          </h2>
          <p className="text-xl text-white/95 mb-8 max-w-2xl mx-auto">
            Every contribution, big or small, helps us bring hope and change lives
          </p>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8">
            <Link to="/donate">Start Your Impact Today</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
