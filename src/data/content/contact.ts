export const contact = {
  headerPrefix: "READY TO ",
  headerHighlighted: "INNOVATE?",
  headerSuffix: " LET'S TALK.",
  description: "Headquartered in India – delivering AI and software development services to clients worldwide. Whether you have a specific project in mind or just want to explore the possibilities, our team is ready to help you navigate the future of technology.",
  features: [
    {
      iconName: "Zap",
      title: "Fast Response",
      desc: "We typically respond to all inquiries within 24 business hours.",
      color: "accent" as const
    },
    {
      iconName: "ShieldCheck",
      title: "Secure & Confidential",
      desc: "Your data and project ideas are protected by our strict NDA protocols.",
      color: "accent-blue" as const
    }
  ],
  formTitlePrefix: "SEND US A ",
  formTitleHighlighted: "MESSAGE",
  fields: {
    name: {
      label: "Full Name",
      placeholder: "John Doe"
    },
    email: {
      label: "Email Address",
      placeholder: "john@example.com"
    },
    country: {
      label: "Country",
      placeholder: "e.g. United States"
    },
    phone: {
      label: "Phone Number",
      placeholder: "+1 (555) 000-0000"
    },
    message: {
      label: "Message",
      placeholder: "Tell us about your project..."
    }
  },
  submitButtonLabel: "Send Message",
  submitButtonSuccess: "Message Sent Successfully!"
};
