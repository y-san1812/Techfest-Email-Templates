import {
  EmailBase,
  EmailHeader,
  HeroSection,
  ContentSection,
  CTAButton,
  HighlightBlock,
  EmailFooter,
} from "./EmailBase";
import { GraduationCap, Users, FileText, Award } from "lucide-react";

export function FacultyTemplate() {
  const opportunities = [
    {
      icon: Users,
      title: "Judging Panel",
      description: "Evaluate student projects and innovations in hackathons and competitions",
    },
    {
      icon: GraduationCap,
      title: "Guest Lectures",
      description: "Share your expertise through keynote speeches and specialized workshops",
    },
    {
      icon: FileText,
      title: "Research Collaboration",
      description: "Connect with industry partners for collaborative research opportunities",
    },
  ];

  return (
    <EmailBase>
      <EmailHeader />
      
      <HeroSection
        title="Faculty Collaboration Invitation"
        subtitle="TechFest 2026"
        imageUrl="https://images.unsplash.com/photo-1736066330610-c102cab4e942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <ContentSection>
        <div style={{ marginBottom: "24px" }}>
          <p style={{ margin: "0 0 8px 0", fontSize: "14px", color: "#6B7280" }}>
            March 10, 2026
          </p>
          <h2
            style={{
              fontSize: "22px",
              fontWeight: "bold",
              color: "#1E40AF",
              margin: "0 0 16px 0",
            }}
          >
            Dear Esteemed Faculty Member,
          </h2>
        </div>
        
        <p style={{ margin: "0 0 16px 0", lineHeight: "1.8" }}>
          On behalf of the TechFest 2026 organizing committee, we cordially invite you to participate in 
          our annual technology festival, scheduled for <strong>April 12-20, 2026</strong>.
        </p>

        <p style={{ margin: "0 0 24px 0", lineHeight: "1.8" }}>
          TechFest has grown to become one of the premier student-driven technology events in the region, 
          attracting over 5,000 participants and featuring collaboration with leading industry partners. 
          Your expertise and guidance would be invaluable to our students and the success of this event.
        </p>

        {/* Opportunities Section */}
        <div style={{ marginBottom: "30px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: "20px",
            }}
          >
            Participation Opportunities
          </h3>
          
          {opportunities.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              style={{
                display: "flex",
                alignItems: "start",
                gap: "16px",
                marginBottom: "20px",
                padding: "20px",
                backgroundColor: "#F9FAFB",
                borderRadius: "8px",
                border: "1px solid #E5E7EB",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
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
                <h4 style={{ margin: "0 0 8px 0", fontSize: "17px", fontWeight: "bold", color: "#1F2937" }}>
                  {title}
                </h4>
                <p style={{ margin: "0", fontSize: "14px", color: "#4B5563", lineHeight: "1.6" }}>
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Event Details */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            padding: "24px",
            borderRadius: "8px",
            marginBottom: "24px",
            border: "2px solid #BFDBFE",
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
            Event Details
          </h3>
          
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td style={{ padding: "12px 0", borderBottom: "1px solid #E5E7EB", fontSize: "14px", fontWeight: "bold", color: "#4B5563" }}>
                  Event Dates:
                </td>
                <td style={{ padding: "12px 0", borderBottom: "1px solid #E5E7EB", fontSize: "14px", color: "#1F2937" }}>
                  April 12-20, 2026
                </td>
              </tr>
              <tr>
                <td style={{ padding: "12px 0", borderBottom: "1px solid #E5E7EB", fontSize: "14px", fontWeight: "bold", color: "#4B5563" }}>
                  Venue:
                </td>
                <td style={{ padding: "12px 0", borderBottom: "1px solid #E5E7EB", fontSize: "14px", color: "#1F2937" }}>
                  University Main Campus
                </td>
              </tr>
              <tr>
                <td style={{ padding: "12px 0", borderBottom: "1px solid #E5E7EB", fontSize: "14px", fontWeight: "bold", color: "#4B5563" }}>
                  Expected Participants:
                </td>
                <td style={{ padding: "12px 0", borderBottom: "1px solid #E5E7EB", fontSize: "14px", color: "#1F2937" }}>
                  5,000+ students
                </td>
              </tr>
              <tr>
                <td style={{ padding: "12px 0", fontSize: "14px", fontWeight: "bold", color: "#4B5563" }}>
                  Industry Partners:
                </td>
                <td style={{ padding: "12px 0", fontSize: "14px", color: "#1F2937" }}>
                  50+ leading tech companies
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Recognition Section */}
        <div
          style={{
            background: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
            padding: "20px",
            borderRadius: "8px",
            marginBottom: "24px",
            display: "flex",
            alignItems: "start",
            gap: "16px",
          }}
        >
          <Award size={40} color="#92400E" style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ margin: "0 0 8px 0", fontSize: "16px", fontWeight: "bold", color: "#92400E" }}>
              Recognition & Benefits
            </h4>
            <p style={{ margin: "0", fontSize: "14px", color: "#78350F", lineHeight: "1.6" }}>
              All participating faculty members will receive certificates of appreciation, honorarium (where applicable), 
              and recognition in our official event publications and website.
            </p>
          </div>
        </div>

        {/* RSVP Deadline */}
        <HighlightBlock
          title="📅 RSVP Required"
          content="Please confirm your participation by March 22, 2026. We look forward to your valuable contribution to TechFest 2026."
        />
      </ContentSection>

      <CTAButton text="View Details & Confirm Participation" />

      <ContentSection>
        <div style={{ textAlign: "center" }}>
          <p style={{ margin: "0 0 8px 0", fontSize: "14px", color: "#1F2937" }}>
            For any queries or further information, please contact:
          </p>
          <p style={{ margin: "0", fontSize: "15px", fontWeight: "bold", color: "#1E40AF" }}>
            Dr. Sarah Johnson, Faculty Coordinator
          </p>
          <p style={{ margin: "4px 0 0 0", fontSize: "14px", color: "#6B7280" }}>
            <a href="mailto:faculty@techfest.edu" style={{ color: "#1E40AF" }}>
              faculty@techfest.edu
            </a>{" "}
            | +1 (555) 123-4567
          </p>
        </div>
      </ContentSection>

      <EmailFooter />
    </EmailBase>
  );
}
