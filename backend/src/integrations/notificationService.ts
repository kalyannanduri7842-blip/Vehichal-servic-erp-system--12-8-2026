import nodemailer from 'nodemailer';
import { env } from '../config/env';
import { AuditLog, Notification } from '../models';
import { emitSocket } from '../sockets/socketManager';

const mailer = env.smtpHost && env.smtpUser && env.smtpPass
  ? nodemailer.createTransport({ host: env.smtpHost, port: env.smtpPort, auth: { user: env.smtpUser, pass: env.smtpPass } })
  : null;

export async function recordAudit(params: { actorId?: string; actorRole?: string; action: string; entityType: string; entityId?: string; details?: string }) {
  await AuditLog.create(params);
}

export async function notifyUser(params: { userId: string; title: string; message: string; type: string; referenceId?: string }) {
  const n = await Notification.create(params);
  emitSocket(`user:${params.userId}`, 'notification:new', n.toObject());
}

export function emailProviderStatus() {
  return mailer ? 'SMTP_CONFIGURED' : 'NOT_CONFIGURED';
}
