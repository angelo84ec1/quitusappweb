"use strict";
/**
 * Email Controller for Contacto API
 * Handles email sending for contact form submissions
 * Saves contact information to database
 */
Object.defineProperty(exports, "__esModule", { value: true });
// Email template for admin - Professional HTML design
const getAdminEmailTemplate = (nombre, email, asunto, mensaje, telefono) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 0; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px 20px; text-align: center; }
    .header h1 { margin: 0; font-size: 28px; }
    .header p { margin: 5px 0 0 0; font-size: 14px; opacity: 0.9; }
    .content { padding: 30px; }
    .section { margin-bottom: 25px; }
    .section-title { color: #333; font-weight: bold; font-size: 14px; margin-bottom: 10px; text-transform: uppercase; border-bottom: 2px solid #667eea; padding-bottom: 5px; }
    .field { margin-bottom: 12px; }
    .field-label { color: #666; font-size: 12px; font-weight: bold; text-transform: uppercase; }
    .field-value { color: #333; font-size: 14px; margin-top: 3px; }
    .message-box { background-color: #f9f9f9; border-left: 4px solid #667eea; padding: 15px; margin: 15px 0; border-radius: 4px; }
    .footer { background-color: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #999; border-top: 1px solid #eee; }
    .cta-button { background-color: #667eea; color: white; padding: 12px 30px; text-align: center; border-radius: 4px; text-decoration: none; display: inline-block; margin-top: 15px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚗 Nuevo Contacto</h1>
      <p>Quitus Rent a Car - Panel de Administración</p>
    </div>

    <div class="content">
      <div class="section">
        <div class="section-title">📋 Información del Contacto</div>
        <div class="field">
          <div class="field-label">Nombre</div>
          <div class="field-value">${nombre}</div>
        </div>
        <div class="field">
          <div class="field-label">Email</div>
          <div class="field-value"><a href="mailto:${email}">${email}</a></div>
        </div>
        ${telefono ? `
        <div class="field">
          <div class="field-label">Teléfono</div>
          <div class="field-value"><a href="tel:${telefono}">${telefono}</a></div>
        </div>
        ` : ''}
        <div class="field">
          <div class="field-label">Asunto</div>
          <div class="field-value">${asunto}</div>
        </div>
      </div>

      <div class="section">
        <div class="section-title">💬 Mensaje</div>
        <div class="message-box">
          ${mensaje.replace(/\n/g, '<br>')}
        </div>
      </div>

      <div class="section" style="text-align: center;">
        <p><strong>Responde rápidamente a este cliente para mejorar la satisfacción.</strong></p>
        <a href="mailto:${email}" class="cta-button">Responder al Cliente</a>
      </div>
    </div>

    <div class="footer">
      <p>Este mensaje fue enviado automáticamente desde el formulario de contacto de Quitus Rent a Car.</p>
      <p><strong>No responda a este correo.</strong> Use el botón "Responder al Cliente" arriba.</p>
    </div>
  </div>
</body>
</html>
`;
// Email template for user confirmation
const getUserConfirmationTemplate = (nombre, asunto, mensaje) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
    .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 0; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px 20px; text-align: center; }
    .header h1 { margin: 0; font-size: 28px; }
    .header p { margin: 5px 0 0 0; font-size: 14px; opacity: 0.9; }
    .content { padding: 30px; }
    .greeting { font-size: 16px; color: #333; margin-bottom: 20px; }
    .check-box { background-color: #f0f8ff; border-left: 4px solid #667eea; padding: 15px; margin: 20px 0; border-radius: 4px; }
    .footer { background-color: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #999; border-top: 1px solid #eee; }
    .contact-info { background-color: #f9f9f9; padding: 15px; border-radius: 4px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✅ Contacto Recibido</h1>
      <p>Quitus Rent a Car</p>
    </div>

    <div class="content">
      <div class="greeting">
        <p>¡Hola <strong>${nombre}</strong>!</p>
        <p>Gracias por contactarnos. Hemos recibido tu mensaje y nos pondremos en contacto contigo muy pronto.</p>
      </div>

      <div class="check-box">
        <p><strong>✓ Tu mensaje fue guardado correctamente</strong></p>
        <p>Nuestro equipo lo revisará y responderá a la brevedad.</p>
      </div>

      <div class="contact-info">
        <p><strong>Resumen de tu contacto:</strong></p>
        <ul style="margin: 10px 0;">
          <li><strong>Asunto:</strong> ${asunto}</li>
          <li><strong>Fecha:</strong> ${new Date().toLocaleDateString('es-ES')}</li>
        </ul>
      </div>

      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
        <p>Si tienes preguntas adicionales, puedes responder a este correo o visitarnos en:</p>
        <p><strong>🌐 www.quitus-rentacar.com</strong></p>
        <p><strong>📧 info@nazcar-rentacar.com</strong></p>
      </div>
    </div>

    <div class="footer">
      <p>© 2026 Quitus Rent a Car. Todos los derechos reservados.</p>
    </div>
  </div>
</body>
</html>
`;
exports.default = {
    /**
     * Send email and save contact to database
     */
    async sendContactEmail(ctx) {
        try {
            const { nombre, email, asunto, mensaje, telefono } = ctx.request.body;
            if (!nombre || !email || !asunto || !mensaje) {
                ctx.throw(400, 'Missing required fields: nombre, email, asunto, mensaje');
            }
            // Save contact to database
            const contactoGuardado = await strapi.entityService.create('api::contacto.contacto', {
                data: {
                    nombre,
                    email,
                    asunto,
                    mensaje,
                    telefono: telefono || '',
                    aceptaPrivacidad: true,
                    fecha_creacion: new Date(),
                    leido: false,
                },
            });
            console.log('✅ Contacto guardado en BD:', contactoGuardado.id);
            // Get Strapi email service
            const emailService = strapi.plugins.email.services.email;
            // Send email to admin with professional template
            await emailService.send({
                to: 'info@nazcar-rentacar.com',
                subject: `Lead Quitus presta atención - ${asunto}`,
                html: getAdminEmailTemplate(nombre, email, asunto, mensaje, telefono),
            });
            console.log('✅ Email enviado al administrador');
            // Send confirmation to user
            await emailService.send({
                to: email,
                subject: 'Confirmación de contacto - Quitus Rent a Car',
                html: getUserConfirmationTemplate(nombre, asunto, mensaje),
            });
            console.log('✅ Confirmación enviada al usuario');
            ctx.status = 200;
            ctx.body = {
                success: true,
                message: 'Email sent successfully',
                contactoId: contactoGuardado.id,
            };
        }
        catch (error) {
            console.error('❌ Error:', error);
            ctx.status = 500;
            ctx.body = {
                success: false,
                error: error instanceof Error ? error.message : 'Failed to send email',
            };
        }
    },
};
