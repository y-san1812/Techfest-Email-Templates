import {
  EmailBase,
  EmailHeader,
  HeroSection,
  ContentSection,
  CTAButton,
  HighlightBlock,
  EmailFooter,
} from "./EmailBase";
import { Code, Trophy, Zap, Calendar } from "lucide-react";

export function TechiesTemplate() {
  const events = [
    {
      icon: Code,
      title: "HackNova 2026",
      date: "April 15-17, 2026",
      description: "48-hour hackathon with $50,000 in prizes. Build innovative solutions to real-world problems.",
      category: "Hackathon",
      color: "#3B82F6",
    },
    {
      icon: Trophy,
      title: "CodeMasters Championship",
      date: "April 20, 2026",
      description: "Competitive programming contest featuring algorithmic challenges and problem-solving.",
      category: "Competition",
      color: "#8B5CF6",
    },
    {
      icon: Zap,
      title: "AI/ML Workshop Series",
      date: "April 12-14, 2026",
      description: "Hands-on workshops on machine learning, deep learning, and AI applications.",
      category: "Workshop",
      color: "#10B981",
    },
  ];

  return (
    <EmailBase>
      <EmailHeader />
      
      <HeroSection
        title="TechFest 2026 is Here!"
        subtitle="Innovation • Competition • Learning"
        imageUrl="https://images.unsplash.com/photo-1649451844813-3130d6f42f8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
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
          Hey Tech Enthusiast! 👋
        </h2>
        
        <p style={{ margin: "0 0 16px 0", lineHeight: "1.6" }}>
          Get ready for the most exciting tech festival of the year! TechFest 2026 brings you 
          <strong> hackathons, coding competitions, workshops, and networking opportunities</strong> that 
          will challenge your skills and expand your horizons.
        </p>

        <p style={{ margin: "0 0 24px 0", lineHeight: "1.6" }}>
          Whether you're a seasoned coder or just starting your tech journey, we have something amazing for you.
        </p>

        {/* Event Cards */}
        <div style={{ marginBottom: "30px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: "20px",
            }}
          >
            Featured Events
          </h3>
          
          {events.map(({ icon: Icon, title, date, description, category, color }) => (
            <div
              key={title}
              style={{
                marginBottom: "20px",
                padding: "20px",
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                border: "2px solid #E5E7EB",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ display: "flex", alignItems: "start", gap: "16px", marginBottom: "12px" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: color,
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon size={28} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <h4 style={{ margin: "0", fontSize: "18px", fontWeight: "bold", color: "#1F2937" }}>
                      {title}
                    </h4>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        color: color,
                        backgroundColor: `${color}20`,
                        padding: "4px 8px",
                        borderRadius: "4px",
                      }}
                    >
                      {category}
                    </span>
                  </div>
                  <p style={{ margin: "0", fontSize: "13px", color: "#6B7280", display: "flex", alignItems: "center", gap: "4px" }}>
                    <Calendar size={14} />
                    {date}
                  </p>
                </div>
              </div>
              <p style={{ margin: "0", fontSize: "14px", color: "#4B5563", lineHeight: "1.6" }}>
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* Why Participate Section */}
        <div
          style={{
            background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
            padding: "24px",
            borderRadius: "12px",
            marginBottom: "24px",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#1E40AF",
              marginTop: "0",
              marginBottom: "16px",
            }}
          >
            🎯 Why Participate?
          </h3>
          
          <div style={{ display: "grid", gap: "12px" }}>
            {[
              "Win exciting prizes worth over $100,000",
              "Network with industry professionals and recruiters",
              "Gain hands-on experience with cutting-edge technologies",
              "Receive certificates and recognition",
              "Access to exclusive workshops and masterclasses",
            ].map((benefit) => (
              <div key={benefit} style={{ display: "flex", alignItems: "start", gap: "8px" }}>
                <span style={{ color: "#10B981", fontSize: "18px", flexShrink: 0 }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px" }}>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Registration Deadline */}
        <HighlightBlock
          title="⚡ Early Bird Registration Ends Soon!"
          content="Register by March 20, 2026 to get 30% off on all event passes. Limited spots available!"
        />
      </ContentSection>

      <CTAButton text="Register Now" />

      <ContentSection>
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <p style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: "bold", color: "#1F2937" }}>
            Need help choosing events?
          </p>
          <p style={{ margin: "0", color: "#6B7280", fontSize: "14px" }}>
            Our team is here to help! Email us at{" "}
            <a href="mailto:events@techfest.edu" style={{ color: "#1E40AF" }}>
              events@techfest.edu
            </a>
          </p>
        </div>
      </ContentSection>

      <EmailFooter />
    </EmailBase>
  );
}
