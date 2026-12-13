import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { type Transporter } from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly transporter: Transporter;
  private readonly from: string;
  private readonly appUrl: string;

  constructor(private readonly config: ConfigService) {
    const host = this.config.getOrThrow<string>('SMTP_HOST');
    const port = Number(this.config.getOrThrow<string>('SMTP_PORT'));
    const secure = this.config.get<string>('SMTP_SECURE') === 'true';
    const user = this.config.getOrThrow<string>('SMTP_USER');
    const pass = this.config.getOrThrow<string>('SMTP_PASS');

    this.from = this.config.getOrThrow<string>('SMTP_FROM');
    this.appUrl = this.config.getOrThrow<string>('APP_URL').replace(/\/+$/, '');

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('SMTP_PORT configuration is invalid');
    }

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
  }

  async verifyConnection(): Promise<boolean> {
    await this.transporter.verify();
    return true;
  }

  async sendVerificationEmail(
    email: string,
    fullName: string,
    token: string,
  ): Promise<void> {
    const verificationUrl = new URL(
      '/verifikasi-email',
      `${this.appUrl}/`,
    );
    verificationUrl.searchParams.set('token', token);

    const safeName = this.escapeHtml(fullName);
    const safeUrl = this.escapeHtml(verificationUrl.toString());

    await this.transporter.sendMail({
      from: this.from,
      to: email,
      subject: 'Verifikasi Email - PROXIMITY WIFI',
      text: [
        `Halo ${fullName},`,
        '',
        'Terima kasih telah mendaftar PROXIMITY WIFI.',
        'Silakan verifikasi alamat email Anda melalui tautan berikut:',
        verificationUrl.toString(),
        '',
        'Tautan ini hanya dapat digunakan satu kali dan memiliki masa berlaku terbatas.',
        'Jika Anda tidak merasa mendaftar, abaikan email ini.',
      ].join('\n'),
      html: `
        <!doctype html>
        <html lang="id">
          <body style="margin:0;padding:32px;background:#f3f7f3;font-family:Arial,sans-serif;color:#17251b">
            <main style="max-width:560px;margin:auto;padding:36px;background:#fff;border-radius:12px">
              <h1 style="font-size:22px;color:#174d2a">PROXIMITY WIFI</h1>
              <h2 style="font-size:20px">Verifikasi alamat email</h2>
              <p>Halo ${safeName},</p>
              <p>Terima kasih telah mendaftar. Klik tombol berikut untuk memverifikasi alamat email Anda.</p>
              <p style="margin:28px 0">
                <a href="${safeUrl}" style="display:inline-block;padding:14px 24px;background:#61ad02;color:#fff;text-decoration:none;border-radius:6px;font-weight:bold">
                  Verifikasi Email
                </a>
              </p>
              <p style="font-size:13px;color:#59665c">Tautan ini hanya dapat digunakan satu kali dan memiliki masa berlaku terbatas.</p>
              <p style="font-size:13px;color:#59665c">Jika Anda tidak merasa mendaftar, abaikan email ini.</p>
            </main>
          </body>
        </html>
      `,
    });
  }

  private escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (character) => {
      const entities: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };
      return entities[character] ?? character;
    });
  }
}

