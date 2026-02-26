/**
 * Email Service using AWS SES
 */
const EmailService = {
  /**
   * Send email using AWS SES
   */
  async sendEmail(options: {
    to: string;
    cc?: string[];
    subject: string;
    html: string;
    text?: string;
  }): Promise<any> {
    try {
      // Dynamically import SES SDK
      const { SESv2Client, SendEmailCommand } = await import('@aws-sdk/client-sesv2');

      const client = new SESv2Client({
        region: process.env.AWS_SES_REGION || 'us-east-2',
        credentials: {
          accessKeyId: process.env.AWS_SES_KEY || '',
          secretAccessKey: process.env.AWS_SES_SECRET || '',
        },
      });

      const command = new SendEmailCommand({
        FromEmailAddress: 'info@nazcar-rentacar.com',
        Destination: {
          ToAddresses: [options.to],
          ...(options.cc && options.cc.length > 0 && { CcAddresses: options.cc }),
        },
        Content: {
          Simple: {
            Subject: {
              Data: options.subject,
              Charset: 'UTF-8',
            },
            Body: {
              Html: {
                Data: options.html,
                Charset: 'UTF-8',
              },
              ...(options.text && {
                Text: {
                  Data: options.text,
                  Charset: 'UTF-8',
                },
              }),
            },
          },
        },
      });

      const response = await client.send(command);
      console.log('✅ Email sent successfully:', response.MessageId);
      return response;
    } catch (error) {
      console.error('❌ Error sending email:', error);
      throw error;
    }
  },

  /**
   * Send email with custom subject prefix
   */
  async sendLeadEmail(options: {
    to: string;
    cc?: string[];
    subject: string;
    html: string;
  }): Promise<any> {
    const subjectWithPrefix = `Lead Quitus presta atención - ${options.subject}`;
    return EmailService.sendEmail({
      ...options,
      subject: subjectWithPrefix,
    });
  },
};

export default EmailService;
