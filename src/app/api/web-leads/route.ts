import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

type EmailDeliveryResult = {
  notificationSent: boolean;
  clientReplySent: boolean;
};

async function sendEmailNotification(leadData: any): Promise<EmailDeliveryResult> {
  const smtpUser = process.env.GOOGLE_SMTP_USER?.trim();
  const smtpAppPassword = process.env.GOOGLE_SMTP_APP_PASSWORD?.replace(/\s/g, '');
  const recipient = process.env.LEAD_NOTIFICATION_EMAIL?.trim();
  const fromName = process.env.LEAD_FROM_NAME?.trim() || 'SlingVerse Leads';

  if (!smtpUser || !smtpAppPassword || !recipient) {
    console.warn(
      'GOOGLE_SMTP_USER, GOOGLE_SMTP_APP_PASSWORD, or LEAD_NOTIFICATION_EMAIL is not set. Skipping email alert.'
    );
    return { notificationSent: false, clientReplySent: false };
  }

  const rows = [
    ['Lead ID', leadData.lead_id || 'N/A'],
    ['Submitted At', leadData.submitted_at || new Date().toISOString()],
    ['Full Name', leadData.full_name || 'N/A'],
    ['Phone Number', leadData.phone_number || 'N/A'],
    ['Email Address', leadData.email_address || 'Not provided'],
    ['Service Required', leadData.service_required || 'N/A'],
    ['Budget Range', leadData.budget_range || 'N/A'],
    ['Preferred Contact Time', leadData.preferred_contact_time || 'Flexible'],
    ['Lead Source', leadData.lead_source || 'Website'],
    ['Source Page', leadData.page_url || 'N/A'],
    ['Campaign', leadData.utm_campaign || 'N/A'],
    ['GCLID', leadData.gclid || 'N/A'],
  ];

  const detailsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px;border:1px solid #e5e7eb;font-weight:600">${escapeHtml(label)}</td><td style="padding:8px;border:1px solid #e5e7eb">${escapeHtml(value)}</td></tr>`
    )
    .join('');

  const attachmentNames = Array.isArray(leadData.attached_files)
    ? leadData.attached_files
      .map((file: any) => escapeHtml(file?.name || 'Attachment'))
      .join(', ')
    : '';

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpAppPassword,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    await transporter.sendMail({
      from: { name: fromName, address: smtpUser },
      to: recipient.split(',').map((email) => email.trim()).filter(Boolean),
      replyTo: leadData.email_address || undefined,
      subject: `New SlingVerse lead: ${leadData.full_name || leadData.lead_id || 'Website enquiry'}`,
      html: `
        <div style="font-family:Arial,sans-serif;color:#111827;max-width:700px;margin:auto">
          <h2 style="color:#4f46e5">New website lead received</h2>
          <table style="border-collapse:collapse;width:100%">${detailsHtml}</table>
          <h3 style="margin-top:24px">Requirement / Details</h3>
          <p style="white-space:pre-wrap">${escapeHtml(leadData.message || 'N/A')}</p>
          ${attachmentNames ? `<p><strong>Attached files:</strong> ${attachmentNames}</p>` : ''}
        </div>
      `,
    });

    console.log('Successfully dispatched lead notification by email.');

    let clientReplySent = false;
    if (leadData.email_address) {
      try {
        await transporter.sendMail({
          from: { name: fromName, address: smtpUser },
          to: leadData.email_address,
          replyTo: smtpUser,
          subject: 'Thank you for contacting SlingVerse',
          html: `
            <div style="font-family:Arial,sans-serif;color:#111827;max-width:640px;margin:auto;line-height:1.6">
              <h2 style="color:#4f46e5">Thank you for choosing SlingVerse</h2>
              <p>Hi ${escapeHtml(leadData.full_name || 'there')},</p>
              <p>Thank you for choosing SlingVerse. We have received your inquiry for <strong>${escapeHtml(leadData.service_required || 'our services')}</strong>.</p>
              <p>One of our executive will review your request and will get back to you as soon as possible.</p>
              <p style="margin-top:28px">Best regards,<br><strong>SlingVerse Team</strong></p>
            </div>
          `,
          text: `Hi ${leadData.full_name || 'there'},\n\nThank you for contacting SlingVerse. We have received your requirement for ${leadData.service_required || 'our services'}. One of our executive will review your request and will get back to you as soon as possible.\n\nBest regards,\nSlingVerse Team`,
        });
        clientReplySent = true;
        console.log('Successfully dispatched automatic reply to the lead.');
      } catch (clientReplyError) {
        console.error('Error sending automatic reply to the lead:', clientReplyError);
      }
    }

    return { notificationSent: true, clientReplySent };
  } catch (emailError) {
    console.error('Error sending lead notification by email:', emailError);
    return { notificationSent: false, clientReplySent: false };
  }
}

// Helper function to post rich embed notification to Discord Webhook
async function sendDiscordNotification(leadData: any): Promise<boolean> {
  const discordWebhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();
  if (!discordWebhookUrl) {
    console.warn('DISCORD_WEBHOOK_URL environment variable is not set. Skipping Discord alert.');
    return false;
  }

  try {
    const fields = [
      { name: '👤 Full Name', value: leadData.full_name || 'N/A', inline: true },
      { name: '📞 Phone Number', value: leadData.phone_number || 'N/A', inline: true },
      { name: '✉️ Email Address', value: leadData.email_address || 'Not Provided', inline: true },
      { name: '💼 Service Required', value: leadData.service_required || 'N/A', inline: true },
      { name: '💰 Budget Range', value: leadData.budget_range || 'N/A', inline: true },
      { name: '⏰ Preferred Contact Time', value: leadData.preferred_contact_time || 'Flexible', inline: true },
    ];

    if (leadData.page_url) {
      fields.push({ name: '🌐 Source Page', value: leadData.page_url, inline: false });
    }

    if (leadData.utm_source || leadData.gclid) {
      const utmInfo = [
        leadData.utm_source ? `Source: ${leadData.utm_source}` : '',
        leadData.utm_medium ? `Medium: ${leadData.utm_medium}` : '',
        leadData.utm_campaign ? `Campaign: ${leadData.utm_campaign}` : '',
        leadData.gclid ? `GCLID: ${leadData.gclid}` : '',
      ].filter(Boolean).join(' | ');

      fields.push({ name: '📊 Campaign / Ads Attribution', value: utmInfo, inline: false });
    }

    if (leadData.message) {
      const truncatedMessage = leadData.message.length > 1000
        ? leadData.message.substring(0, 997) + '...'
        : leadData.message;
      fields.push({ name: '📝 Requirement / Details', value: truncatedMessage, inline: false });
    }

    // Format attached files field if present
    const hasFiles = Array.isArray(leadData.attached_files) && leadData.attached_files.length > 0;
    if (hasFiles) {
      const fileSummary = leadData.attached_files.map((f: any) => {
        const sizeStr = f.size ? ` (${(f.size / 1024).toFixed(1)} KB)` : '';
        return `• **${f.name || 'File'}**${sizeStr}`;
      }).join('\n');
      fields.push({ name: `📎 Attached Files (${leadData.attached_files.length})`, value: fileSummary, inline: false });
    }

    const payload = {
      username: 'SlingVerse Web Leads',
      avatar_url: 'https://slingverse.in/favicon.ico',
      embeds: [
        {
          title: `🚨 New Web Lead Received (${leadData.lead_id || 'ID Pending'})`,
          color: 0x6366f1, // Sleek Indigo accent
          fields: fields,
          footer: {
            text: `SlingVerse Web Leads System • Source: ${leadData.lead_source || 'Website'}`,
          },
          timestamp: new Date().toISOString(),
        },
      ],
    };

    let discordResponse: Response;

    if (hasFiles) {
      try {
        const formData = new FormData();
        formData.append('payload_json', JSON.stringify(payload));

        leadData.attached_files.forEach((fileObj: any, index: number) => {
          if (fileObj.base64) {
            const buffer = Buffer.from(fileObj.base64, 'base64');
            const file = new File([buffer], fileObj.name || `attachment_${index}`, {
              type: fileObj.type || 'application/octet-stream',
            });
            formData.append(`files[${index}]`, file);
          }
        });

        discordResponse = await fetch(discordWebhookUrl, {
          method: 'POST',
          body: formData,
          signal: AbortSignal.timeout(15000), // 15-second timeout for file uploads
        });
      } catch (fileAttachError) {
        console.error('Multipart file upload to Discord failed, falling back to JSON embed payload:', fileAttachError);
        // Fall back to JSON embed dispatch
        discordResponse = await fetch(discordWebhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(8000),
        });
      }
    } else {
      discordResponse = await fetch(discordWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000), // 8-second timeout for JSON
      });
    }

    if (!discordResponse.ok) {
      const errorText = await discordResponse.text();
      console.error('Discord Webhook responded with error status:', discordResponse.status, errorText);
      return false;
    }

    console.log('Successfully dispatched lead notification to Discord channel.');
    return true;
  } catch (discordError) {
    console.error('Error sending lead to Discord Webhook:', discordError);
    return false;
  }
}

export async function POST(request: Request) {
  try {
    // 1. Parse request payload first
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON payload.' },
        { status: 400 }
      );
    }

    const {
      full_name,
      phone_number,
      email_address,
      service_required,
      message,
      _honeypot,
    } = body;

    // 2. Honeypot check for bot protection (reject silently by returning success without storing)
    if (_honeypot && String(_honeypot).trim() !== '') {
      console.warn('Bot submission detected via _honeypot field.');
      return NextResponse.json({ success: true, bot: true });
    }

    // 3. Validate required fields
    if (!full_name || !full_name.trim()) {
      return NextResponse.json({ success: false, error: 'Full Name is required.' }, { status: 400 });
    }
    if (!phone_number || !phone_number.trim()) {
      return NextResponse.json({ success: false, error: 'Phone Number is required.' }, { status: 400 });
    }
    if (!service_required || !service_required.trim()) {
      return NextResponse.json({ success: false, error: 'Service Required is required.' }, { status: 400 });
    }
    if (!message || !message.trim()) {
      return NextResponse.json({ success: false, error: 'Message / Requirement is required.' }, { status: 400 });
    }

    // 4. Basic phone format validation
    const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
    if (!phoneRegex.test(phone_number)) {
      return NextResponse.json({ success: false, error: 'Invalid Phone Number format.' }, { status: 400 });
    }

    // 5. Optional email validation if provided
    if (email_address && email_address.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email_address)) {
        return NextResponse.json({ success: false, error: 'Invalid Email Address format.' }, { status: 400 });
      }
    }

    // 6. Check environment variables
    const webhookUrl = (
      process.env.GOOGLE_APPS_SCRIPT_LEAD_WEBHOOK_URL ||
      process.env.GOOGLE_SCRIPT_URL ||
      ''
    ).trim();

    const isGoogleScriptValid =
      webhookUrl !== '' && !webhookUrl.includes('YOUR_DEPLOYMENT_ID_HERE');
    const discordWebhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();
    const isDiscordValid = Boolean(discordWebhookUrl && discordWebhookUrl !== '');

    if (!isGoogleScriptValid && !isDiscordValid) {
      console.error('Server Configuration Error: Neither GOOGLE_SCRIPT_URL nor DISCORD_WEBHOOK_URL is configured.');
      return NextResponse.json(
        { success: false, error: 'Server configuration error. Please configure at least one notification webhook.' },
        { status: 500 }
      );
    }

    let googleAppsScriptSuccess = false;
    let discordSuccess = false;
    let emailSuccess = false;
    let clientReplySuccess = false;

    // 7. Dispatch Discord Notification if configured (safe try/catch)
    if (isDiscordValid) {
      try {
        discordSuccess = await sendDiscordNotification(body);
      } catch (err) {
        console.error('Discord notification failed safely:', err);
      }
    }

    // Dispatch the internal notification and client acknowledgement through Google SMTP.
    try {
      const emailResult = await sendEmailNotification(body);
      emailSuccess = emailResult.notificationSent;
      clientReplySuccess = emailResult.clientReplySent;
    } catch (err) {
      console.error('Email notification failed safely:', err);
    }

    // 8. Dispatch to Google Apps Script if configured (safe try/catch)
    if (isGoogleScriptValid) {
      console.log('Forwarding web lead to Apps Script:', webhookUrl);
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(15000), // 15-second timeout
        });

        const text = await response.text();
        console.log('Apps Script raw response:', text);

        let result;
        try {
          result = JSON.parse(text);
          googleAppsScriptSuccess = result.success === true || result.status === 'success';
        } catch (parseError) {
          console.error('Failed to parse Apps Script response as JSON. Raw text:', text);
        }
      } catch (fetchError: any) {
        console.error('Fetch error to Apps Script Web App:', fetchError);
      }
    }

    // 9. If either target succeeded (or Discord was attempted), return success
    if (discordSuccess || googleAppsScriptSuccess || isDiscordValid) {
      return NextResponse.json({
        success: true,
        lead_id: body.lead_id,
        discord_sent: discordSuccess,
        sheets_sent: googleAppsScriptSuccess,
        email_sent: emailSuccess,
        client_reply_sent: clientReplySuccess,
      });
    }

    // If both failed or were unconfigured, return error
    return NextResponse.json(
      { success: false, error: 'Failed to record lead. Please try again or contact support.' },
      { status: 502 }
    );
  } catch (error: any) {
    console.error('API /api/web-leads error handler caught:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
