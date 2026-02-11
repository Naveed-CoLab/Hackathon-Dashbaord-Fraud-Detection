# Email Notification Setup Guide

## Overview
The Guardian AI dashboard now sends automatic email notifications to customers when transactions are:
- ✅ **Approved** - Confirmation of successful payment
- 💰 **Refunded** - Notification that refund will appear in 10 business days
- 🚫 **Blocked** - Security alert about blocked transaction

## Setup Instructions

### 1. Sign up for Resend (Free Tier)

1. Go to [https://resend.com](https://resend.com)
2. Sign up for a free account (includes 100 emails/day, 3,000/month)
3. Verify your email address
4. Add and verify your sending domain (or use their test domain for development)
5. Generate an API key from the dashboard

### 2. Deploy the Email Edge Function

```bash
# Navigate to your project root
cd f:\Hackathon 2\pixel-perfect

# Deploy the send-email function
supabase functions deploy send-email

# Set the Resend API key as a secret
supabase secrets set RESEND_API_KEY=re_your_actual_api_key_here
```

### 3. Test the Email Function

You can test the email function directly:

```bash
curl -i --location --request POST 'https://llpegsfivbtolwqdrago.supabase.co/functions/v1/send-email' \
  --header 'Authorization: Bearer YOUR_SUPABASE_ANON_KEY' \
  --header 'Content-Type: application/json' \
  --data '{
    "to": "test@example.com",
    "subject": "Test Email",
    "html": "<h1>Test</h1>",
    "action": "test"
  }'
```

### 4. How It Works

When a user clicks any action button in the Review Panel:

1. **Client Action**: Button click triggers server action
2. **Database Update**: Transaction status updated in Supabase
3. **Email Template**: Beautiful HTML email generated based on action
4. **Email Sent**: Resend API sends email to customer
5. **UI Update**: Success message shown, page revalidated

### Email Templates

#### Approval Email
- ✅ Success icon and green branding
- Transaction amount highlighted
- Timeline for statement appearance (1-3 days)
- Thank you message

#### Refund Email
- ⚠️ Warning icon and amber branding
- Clear refund information
- **Important**: States refund takes up to **10 business days**
- Explanation of refund process
- Reassurance about no fees

#### Block Email
- 🚫 Error icon and red branding
- Security alert messaging
- Instructions for legitimate customers
- Warning for fraudulent attempts
- Recommendations for account security

### Email Customization

To customize email templates, edit:
```
src/app/actions/transaction-actions.ts
```

Functions:
- `getApprovalEmail()` - Approval template
- `getRefundEmail()` - Refund template (includes 10 business days notice)
- `getBlockEmail()` - Block/security alert template

### Environment Variables

Make sure your `.env` file has:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### Supabase Edge Function Secrets

Set these in Supabase:
```bash
supabase secrets set RESEND_API_KEY=re_your_key_here
```

### Testing in Development

For development, Resend allows you to:
1. Use their test domain (@resend.dev)
2. Send to verified email addresses only
3. View all sent emails in their dashboard
4. See delivery status and open rates

### Production Considerations

1. **Domain Verification**: Verify your sending domain in Resend
2. **Rate Limits**: Free tier = 3,000 emails/month
3. **Email Deliverability**: Use a real domain, not @resend.dev
4. **Error Handling**: Emails are sent asynchronously, failures are logged
5. **Unsubscribe**: Add unsubscribe links if required by your jurisdiction

### Troubleshooting

**Emails not sending?**
- Check Resend API key is set correctly
- Verify Edge Function is deployed
- Check Supabase logs: `supabase functions logs send-email`
- Ensure recipient email is valid

**Emails going to spam?**
- Verify your sending domain
- Set up SPF, DKIM, and DMARC records
- Use Resend's domain verification guide

**Rate limits exceeded?**
- Upgrade Resend plan
- Implement email queueing
- Batch notifications

### Alternative Email Services

If you prefer a different service, modify the Edge Function to use:
- **SendGrid** - 100 emails/day free
- **Mailgun** - 5,000 emails/month free
- **Amazon SES** - $0.10 per 1,000 emails
- **Postmark** - 100 emails/month free

### Support

For issues with:
- **Resend**: [https://resend.com/docs](https://resend.com/docs)
- **Supabase Edge Functions**: [https://supabase.com/docs/guides/functions](https://supabase.com/docs/guides/functions)
- **Guardian AI**: Check application logs in Supabase dashboard
