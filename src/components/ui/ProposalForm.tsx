"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Send, ShieldCheck, ChevronDown, Paperclip, ChevronRight, X, Phone } from 'lucide-react';
import { Button } from './Button';

// Extend window object for dataLayer typing
declare global {
  interface Window {
    dataLayer: any[];
  }
}

interface ProposalFormProps {
  id?: string;
  sourcePage: 'Case Studies' | 'Blog' | 'Web Development' | 'Home' | 'Contact Page' | string;
  variant?: 'compact' | 'large' | 'section';
  title?: React.ReactNode;
  fieldsData?: any;
  isOneStep?: boolean;
}

export const ProposalForm: React.FC<ProposalFormProps> = ({
  id,
  sourcePage,
  variant = 'compact',
  title,
  fieldsData,
  isOneStep = false,
}) => {
  const router = useRouter();

  // 1. Form state variables
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
    budget: '',
    contactTime: '',
  });

  const countWords = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  };

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({ email: '', phone: '', consent: '', message: '' });
  const [currentStep, setCurrentStep] = useState(1);
  const [consentGiven, setConsentGiven] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [showFilesPopup, setShowFilesPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // 2. Tracking details state
  const [trackingData, setTrackingData] = useState({
    page_url: '',
    referrer: '',
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: '',
    gclid: '',
    user_agent: '',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setTrackingData({
        page_url: window.location.href,
        referrer: document.referrer || '',
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        utm_term: params.get('utm_term') || '',
        utm_content: params.get('utm_content') || '',
        gclid: params.get('gclid') || '',
        user_agent: navigator.userAgent || '',
      });
    }
  }, []);

  // 3. Validation helper methods
  const validateEmail = (email: string) => {
    if (!email || email.trim() === '') return true; // Optional field
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateIndianPhone = (phone: string) => {
    // Strip space, hyphens, and parenthesis for check
    const clean = phone.replace(/[\s\-()]/g, '');
    // Allows +91, 91, or 10-digit Indian numbers starting with 6, 7, 8, or 9
    const re = /^(?:\+91|91)?[6-9]\d{9}$/;
    return re.test(clean);
  };

  const handleNextStep = () => {
    let emailError = '';
    let phoneError = '';
    let formError = '';

    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.service) {
      formError = 'Please fill all required fields before proceeding.';
    }

    if (formData.email && !validateEmail(formData.email)) {
      emailError = 'Please enter a valid email address.';
    }
    if (formData.phone && !validateIndianPhone(formData.phone)) {
      phoneError = 'Please enter a valid 10-digit Indian number.';
    }

    if (emailError || phoneError || formError) {
      setErrors((prev) => ({ ...prev, email: emailError, phone: phoneError }));
      if (formError) setSubmitError(formError);
      return;
    }

    setSubmitError('');
    setErrors((prev) => ({ ...prev, email: '', phone: '' }));
    setCurrentStep(2);
  };

  // 4. Form Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return; // Prevent duplicate submissions

    // Bot detection check (Honeypot field filled)
    if (honeypot.trim() !== '') {
      console.warn('Silent success triggered (Honeypot triggered)');
      setIsSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: '',
        budget: '',
        contactTime: '',
      });
      setHoneypot('');
      setTimeout(() => {
        setIsSubmitted(false);
        router.push('/thank-you');
      }, 1500);
      return;
    }

    // Reset validations
    let emailError = '';
    let phoneError = '';
    let consentError = '';
    let messageError = '';

    const wordCount = countWords(formData.message);
    if (!formData.message.trim()) {
      messageError = 'Message / Requirement is required.';
    } else if (wordCount < 15) {
      messageError = `Message / Requirement must be at least 15 words (currently ${wordCount} word${wordCount === 1 ? '' : 's'}).`;
    }

    if (!consentGiven) {
      consentError = 'You must explicitly consent to our Privacy Policy to proceed.';
    }

    if (emailError || phoneError || consentError || messageError) {
      setErrors({ email: emailError, phone: phoneError, consent: consentError, message: messageError });
      return;
    }

    setErrors({ email: '', phone: '', consent: '', message: '' });
    setIsSubmitting(true);
    setSubmitError('');

    // Determine lead source logic
    let leadSource = 'Website';
    if (trackingData.gclid) {
      leadSource = 'Google Ads';
    } else if (trackingData.utm_source?.toLowerCase() === 'google') {
      leadSource = 'Google Ads';
    }

    // Generate custom Lead ID (SVL-YYYYMMDD-[6 random characters])
    const generateLeadId = () => {
      const date = new Date();
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let rand = '';
      for (let i = 0; i < 6; i++) {
        rand += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return `SVL-${yyyy}${mm}${dd}-${rand}`;
    };

    const leadId = generateLeadId();
    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    // Process attached files into Base64 payload if present
    let attachedFilesData: Array<{ name: string; type: string; size: number; base64: string }> = [];
    if (attachedFiles && attachedFiles.length > 0) {
      try {
        attachedFilesData = await Promise.all(
          attachedFiles.map((file) => {
            return new Promise<{ name: string; type: string; size: number; base64: string }>((resolve) => {
              const reader = new FileReader();
              reader.onload = () => {
                const res = (reader.result as string) || '';
                const base64 = res.includes(',') ? res.split(',')[1] : res;
                resolve({
                  name: file.name,
                  type: file.type || 'application/octet-stream',
                  size: file.size,
                  base64,
                });
              };
              reader.onerror = () => {
                resolve({ name: file.name, type: file.type || '', size: file.size, base64: '' });
              };
              reader.readAsDataURL(file);
            });
          })
        );
      } catch (err) {
        console.error('Error reading attached files:', err);
      }
    }

    // Construct backend payload
    const payload = {
      submitted_at: submittedAt,
      lead_id: leadId,
      full_name: formData.name,
      phone_number: formData.phone,
      email_address: formData.email,
      service_required: formData.service,
      message: formData.message,
      budget_range: formData.budget,
      preferred_contact_time: formData.contactTime,
      attached_files: attachedFilesData,
      page_url: trackingData.page_url,
      referrer_url: trackingData.referrer,
      utm_source: trackingData.utm_source,
      utm_medium: trackingData.utm_medium,
      utm_campaign: trackingData.utm_campaign,
      utm_term: trackingData.utm_term,
      utm_content: trackingData.utm_content,
      gclid: trackingData.gclid,
      user_agent: trackingData.user_agent,
      lead_source: leadSource,
      lead_status: 'New',
      follow_up_owner: '',
      follow_up_date: '',
      remarks: '',
      _honeypot: '', // empty on normal submit
    };

  //   try {
  //     // Send all user-entered form values to FormSubmit as simple named fields.
  //     // FormSubmit emails the file names only; files are not attached by this AJAX JSON request.
  //     const emailPayload = {
  //       _subject: `New Website Lead - ${formData.name}`,
  //       _template: 'table',
  //       _captcha: 'false',

  //       Full_Name: formData.name,
  //       Phone_Number: formData.phone,
  //       Email_Address: formData.email,
  //       Service_Required: formData.service,
  //       Budget_Range: formData.budget || 'Not provided',
  //       Preferred_Contact_Time: formData.contactTime || 'Not provided',
  //       Message_Requirement: formData.message,
  //       Attached_Files: attachedFiles.map((file) => file.name).join(', ') || 'No files attached',
  //       Privacy_Consent: consentGiven ? 'Accepted' : 'Not accepted',

  //       Lead_ID: leadId,
  //       Submitted_At: submittedAt,
  //       // Page_URL: trackingData.page_url,
  //       // Referrer_URL: trackingData.referrer,
  //       // UTM_Source: trackingData.utm_source,
  //       // UTM_Medium: trackingData.utm_medium,
  //       // UTM_Campaign: trackingData.utm_campaign,
  //       // UTM_Term: trackingData.utm_term,
  //       // UTM_Content: trackingData.utm_content,
  //       // Google_Click_ID: trackingData.gclid,
  //       // User_Agent: trackingData.user_agent,
  //       // Lead_Source: leadSource,
  //       // Lead_Status: 'New',
  //     };

  //     const response = await fetch('https://formsubmit.co/ajax/contact@slingverse.in', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //         Accept: 'application/json',
  //       },
  //       body: JSON.stringify(emailPayload),
  //     });

  //     // Read raw response first so HTML/non-JSON server errors are visible in the console.
  //     const responseText = await response.text();
  //     console.log('FormSubmit HTTP Status:', response.status);
  //     console.log('FormSubmit Raw Response:', responseText);

  //     let data: any;
  //     try {
  //       data = JSON.parse(responseText);
  //     } catch {
  //       throw new Error(
  //         `FormSubmit returned a non-JSON response (HTTP ${response.status}). Check the console response.`
  //       );
  //     }

  //     const successValue = String(data.success ?? '').toLowerCase();
  //     if (!response.ok || successValue !== 'true') {
  //       throw new Error(
  //         data.message || data.error || `FormSubmit failed with HTTP ${response.status}.`
  //       );
  //     }

  //     // 1. dataLayer event on successful form submission
  //     if (typeof window !== 'undefined') {
  //       window.dataLayer = window.dataLayer || [];
  //       window.dataLayer.push({
  //         event: "lead_form_submitted",
  //         lead_source: leadSource,
  //         service_required: formData.service,
  //       });

  //       // 2. dataLayer event on WhatsApp click/open
  //       window.dataLayer.push({
  //         event: "whatsapp_click",
  //         lead_source: leadSource,
  //         service_required: formData.service,
  //       });
  //     }

  //     // 3. Open WhatsApp redirect
  //     const whatsappNumber = '917044399907';
  //     const whatsappBody = `Hi SlingVerse, I have submitted the website form.\n\n` +
  //       `Name: ${formData.name}\n` +
  //       `Phone: ${formData.phone}\n` +
  //       `Service Required: ${formData.service}\n` +
  //       `Requirement: ${formData.message}`;

  //     const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappBody)}`;

  //     if (typeof window !== 'undefined') {
  //       window.open(whatsappUrl, '_blank');
  //     }

  //     setIsSubmitted(true);
  //     setFormData({
  //       name: '',
  //       phone: '',
  //       email: '',
  //       service: '',
  //       message: '',
  //       budget: '',
  //       contactTime: '',
  //     });
  //     setAttachedFiles([]);
  //     setCurrentStep(1);

  //     setTimeout(() => {
  //       setIsSubmitted(false);
  //       router.push('/thank-you');
  //     }, 1500);

  //   } catch (err: any) {
  //     console.error('Frontend Lead Capture Error:', err);
  //     setSubmitError(err.message || 'Form submission failed. Please try again.');
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

    //this is the code for taking time less......................................................

    try {
  const emailPayload = {
    _subject: `New Website Lead - ${formData.name}`,
    _template: "table",
    _captcha: "false",

    Full_Name: formData.name,
    Phone_Number: formData.phone,
    Email_Address: formData.email,
    Service_Required: formData.service,
    Budget_Range: formData.budget || "Not provided",
    Preferred_Contact_Time: formData.contactTime || "Not provided",
    Message_Requirement: formData.message,

    Attached_Files:
      attachedFiles.map((file) => file.name).join(", ") ||
      "No files attached",

    Privacy_Consent: consentGiven ? "Accepted" : "Not accepted",

    Lead_ID: leadId,
    Submitted_At: submittedAt,
  };

  const response = await fetch(
    "https://formsubmit.co/ajax/contact@slingverse.in",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(emailPayload),
    }
  );

  if (!response.ok) {
    throw new Error("Unable to submit form. Please try again.");
  }

  const data = await response.json();

  if (String(data.success).toLowerCase() !== "true") {
    throw new Error(
      data.message || "Form submission failed. Please try again."
    );
  }

  // Track successful submission
  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event: "lead_form_submitted",
    lead_source: leadSource,
    service_required: formData.service,
  });

  // Prepare WhatsApp redirect
  const whatsappNumber = "917044399907";

  const whatsappBody =
    `Hi SlingVerse, I have submitted the website form.\n\n` +
    `Name: ${formData.name}\n` +
    `Phone: ${formData.phone}\n` +
    `Service Required: ${formData.service}\n` +
    `Requirement: ${formData.message}`;

  const whatsappUrl =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappBody
    )}`;

  window.open(whatsappUrl, "_blank");

  setIsSubmitted(true);

  setFormData({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
    budget: "",
    contactTime: "",
  });

  setAttachedFiles([]);
  setCurrentStep(1);

  setTimeout(() => {
    setIsSubmitted(false);
    router.push("/thank-you");
  }, 1500);

} catch (err: any) {
  console.error("Frontend Lead Capture Error:", err);

  setSubmitError(
    err.message || "Form submission failed. Please try again."
  );

} finally {
  setIsSubmitting(false);
};
    //this is the code for taking time less


  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      setAttachedFiles(prev => [...prev, ...newFiles]);
      setShowFilesPopup(true);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setAttachedFiles(prev => [...prev, ...newFiles]);
      setShowFilesPopup(true);
    }
  };

  // responsive layouts configuration
  const containerPadding =
    variant === 'compact' ? "p-4 md:p-5 rounded-[2rem]" :
      variant === 'large' ? "p-8 md:p-10 rounded-[3rem]" :
        "p-6 md:p-8 rounded-[2.5rem] shadow-slate-900/40";

  const titleSize =
    variant === 'compact' ? "text-sm mb-3" :
      variant === 'large' ? "text-xl mb-6" :
        "text-2xl mb-6";

  const formSpacing =
    variant === 'compact' ? "space-y-3" :
      variant === 'large' ? "space-y-5" :
        "space-y-4";

  const gridGap =
    variant === 'compact' ? "gap-3" :
      variant === 'large' ? "gap-5" :
        "gap-4";

  const labelSize =
    variant === 'compact' ? "text-[9px]" :
      variant === 'large' ? "text-[10px]" :
        "text-xs ml-1";

  const inputPadding =
    variant === 'compact' ? "px-3 py-1.5 text-xs rounded-xl" :
      variant === 'large' ? "px-5 py-3 text-sm rounded-xl" :
        "px-4 py-2.5 text-sm rounded-xl";

  const textareaRows =
    variant === 'compact' ? 2 :
      variant === 'large' ? 3 :
        3;

  const buttonPadding =
    variant === 'compact' ? "py-2 text-xs rounded-xl" :
      variant === 'large' ? "py-4 text-sm rounded-xl" :
        "py-3.5 text-sm rounded-xl shadow-xl shadow-midnight-blue/20";

  const defaultTitle =
    sourcePage === 'Home' || sourcePage === 'Contact Page'
      ? <>Send Us a <span className="text-accent">Message</span></>
      : <>Request a <span className="text-accent">Proposal</span></>;

  return (
    <div
      id={id}
      className={`glow-border relative overflow-hidden border border-white/10 bg-slate-950/40 shadow-2xl backdrop-blur-md transition-all duration-300 flex flex-col h-full ${containerPadding}`}
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-3xl -z-10" />
      <div className={`flex flex-wrap items-center justify-between gap-3 ${titleSize}`}>
        <h3 className="font-display font-extrabold text-white flex items-center gap-2">
          {title || defaultTitle}
        </h3>
        <div className="flex items-center gap-2">
          <a
            href="tel:+917044399907"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-accent hover:bg-accent hover:text-white transition-all text-xs font-bold tracking-wide shadow-sm"
            aria-label="Call +91 70443 99907"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">+91 70443 99907</span>
          </a>
          {!isOneStep && (
            <span className="text-xs font-bold text-white bg-primary-600 px-2.5 py-1 rounded-full shadow-md shadow-blue-500/20 whitespace-nowrap">Step {currentStep} of 2</span>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className={`flex-1 flex flex-col ${formSpacing}`}>
        {/* Error Notification */}
        {submitError && (
          <div className="p-3 text-xs bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-center font-semibold transition-all">
            {submitError}
          </div>
        )}

        {/* Hidden Honeypot Input */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            name="_honeypot"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="flex-1 flex flex-col relative overflow-hidden">
          <AnimatePresence mode={isOneStep ? undefined : "wait"}>
            {(currentStep === 1 || isOneStep) && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col flex-1"
              >
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridGap} mb-4`}>
                  {/* Full Name */}
                  <div className="space-y-1 text-left">
                    <label
                      htmlFor={`${id}-name`}
                      className={`form-field-label ml-0.5 mb-0.5 block ${labelSize}`}
                    >
                      Full Name *
                    </label>
                    <input
                      id={`${id}-name`}
                      type="text"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`bg-slate-900/60 border border-blue-500/20 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-slate-900/80 w-full transition-all duration-300 ${inputPadding}`}
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1 text-left">
                    <label
                      htmlFor={`${id}-phone`}
                      className={`form-field-label ml-0.5 mb-0.5 block ${labelSize}`}
                    >
                      Phone Number *
                    </label>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      required
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      className={`bg-slate-900/60 border border-blue-500/20 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-slate-900/80 w-full transition-all duration-300 ${inputPadding} ${errors.phone ? "border-rose-500/50 focus:border-rose-500" : ""}`}
                    />
                    {errors.phone && (
                      <span className="text-rose-500 font-semibold block text-[10px] mt-1 ml-0.5">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1 text-left">
                    <label
                      htmlFor={`${id}-email`}
                      className={`form-field-label ml-0.5 mb-0.5 block ${labelSize}`}
                    >
                      Email Address *
                    </label>
                    <input
                      id={`${id}-email`}
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      className={`bg-slate-900/60 border border-blue-500/20 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-slate-900/80 w-full transition-all duration-300 ${inputPadding} ${errors.email ? "border-rose-500/50 focus:border-rose-500" : ""}`}
                    />
                    {errors.email && (
                      <span className="text-rose-500 font-semibold block text-[10px] mt-1 ml-0.5">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Service Required */}
                  <div className="space-y-1 text-left">
                    <label
                      htmlFor={`${id}-service`}
                      className={`form-field-label ml-0.5 mb-0.5 block ${labelSize}`}
                    >
                      Service Required *
                    </label>
                    <div className="relative">
                      <select
                        id={`${id}-service`}
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={`bg-slate-900/60 border border-blue-500/20 text-white focus:outline-none focus:border-blue-500 focus:bg-slate-900/80 w-full transition-all duration-300 appearance-none cursor-pointer ${inputPadding} ${!formData.service ? "text-slate-500" : "text-white"}`}
                      >
                        <option value="" disabled className="bg-slate-950 text-slate-500">Select Service</option>
                        <option value="Website Development" className="bg-slate-950 text-white">Website Development</option>
                        <option value="Mobile App Development" className="bg-slate-950 text-white">Mobile App Development</option>
                        <option value="AI Automation" className="bg-slate-950 text-white">AI Automation</option>
                        <option value="Digital Marketing" className="bg-slate-950 text-white">Digital Marketing</option>
                        <option value="Software Development" className="bg-slate-950 text-white">Software Development</option>
                        <option value="CRM / Business Automation" className="bg-slate-950 text-white">CRM / Business Automation</option>
                        <option value="Shopify Development" className="bg-slate-950 text-white">Shopify Development</option>
                        <option value="WordPress Development" className="bg-slate-950 text-white">WordPress Development</option>
                        <option value="Other" className="bg-slate-950 text-white">Other</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Budget Range */}
                  <div className="space-y-1 text-left">
                    <label
                      htmlFor={`${id}-budget`}
                      className={`form-field-label ml-0.5 mb-0.5 block ${labelSize}`}
                    >
                      Budget Range *
                    </label>
                    <div className="relative">
                      <select
                        id={`${id}-budget`}
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className={`bg-slate-900/60 border border-blue-500/20 text-white focus:outline-none focus:border-blue-500 focus:bg-slate-900/80 w-full transition-all duration-300 appearance-none cursor-pointer ${inputPadding} ${!formData.budget ? "text-slate-500" : "text-white"}`}
                      >
                        <option value="" className="bg-slate-950 text-slate-500">Select Budget Range</option>
                        <option value="Below ₹25,000" className="bg-slate-950 text-white">Below ₹25,000</option>
                        <option value="₹25,000 – ₹50,000" className="bg-slate-950 text-white">₹25,000 – ₹50,000</option>
                        <option value="₹50,000 – ₹1,00,000" className="bg-slate-950 text-white">₹50,000 – ₹1,00,000</option>
                        <option value="Above ₹1,00,000" className="bg-slate-950 text-white">Above ₹1,00,000</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Preferred Contact Time */}
                  <div className="space-y-1 text-left">
                    <label
                      htmlFor={`${id}-contact-time`}
                      className={`form-field-label ml-0.5 mb-0.5 block ${labelSize}`}
                    >
                      Contact Time <span className="text-[10px] text-slate-500 lowercase normal-case">(Optional)</span>
                    </label>
                    <div className="relative">
                      <select
                        id={`${id}-contact-time`}
                        value={formData.contactTime}
                        onChange={(e) => setFormData({ ...formData, contactTime: e.target.value })}
                        className={`bg-slate-900/60 border border-blue-500/20 text-white focus:outline-none focus:border-blue-500 focus:bg-slate-900/80 w-full transition-all duration-300 appearance-none cursor-pointer ${inputPadding} ${!formData.contactTime ? "text-slate-500" : "text-white"}`}
                      >
                        <option value="" className="bg-slate-950 text-slate-500">Select Contact Time</option>
                        <option value="Morning" className="bg-slate-950 text-white">Morning</option>
                        <option value="Afternoon" className="bg-slate-950 text-white">Afternoon</option>
                        <option value="Evening" className="bg-slate-950 text-white">Evening</option>
                        <option value="Anytime" className="bg-slate-950 text-white">Anytime</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-grow min-h-[16px]" />

                {!isOneStep && (
                  <Button
                    type="button"
                    onClick={handleNextStep}
                    className={`w-full bg-midnight-blue text-white font-bold hover:bg-midnight-blue-hover transition-all flex items-center justify-center gap-2 shadow-lg border border-white/10 uppercase tracking-wider ${buttonPadding}`}
                  >
                    Next Step
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </motion.div>
            )}

            {(currentStep === 2 || isOneStep) && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col flex-1"
              >
                {/* Message / Requirement */}
                <div className="space-y-1 text-left mb-2">
                  <div className="flex justify-between items-center ml-0.5 mb-0.5">
                    <label
                      htmlFor={`${id}-message`}
                      className={`form-field-label block ${labelSize}`}
                    >
                      Message / Requirement *
                    </label>
                    <span className={`text-[10px] font-semibold transition-colors ${countWords(formData.message) >= 30 ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {countWords(formData.message)} / 30 words min
                    </span>
                  </div>
                  <textarea
                    id={`${id}-message`}
                    placeholder={variant === 'compact' ? "Tell us about your requirements (minimum 30 words)..." : "Tell us about your project requirements in detail (minimum 30 words)..."}
                    required
                    rows={textareaRows}
                    value={formData.message}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormData({ ...formData, message: val });
                      if (errors.message && countWords(val) >= 30) {
                        setErrors((prev) => ({ ...prev, message: '' }));
                      }
                    }}
                    className={`bg-slate-900/60 border border-blue-500/20 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:bg-slate-900/80 w-full transition-all duration-300 resize-none ${inputPadding} ${errors.message ? "border-rose-500/50 focus:border-rose-500" : ""}`}
                  />
                  {errors.message && (
                    <span className="text-rose-500 font-semibold block text-[10px] mt-1 ml-0.5">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Attach File Section */}
                <div className="space-y-1 text-left mb-2">
                  <label
                    htmlFor={`${id}-file`}
                    className={`form-field-label ml-0.5 mb-1 block ${labelSize}`}
                  >
                    Attach Document <span className="text-[10px] text-slate-500 lowercase normal-case">(Optional)</span>
                  </label>
                  <div
                    className={`relative w-full transition-all duration-300 rounded-xl border ${isDragging ? 'border-blue-500 bg-blue-50/10' : 'border-dashed border-blue-500/30'}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <input
                      id={`${id}-file`}
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      title="Click to attach files"
                    />
                    <div className={`bg-slate-900/60 text-slate-400 hover:bg-slate-900/80 w-full rounded-xl flex items-center justify-center p-4 relative overflow-hidden group`}>
                      {isDragging && (
                        <svg className="absolute inset-0 w-full h-full pointer-events-none rounded-xl" style={{ border: 'none' }}>
                          <rect x="0" y="0" width="100%" height="100%" fill="rgba(59,130,246,0.08)" rx="12" ry="12" stroke="#3b82f6" strokeWidth="2" strokeDasharray="10 10" className="animate-[marching-ants_1s_linear_infinite]" />
                        </svg>
                      )}
                      <div className="absolute inset-0 bg-blue-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
                      <div className="flex flex-col items-center gap-1.5 text-center relative z-0 pointer-events-none">
                        <Paperclip className={`w-5 h-5 transition-colors ${attachedFiles.length > 0 ? 'text-green-400' : 'text-accent'}`} />
                        <span className={`text-sm font-medium truncate max-w-xs px-2 ${attachedFiles.length > 0 ? 'text-white' : 'text-slate-300'}`}>
                          {attachedFiles.length > 0 ? `${attachedFiles.length} file(s) selected` : "Click to attach a file or drag and drop"}
                        </span>
                        <span className="text-[10px] text-slate-500">Multiple files allowed. PDF, DOCX, PNG, JPG</span>
                      </div>
                    </div>
                  </div>
                  {attachedFiles.length > 0 && (
                    <div className="flex items-center justify-end gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => setShowFilesPopup(true)}
                        className="text-xs font-bold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 transition-colors shadow-sm"
                      >
                        View Selected
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttachedFiles([])}
                        className="text-xs font-bold text-rose-500 hover:text-rose-600 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 transition-colors shadow-sm"
                      >
                        Clear All
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex-grow min-h-[16px]" />

                {/* DPDP Consent Checkbox */}
                <div className="mb-4 text-left">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative flex items-start pt-0.5">
                      <input
                        type="checkbox"
                        checked={consentGiven}
                        onChange={(e) => {
                          setConsentGiven(e.target.checked);
                          if (errors.consent) setErrors({ ...errors, consent: '' });
                        }}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 border-2 rounded-md transition-all flex items-center justify-center shrink-0 ${consentGiven ? 'bg-accent border-accent' : 'border-slate-600 bg-slate-900/60'}`}>
                        <ShieldCheck className={`w-3.5 h-3.5 text-white transition-opacity ${consentGiven ? 'opacity-100' : 'opacity-0'}`} />
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 leading-relaxed select-none mt-0.5">
                      I explicitly consent to SlingVerse processing my data to respond to my inquiry as per the <Link href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link>.
                    </span>
                  </label>
                  {errors.consent && (
                    <span className="text-rose-500 font-semibold block text-[10px] mt-2 ml-8">
                      {errors.consent}
                    </span>
                  )}
                </div>

                {/* Submit Action */}
                <div className="flex gap-3">
                  {!isOneStep && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                      className={`w-1/3 font-bold flex items-center justify-center border-white/10 hover:bg-white/5 text-slate-300 ${buttonPadding}`}
                    >
                      Back
                    </Button>
                  )}
                  <Button
                    type="submit"
                    isLoading={isSubmitting}
                    className={`${isOneStep ? 'w-full' : 'w-2/3'} bg-midnight-blue text-white font-bold hover:scale-[1.01] hover:bg-midnight-blue-hover transition-all flex items-center justify-center gap-2 shadow-lg border border-white/10 uppercase tracking-wider ${buttonPadding}`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>

      <AnimatePresence>
        {showFilesPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-6"
            onClick={(e) => { if (e.target === e.currentTarget) setShowFilesPopup(false); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border border-blue-100 rounded-2xl w-full max-w-sm p-5 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-slate-800 font-bold text-lg flex items-center gap-2">
                  Selected Files
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">{attachedFiles.length}</span>
                </h4>
                {attachedFiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setAttachedFiles([])}
                    className="text-xs text-rose-600 hover:text-rose-700 font-bold transition-colors bg-rose-50 hover:bg-rose-100 px-2.5 py-1 rounded-full border border-rose-100"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto max-h-48 space-y-2 mb-4 pr-2 custom-scrollbar">
                {attachedFiles.map((f, i) => (
                  <div key={i} className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100 hover:border-blue-100 transition-colors">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <Paperclip className="w-4 h-4 text-blue-500 shrink-0" />
                      <span className="text-xs text-slate-600 font-medium truncate" title={f.name}>{f.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAttachedFiles(prev => prev.filter((_, index) => index !== i))}
                      className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded p-1 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {attachedFiles.length === 0 && (
                  <p className="text-xs text-slate-500 font-medium text-center py-6 bg-slate-50 rounded-lg border border-slate-100 border-dashed">No files selected.</p>
                )}
              </div>

              <div className="flex flex-col gap-2 mt-auto">
                <label className="w-full bg-white hover:bg-slate-50 border border-blue-200 text-blue-600 hover:text-blue-700 text-sm font-bold py-2 rounded-xl text-center cursor-pointer transition-colors shadow-sm">
                  Add More Files
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileChange}
                    onClick={(e) => { (e.target as HTMLInputElement).value = ''; }}
                  />
                </label>
                <Button
                  type="button"
                  onClick={() => setShowFilesPopup(false)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2 rounded-xl shadow-md"
                >
                  OK
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 z-20"
          >
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-accent" />
            </div>
            <h4 className="text-lg font-bold mb-1 text-white">Form Submitted</h4>
            <p className="text-slate-300 text-xs">
              Thank you! Your inquiry was recorded successfully. Continuing to WhatsApp...
            </p>
            <Button
              variant="ghost"
              onClick={() => setIsSubmitted(false)}
              className="mt-4 text-accent font-bold hover:underline text-xs"
            >
              Fill again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
