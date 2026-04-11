import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, Shield, Award } from "lucide-react";
import { toast } from "sonner";

const Donate = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    customAmount: "",
    paymentMethod: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || (!formData.amount && !formData.customAmount) || !formData.paymentMethod) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Thank you for your generous donation! We'll send you a confirmation email shortly.");
    setFormData({
      name: "",
      email: "",
      amount: "",
      customAmount: "",
      paymentMethod: "",
    });
  };

  const handleAmountChange = (value: string) => {
    setFormData({ ...formData, amount: value, customAmount: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 animate-fade-in">Make a Difference Today</h1>
          <p className="text-xl text-white/95 max-w-3xl mx-auto">
            Your contribution helps us continue our mission of empowering communities and changing lives
          </p>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2">Direct Impact</h3>
                <p className="text-sm text-muted-foreground">
                  100% of your donation goes directly to our programs
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-bold mb-2">Secure & Trusted</h3>
                <p className="text-sm text-muted-foreground">
                  Your donation is secure and tax-deductible
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Transparent</h3>
                <p className="text-sm text-muted-foreground">
                  Regular updates on how your contribution is used
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="pb-20 bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto shadow-card">
            <CardHeader>
              <CardTitle className="text-3xl">Donation Form</CardTitle>
              <CardDescription>
                Every contribution makes a meaningful difference in someone's life
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                {/* Donation Amount */}
                <div className="space-y-2">
                  <Label>Donation Amount *</Label>
                  <RadioGroup value={formData.amount} onValueChange={handleAmountChange}>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted cursor-pointer">
                        <RadioGroupItem value="25" id="amount-25" />
                        <Label htmlFor="amount-25" className="cursor-pointer flex-1">$25</Label>
                      </div>
                      <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted cursor-pointer">
                        <RadioGroupItem value="50" id="amount-50" />
                        <Label htmlFor="amount-50" className="cursor-pointer flex-1">$50</Label>
                      </div>
                      <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted cursor-pointer">
                        <RadioGroupItem value="100" id="amount-100" />
                        <Label htmlFor="amount-100" className="cursor-pointer flex-1">$100</Label>
                      </div>
                      <div className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted cursor-pointer">
                        <RadioGroupItem value="250" id="amount-250" />
                        <Label htmlFor="amount-250" className="cursor-pointer flex-1">$250</Label>
                      </div>
                    </div>
                  </RadioGroup>

                  <div className="space-y-2 mt-3">
                    <Label htmlFor="custom-amount">Or enter a custom amount</Label>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter amount in USD"
                      min="1"
                      value={formData.customAmount}
                      onChange={(e) => setFormData({ ...formData, customAmount: e.target.value, amount: "" })}
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-2">
                  <Label htmlFor="payment-method">Payment Method *</Label>
                  <Select value={formData.paymentMethod} onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}>
                    <SelectTrigger id="payment-method">
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="credit-card">Credit Card</SelectItem>
                      <SelectItem value="debit-card">Debit Card</SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                      <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Submit Button */}
                <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90" size="lg">
                  Donate Now
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By donating, you agree to our terms and conditions. Your donation is tax-deductible.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Your Donation Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-6">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">$25</div>
                <p className="text-sm text-muted-foreground">
                  Provides school supplies for 5 children for a month
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-secondary mb-2">$100</div>
                <p className="text-sm text-muted-foreground">
                  Feeds a family of four for an entire month
                </p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-accent mb-2">$250</div>
                <p className="text-sm text-muted-foreground">
                  Provides medical care for 10 patients in our mobile clinics
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
