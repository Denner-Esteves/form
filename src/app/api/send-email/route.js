import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { name, email, phone, message } = await request.json();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      subject: 'Nova mensagem do formulário de contato',
      html: `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Nova Mensagem de Contato</title>
        </head>
        <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f4f4f4; line-height: 1.6;">
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
            <!-- Header -->
            <tr>
              <td style="background-color: #2c3e50; padding: 30px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: bold;">📧 Nova Mensagem de Contato</h1>
                <p style="color: #ecf0f1; margin: 10px 0 0 0; font-size: 16px;">Formulário de Contato</p>
              </td>
            </tr>
            
            <!-- Content -->
            <tr>
              <td style="padding: 30px;">
                <!-- Contact Details -->
                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 25px;">
                  <tr>
                    <td style="background-color: #ecf0f1; padding: 20px; border-radius: 5px;">
                      <h2 style="color: #2c3e50; margin: 0 0 20px 0; font-size: 20px;">Detalhes do Contato</h2>
                      
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="padding: 8px 0; border-bottom: 1px solid #bdc3c7;">
                            <strong style="color: #2c3e50; display: inline-block; width: 80px;">Nome:</strong>
                            <span style="color: #34495e;">${name}</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding: 8px 0; border-bottom: 1px solid #bdc3c7;">
                            <strong style="color: #2c3e50; display: inline-block; width: 80px;">Email:</strong>
                            <span style="color: #34495e;">${email}</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding: 8px 0;">
                            <strong style="color: #2c3e50; display: inline-block; width: 80px;">Telefone:</strong>
                            <span style="color: #34495e;">${phone}</span>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
                
                <!-- Message -->
                <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 25px;">
                  <tr>
                    <td style="background-color: #ecf0f1; padding: 20px; border-radius: 5px;">
                      <h3 style="color: #2c3e50; margin: 0 0 15px 0; font-size: 18px;">Mensagem</h3>
                      <div style="background-color: #ffffff; border-left: 4px solid #3498db; padding: 15px; margin: 0;">
                        <p style="color: #2c3e50; margin: 0; font-size: 16px;">${message || 'Nenhuma mensagem foi fornecida.'}</p>
                      </div>
                    </td>
                  </tr>
                </table>
                
                <!-- Timestamp -->
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="text-align: center; padding: 15px; background-color: #ecf0f1; border-radius: 5px;">
                      <p style="color: #7f8c8d; margin: 0; font-size: 14px;">
                        <strong>📅 Enviado em:</strong> ${new Date().toLocaleString('pt-BR')}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            
            <!-- Footer -->
            <tr>
              <td style="background-color: #2c3e50; padding: 20px; text-align: center;">
                <p style="color: #ecf0f1; margin: 0; font-size: 14px;">
                  © ${new Date().getFullYear()} - Formulário de Contato
                </p>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    };

    // Enviar email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ 
      success: true, 
      message: 'Email enviado com sucesso!' 
    });

  } catch (error) {
    console.error('Erro ao enviar email:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Erro ao enviar email',
        error: error.message 
      },
      { status: 500 }
    );
  }
}
