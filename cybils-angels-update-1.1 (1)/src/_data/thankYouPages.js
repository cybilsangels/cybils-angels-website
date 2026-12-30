// Thank-you pages shown after each form is sent.
// The job application and interview pages are only built when hiring is on.
import { readFileSync } from "node:fs";

const site = JSON.parse(readFileSync("src/_data/site.json", "utf8"));

const pages = [
  {
    "slug": "consultation",
    "title": "Thank you, we received your request",
    "text": "Thank you for reaching out to Cybil's Angels. We will call you within RESPONSE to talk about your loved one's needs and book your free consultation.",
    "next": "If you need to talk to someone sooner, please call us.",
    "primary": {
      "label": "Back to home",
      "url": "/"
    },
    "secondary": {
      "label": "Explore our services",
      "url": "/services/"
    }
  },
  {
    "slug": "referral",
    "title": "Thank you for your referral",
    "text": "We have received your referral and will contact you within REFERRAL. We will then reach out to the client or their family to arrange a free consultation.",
    "next": "For urgent referrals, please also call us.",
    "primary": {
      "label": "Make another referral",
      "url": "/referrals/#refer"
    },
    "secondary": {
      "label": "View our referral sheet",
      "url": "/referrals/referral-sheet/"
    }
  },
  {
    "slug": "application",
    "title": "Thank you for applying",
    "text": "We have received your application. If your experience is a good match, we will contact you to arrange a short phone call and an interview.",
    "next": "Already invited to interview? You can request your interview time now.",
    "primary": {
      "label": "Book your interview",
      "url": "/careers/interview/"
    },
    "secondary": {
      "label": "Back to careers",
      "url": "/careers/"
    },
    "hiringOnly": true
  },
  {
    "slug": "interview",
    "title": "Thank you, your interview request is in",
    "text": "We have received your preferred interview times. We will confirm your interview by email or text, usually within two business days.",
    "next": "Please bring your PSW certificate, First Aid and CPR card, photo ID and two references.",
    "primary": {
      "label": "Back to careers",
      "url": "/careers/"
    },
    "secondary": {
      "label": "Back to home",
      "url": "/"
    },
    "hiringOnly": true
  }
];

export default pages.filter((p) => site.hiring || !p.hiringOnly);
