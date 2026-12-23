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

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>New portfolio message</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F1E7">
  <div style="display:none;max-height:0;overflow:hidden">${safe.subject}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#F5F1E7" style="background-color:#F5F1E7">
    <tr>
      <td align="center" style="padding:16px 8px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" style="max-width:560px;background-color:#FFFFFF;border:1px solid #E2DAC6;border-top:4px solid #E6C785;border-radius:12px">
          <tr>
            <td style="padding:24px 20px 20px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="48" valign="top">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="48" height="48" align="center" bgcolor="#E6C785" style="${FONT};width:48px;height:48px;border-radius:24px;background-color:#E6C785;font-size:20px;font-weight:800;color:#17140C">${escapeHtml([...name][0].toUpperCase())}</td></tr></table>
                  </td>
                  <td valign="middle" style="${FONT};padding-left:14px;word-break:break-word">
                    <div style="font-size:18px;line-height:24px;font-weight:700;color:#0D0D0D">${safe.name}</div>
                    <a href="mailto:${safe.email}" style="font-size:14px;line-height:22px;color:#7A580D;text-decoration:none">${safe.email}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="${FONT};padding:20px 20px 0;border-top:1px solid #E2DAC6;word-break:break-word">
              <div style="font-size:13px;line-height:20px;color:#66625B">Subject</div>
              <div style="padding-top:2px;font-size:17px;line-height:25px;font-weight:700;color:#0D0D0D">${safe.subject}</div>
            </td>
          </tr>
          <tr>
            <td style="${FONT};padding:20px 20px 0;word-break:break-word">
              <div style="font-size:13px;line-height:20px;color:#66625B">Message</div>
              <div style="padding-top:2px;font-size:16px;line-height:26px;color:#403E3A">${safe.message}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 20px 24px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" bgcolor="#0D0D0D" style="border-radius:10px;background-color:#0D0D0D"><a href="${replyUrl}" style="${FONT};display:block;padding:14px 20px;font-size:16px;font-weight:700;color:#F4D58A;text-decoration:none">Reply</a></td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="${FONT};padding:14px 20px 18px;border-top:1px solid #E2DAC6;font-size:13px;line-height:20px;color:#66625B">Sent from <a href="${SITE}" style="color:#66625B">your portfolio</a> on ${sentAt()} (IST)</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
