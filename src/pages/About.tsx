import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Eye, Award, Users, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 animate-fade-in">About Smile Foundation</h1>
          <p className="text-xl text-white/95 max-w-3xl mx-auto">
            Building a better tomorrow through compassion, dedication, and sustainable community development
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To empower underprivileged communities by providing access to quality education, 
                  healthcare, and sustainable livelihood opportunities. We believe in creating lasting 
                  change through comprehensive programs that address root causes of poverty and inequality.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A world where every individual has the opportunity to reach their full potential, 
                  regardless of their background. We envision communities that are self-sufficient, 
                  healthy, educated, and empowered to create positive change for future generations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Compassion</h3>
                <p className="text-muted-foreground text-sm">
                  We approach every community with empathy, understanding their unique needs and challenges
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Integrity</h3>
                <p className="text-muted-foreground text-sm">
                  Transparency and accountability guide all our actions and decisions
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3">Collaboration</h3>
                <p className="text-muted-foreground text-sm">
                  We work together with communities, partners, and volunteers to maximize impact
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Impact in Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">50,000+</div>
              <p className="text-muted-foreground">Children Educated</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-secondary mb-2">200+</div>
              <p className="text-muted-foreground">Communities Served</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-2">1,500+</div>
              <p className="text-muted-foreground">Healthcare Visits</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">15</div>
              <p className="text-muted-foreground">Years of Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8">Our Story</h2>
            <Card className="p-8">
              <CardContent className="pt-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Smile Foundation was born from a simple yet powerful belief: every person deserves 
                  the opportunity to live a life of dignity and purpose. Founded in 2008 by a group 
                  of dedicated social workers and educators, we started with just one small school in 
                  a rural village.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Over the years, we've grown from that single initiative into a comprehensive 
                  organization serving communities across multiple countries. Our programs now span 
                  education, healthcare, clean water access, and women's empowerment.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we're proud to work alongside thousands of volunteers, donors, and community 
                  leaders who share our vision of a better world. Together, we're not just changing 
                  lives—we're transforming entire communities and creating a ripple effect of positive 
                  change that will last for generations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center p-6 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">JS</span>
                </div>
                <h3 className="text-xl font-bold mb-1">Jane Smith</h3>
                <p className="text-sm text-muted-foreground mb-2">Founder & CEO</p>
                <p className="text-sm text-muted-foreground">
                  15+ years in international development
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">RP</span>
                </div>
                <h3 className="text-xl font-bold mb-1">Raj Patel</h3>
                <p className="text-sm text-muted-foreground mb-2">Director of Programs</p>
                <p className="text-sm text-muted-foreground">
                  Expert in community development
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-card transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">AC</span>
                </div>
                <h3 className="text-xl font-bold mb-1">Anna Chen</h3>
                <p className="text-sm text-muted-foreground mb-2">Head of Operations</p>
                <p className="text-sm text-muted-foreground">
                  Specialist in NGO management
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
