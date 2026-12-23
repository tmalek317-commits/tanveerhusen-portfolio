const SITE = 'https://tanveerhusen-portfolio.vercel.app/';
const FONT = "font-family:Manrope,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const sentAt = () =>
  new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

export const contactEmailText = ({ name, email, subject, message }) =>
  `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nSent: ${sentAt()} (IST)\n\n${message}\n\nReply to this email to answer ${name}.`;

// Tables and inline styles, because email apps ignore most modern CSS
export function contactEmailHtml({ name, email, subject, message }) {
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    subject: escapeHtml(subject),
    message: escapeHtml(message).replace(/\r?\n/g, '<br>'),
  };
  const replyUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  const row = (label, value) => `
            <tr>
              <td width="84" valign="top" style="${FONT};padding:14px 12px 14px 0;border-top:1px solid #E2DAC6;font-size:14px;line-height:22px;color:#66625B">${label}</td>
              <td valign="top" style="${FONT};padding:14px 0;border-top:1px solid #E2DAC6;font-size:15px;line-height:22px;font-weight:600;color:#0D0D0D;word-break:break-word">${value}</td>
            </tr>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>New message from your portfolio</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F1E7">
  <div style="display:none;max-height:0;overflow:hidden">${safe.name}: ${safe.subject}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#F5F1E7" style="background-color:#F5F1E7">
    <tr>
      <td align="center" style="padding:24px 12px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E2DAC6;border-radius:16px">
          <tr>
            <td style="padding:24px 24px 0">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="44" height="44" align="center" bgcolor="#E6C785" style="${FONT};width:44px;height:44px;border-radius:22px;background-color:#E6C785;font-size:16px;font-weight:800;color:#17140C">TM</td>
                  <td style="${FONT};padding-left:12px;font-size:15px;font-weight:700;color:#0D0D0D">Tanveerhusen Malek</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="${FONT};padding:28px 24px 24px;font-size:28px;line-height:34px;font-weight:800;color:#0D0D0D">New message from your <span style="color:#7A580D">portfolio</span></td>
          </tr>
          <tr>
            <td style="padding:0 24px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row('Name', safe.name)}${row('Email', `<a href="mailto:${safe.email}" style="color:#7A580D;text-decoration:none">${safe.email}</a>`)}${row('Subject', safe.subject)}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 24px 0">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td bgcolor="#F5F1E7" style="${FONT};padding:20px;background-color:#F5F1E7;border:1px solid #E2DAC6;border-radius:12px;font-size:16px;line-height:26px;color:#403E3A;word-break:break-word">${safe.message}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td bgcolor="#0D0D0D" style="border-radius:999px;background-color:#0D0D0D"><a href="${replyUrl}" style="${FONT};display:inline-block;padding:14px 28px;font-size:15px;font-weight:700;color:#F4D58A;text-decoration:none">Reply to ${safe.name}</a></td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="${FONT};padding:16px 24px 20px;border-top:1px solid #E2DAC6;font-size:13px;line-height:20px;color:#66625B">Sent ${sentAt()} (IST) from the contact form on <a href="${SITE}" style="color:#66625B">your portfolio</a></td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
