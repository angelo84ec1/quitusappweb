"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Email Service using AWS SES
 */
const EmailService = {
    /**
     * Send email using AWS SES
     */
    async sendEmail(options) {
        try {
            // Dynamically import SES SDK
            const { SESv2Client, SendEmailCommand } = await Promise.resolve().then(() => __importStar(require('@aws-sdk/client-sesv2')));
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
        }
        catch (error) {
            console.error('❌ Error sending email:', error);
            throw error;
        }
    },
    /**
     * Send email with custom subject prefix
     */
    async sendLeadEmail(options) {
        const subjectWithPrefix = `Lead Quitus presta atención - ${options.subject}`;
        return EmailService.sendEmail({
            ...options,
            subject: subjectWithPrefix,
        });
    },
};
exports.default = EmailService;
