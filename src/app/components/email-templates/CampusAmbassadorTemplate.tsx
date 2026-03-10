import {
  EmailBase,
  EmailHeader,
  HeroSection,
  ContentSection,
  CTAButton,
  HighlightBlock,
  EmailFooter,
} from "./EmailBase";
import { Users, Award, Calendar, TrendingUp } from "lucide-react";

export function CampusAmbassadorTemplate() {
  const responsibilities = [
    { icon: Users, title: "Community Building", description: "Engage and mobilize students on campus" },
    { icon: TrendingUp, title: "Event Promotion", description: "Spread awareness about TechFest events" },
    { icon: Award, title: "Leadership", description: "Lead workshops and technical sessions" },
  ];

  const perks = [
    "Exclusive TechFest merchandise",
    "Certificate of appreciation",
    "Priority access to all events",
    "Networking opportunities with industry leaders",
    "Skill development workshops",
  ];

  return (
    <EmailBase>
      <EmailHeader />
      
      <HeroSection
        title="Join Our Campus Ambassador Program"
        subtitle="Be the face of innovation at your university"
        imageUrl="https://images.unsplash.com/photo-1758270705317-3ef6142d306f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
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
          Dear Future Changemaker,
        </h2>
        
        <p style={{ margin: "0 0 16px 0", lineHeight: "1.6" }}>
          We're excited to invite you to become a <strong>Campus Ambassador</strong> for TechFest 2026! 
          This is your opportunity to lead, inspire, and make a lasting impact on your campus tech community.
        </p>

        <p style={{ margin: "0 0 24px 0", lineHeight: "1.6" }}>
          As a Campus Ambassador, you'll be at the forefront of one of the biggest tech festivals in the region, 
          connecting students with cutting-edge technology, innovation, and incredible opportunities.
        </p>

        {/* Responsibilities Section */}
        <div style={{ marginBottom: "30px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: "16px",
            }}
          >
            Your Responsibilities
          </h3>
          
          {responsibilities.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              style={{
                display: "flex",
                alignItems: "start",
                gap: "16px",
                marginBottom: "16px",
                padding: "16px",
                backgroundColor: "#F0F9FF",
                borderRadius: "8px",
                border: "1px solid #BFDBFE",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#1E40AF",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={24} color="white" />
              </div>
              <div>
                <h4 style={{ margin: "0 0 4px 0", fontSize: "16px", fontWeight: "bold", color: "#1E40AF" }}>
                  {title}
                </h4>
                <p style={{ margin: "0", fontSize: "14px", color: "#4B5563" }}>
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Perks Section */}
        <div
          style={{
            backgroundColor: "#F9FAFB",
            padding: "24px",
            borderRadius: "8px",
            marginBottom: "24px",
            border: "2px solid #E5E7EB",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#1F2937",
              marginTop: "0",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Award size={24} color="#F59E0B" />
            Amazing Perks You'll Receive
          </h3>
          
          <ul style={{ margin: "0", paddingLeft: "20px" }}>
            {perks.map((perk) => (
              <li key={perk} style={{ marginBottom: "8px", color: "#374151", fontSize: "15px" }}>
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {/* Deadline Highlight */}
        <HighlightBlock
          title="⏰ Application Deadline"
          content="Submit your application by March 25, 2026. Don't miss this incredible opportunity!"
        />
      </ContentSection>

      <CTAButton text="Apply as Campus Ambassador" />

      <ContentSection>
        <p style={{ margin: "0", textAlign: "center", color: "#6B7280", fontSize: "14px" }}>
          Questions? Reply to this email or reach out to us at{" "}
          <a href="mailto:ambassadors@techfest.edu" style={{ color: "#1E40AF" }}>
            ambassadors@techfest.edu
          </a>
        </p>
      </ContentSection>

      <EmailFooter />
    </EmailBase>
  );
}
