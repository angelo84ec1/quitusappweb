"use strict";
/**
 * Email Test Routes
 * Routes for testing email functionality
 */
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
exports.default = {
    routes: [
        {
            method: 'POST',
            path: '/api/email-test/send',
            handler: async (ctx) => {
                try {
                    const EmailService = (await Promise.resolve().then(() => __importStar(require('../../../services/email')))).default;
                    const { to, subject, message } = ctx.request.body;
                    if (!to || !subject || !message) {
                        ctx.throw(400, 'Missing required fields: to, subject, message');
                    }
                    // Validate email format
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(to)) {
                        ctx.throw(400, 'Invalid email format');
                    }
                    // Create HTML content
                    const htmlContent = `
            <h2>Email de Prueba - Quitus Rent a Car</h2>
            <p><strong>Mensaje:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
            <hr>
            <p style="color: #999; font-size: 12px;">
              Este es un email de prueba enviado desde el panel de administración de Quitus Rent a Car
            </p>
          `;
                    // Send test email
                    const response = await EmailService.sendEmail({
                        to: to,
                        subject: subject,
                        html: htmlContent,
                    });
                    ctx.status = 200;
                    ctx.body = {
                        success: true,
                        message: 'Test email sent successfully',
                        messageId: response.MessageId,
                        details: {
                            to: to,
                            subject: subject,
                            timestamp: new Date().toISOString(),
                        },
                    };
                }
                catch (error) {
                    console.error('Error sending test email:', error);
                    ctx.status = 500;
                    ctx.body = {
                        success: false,
                        error: error instanceof Error ? error.message : 'Failed to send test email',
                    };
                }
            },
            config: {
                auth: false,
                description: 'Send a test email',
            },
        },
        {
            method: 'GET',
            path: '/api/email-test/status',
            handler: async (ctx) => {
                try {
                    // Check if AWS SES credentials are configured
                    const hasAccessKey = !!process.env.AWS_SES_KEY;
                    const hasSecretKey = !!process.env.AWS_SES_SECRET;
                    ctx.status = 200;
                    ctx.body = {
                        service: 'Quitus Rent a Car Email Service',
                        status: 'operational',
                        awsConfigured: hasAccessKey && hasSecretKey,
                        details: {
                            fromEmail: 'info@nazcar-rentacar.com',
                            region: 'us-east-1',
                            credentials: {
                                accessKey: hasAccessKey ? '***configured***' : 'NOT CONFIGURED',
                                secretKey: hasSecretKey ? '***configured***' : 'NOT CONFIGURED',
                            },
                            timestamp: new Date().toISOString(),
                        },
                    };
                }
                catch (error) {
                    ctx.status = 500;
                    ctx.body = {
                        status: 'error',
                        error: error instanceof Error ? error.message : 'Unknown error',
                    };
                }
            },
            config: {
                auth: false,
                description: 'Check email service status',
            },
        },
    ],
};
