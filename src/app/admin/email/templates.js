// Ready-made drafts for the "Send email" page. Pick one, edit it if you like, then send.
// To add a new draft, add one object here: { id, name, subject, message }.

export const EMAIL_TEMPLATES = [
  {
    id: 'pro-purchased',
    name: 'Pro purchased',
    subject: 'Welcome to Buncho Pro',
    message: `Hi,

Thank you for purchasing Buncho Pro! Your payment was successful, and your Pro access is now active.

We hope you enjoy the additional features. If there's any feature you'd like us to add or improve, feel free to share your suggestions. We're always happy to listen and ready to implement features that make Buncho better for you.

Thanks for being part of Buncho!

Best,
Team Buncho`,
  },
  {
    id: 'pro-expiring',
    name: 'Pro about to expire',
    subject: 'Your Buncho Pro subscription is about to expire',
    message: `Hi,

Just a quick reminder that your Buncho Pro subscription is about to expire.

We hope you're enjoying the Pro features! Renew your subscription to continue enjoying all the benefits without interruption.

Have suggestions for new features? We'd love to hear from you. We're always open to feedback and ready to make Buncho better.

Thanks for being part of Buncho!

Best,
Team Buncho`,
  },
  {
    id: 'pro-expired',
    name: 'Pro expired',
    subject: 'Your Buncho Pro subscription has expired',
    message: `Hi,

Your Buncho Pro subscription has expired, and your Pro access is no longer active.

Don't miss out on your favourite Pro features! Renew your subscription today to get access again.

👉 Renew your subscription now and continue your Buncho journey.

Have suggestions or ideas for new features? We'd love to hear from you!

Thanks,
Team Buncho`,
  },
];