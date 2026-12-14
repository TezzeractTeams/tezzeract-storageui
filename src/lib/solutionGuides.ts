// Longer reading for each /solutions page, written for search and for the person still deciding.
// Kept apart from lib/solutions so the menu (which runs in the browser) does not download it.
// Each guide must be useful on its own and specific to its reader. Only claim real features.

export interface SolutionGuide {
  title: string;
  sections: { heading: string; paragraphs: string[] }[];
  /** Added after the page's own questions. */
  faqs: { q: string; a: string }[];
}

export const SOLUTION_GUIDES: Record<string, SolutionGuide> = {
  "share-files": {
    title: "How sharing works, step by step",
    sections: [
      {
        heading: "Sharing with someone you know",
        paragraphs: [
          "Open the file or folder, choose Share, and type the person's email address. Pick Viewer or Editor and send the invitation. They receive an email, and what you shared appears in their Shared with me section. If you change your mind about their role, you can switch it at any time.",
        ],
      },
      {
        heading: "Sharing with a link",
        paragraphs: [
          "Copy a link and send it any way you like. Whoever opens it can browse what you shared, choose the files they need, or download everything as a ZIP, and they don't need an account. If a link has been turned off or has expired, the person sees a message saying so, and you can turn a link off whenever you want.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I see who I've shared something with?",
        a: "Yes. The Share window lists the people who have access and their roles, and lets you remove any of them.",
      },
      {
        q: "Can I choose which files someone downloads?",
        a: "They can. Anyone opening a shared folder can pick the files they need, or download all of it.",
      },
    ],
  },
  collaborate: {
    title: "Working together without passing copies around",
    sections: [
      {
        heading: "Roles in plain words",
        paragraphs: [
          "Each person in a shared folder is an owner, an editor or a viewer. Viewers can open and download. Editors can also change files and upload new ones. The owner decides who else is invited, and can change anyone's role or remove them later.",
        ],
      },
      {
        heading: "Keeping a busy team organised",
        paragraphs: [
          "Give each project its own folder and share it with the people working on it. When someone moves on, remove their access and the files stay exactly where they were. Everything other people have shared with you appears in the Shared with me section, so it's never mixed in with your own work.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where do I find folders other people shared with me?",
        a: "In the Shared with me section in the sidebar.",
      },
      {
        q: "Can I change someone's role after inviting them?",
        a: "Yes, at any time, and you can remove them completely too.",
      },
    ],
  },
  organize: {
    title: "Keeping a large drive easy to use",
    sections: [
      {
        heading: "Make folders recognisable",
        paragraphs: [
          "Give important folders their own colour so they stand out in a long list, rename them as projects change, and drag files between folders to tidy up. Switch between a grid and a list, and sort by name or size, with folders on top or mixed in with the files.",
        ],
      },
      {
        heading: "Find it, preview it, recover it",
        paragraphs: [
          "Search by name and narrow the results by type, date or owner. Open images and videos in a preview instead of downloading them. If something is deleted by mistake, it waits in the trash until you restore it or empty the trash. Remember that files in the trash are still stored until then.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I search inside one type of file?",
        a: "You can filter results by type: folders, documents, spreadsheets, presentations, PDFs, images or videos.",
      },
      {
        q: "Can I get a deleted folder back?",
        a: "Yes. Folders and files both go to the trash and can be restored from there.",
      },
    ],
  },
  "send-large-files": {
    title: "Getting a big delivery there in one go",
    sections: [
      {
        heading: "Why it bounced",
        paragraphs: [
          "Most email services stop at around 20 to 25 MB per message. One video clip, a folder of camera originals or a design project with its linked files goes well past that. Sometimes your message leaves fine and the other side's server rejects it, and you only find out when someone asks where the files are.",
          "A link avoids all of that. The files stay in your storage, the email carries a short address, and the person you're sending to downloads everything when they're ready.",
        ],
      },
      {
        heading: "Pack it so they find it",
        paragraphs: [
          "Put the whole delivery in one folder and name it something they'll recognise: client, project, date. Take out working files, caches and rejected takes, so they don't download more than they need and you don't store it either.",
          "Don't expect zipping to shrink photos, video or audio. They're already compressed. A zip is only worth it for keeping lots of small files together.",
        ],
      },
      {
        heading: "Close the loop",
        paragraphs: [
          "Ask them to confirm everything opens. Then decide: take their access away, move the folder into your archive, or delete it. Whichever you pick shows up on your next bill, because you only pay for what's still there.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will compressing a video make it small enough to email?",
        a: "Usually not. Video is already compressed, so zipping saves very little. A link keeps the original quality.",
      },
      {
        q: "Can I send a whole folder instead of single files?",
        a: "Yes. Share one file or a whole folder with a single link.",
      },
    ],
  },
  "file-archive-storage": {
    title: "Turning a drawer of old drives into an archive you trust",
    sections: [
      {
        heading: "Archive or backup?",
        paragraphs: [
          "They sound alike but do different jobs. A backup is a spare copy of what you're working on now, so you can recover from a mistake or a dead laptop. An archive is where finished work goes to live: you keep it because you might need it, not because you open it.",
          "ToteDrive is built for the second job. For anything you truly can't replace, it's still wise to keep one more copy somewhere else, such as a drive stored away from the office.",
        ],
      },
      {
        heading: "What's worth keeping",
        paragraphs: [
          "Final deliverables, signed agreements, source files you couldn't recreate, and records you're required to hold. Retention rules vary by country and industry, so check what applies to you before deleting financial or legal documents.",
          "Leave out duplicates, exports you can make again and temporary files. Every gigabyte you leave behind is one you stop paying for.",
        ],
      },
      {
        heading: "Make it findable in five years",
        paragraphs: [
          "Sort by year, then by client or project, and use the same pattern every time. Start file names with the date, year first (2026-03-14), so they line up in order. Drop a short note in each project folder saying what's inside and why you kept it. Future you will be grateful.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is an archive the same as a backup?",
        a: "No. An archive holds finished work for the long term. A backup is a spare copy for recovering work in progress.",
      },
      {
        q: "How should I organise archived files?",
        a: "Year, then client or project, with dates written year first. It stays readable for a long time.",
      },
    ],
  },
  "creative-studios": {
    title: "Storage for a studio that works in bursts",
    sections: [
      {
        heading: "Big shoots, then silence",
        paragraphs: [
          "A single RAW photo can be tens of megabytes, so one busy shoot day adds gigabytes fast. Video is heavier still: depending on the codec, an hour of 4K can take tens to hundreds of gigabytes. Then the job wraps and most of it is never opened again.",
          "A fixed plan makes you pay for your busiest month, every month. Paying for what you store lets the cost climb with a production and come back down when you clear it out.",
        ],
      },
      {
        heading: "A folder skeleton that survives crunch",
        paragraphs: [
          "Give every job the same shape: brief, source, working, exports, delivery. Nobody has to ask where things go at 2 a.m., and only the delivery folder ever goes to the client.",
          "Name exports with client, project and version number. “Final” stops meaning anything the moment there are two of them.",
        ],
      },
      {
        heading: "Wrapping a job properly",
        paragraphs: [
          "When it's signed off, end client access, delete proxies and renders you can make again, and keep the sources and masters. Files you rarely open cost less than active ones, so a tidy wrap is worth the half hour.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will it handle RAW photos and 4K footage?",
        a: "Upload your project files to shared folders and open them from any browser. Each file can be up to 5 GB, and you pay for the space they take.",
      },
      {
        q: "How do I keep costs down between shoots?",
        a: "Delete anything you can regenerate, like proxies and renders, and keep only sources and masters.",
      },
    ],
  },
  "small-business": {
    title: "Getting your team's files out of personal accounts",
    sections: [
      {
        heading: "Why it matters",
        paragraphs: [
          "Most small teams start with files wherever each person already keeps them. It works, until someone's off sick or moves on and the only copy of a quote goes with them. A team account keeps company files in shared folders that belong to the business, not to whoever saved them.",
        ],
      },
      {
        heading: "Who needs what",
        paragraphs: [
          "Start with a few broad folders: finance, clients, operations, marketing. Give people the ones their job needs instead of everything by default. It's easier to add access later than to discover payroll has been visible to the whole office.",
          "Decide who approves access, even if that's just you, and look at the list whenever someone changes role.",
        ],
      },
      {
        heading: "A five-minute checklist for leavers",
        paragraphs: [
          "On their last day: remove their access, check their work is in a shared folder and not just on their laptop, and hand each live project to a named colleague. Five minutes now saves a long search later.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do we move our files over?",
        a: "Set up the folder structure you want, then upload from your browser or computer. Clear out duplicates first and you'll pay for less.",
      },
      {
        q: "Can the team work from phones as well as computers?",
        a: "Yes. ToteDrive runs in the browser on computers and phones, so there's nothing to install.",
      },
    ],
  },
  freelancers: {
    title: "Keeping client files in order when it's just you",
    sections: [
      {
        heading: "One folder per client",
        paragraphs: [
          "Make a folder for each client and a subfolder for each job. Keep contracts and invoices apart from the work, so you can share a project without showing your rates to the wrong person. And keep personal files out of client folders altogether. It protects your privacy and theirs.",
        ],
      },
      {
        heading: "Handing work over",
        paragraphs: [
          "Share a delivery folder by link instead of attaching files. Say in your message what's inside and how long you'll keep it available. Setting that expectation now saves the awkward request, a year later, for something you've deleted.",
        ],
      },
      {
        heading: "Storage as a business cost",
        paragraphs: [
          "A subscription costs the same in a month with no work as in your busiest. With pay-as-you-go, the cost follows what you're holding. Once a job is paid and any agreed keeping period has passed, clear it out and the next bill shows it.",
          "Check your contracts first: some clients need you to keep files for a set time, others ask you to delete them.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long should I keep a client's files?",
        a: "Whatever your contract says. If it's silent, agree a period with the client and tell them when it ends.",
      },
      {
        q: "Do I need a plan big enough for my busiest month?",
        a: "No. There are no tiers. The bill follows the space you use.",
      },
    ],
  },
  "architecture-construction": {
    title: "Keeping drawings straight from tender to handover",
    sections: [
      {
        heading: "One home for current drawings",
        paragraphs: [
          "Mistakes on site usually start with an old drawing: a copy saved to a phone, or an attachment from three revisions ago. Keep one folder for issued, current information and move superseded sheets into a clearly labelled folder beside it.",
          "Put the drawing number and revision code in every file name, so anyone can check what they're holding before they build from it.",
        ],
      },
      {
        heading: "Organise by stage",
        paragraphs: [
          "Tender, design, construction, handover, closeout. The same layout on every job makes projects easy to compare and easy to pass between people. Site photos pile up fast, so file them by date and location as they come in, not at the end.",
        ],
      },
      {
        heading: "After handover",
        paragraphs: [
          "Drawings, certificates and records are often needed long after practical completion, for defects, alterations or disputes. How long you have to keep them depends on your contracts and local law, so check before deleting anything. Keep the as-built set and the records that matter; clear out duplicates and working files.",
        ],
      },
    ],
    faqs: [
      {
        q: "How should drawing revisions be organised?",
        a: "Current drawings in one folder, superseded ones moved aside, and the revision code in every file name.",
      },
      {
        q: "Can the site team get drawings without coming to the office?",
        a: "Yes. Shared folders open in the browser on a phone or a computer.",
      },
    ],
  },
  enterprise: {
    title: "Cutting enterprise storage costs without moving the risk somewhere else",
    sections: [
      {
        heading: "Where the money goes",
        paragraphs: [
          "Most enterprise storage spend isn't the files people use every day. It's the headroom: capacity bought up front for growth that never arrived, and years of finished projects, old mailboxes and records sitting at the same price as live work.",
          "With usage-based pricing those two problems become visible. Capacity you don't use costs nothing, and data you rarely open is charged at a lower rate than active work.",
        ],
      },
      {
        heading: "Start with one department",
        paragraphs: [
          "Moving a whole organisation at once is where these projects stall. Pick one team with a clear pain, often a project-heavy team or one with a large archive. Move their files, run it for a billing cycle, and use the real invoice to plan the next team. Your named contact can help you plan each step.",
        ],
      },
      {
        heading: "Decide what's active and what's archive",
        paragraphs: [
          "Before migrating, sort data into what teams open regularly and what they only keep. Retention rules differ by country, industry and contract, so involve legal or compliance before deleting records, and check where your data will be stored against your rules. Then archive what you must keep, and clear out duplicates and old exports instead of paying to move them.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you invoice us, or take purchase orders?",
        a: "Yes. We set up invoicing and billing terms to suit your organisation.",
      },
      {
        q: "Is our data encrypted?",
        a: "Yes, in transit and at rest.",
      },
      {
        q: "How do we estimate costs for more than 10 TB?",
        a: "Talk to us. We'll work it out from your current storage and how often each team uses it.",
      },
    ],
  },
};
