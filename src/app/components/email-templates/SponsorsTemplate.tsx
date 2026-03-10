import {
  EmailBase,
  EmailHeader,
  HeroSection,
  ContentSection,
  CTAButton,
  HighlightBlock,
  EmailFooter,
} from "./EmailBase";
import { Sparkles, Users, Eye, TrendingUp, Award } from "lucide-react";

export function SponsorsTemplate() {
  const tiers = [
    {
      name: "Platinum",
      amount: "$50,000+",
      color: "#E5E7EB",
      benefits: [
        "Prime logo placement on all materials",
        "Dedicated booth space (20x20)",
        "5 speaking opportunities",
        "Full-page ad in event brochure",
      ],
    },
    {
      name: "Gold",
      amount: "$25,000+",
      color: "#FCD34D",
      benefits: [
        "Featured logo placement",
        "Premium booth space (15x15)",
        "3 speaking opportunities",
        "Half-page ad in event brochure",
      ],
    },
    {
      name: "Silver",
      amount: "$10,000+",
      color: "#D1D5DB",
      benefits: [
        "Logo on website and materials",
        "Standard booth space (10x10)",
        "1 speaking opportunity",
        "Quarter-page ad in brochure",
      ],
    },
  ];

  const statistics = [
    { icon: Users, value: "5,000+", label: "Participants" },
    { icon: Eye, value: "100K+", label: "Social Reach" },
    { icon: TrendingUp, value: "50+", label: "Events" },
    { icon: Award, value: "20+", label: "Universities" },
  ];

  return (
    <EmailBase>
      <EmailHeader />
      
      <HeroSection
        title="Partner With TechFest 2026"
        subtitle="Connect with tomorrow's tech leaders today"
        imageUrl="https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <ContentSection>
        <h2
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: "#1E40AF",
            marginTop: "0",
            marginBottom: "16px",
          }}
        >
          Dear Business Partner,
        </h2>
        
        <p style={{ margin: "0 0 16px 0", lineHeight: "1.8" }}>
          We are delighted to present an exclusive opportunity for your organization to partner with 
          <strong> TechFest 2026</strong>, the premier technology festival bringing together the brightest 
          minds in innovation, entrepreneurship, and technology.
        </p>

        <p style={{ margin: "0 0 24px 0", lineHeight: "1.8" }}>
          As a sponsor, you'll gain direct access to over 5,000 talented students, researchers, and industry 
          professionals, while positioning your brand at the forefront of technological innovation.
        </p>

        {/* Statistics */}
        <div
          style={{
            background: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)",
            padding: "30px 20px",
            borderRadius: "12px",
            marginBottom: "30px",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "white",
              marginTop: "0",
              marginBottom: "24px",
              textAlign: "center",
            }}
          >
            TechFest 2026 by the Numbers
          </h3>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {statistics.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                style={{
                  textAlign: "center",
                  padding: "16px",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "8px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", marginBottom: "8px" }}>
                  <Icon size={32} color="white" />
                </div>
                <div style={{ fontSize: "28px", fontWeight: "bold", color: "white", marginBottom: "4px" }}>
                  {value}
                </div>
                <div style={{ fontSize: "14px", color: "#DBEAFE" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsorship Tiers */}
        <div style={{ marginBottom: "30px" }}>
          <h3
            style={{
              fontSize: "22px",
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            Sponsorship Opportunities
          </h3>
          
          {tiers.map(({ name, amount, color, benefits }) => (
            <div
              key={name}
              style={{
                marginBottom: "20px",
                padding: "24px",
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                border: "2px solid #E5E7EB",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: color,
                      borderRadius: "8px",
                      border: "2px solid #1F2937",
                    }}
                  />
                  <h4 style={{ margin: "0", fontSize: "20px", fontWeight: "bold", color: "#1F2937" }}>
                    {name} Sponsor
                  </h4>
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: "bold",
                    color: "#1E40AF",
                    padding: "8px 16px",
                    backgroundColor: "#EFF6FF",
                    borderRadius: "6px",
                  }}
                >
                  {amount}
                </div>
              </div>
              
              <ul style={{ margin: "0", paddingLeft: "20px", listStyle: "none" }}>
                {benefits.map((benefit) => (
                  <li key={benefit} style={{ marginBottom: "10px", color: "#4B5563", fontSize: "14px", display: "flex", alignItems: "start", gap: "8px" }}>
                    <span style={{ color: "#10B981", fontSize: "18px", flexShrink: 0 }}>✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Why Sponsor Section */}
        <div
          style={{
            backgroundColor: "#F0FDF4",
            padding: "24px",
            borderRadius: "12px",
            marginBottom: "24px",
            border: "2px solid #BBF7D0",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#166534",
              marginTop: "0",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Sparkles size={24} color="#10B981" />
            Why Sponsor TechFest?
          </h3>
          
          <div style={{ display: "grid", gap: "12px" }}>
            {[
              "Direct access to top-tier talent for recruitment",
              "Brand visibility across multiple platforms and channels",
              "Networking with academic institutions and industry leaders",
              "Showcase your products and services to engaged audience",
              "Demonstrate corporate social responsibility and support for education",
              "Exclusive access to research and innovation presentations",
            ].map((reason) => (
              <div key={reason} style={{ display: "flex", alignItems: "start", gap: "8px" }}>
                <span style={{ color: "#10B981", fontSize: "16px", flexShrink: 0 }}>●</span>
                <span style={{ color: "#166534", fontSize: "14px", lineHeight: "1.6" }}>{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Limited Opportunity */}
        <HighlightBlock
          title="⚡ Limited Sponsorship Slots Available"
          content="Platinum and Gold tier sponsorships are filling fast! Secure your partnership by March 18, 2026 to maximize your visibility."
        />
      </ContentSection>

      <CTAButton text="Become a Sponsor" />

      <ContentSection>
        <div
          style={{
            textAlign: "center",
            padding: "20px",
            backgroundColor: "#F9FAFB",
            borderRadius: "8px",
          }}
        >
          <p style={{ margin: "0 0 12px 0", fontSize: "16px", fontWeight: "bold", color: "#1F2937" }}>
            Let's Discuss Your Partnership
          </p>
          <p style={{ margin: "0 0 8px 0", fontSize: "14px", color: "#4B5563" }}>
            Our sponsorship team is ready to create a custom package that aligns with your goals.
          </p>
          <p style={{ margin: "0", fontSize: "15px", color: "#1E40AF", fontWeight: "bold" }}>
            <a href="mailto:sponsors@techfest.edu" style={{ color: "#1E40AF", textDecoration: "none" }}>
              sponsors@techfest.edu
            </a>
            {" "} | {" "}
            <a href="tel:+15551234567" style={{ color: "#1E40AF", textDecoration: "none" }}>
              +1 (555) 123-4567
            </a>
          </p>
        </div>
      </ContentSection>

      <EmailFooter />
    </EmailBase>
  );
}
