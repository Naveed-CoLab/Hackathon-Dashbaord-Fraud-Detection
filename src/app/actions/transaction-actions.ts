"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

interface EmailTemplate {
  subject: string;
  html: string;
}

function getApprovalEmail(customerName: string, amount: number, currency: string): EmailTemplate {
  return {
    subject: "Transaction Approved - Guardian AI",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .success-icon { font-size: 48px; margin-bottom: 20px; }
          .amount { font-size: 32px; font-weight: bold; color: #10b981; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Guardian AI</h1>
          </div>
          <div class="content">
            <div class="success-icon">✅</div>
            <h2>Transaction Approved!</h2>
            <p>Dear ${customerName || "Valued Customer"},</p>
            <p>Great news! Your transaction has been successfully approved by our Guardian AI fraud detection system.</p>
            <div class="amount">
              ${new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(amount / 100)}
            </div>
            <p><strong>What happens next?</strong></p>
            <ul>
              <li>Your payment has been processed successfully</li>
              <li>You should receive your order confirmation shortly</li>
              <li>The amount will appear on your statement within 1-3 business days</li>
            </ul>
            <p>Thank you for your business!</p>
            <p>If you have any questions, please don't hesitate to contact our support team.</p>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Guardian AI. All rights reserved.</p>
            <p>This is an automated message from our fraud detection system.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };
}

function getRefundEmail(customerName: string, amount: number, currency: string): EmailTemplate {
  return {
    subject: "Transaction Refunded - Guardian AI",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .warning-icon { font-size: 48px; margin-bottom: 20px; }
          .amount { font-size: 32px; font-weight: bold; color: #f59e0b; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
          .info-box { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Guardian AI</h1>
          </div>
          <div class="content">
            <div class="warning-icon">⚠️</div>
            <h2>Transaction Refunded</h2>
            <p>Dear ${customerName || "Valued Customer"},</p>
            <p>We regret to inform you that we are unable to process your transaction at this time, and a full refund has been initiated.</p>
            <div class="amount">
              ${new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(amount / 100)}
            </div>
            <div class="info-box">
              <strong>Important Information:</strong>
              <p style="margin: 10px 0 0 0;">Your refund will take up to <strong>10 business days</strong> to appear on your bank statement, depending on your financial institution.</p>
            </div>
            <p><strong>What you should know:</strong></p>
            <ul>
              <li>The full amount will be refunded to your original payment method</li>
              <li>You may see the pending charge until the refund is processed</li>
              <li>Some banks process refunds faster than others</li>
              <li>You will not be charged any fees for this refund</li>
            </ul>
            <p>We apologize for any inconvenience this may have caused. If you believe this was done in error or have any questions, please contact our support team immediately.</p>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Guardian AI. All rights reserved.</p>
            <p>This is an automated message from our fraud detection system.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };
}

function getBlockEmail(customerName: string, amount: number, currency: string): EmailTemplate {
  return {
    subject: "Transaction Blocked - Guardian AI Security Alert",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .error-icon { font-size: 48px; margin-bottom: 20px; }
          .amount { font-size: 32px; font-weight: bold; color: #ef4444; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
          .alert-box { background: #fee2e2; border-left: 4px solid #ef4444; padding: 15px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Guardian AI</h1>
          </div>
          <div class="content">
            <div class="error-icon">🚫</div>
            <h2>Transaction Blocked</h2>
            <p>Dear ${customerName || "Customer"},</p>
            <p>Our Guardian AI fraud detection system has identified and blocked a suspicious transaction on your account for security purposes.</p>
            <div class="amount">
              ${new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(amount / 100)}
            </div>
            <div class="alert-box">
              <strong>Security Alert:</strong>
              <p style="margin: 10px 0 0 0;">This transaction has been blocked due to unusual activity patterns detected by our fraud prevention system.</p>
            </div>
            <p><strong>If this was you:</strong></p>
            <ul>
              <li>Please contact our support team to verify your identity</li>
              <li>We will work with you to complete your legitimate transaction</li>
              <li>Additional verification may be required</li>
            </ul>
            <p><strong>If this was NOT you:</strong></p>
            <ul>
              <li>Your account may be compromised</li>
              <li>Contact our support team immediately</li>
              <li>We recommend changing your password</li>
              <li>Review your recent account activity</li>
            </ul>
            <p>Your security is our top priority. Thank you for your understanding.</p>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Guardian AI. All rights reserved.</p>
            <p>This is an automated security message from our fraud detection system.</p>
          </div>
        </div>
      </body>
      </html>
    `,
  };
}

async function sendEmail(to: string, template: EmailTemplate, action: string) {
  const emailFunctionUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(
    "/rest/v1",
    ""
  ) + "/functions/v1/send-email";

  try {
    const response = await fetch(emailFunctionUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        to,
        subject: template.subject,
        html: template.html,
        action,
      }),
    });

    if (!response.ok) {
      console.error("Failed to send email:", await response.text());
    }
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

export async function approveTransaction(transactionId: string) {
  const supabase = await createClient();

  // Get transaction details
  const { data: transaction, error: fetchError } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", transactionId)
    .single();

  if (fetchError || !transaction) {
    return { success: false, error: "Transaction not found" };
  }

  // Update transaction status
  const { error: updateError } = await supabase
    .from("transactions")
    .update({ status: "APPROVED" })
    .eq("id", transactionId);

  if (updateError) {
    return { success: false, error: updateError.message };
  }

  // Send approval email
  if (transaction.customer_email) {
    const emailTemplate = getApprovalEmail(
      transaction.customer_name,
      transaction.amount,
      transaction.currency
    );
    await sendEmail(transaction.customer_email, emailTemplate, "approved");
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function refundTransaction(transactionId: string) {
  const supabase = await createClient();

  // Get transaction details
  const { data: transaction, error: fetchError } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", transactionId)
    .single();

  if (fetchError || !transaction) {
    return { success: false, error: "Transaction not found" };
  }

  // Update transaction status
  const { error: updateError } = await supabase
    .from("transactions")
    .update({ status: "REFUNDED" })
    .eq("id", transactionId);

  if (updateError) {
    return { success: false, error: updateError.message };
  }

  // Send refund email
  if (transaction.customer_email) {
    const emailTemplate = getRefundEmail(
      transaction.customer_name,
      transaction.amount,
      transaction.currency
    );
    await sendEmail(transaction.customer_email, emailTemplate, "refunded");
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function blockTransaction(transactionId: string) {
  const supabase = await createClient();

  // Get transaction details
  const { data: transaction, error: fetchError } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", transactionId)
    .single();

  if (fetchError || !transaction) {
    return { success: false, error: "Transaction not found" };
  }

  // Update transaction status
  const { error: updateError } = await supabase
    .from("transactions")
    .update({ status: "BLOCKED" })
    .eq("id", transactionId);

  if (updateError) {
    return { success: false, error: updateError.message };
  }

  // Send block notification email
  if (transaction.customer_email) {
    const emailTemplate = getBlockEmail(
      transaction.customer_name,
      transaction.amount,
      transaction.currency
    );
    await sendEmail(transaction.customer_email, emailTemplate, "blocked");
  }

  revalidatePath("/dashboard");
  return { success: true };
}
