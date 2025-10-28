import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "./ui/use-toast";

const distributionLocations = [
  { state: "Punjab", districts: 12, dealers: 45 },
  { state: "Haryana", districts: 8, dealers: 32 },
  { state: "Uttar Pradesh", districts: 15, dealers: 58 },
  { state: "Rajasthan", districts: 10, dealers: 38 },
  { state: "Madhya Pradesh", districts: 7, dealers: 25 },
];

export default function Distribution() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Inquiry Submitted!",
      description: "We'll contact you within 24 hours to discuss partnership opportunities.",
    });
    setFormData({ name: "", email: "", phone: "", location: "", message: "" });
  };

  return (
    <section id="distribution" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge className="mb-4">Distribution Network</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Expanding Reach Across India
          </h2>
          <p className="text-lg text-muted-foreground">
            Join our growing network of distributors and bring premium animal nutrition to farmers in your region
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Map Visualization */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Our Presence</CardTitle>
                <CardDescription>Currently serving 5 states with 200+ dealers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {distributionLocations.map((location, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                          <div className="font-semibold">{location.state}</div>
                          <div className="text-sm text-muted-foreground">
                            {location.districts} Districts
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{location.dealers}</div>
                        <div className="text-xs text-muted-foreground">Dealers</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle>Distributor Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span className="text-sm">Exclusive territory rights</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span className="text-sm">Marketing and promotional support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span className="text-sm">Competitive margins and incentives</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span className="text-sm">Technical training and support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span className="text-sm">Timely delivery and logistics support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Inquiry Form */}
          <Card>
            <CardHeader>
              <CardTitle>Become a Distributor</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you soon</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Input
                    placeholder="City/District *"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Tell us about your business and experience"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Submit Inquiry
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>distributor@ramapashuaahar.com</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
