import { Award, Factory, Users, TrendingUp } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-amber-50 to-green-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Content */}
          <div className="space-y-6">
            <Badge>About Us</Badge>
            <h2 className="text-4xl md:text-5xl font-bold">
              25+ Years of Excellence in Animal Nutrition
            </h2>
            <p className="text-lg text-muted-foreground">
              Rama Pashu Aahar has been at the forefront of animal nutrition since 1998. 
              We combine traditional wisdom with modern science to create feed solutions 
              that truly make a difference in the lives of farmers and their livestock.
            </p>
            <p className="text-lg text-muted-foreground">
              Our commitment to quality, sustainability, and farmer success has made us 
              a trusted partner for thousands of farmers across the region.
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <div className="text-sm text-muted-foreground">Tons Daily Capacity</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">ISO</div>
                  <div className="text-sm text-muted-foreground">Certified Facility</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80"
                alt="Manufacturing facility"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Manufacturing Section */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="mb-4">Manufacturing Excellence</Badge>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              State-of-the-Art Production Facility
            </h3>
            <p className="text-lg text-muted-foreground">
              Our modern manufacturing plant ensures consistent quality and safety in every batch
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Factory className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-bold text-lg">Modern Equipment</h4>
                <p className="text-sm text-muted-foreground">
                  Latest technology for precise formulation and mixing
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-bold text-lg">Quality Control</h4>
                <p className="text-sm text-muted-foreground">
                  Rigorous testing at every stage of production
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-bold text-lg">Expert Team</h4>
                <p className="text-sm text-muted-foreground">
                  Experienced nutritionists and veterinarians
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-bold text-lg">R&D Focus</h4>
                <p className="text-sm text-muted-foreground">
                  Continuous innovation in feed formulations
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h4 className="text-2xl font-bold mb-6 text-center">Our Certifications</h4>
            <div className="flex flex-wrap justify-center gap-8 items-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <div className="font-semibold">ISO 9001:2015</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <div className="font-semibold">FSSAI Certified</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <div className="font-semibold">GMP Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
