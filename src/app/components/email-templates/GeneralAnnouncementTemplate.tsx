import {
  EmailBase,
  EmailHeader,
  HeroSection,
  ContentSection,
  CTAButton,
  HighlightBlock,
  EmailFooter,
} from "./EmailBase";
import { Megaphone, Calendar, MapPin, Clock } from "lucide-react";

export function GeneralAnnouncementTemplate() {
  const upcomingEvents = [
    {
      title: "Opening Ceremony",
      date: "April 12, 2026",
      time: "10:00 AM",
      location: "Main Auditorium",
    },
    {
      title: "HackNova Kickoff",
      date: "April 15, 2026",
      time: "9:00 AM",
      location: "Tech Hub Building",
    },
    {
      title: "Industry Panel Discussion",
      date: "April 17, 2026",
      time: "2:00 PM",
      location: "Conference Hall B",
    },
  ];

  const importantUpdates = [
    {
      title: "Registration Extended",
      content: "Good news! We've extended early bird registration until March 20, 2026.",
      type: "info",
    },
    {
      title: "New Workshop Added",
      content: "Blockchain Fundamentals workshop now available. Limited seats - register soon!",
      type: "success",
    },
  ];

  return (
    <EmailBase>
      <EmailHeader />
      
      <HeroSection
        title="TechFest 2026 Updates"
        subtitle="Stay informed with the latest news"
        imageUrl="https://images.unsplash.com/photo-1765153046003-06a38733f75c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      />

      <ContentSection>
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor: "#EFF6FF",
              padding: "16px 24px",
              borderRadius: "12px",
              border: "2px solid #BFDBFE",
            }}
          >
            <Megaphone size={32} color="#1E40AF" />
            <div style={{ textAlign: "left" }}>
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: "bold",
                  color: "#1E40AF",
                  margin: "0 0 4px 0",
                }}
              >
                Important Announcements
              </h2>
              <p style={{ margin: "0", fontSize: "14px", color: "#4B5563" }}>
                March 10, 2026
              </p>
            </div>
          </div>
        </div>
        
        <p style={{ margin: "0 0 24px 0", lineHeight: "1.8", fontSize: "15px" }}>
          Hello TechFest Community! We have some exciting updates to share with you about TechFest 2026. 
          Read on to stay informed about the latest developments, schedule changes, and important reminders.
        </p>

        {/* Important Updates */}
        <div style={{ marginBottom: "30px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: "16px",
            }}
          >
            📢 Latest Updates
          </h3>
          
          {importantUpdates.map(({ title, content, type }) => (
            <div
              key={title}
              style={{
                marginBottom: "16px",
                padding: "20px",
                backgroundColor: type === "success" ? "#F0FDF4" : "#EFF6FF",
                borderRadius: "8px",
                border: `2px solid ${type === "success" ? "#BBF7D0" : "#BFDBFE"}`,
              }}
            >
              <h4
                style={{
                  margin: "0 0 8px 0",
                  fontSize: "17px",
                  fontWeight: "bold",
                  color: type === "success" ? "#166534" : "#1E40AF",
                }}
              >
                {title}
              </h4>
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  color: type === "success" ? "#166534" : "#1F2937",
                  lineHeight: "1.6",
                }}
              >
                {content}
              </p>
            </div>
          ))}
        </div>

        {/* Upcoming Events Schedule */}
        <div style={{ marginBottom: "30px" }}>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              color: "#1F2937",
              marginBottom: "16px",
            }}
          >
            📅 Upcoming Events
          </h3>
          
          {upcomingEvents.map(({ title, date, time, location }) => (
            <div
              key={title}
              style={{
                marginBottom: "12px",
                padding: "16px",
                backgroundColor: "#FFFFFF",
                borderRadius: "8px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              }}
            >
              <h4
                style={{
                  margin: "0 0 12px 0",
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#1F2937",
                }}
              >
                {title}
              </h4>
              
              <div style={{ display: "grid", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#4B5563" }}>
                  <Calendar size={16} color="#6B7280" />
                  {date}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#4B5563" }}>
                  <Clock size={16} color="#6B7280" />
                  {time}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#4B5563" }}>
                  <MapPin size={16} color="#6B7280" />
                  {location}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Reminders */}
        <div
          style={{
            background: "linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)",
            padding: "24px",
            borderRadius: "12px",
            marginBottom: "24px",
          }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#1F2937",
              marginTop: "0",
              marginBottom: "16px",
            }}
          >
            ⚡ Quick Reminders
          </h3>
          
          <ul style={{ margin: "0", paddingLeft: "20px" }}>
            {[
              "Carry your registration ID and student ID card to all events",
              "Download the TechFest mobile app for real-time updates and notifications",
              "Follow us on social media for live coverage and announcements",
              "Join our Discord community to connect with other participants",
              "Check your email regularly for important updates and schedule changes",
            ].map((reminder) => (
              <li key={reminder} style={{ marginBottom: "8px", color: "#374151", fontSize: "14px", lineHeight: "1.6" }}>
                {reminder}
              </li>
            ))}
          </ul>
        </div>

        {/* Special Announcement */}
        <HighlightBlock
          title="🎉 Special Announcement"
          content="We're thrilled to announce that renowned tech entrepreneur Dr. Emily Chen will be our keynote speaker! Don't miss this exclusive session on April 13, 2026."
        />

        {/* Social Media Section */}
        <div
          style={{
            textAlign: "center",
            padding: "24px",
            backgroundColor: "#FAFAFA",
            borderRadius: "8px",
            marginTop: "24px",
          }}
        >
          <h4
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              color: "#1F2937",
              margin: "0 0 12px 0",
            }}
          >
            Stay Connected
          </h4>
          <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#6B7280" }}>
            Follow us for real-time updates, behind-the-scenes content, and more!
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            {["#TechFest2026", "#Innovation", "#TechLeaders"].map((hashtag) => (
              <span
                key={hashtag}
                style={{
                  display: "inline-block",
                  backgroundColor: "#1E40AF",
                  color: "white",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "500",
                }}
              >
                {hashtag}
              </span>
            ))}
          </div>
        </div>
      </ContentSection>

      <CTAButton text="View Full Schedule" />

      <ContentSection>
        <div style={{ textAlign: "center" }}>
          <p style={{ margin: "0 0 8px 0", fontSize: "15px", color: "#1F2937" }}>
            Questions or feedback?
          </p>
          <p style={{ margin: "0", fontSize: "14px", color: "#6B7280" }}>
            We're here to help! Contact us at{" "}
            <a href="mailto:contact@techfest.edu" style={{ color: "#1E40AF" }}>
              contact@techfest.edu
            </a>
          </p>
        </div>
      </ContentSection>

      <EmailFooter />
    </EmailBase>
  );
}
