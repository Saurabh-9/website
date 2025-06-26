import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { MapPin, Clock, Users, DollarSign, ChevronDown, ChevronUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Logo from '@/components/Logo';

const Apply = () => {
  const [expandedJob, setExpandedJob] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    coverLetter: ''
  });
  const { toast } = useToast();

  const jobListings = [
    {
      id: 1,
      title: "Supply Chain Manager",
      location: "Mumbai, India",
      type: "Full-time",
      experience: "3-5 years",
      salary: "₹8-12 LPA",
      description: "Lead our supply chain operations and optimize distribution networks across India. Work closely with CFTRI and other partners to ensure quality standards.",
      requirements: [
        "Bachelor's degree in Supply Chain Management or related field",
        "3+ years experience in food distribution",
        "Strong analytical and problem-solving skills",
        "Knowledge of food safety regulations"
      ]
    },
    {
      id: 2,
      title: "Quality Assurance Specialist",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "2-4 years",
      salary: "₹6-9 LPA",
      description: "Ensure our food products meet the highest quality standards. Collaborate with CFTRI for research and development initiatives.",
      requirements: [
        "Degree in Food Technology or related field",
        "Experience with food safety protocols",
        "Knowledge of HACCP and ISO standards",
        "Strong attention to detail"
      ]
    },
    {
      id: 3,
      title: "Business Development Executive",
      location: "Delhi, India",
      type: "Full-time",
      experience: "1-3 years",
      salary: "₹5-8 LPA",
      description: "Drive business growth by building relationships with new clients and expanding our market presence across India.",
      requirements: [
        "Bachelor's degree in Business or Marketing",
        "Excellent communication skills",
        "Experience in B2B sales preferred",
        "Willingness to travel"
      ]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Application submitted:', formData);
    toast({
      title: "Application Submitted!",
      description: "Thank you for your interest. We'll review your application and get back to you soon.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      coverLetter: ''
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-beacon-green-50 to-beacon-gold-50">
        <div className="container-custom">
          <div className="text-center animate-on-scroll">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Join Our <span className="gradient-text">Team</span>
            </h1>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Be part of India's leading food distribution company. Help us shape the future of premium food distribution across the nation.
            </p>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Current Openings</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover exciting career opportunities with Beacon Global Foods and contribute to our mission of excellence.
            </p>
          </div>

          <div className="space-y-6 mb-16">
            {jobListings.map((job, index) => (
              <Card key={job.id} className="hover-lift animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader className="cursor-pointer" onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-beacon-green-700">{job.title}</CardTitle>
                      <CardDescription className="mt-2">{job.description}</CardDescription>
                      <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{job.experience}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>{job.salary}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      {expandedJob === job.id ? <ChevronUp /> : <ChevronDown />}
                    </Button>
                  </div>
                </CardHeader>
                
                {expandedJob === job.id && (
                  <CardContent className="pt-0">
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-2">Requirements:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-600 mb-4">
                        {job.requirements.map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                      <Button 
                        onClick={() => handleInputChange('position', job.title)}
                        className="btn-primary"
                      >
                        Apply for this position
                      </Button>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {/* Application Form */}
          <Card className="max-w-2xl mx-auto animate-on-scroll">
            <CardHeader>
              <CardTitle>Apply Now</CardTitle>
              <CardDescription>
                Submit your application and join our team of food distribution experts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="position">Position Applied For *</Label>
                    <Select value={formData.position} onValueChange={(value) => handleInputChange('position', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        {jobListings.map((job) => (
                          <SelectItem key={job.id} value={job.title}>
                            {job.title}
                          </SelectItem>
                        ))}
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Select value={formData.experience} onValueChange={(value) => handleInputChange('experience', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1">0-1 years</SelectItem>
                      <SelectItem value="1-3">1-3 years</SelectItem>
                      <SelectItem value="3-5">3-5 years</SelectItem>
                      <SelectItem value="5+">5+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="coverLetter">Cover Letter *</Label>
                  <Textarea
                    id="coverLetter"
                    placeholder="Tell us why you'd be a great fit for our team..."
                    value={formData.coverLetter}
                    onChange={(e) => handleInputChange('coverLetter', e.target.value)}
                    className="min-h-[120px]"
                    required
                  />
                </div>

                <Button type="submit" className="btn-primary w-full">
                  Submit Application
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Apply;
