import { Cat } from '@/components/Cat';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, graph, meta, dt } from '@/lib/seo';
import { legal } from '@/lib/legal';
import { site } from '@/lib/site';

// One privacy policy for the app (Pelvic Health Class: for Women, iOS and Android) and the website
// (www.healthclass.app: the letters, Class Notes and the members' Q&A). The App Store and Google Play both link here.
// DRAFT for a lawyer's review before the store release: fill every [bracket] first (npm run check lists them).
export const metadata = meta({
  title: 'Privacy Policy',
  description: `How ${site.appName} and www.healthclass.app handle your data: what stays on your phone, what reaches us, who processes it, and how to delete it.`,
  path: '/privacy',
});

// a value still to fill shows highlighted; a filled one reads as plain text
const F = ({ children }: { children: React.ReactNode }) => (/^\[/.test(String(children)) ? <span className="fill">{children}</span> : <>{children}</>);
const SECTIONS = [
  ['short', 'The short version'], ['who', 'Who we are'], ['phone', 'Data that stays on your phone'], ['app', 'Data the app sends us'],
  ['purchases', 'Purchases'], ['analytics', 'App usage and crashes'], ['chat', 'Support chat'], ['website', 'The website'], ['newsletter', 'Class Notes'], ['qa', 'The live Q&A'],
  ['basis', 'Why we use your data'], ['processors', 'Who processes data'], ['retention', 'How long we keep data'], ['rights', 'Your rights and deletion'], ['health', 'Health information'],
  ['children', 'Teens and children'], ['changes', 'Changes'],
] as const;

export default function Page() {
  return (
    <section className="doc" data-hue="blush">
      <div className="read">
        <div className="doc__hd">
          <div>
            <span className="eyebrow">Legal</span>
            <h1 className="h1" style={{ marginTop: 14 }}>Privacy Policy</h1>
            <p className="doc__meta">{site.appName} (iOS and Android) and www.healthclass.app · Last updated <time dateTime={legal.updatedIso}>{legal.updated}</time></p>
          </div>
          <Cat pose="heart" width={150} priority />
        </div>
        <ul className="doc__toc" aria-label="Sections">
          {SECTIONS.map(([id, t]) => (<li key={id}><a href={`#${id}`}>{t}</a></li>))}
        </ul>
        <div className="prose">
          <div className="doc__short" id="short">
            <h2>The short version</h2>
            <ul>
              <li>Your log (with its photos, notes and grip scores) stays on your phone. When you start a trial or a plan, we receive a few of your first answers, without your name or email, to learn who the app helps most.</li>
              <li>5 things reach us: your email if you add it, the programs you ask us about, your purchases, your phone and plan details for support, and your chats.</li>
              <li>We also count how the app is used (PostHog), under a random app ID with no name, no email and no profile. For example: a screen opened, a session done. Superwall also sends us your plan events: trial started, renewed or cancelled.</li>
              <li>On the website, we collect your email if you join Class Notes or sign in to the Q&amp;A, and the questions you send Dr. Kivlin.</li>
              <li>We sell no data, show no ads and run no tracking across apps or websites.</li>
              <li>Delete my data, in the app&rsquo;s Settings, erases everything on your phone and deletes your chat with us. It also asks our server to erase your &ldquo;Notify me&rdquo; requests. Your email stays on the letter list until you tap unsubscribe in any letter, or ask us by email to erase it. Usage counts already sent (PostHog) stay under the old random app ID, and your phone gets a new one. To erase them, email {site.email}.</li>
            </ul>
          </div>

          <h2 id="who">Who we are</h2>
          <p>{site.appName} (&ldquo;the app&rdquo;) and the website www.healthclass.app (&ldquo;the website&rdquo;) are published by <F>{legal.entity}</F>, <F>{legal.address}</F> (&ldquo;we&rdquo;), with Dr. Kivlin, a board-certified urologist. We are the controller of the data described here. Contact: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

          <h2 id="phone">Data that stays on your phone</h2>
          <p>Your answers to the first questions are kept on your phone: your need, your life stage, your symptoms and the safety check. So do your check-ins, your log (its photos, notes and grip scores), your routine&rsquo;s days and habit, and your reminder time. To time your reminders, the app looks at when you usually open it and train. It works this out on your phone, and the times it picks stay there. From all this, PostHog counts a check-in done (its week and day), a grip score saved, and a break (its length in weeks, and whether it ended early). It also counts a routine, reminder or nudge turned on or off, and how many days a week your routine runs. It never receives your notes, your photos or the score itself. One exception: when you start a trial or a plan, that one event carries a few of your first answers (see App usage and crashes). Once you write to our support chat, it sees your week, your day and the reminder time you chose. If backup is on, your phone&rsquo;s own backup (iCloud or Google) keeps a copy, under your Apple or Google account settings. We cannot read the data on your phone.</p>

          <h2 id="app">Data the app sends us</h2>
          <ul>
            <li><b>Your email, if you add it</b>, for Class Notes, our free letter (Wednesday and Sunday). The app sends it straight to MailCheap, tagged with the screen where you joined. Each letter has a one-click unsubscribe link.</li>
            <li><b>&ldquo;Notify me&rdquo; requests:</b> the program you ask about (for example Prolapse) and your email if you add it. Each request also carries a random app ID created on your phone, and your phone&rsquo;s platform and app version. We use them to count the demand for each program and to tell you the day it opens.</li>
            <li><b>The next live date:</b> when it opens, the app reads it from www.healthclass.app. Our host, Vercel, sees the request&rsquo;s technical data, such as your IP address.</li>
          </ul>
          <p>The app stores &ldquo;Notify me&rdquo; requests with our database provider, Supabase, in the <F>{legal.supabaseRegion}</F>.</p>

          <h2 id="purchases">Purchases</h2>
          <p>Apple (App Store) or Google (Google Play) process your payment. We never see your card. Superwall, our subscription provider, shows the plan screen and tests versions of it. It receives the random app ID, your device type, language and app version, the plan screens you see and your purchases. It never receives your answers, your program or your log. Superwall also sends PostHog your plan events (trial started, renewed, cancelled), under the same random app ID.</p>
          <p>When you buy, renew, cancel or end a plan, Superwall tells our website server, hosted by Convex, the event, the product, the end date and the random app ID. It never sends your email. We use this only to let paid members into the live Q&amp;A. Superwall also tells our support chat, Reception, when a trial starts, is cancelled or converts, a payment fails or a plan ends, under the same random app ID.</p>

          <h2 id="analytics">App usage and crashes</h2>
          <p>PostHog, our analytics provider, stores data in the European Union (Frankfurt). It receives events under the random app ID, with no name, no email and no profile. They count the screens you open, the first-question step you reach, and sessions started, done or stopped early (week and day, and how much of each you did). They count the features you use, for example an intro read, a check-in done, a break or a link opened. They note a reminder, nudge or routine turned on or off, and how many days a week your routine runs. They note when the app opens or comes back, which kind of reminder you tapped and its message number, and your answer to the notifications question. They note what happens on the plans screen, and any error in the app&rsquo;s code with the place it happened.</p>
          <p>Each event carries your phone&rsquo;s platform, the app version, whether it is a test version, and your country (from your internet connection, never your city). On Android, we also note where you found the app (for example Instagram or the letter), as Google Play reports it. A &ldquo;Notify me&rdquo; names the program you asked about. PostHog discards your IP address. When you start a trial or a plan, that one event also carries a few of your first answers: what bothers you most, your age range, your life stage, your toilet trips by day and by night, your goal and your reminder time of day. It never receives your answers about sex, the safety check, the program you follow, your email, your log or your photos. If you added your email and write to our support chat, the chat keeps your email next to the same app ID. So does a &ldquo;Notify me&rdquo; request with your email. We use PostHog to fix errors and to make the class easier to follow, never for ads. PostHog keeps this data for up to 1 year. Delete my data gives your phone a new app ID. To erase the old one at PostHog, email us. The website itself sends nothing to PostHog except anonymous short-link and store-button click counts.</p>

          <h2 id="chat">Support chat</h2>
          <p>On iPhone and Android, Today and Settings open a chat with our team, run by Reception. When the app opens, Reception receives your phone&rsquo;s details: app version, phone model, iOS or Android version, language, region, time zone and whether notifications are on. It also receives your plan (its status and its renewal or end date) and the random app ID, so the team can help with a payment. It receives 4 kinds of moments, so the team can write to you: first questions done, plans screen closed, a purchase stopped, a milestone reached. Superwall sends it your plan events (see <a href="#purchases">Purchases</a>). When you chat, Reception receives what you write and the photos you send. From your first chat, it also receives your email if you added it, your join date, your week and day, your reminder time and your break&rsquo;s end date. Never your answers to the first questions or your log. If you mention your health in the chat, we use it only to answer you.</p>

          <h2 id="website">The website</h2>
          <ul>
            <li><b>Reading:</b> the website sets no advertising or analytics cookies. Our host, Vercel, processes the technical data every website receives: IP address, browser, the page requested. It uses them to deliver pages and protect them from abuse, and keeps its server logs for a short period.</li>
            <li><b>Visit counts:</b> Vercel Web Analytics counts the pages people read, with no cookies. For each page view it records the page, the site you came from, your country, region and city, your browser, your phone or computer type and its system. It identifies a visit by a scrambled code (a hash) that it discards after 24 hours, and it keeps no IP address. We see only totals, and we use them to learn which pages help.</li>
            <li><b>Main pages:</b> on the site&rsquo;s main pages (like the home page, the letters page, the Resources page, Dr. Kivlin&rsquo;s page and the FAQ, but not the pages under them), PostHog (European Union, Frankfurt) counts the page you open, how long you stay, the site and campaign labels you came from, when you click the button to get the letters or the app, which store you pick, and when you join the letters. No cookie and nothing stored in your browser, no screen recording, nothing you type, no IP address kept, no profile. The other pages send 2 things only, the same way: a click on an App Store or Google Play button (the store and the page), and an error report.</li>
            <li><b>Error reports:</b> when the website&rsquo;s own code breaks, PostHog (European Union, Frankfurt) receives the error, its place in our code, the page, your browser and your system. No cookie, nothing you type, no IP address kept, no profile. The live Q&amp;A pages send none.</li>
            <li><b>Forms:</b> when you sign in to the Q&amp;A or send Dr. Kivlin a question, we receive what you type. When a form on our server checks for abuse, it reads your IP address or email and deletes it within 3 days. The other letter forms are MailCheap&rsquo;s (see <a href="#newsletter">Class Notes</a>).</li>
            <li><b>Short links:</b> when you open a healthclass.app link, like healthclass.app/ig, we count the click through PostHog. We record the channel (for example Instagram), the campaign labels in the link, your device type (iPhone, Android or computer) and whether it opened a store or the website. No cookie, no IP address kept, nothing that identifies you. We pass the channel name to the App Store and Google Play, and the campaign labels to Google Play too, so they can count installs by channel.</li>
            <li><b>Cookies:</b> none while you read. After you sign in to the Q&amp;A, we set <code>hc_qa</code>, a random sign-in key, kept 30 days or until you sign out. It is needed for the members&rsquo; page to work. Our team&rsquo;s password page sets <code>hc_roadmap</code>, kept 30 days. The fiber guide keeps your picks in your browser only.</li>
          </ul>

          <h2 id="newsletter">Class Notes, the newsletter</h2>
          <p>The letter forms on the website are MailCheap&rsquo;s, our newsletter provider, except on the live page (see <a href="#qa">The live Q&amp;A</a>). Each form loads from MailCheap, which sees the request&rsquo;s technical data, such as your IP address. When you join there, MailCheap receives your email, the website the form is on and the date. If you join in the app, the app sends your email straight to MailCheap, tagged with the screen where you joined. We use your email only to send the letters twice a week and the reminder before each Live with Dr. Kivlin. Every letter has a one-click unsubscribe link. Unsubscribing stops the letters at once.</p>

          <h2 id="qa">The live Q&amp;A with Dr. Kivlin</h2>
          <p>To sign in, first write to us in the app&rsquo;s chat or at {site.email} with the email you want to use. We add it to our list of paid members. Then you type it on the live page. Our server checks it against the list and, if it matches, emails you a one-time link through Resend. Typing your email there also adds you to Class Notes: our server keeps a copy and sends it to MailCheap with your IP address. The answer on the page is the same for every email, so the page never shows whether someone has a plan. We store a scrambled form (a hash) of each link and sign-in key, never the key itself.</p>
          <p>When you send a question, we store it with your email, the date and, only if you choose, your first name. Dr. Kivlin reads the questions without email addresses. The session runs on a video platform under its own privacy policy, named in your invite. Joining is optional and your camera can stay off.</p>

          <h2 id="basis">Why we use your data</h2>
          <ul>
            <li><b>Your email for the letter:</b> you agreed to it. Tap unsubscribe in any letter to take it back.</li>
            <li><b>A &ldquo;Notify me&rdquo; request:</b> you asked us to tell you. Delete my data takes it back.</li>
            <li><b>Your plan and the live Q&amp;A:</b> to give you what you paid for.</li>
            <li><b>Usage counts and error reports:</b> to fix errors and make the class easier to follow, our legitimate interest. To stop them, email us.</li>
            <li><b>What the support chat receives before you write:</b> to help with the app or a payment, and to write to you at the right time, our legitimate interest.</li>
            <li><b>Website visit counts, short-link counts and abuse checks:</b> to learn which pages help and to keep the website safe, our legitimate interest.</li>
            <li><b>Your chat and your Q&amp;A questions:</b> to answer you. If you write about your health, you agree that we use it only to answer you.</li>
          </ul>

          <h2 id="processors">Who processes data for us</h2>
          <div className="tbl">
            <table>
              <thead><tr><th>Provider</th><th>What for</th><th>Data</th></tr></thead>
              <tbody>
                <tr><td>Apple, Google</td><td>App stores, payments, phone backups. Apple also delivers our chat replies as notifications on iPhone</td><td>Purchases, under their own policies</td></tr>
                <tr><td>Superwall</td><td>Plan screens, subscription events</td><td>Random app ID, device details, plan screens seen, purchases</td></tr>
                <tr><td>PostHog (EU)</td><td>App and website analytics, crash and error reports, short-link click counts</td><td>Random app ID, app usage events, country, install channel (Android), plan events from Superwall, app and website errors, website main-page counts, short-link click counts</td></tr>
                <tr><td>Supabase</td><td>App database</td><td>Notify me requests (program, random app ID, email if added)</td></tr>
                <tr><td>Convex</td><td>Website database</td><td>Paid members (random app ID, product, end date, email for the Q&amp;A), Q&amp;A questions, sign-in hashes, abuse checks, letter signups from the live page</td></tr>
                <tr><td>Vercel</td><td>Website hosting, visit counts</td><td>Technical request data. Page views with no cookies and no IP address</td></tr>
                <tr><td>MailCheap</td><td>The letter form, sending Class Notes</td><td>Email, the website or app screen you joined from, the date, technical request data such as your IP address</td></tr>
                <tr><td>Resend</td><td>Q&amp;A sign-in links, our support inbox</td><td>Email, and what you write to {site.email}</td></tr>
                <tr><td>Reception</td><td>Support chat on iPhone and Android</td><td>Phone and plan details, plan events from Superwall, 4 kinds of moments, your chats. See Support chat above</td></tr>
              </tbody>
            </table>
          </div>
          <p>Each provider processes the data only on our instructions. Some of them store data in the United States. Where the law requires it, we rely on the European Commission&rsquo;s standard contractual clauses for transfers. Links to Instagram open the Instagram app or website, under Instagram&rsquo;s own policy.</p>

          <h2 id="retention">How long we keep data</h2>
          <ul>
            <li>Your email for Class Notes: until you unsubscribe, or until you ask us by email to erase it.</li>
            <li>A &ldquo;Notify me&rdquo; request: until 90 days after the program opens, or until you delete your data. We delete old requests by hand.</li>
            <li>Paid member records: while your plan is active, then 12 months, or until you ask us by email to delete them. Our server deletes them each day once the 12 months pass.</li>
            <li>Q&amp;A questions: 12 months after the live they were sent for, or until you ask us by email to delete them. Our server deletes them each day once the 12 months pass.</li>
            <li>Our copy of a letter signup from the live page: we delete it within 30 days after MailCheap receives it.</li>
            <li>Sign-in links work for 30 minutes, and we delete them within 2 days after that. Sign-in keys: 30 days, or until you sign out.</li>
            <li>Your IP address or email in an abuse check: we delete it within 3 days of your last try.</li>
            <li>Your chat: until you delete your data or ask us to delete it.</li>
          </ul>

          <h2 id="rights">Your rights and how to delete your data</h2>
          <p>You can ask to see, correct, export or delete the data we hold about you, and object to its use. In the app, Settings, then Delete my data, erases your data on the phone and deletes your chat and its photos. It also asks our server to delete the &ldquo;Notify me&rdquo; requests linked to your app ID. Usage events already sent to PostHog stay under the old random app ID, and your phone gets a new one. To leave Class Notes, tap unsubscribe in any letter. To erase your email, website data or anything else, email <a href={`mailto:${site.email}?subject=Delete%20my%20data`}>{site.email}</a> from the address concerned. We answer within 30 days. You can complain to the CNIL in France, or to the data protection authority where you live. California residents: we do not sell or share personal information as the CCPA defines those terms.</p>

          <h2 id="health">Health information</h2>
          <p>{site.appName} is education from a urologist, not medical advice. Your log stays on your phone. We receive a few of your first answers only when you start a trial or a plan, without your name or email. A question you send for the Q&amp;A may mention your health: we use it only to prepare the session.</p>

          <h2 id="children">Teens and children</h2>
          <p>The app and the website are for people aged 16 and over. We handle the data of 16 and 17 year olds exactly as described above, with no advertising and no profiling. We do not knowingly collect data from anyone under 16. If you think a child under 16 has sent us data, write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will delete it.</p>

          <h2 id="changes">Changes</h2>
          <p>We post any change on this page and in the app, with a new date at the top. For an important change, we also tell Class Notes subscribers by email.</p>
        </div>
      </div>
      <JsonLd data={graph({ '@type': 'WebPage', name: 'Privacy Policy', dateModified: dt(legal.updatedIso) }, breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy' }]))} />
    </section>
  );
}
