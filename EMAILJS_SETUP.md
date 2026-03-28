# EmailJS Setup Instructions

This portfolio uses EmailJS to send contact form messages directly to your Gmail inbox.

## Setup Steps

1. **Create an EmailJS Account**
   - Go to [https://www.emailjs.com/](https://www.emailjs.com/)
   - Sign up for a free account

2. **Add Email Service**
   - Go to Email Services in your dashboard
   - Click "Add New Service"
   - Select "Gmail" as your email service
   - Follow the instructions to connect your Gmail account
   - Copy your **Service ID** (e.g., `service_xxxxx`)

3. **Create Email Template**
   - Go to Email Templates in your dashboard
   - Click "Create New Template"
   - Use the following template variables:
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{message}}` - Message content
   - Set "To Email" to your Gmail address
   - Set "Subject" to something like "Portfolio Contact: {{from_name}}"
   - Copy your **Template ID** (e.g., `template_xxxxx`)

4. **Get Public Key**
   - Go to Account > API Keys
   - Copy your **Public Key** (e.g., `xxxxxxxxxxxxx`)

5. **Update Contact Component**
   - Open `src/components/Contact.jsx`
   - Replace the following placeholders:
     - `YOUR_SERVICE_ID` → Your Service ID
     - `YOUR_TEMPLATE_ID` → Your Template ID
     - `YOUR_PUBLIC_KEY` → Your Public Key (appears twice)
   - Update the email address in the `to_email` field if needed

## Example Configuration

```javascript
const serviceId = 'service_abc123'
const templateId = 'template_xyz789'
const publicKey = 'abcdefghijklmnop'
```

## Free Tier Limits

- 200 emails per month
- Perfect for portfolio websites

## Troubleshooting

- Make sure all IDs are correct
- Check that your Gmail service is active
- Verify your template variables match the code
- Check browser console for error messages
