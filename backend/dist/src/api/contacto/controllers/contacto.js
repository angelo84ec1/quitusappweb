"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const email_1 = __importDefault(require("../../../services/email"));
const controller = {
    async find(ctx) {
        const resource = ctx.state.route.resource || 'api::contacto.contacto';
        ctx.body = await strapi.entityService.findMany(resource, ctx.query);
    },
    async findOne(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::contacto.contacto';
        ctx.body = await strapi.entityService.findOne(resource, id, ctx.query);
    },
    async create(ctx) {
        const resource = ctx.state.route.resource || 'api::contacto.contacto';
        // Handle both { data: {...} } and direct payload formats
        const payload = ctx.request.body.data || ctx.request.body;
        console.log('Create payload:', JSON.stringify(payload, null, 2));
        // Create the contact in database
        const contacto = await strapi.entityService.create(resource, {
            data: payload,
        });
        // Send confirmation email to user asynchronously
        try {
            if (contacto.email) {
                const tipoLead = payload.whatsapp === true ? 'WhatsApp' : 'Formulario';
                console.log(`📧 Enviando email de confirmación para ${tipoLead} a: ${contacto.email}`);
                // Send user confirmation email
                await sendContactConfirmationEmail({
                    nombre: contacto.nombre,
                    email: contacto.email,
                    asunto: contacto.asunto,
                    tipoLead: tipoLead,
                });
                // Send admin notification email
                await sendAdminNotificationEmail({
                    nombre: contacto.nombre,
                    email: contacto.email,
                    asunto: contacto.asunto,
                    mensaje: contacto.mensaje,
                    telefono: contacto.telefono,
                    tipoLead: tipoLead,
                });
                console.log('✅ Emails enviados correctamente');
            }
        }
        catch (emailError) {
            console.error('⚠️ Error al enviar emails:', emailError);
            // No lanzamos el error para que el contacto se guarde de todas formas
        }
        ctx.body = contacto;
    },
    async update(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::contacto.contacto';
        // Handle both { data: {...} } and direct payload formats
        const payload = ctx.request.body.data || ctx.request.body;
        ctx.body = await strapi.entityService.update(resource, id, {
            data: payload,
        });
    },
    async delete(ctx) {
        const { id } = ctx.params;
        const resource = ctx.state.route.resource || 'api::contacto.contacto';
        ctx.body = await strapi.entityService.delete(resource, id);
    },
};
/**
 * Send confirmation email to user
 */
async function sendContactConfirmationEmail(data) {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5; margin: 0; }
        .container { max-width: 600px; margin: 20px auto; background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #f3b923 0%, #ff9800 100%); color: white; padding: 40px 20px; text-align: center; }
        .header h1 { margin: 0; font-size: 32px; font-weight: 700; }
        .header p { margin: 10px 0 0 0; font-size: 14px; opacity: 0.95; }
        .content { padding: 40px 30px; }
        .greeting { font-size: 16px; color: #333; margin-bottom: 25px; line-height: 1.6; }
        .greeting strong { color: #f3b923; }
        .info-box { background-color: #f9f9f9; border-left: 4px solid #f3b923; padding: 20px; margin: 25px 0; border-radius: 4px; }
        .info-box p { margin: 10px 0; color: #555; }
        .info-box strong { color: #333; }
        .badge { display: inline-block; background-color: #f3b923; color: white; padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 10px; }
        .cta { text-align: center; margin: 30px 0; }
        .cta-button { background-color: #f3b923; color: white; padding: 14px 40px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: bold; transition: background-color 0.3s; }
        .cta-button:hover { background-color: #ff9800; }
        .footer { background-color: #f5f5f5; padding: 25px; text-align: center; font-size: 12px; color: #999; border-top: 1px solid #eee; }
        .footer p { margin: 5px 0; }
        .contact-info { color: #666; margin-top: 15px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ ¡Mensaje Recibido!</h1>
          <p>Quitus Rent a Car - Sistema de Contacto</p>
        </div>

        <div class="content">
          <div class="greeting">
            <p>¡Hola <strong>${data.nombre}</strong>!</p>
            <p>Gracias por contactarnos a través de <strong>Quitus Rent a Car</strong>. Tu mensaje ha sido recibido correctamente y nuestro equipo lo revisará a la brevedad.</p>
          </div>

          <div class="info-box">
            <p><strong>📋 Información de tu contacto:</strong></p>
            <p>
              <strong>Asunto:</strong> ${data.asunto}<br>
              <strong>Tipo de contacto:</strong> <span class="badge">${data.tipoLead}</span><br>
              <strong>Fecha de recepción:</strong> ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}<br>
              <strong>Hora:</strong> ${new Date().toLocaleTimeString('es-ES')}
            </p>
          </div>

          <div class="info-box" style="background-color: #fffbf0; border-left-color: #ff9800;">
            <p>
              <strong>⏱️ ¿Cuándo nos pondremos en contacto?</strong><br>
              Nuestro equipo responde todos los contactos dentro de <strong>24 horas hábiles</strong>. Si tu asunto es urgente, también puedes llamarnos directamente.
            </p>
          </div>

          <div class="cta">
            <a href="https://www.quitus-rentacar.com" class="cta-button">Visitar nuestro sitio</a>
          </div>

          <div class="contact-info">
            <p><strong>Datos de contacto directo:</strong></p>
            <p>
              📞 <strong>Teléfono:</strong> +593-6041021<br>
              📧 <strong>Email:</strong> info@quitus-rentacar.com<br>
              🌐 <strong>Web:</strong> www.quitus-rentacar.com
            </p>
          </div>
        </div>

        <div class="footer">
          <p><strong>© 2026 Quitus Rent a Car. Todos los derechos reservados.</strong></p>
          <p>Este es un correo automático. Por favor, no respondas a este mensaje.</p>
          <p>Si tienes dudas, contáctanos a través de nuestro sitio web o por teléfono.</p>
        </div>
      </div>
    </body>
    </html>
  `;
    try {
        await email_1.default.sendEmail({
            to: data.email,
            cc: ['angelo.lunav@gmail.com', 'aluna@wappiad.com'],
            subject: `✅ Tu contacto fue recibido - Asunto: ${data.asunto}`,
            html: htmlContent,
        });
        console.log(`✅ Email de confirmación enviado a ${data.email}`);
    }
    catch (error) {
        console.error(`❌ Error al enviar email de confirmación a ${data.email}:`, error);
        throw error;
    }
}
/**
 * Send admin notification email
 */
async function sendAdminNotificationEmail(data) {
    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5; margin: 0; }
        .container { max-width: 700px; margin: 20px auto; background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; }
        .header h1 { margin: 0; font-size: 32px; font-weight: 700; }
        .header p { margin: 10px 0 0 0; font-size: 14px; opacity: 0.95; }
        .alert { background-color: #fff3cd; border-left: 5px solid #ff9800; padding: 15px 20px; margin: 20px 30px; border-radius: 4px; color: #856404; font-weight: bold; }
        .content { padding: 30px; }
        .section { margin-bottom: 30px; }
        .section-title { color: #333; font-weight: bold; font-size: 14px; margin-bottom: 12px; text-transform: uppercase; border-bottom: 2px solid #667eea; padding-bottom: 8px; }
        .field { margin-bottom: 15px; display: flex; }
        .field-label { color: #666; font-size: 12px; font-weight: bold; width: 120px; text-transform: uppercase; }
        .field-value { color: #333; font-size: 14px; flex: 1; }
        .message-box { background-color: #f9f9f9; border-left: 4px solid #667eea; padding: 20px; margin: 15px 0; border-radius: 4px; line-height: 1.6; color: #555; }
        .badge { display: inline-block; padding: 5px 12px; border-radius: 20px; font-size: 11px; font-weight: bold; }
        .badge-whatsapp { background-color: #25d366; color: white; }
        .badge-formulario { background-color: #007bff; color: white; }
        .footer { background-color: #f5f5f5; padding: 20px; text-align: center; font-size: 11px; color: #999; border-top: 1px solid #eee; }
        .cta-button { background-color: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; display: inline-block; font-weight: bold; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚗 Nuevo Contacto de Cliente</h1>
          <p>Quitus Rent a Car - Panel de Administración</p>
        </div>

        <div class="alert">
          ⚠️ Este es un nuevo contacto que requiere tu atención. Responde en las próximas 24 horas.
        </div>

        <div class="content">
          <div class="section">
            <div class="section-title">📋 Información del Cliente</div>
            <div class="field">
              <div class="field-label">Nombre:</div>
              <div class="field-value"><strong>${data.nombre}</strong></div>
            </div>
            <div class="field">
              <div class="field-label">Email:</div>
              <div class="field-value"><a href="mailto:${data.email}" style="color: #667eea; text-decoration: none;">${data.email}</a></div>
            </div>
            ${data.telefono ? `
            <div class="field">
              <div class="field-label">Teléfono:</div>
              <div class="field-value"><a href="tel:${data.telefono}" style="color: #667eea; text-decoration: none;">${data.telefono}</a></div>
            </div>
            ` : ''}
            <div class="field">
              <div class="field-label">Asunto:</div>
              <div class="field-value">${data.asunto}</div>
            </div>
            <div class="field">
              <div class="field-label">Tipo:</div>
              <div class="field-value">
                <span class="badge ${data.tipoLead === 'WhatsApp' ? 'badge-whatsapp' : 'badge-formulario'}">
                  ${data.tipoLead === 'WhatsApp' ? '💬' : '📝'} ${data.tipoLead}
                </span>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">💬 Mensaje del Cliente</div>
            <div class="message-box">
              ${data.mensaje.replace(/\n/g, '<br>')}
            </div>
          </div>

          <div style="text-align: center; margin-top: 30px;">
            <a href="mailto:${data.email}?subject=Re: ${encodeURIComponent(data.asunto)}" class="cta-button">Responder al Cliente</a>
          </div>
        </div>

        <div class="footer">
          <p>Este mensaje fue enviado automáticamente desde el sistema de contactos de Quitus Rent a Car.</p>
          <p>No respondas a este correo. Usa el botón de arriba para contactar al cliente.</p>
        </div>
      </div>
    </body>
    </html>
  `;
    try {
        await email_1.default.sendEmail({
            to: 'info@alquilerautosquitoecuador.com',
            cc: ['angelo.lunav@gmail.com', 'aluna@wappiad.com'],
            subject: `🚗 Nuevo ${data.tipoLead} - ${data.asunto}`,
            html: htmlContent,
        });
        console.log(`✅ Email de administrador enviado`);
    }
    catch (error) {
        console.error(`❌ Error al enviar email de administrador:`, error);
        throw error;
    }
}
exports.default = controller;
