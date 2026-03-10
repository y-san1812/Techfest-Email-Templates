import { ReactNode } from "react";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

interface EmailBaseProps {
  children: ReactNode;
}

export function EmailBase({ children }: EmailBaseProps) {
  return (
    <div
      style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        lineHeight: "1.6",
        color: "#333333",
        backgroundColor: "#f5f5f5",
      }}
    >
      {children}
    </div>
  );
}

export function EmailHeader() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #8B7355 0%, #6B5D4F 50%, #1E40AF 100%)",
        padding: "40px 20px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "120px",
          height: "120px",
          margin: "0 auto",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
          fontWeight: "bold",
          color: "#1E40AF",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        TechFest
      </div>
    </div>
  );
}

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
}

export function HeroSection({ title, subtitle, imageUrl }: HeroSectionProps) {
  return (
    <div>
      <div
        style={{
          width: "100%",
          height: "200px",
          backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.6), rgba(59, 130, 246, 0.6)), url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              margin: "0",
              textShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: "16px",
                margin: "8px 0 0 0",
                textShadow: "0 1px 2px rgba(0,0,0,0.3)",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface CTAButtonProps {
  text: string;
  href?: string;
}

export function CTAButton({ text, href = "#" }: CTAButtonProps) {
  return (
    <div style={{ textAlign: "center", padding: "30px 20px" }}>
      <a
        href={href}
        style={{
          display: "inline-block",
          backgroundColor: "#1E40AF",
          background: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)",
          color: "white",
          padding: "16px 40px",
          textDecoration: "none",
          borderRadius: "8px",
          fontWeight: "bold",
          fontSize: "16px",
          boxShadow: "0 4px 12px rgba(30, 64, 175, 0.3)",
          transition: "transform 0.2s",
        }}
      >
        {text}
      </a>
    </div>
  );
}

interface HighlightBlockProps {
  title: string;
  content: string;
  bgColor?: string;
}

export function HighlightBlock({ title, content, bgColor = "#FEF3C7" }: HighlightBlockProps) {
  return (
    <div
      style={{
        backgroundColor: bgColor,
        margin: "20px",
        padding: "20px",
        borderRadius: "8px",
        borderLeft: "4px solid #F59E0B",
      }}
    >
      <h3
        style={{
          margin: "0 0 8px 0",
          fontSize: "18px",
          fontWeight: "bold",
          color: "#92400E",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          margin: "0",
          color: "#78350F",
          fontSize: "14px",
        }}
      >
        {content}
      </p>
    </div>
  );
}

export function EmailFooter() {
  const socialIcons = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #1F2937 0%, #111827 100%)",
        padding: "40px 20px",
        textAlign: "center",
        color: "white",
      }}
    >
      {/* Social Media Icons */}
      <div style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "16px" }}>
          {socialIcons.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderRadius: "50%",
                color: "white",
                textDecoration: "none",
              }}
              aria-label={label}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div style={{ marginBottom: "20px" }}>
        <p style={{ margin: "0 0 8px 0", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          <Mail size={16} />
          <a href="mailto:contact@techfest.edu" style={{ color: "#60A5FA", textDecoration: "none" }}>
            contact@techfest.edu
          </a>
        </p>
      </div>

      {/* Branding */}
      <div
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          marginBottom: "20px",
          background: "linear-gradient(135deg, #F59E0B 0%, #60A5FA 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        TechFest 2026
      </div>

      {/* Divider */}
      <div
        style={{
          height: "1px",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          margin: "20px auto",
          maxWidth: "400px",
        }}
      />

      {/* Unsubscribe */}
      <p style={{ margin: "0", fontSize: "12px", color: "#9CA3AF" }}>
        © 2026 TechFest. All rights reserved.
        <br />
        <a href="#" style={{ color: "#9CA3AF", textDecoration: "underline" }}>
          Unsubscribe
        </a>{" "}
        |{" "}
        <a href="#" style={{ color: "#9CA3AF", textDecoration: "underline" }}>
          Privacy Policy
        </a>
      </p>
    </div>
  );
}

interface ContentSectionProps {
  children: ReactNode;
}

export function ContentSection({ children }: ContentSectionProps) {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "30px 20px",
      }}
    >
      {children}
    </div>
  );
}
