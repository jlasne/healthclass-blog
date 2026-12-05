import { cronJobs } from 'convex/server';
import { internal } from './_generated/api';

const crons = cronJobs();
// MailCheap catches up on signups it has not received (the key was missing, or it was down)
crons.hourly('mailcheap catch-up', { minuteUTC: 17 }, internal.mailcheap.pushPending, {});
// old sign-in links, passes and rate-limit rows go, and member records and questions 12 months on (privacy policy)
crons.daily('qa cleanup', { hourUTC: 7, minuteUTC: 41 }, internal.qa.cleanup, {});
// our copy of a letter signup goes 30 days after MailCheap has it
crons.daily('newsletter prune', { hourUTC: 7, minuteUTC: 53 }, internal.newsletter.prune, {});
export default crons;
