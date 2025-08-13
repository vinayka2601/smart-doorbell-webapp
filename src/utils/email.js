import emailjs from 'emailjs-com';

export function sendEmail({ to_email, message }) {
  return emailjs.send(
    '8913#',     // replace this
    'template_sju4ffq',    // replace this
    { to_email, message },
    'jYE3yPzPuabynExki'      // replace this
  );
}
