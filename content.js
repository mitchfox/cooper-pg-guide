// All the wording in the guide. Edit this file to change what it says.
// Shortcuts: **bold**, `code`, and [link text](@topic) to link to a topic on the same site.
//
// This guide is public. Don't add passwords or anything about security problems.
//
// When a site gets its own domain, change its websiteUrl and set temporary to false.

const SITES = {
  "cooper-property-group": {
    name: "Cooper Property Group",
    blurb: "The main company website, with properties for lease, projects and jobs.",
    logo: "img/cpg-full.png",
    icon: "img/cpg-icon.png",
    websiteUrl: "https://cpg-website-one.vercel.app",
    temporary: true,
    adminUrl: "https://cpg-client-admin-pi.vercel.app/admin",
    place: "company",
    sidebar: "Pages, Property listings, Projects, Media, Site Settings and Enquiries",
    topics: "General, leasing and so on",
  },
  "amberley-park": {
    name: "Amberley Park",
    blurb: "The residential home park website, with information for residents.",
    logo: "img/amberley-logo.png",
    icon: "img/amberley-icon.png",
    websiteUrl: "https://amberley-park-website.vercel.app",
    temporary: true,
    adminUrl: "https://amberley-park-admin.vercel.app/admin",
    place: "park",
    sidebar: "Pages, Notices, Media, Site Settings and Enquiries",
    topics: "Living at Amberley Park, Current resident or General",
  },
  "palm-meadows-village": {
    name: "Palm Meadows Village",
    blurb: "The over 50's village website, with homes for sale.",
    logo: "img/palm-logo.webp",
    icon: "img/palm-icon.png",
    websiteUrl: "https://palm-meadows-village-website.vercel.app",
    temporary: true,
    adminUrl: "https://palm-meadows-village-admin.vercel.app/admin",
    place: "village",
    sidebar: "Pages, Homes for sale, Notices, Media, Documents, Site Settings and Enquiries",
    topics: "Arrange a visit, Homes for sale, Current resident or General",
  },
  "willowbank-caravan-park": {
    name: "Willowbank Caravan Park",
    blurb: "The caravan park and motel website, with places to stay and events.",
    logo: "img/willowbank-logo.webp",
    icon: "img/willowbank-icon.png",
    websiteUrl: "https://willowbank-caravan-park-website.vercel.app",
    temporary: true,
    adminUrl: "https://willowbank-caravan-park-admin.vercel.app/admin",
    place: "park",
    sidebar: "Pages, Events, Media, Documents, Site Settings and Enquiries",
    topics: "Booking a stay, Long-term rental, Events or General",
  },
};

/* ---------- Building blocks ---------- */

let linkSite = "";
const fmt = (s) => s
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/`(.+?)`/g, "<code>$1</code>")
  .replace(/\[([^\]]+)\]\(@([a-z-]+)\)/g, (_, text, id) => `<a href="#/${linkSite}/${id}">${text}</a>`);
const h = (s) => `<h2>${s}</h2>`;
const p = (s) => `<p>${fmt(s)}</p>`;
const dots = (items) => `<ul class="dots">${items.map((i) => `<li>${fmt(i)}</li>`).join("")}</ul>`;
const steps = (items) => `<ol class="steps">${items.map(([t, d]) => `<li><strong class="t">${fmt(t)}</strong>${d ? `<p>${fmt(d)}</p>` : ""}</li>`).join("")}</ol>`;
const rows = (items) => `<dl class="rows">${items.map(([t, d]) => `<div><dt>${fmt(t)}</dt><dd>${fmt(d)}</dd></div>`).join("")}</dl>`;
const note = (title, body) => `<div class="note"><h3>${title}</h3>${body.startsWith("<") ? body : p(body)}</div>`;
const check = (items) => `<ul class="check">${items.map((i) => `<li><label><input type="checkbox"><span>${fmt(i)}</span></label></li>`).join("")}</ul>`;
const jobs = (items) => `<ul class="jobs">${items.map(([t, where, id]) => `<li><a href="#/${linkSite}/${id}">${t}<span>${where}</span></a></li>`).join("")}</ul>`;

/* ---------- Home page ---------- */

const HOME_HTML = `<div class="text">
  ${h("How it works")}
  ${p("There are four websites. Each one has its own admin, which is the private area where you log in and make changes. All four work the same way.")}
  ${steps([
    ["Log in to that site's admin", "Each site has its own address and login."],
    ["Change what you need and click Save", "Update wording, swap a photo, or add a notice or listing."],
    ["The website updates by itself", "It usually takes less than a minute. There's no separate publish button."],
  ])}
  ${h("What's on each site")}
  ${rows([
    ["Every site", "Pages, photos, site settings and enquiries from the contact form."],
    ["Cooper Property Group", "Also has property listings, projects and jobs."],
    ["Amberley Park", "Also has residents' notices."],
    ["Palm Meadows Village", "Also has homes for sale, residents' notices and documents to download."],
    ["Willowbank Caravan Park", "Also has events and documents to download."],
  ])}
</div>`;

/* ---------- Topics every site has ---------- */

const isCpg = (id) => id === "cooper-property-group";

function overview(id) {
  const s = SITES[id];
  const hours = id === "willowbank-caravan-park" ? "reception hours" : "office hours";
  const own = {
    "cooper-property-group": [
      ["Add a property for lease", "Property listings", "listings"],
      ["Add or update a project", "Projects", "projects"],
      ["Advertise a job", "Sites", "jobs"],
    ],
    "amberley-park": [["Post a notice for residents", "Notices", "notices"]],
    "palm-meadows-village": [
      ["List a home for sale", "Homes for sale", "homes"],
      ["Post a notice for residents", "Notices", "notices"],
      ["Replace the comparison document", "Documents", "documents"],
    ],
    "willowbank-caravan-park": [
      ["Set up an event weekend", "Events", "events"],
      ["Replace the long-term application form", "Documents", "documents"],
    ],
  }[id];
  return h("What do you want to do?") + jobs([
    ["Log in for the first time", "Getting started", "start"],
    ["Change the wording on a page", "Pages", "pages"],
    ["Add or change a photo", "Media", "photos"],
    ...own,
    [isCpg(id) ? "Update the phone, email or address" : `Update the phone, email or ${hours}`, "Site Settings", "settings"],
    ["Put a message across the top of the site", "Site Settings", "settings"],
    ["Read messages from the contact form", "Enquiries", "enquiries"],
  ])
  + note("Saving makes it live", "There are no drafts. When you click **Save**, the change goes on the website, usually within a minute. There's no version history either, so copy any wording you might want back before you replace it.");
}

function start(id) {
  const s = SITES[id];
  const example = {
    "cooper-property-group": "**Pages** to edit wording, or **Site Settings** to turn the banner on or off.",
    "amberley-park": "**Pages** to change wording, or **Notices** to post a notice for residents.",
    "palm-meadows-village": "**Pages** to change wording, or **Homes for sale** to list a home.",
    "willowbank-caravan-park": "**Pages** to change wording, or **Events** to update an event's packages.",
  }[id];
  return h("Logging in") + steps([
    ["Open the admin", `Go to <a href="${s.adminUrl}" target="_blank" rel="noopener">${s.adminUrl.replace("https://", "")}</a>. Bookmark it for next time.`],
    ["Enter your email and password", "Forgotten it? Ask your site administrator to reset it. After 5 wrong tries the account locks for 10 minutes."],
    ["Find the menu on the left", `It lists what you can edit: ${s.sidebar}.`],
  ])
  + p("You stay logged in for up to 12 hours. Save your work before a long break.")
  + h("Making a change") + steps([
    ["Choose a section from the left menu", `For example, ${example}`],
    ["Click the item you want to edit"],
    ["Make your change", "The short description under each field explains what it does."],
    ["Click Save", "Then check the page on the website."],
  ])
  + note("Can't see your change?", "Wait a minute, then do a hard refresh: **Ctrl + Shift + R** on Windows or **Cmd + Shift + R** on a Mac.")
  + (isCpg(id) ? "" :
    h("Words in square brackets")
    + p("Something like **[OFFICE HOURS TBC]** is a placeholder for a detail that isn't confirmed yet. It shows in yellow on the website. Replace it with the real details, or delete it.")
    + h("Only publish what's confirmed")
    + p(`Leave out prices, vacancies and promises until the ${s.place} has confirmed them.`))
  + h("Adding links")
  + rows([
    ["A page on this site", "Start with a slash, like `/contact`"],
    ["Another website", "Start with `https://`"],
    ["An email address", "Start with `mailto:`"],
    ["A phone number", "Start with `tel:`"],
  ])
  + note("Ask before changing these", dots([
    "**Slug** fields. They set the web address, and changing one can break the page or its links.",
    "**Site** fields. They tie the content to the right website.",
    "Your **email address**. Only a super admin can change it. You can change your own name and password.",
    ...(isCpg(id) ? ["The **Blocks** tab on pages. It's left over from an earlier version and doesn't show on the website."] : []),
  ]));
}

const PAGE_LIST = {
  "cooper-property-group": [
    ["Home", "Headline, sector strip, introduction, For Lease feature and the heading above the park tiles. The tiles are under [Projects](@projects)."],
    ["Who We Are", "The story section, What we do cards, How we work cards and the Cooper family section."],
    ["Projects", "Headline and the dark band below the projects. The projects are under [Projects](@projects)."],
    ["For Lease", "Headline, listings heading and the message shown when nothing is for lease. The properties are under [Property listings](@listings)."],
    ["Employment", "Headline, open roles heading and the message shown when there are no vacancies. The roles are under [Jobs](@jobs)."],
    ["Contact", "Headline, form heading and intro. The address, phone and email are in [Site settings](@settings)."],
    ["Privacy Policy", "The policy text and side panel. Leave the text blank to show the built-in policy."],
  ],
  "amberley-park": [
    ["Home `/`", "Headline, introduction, amenities heading, Living here panel and location."],
    ["Living here `/living`", "Homes and sites, rent and bond, how to apply, pets and park rules."],
    ["Residents `/residents`", "Visitors and vehicles, maintenance and repairs. The notices are under [Notices](@notices)."],
    ["Contact `/contact`", "Headline, form heading and intro. The contact details are in [Site settings](@settings)."],
    ["Privacy Policy `/privacy`", "The policy text. Leave it blank to show the built-in policy."],
  ],
  "palm-meadows-village": [
    ["Home `/`", "Headline, welcome, Village life heading and location. The homes for sale band only shows while a home is listed."],
    ["Village life `/village-life`", "Highlights with photos, the facilities heading, activities, services and pets."],
    ["Homes for sale `/homes`", "How buying works, site fees, who can live here and the comparison document. The homes are under [Homes for sale](@homes)."],
    ["Residents `/residents`", "Village information. The notices are under [Notices](@notices)."],
    ["Contact `/contact`", "Headline, form heading and intro. The contact details are in [Site settings](@settings)."],
    ["Privacy Policy `/privacy`", "The policy text. Leave it blank to show the built-in policy."],
  ],
  "willowbank-caravan-park": [
    ["Home `/`", "Headline, welcome, ways to stay heading, why stay list and location. An event banner shows by itself when one is coming up."],
    ["Stay `/stay`", "Each way to stay with its photos, plus check-in times, rates and pets."],
    ["Facilities `/facilities`", "Pool, laundry, kiosk, quiet time, smoking and emergencies."],
    ["Long-term `/long-term`", "What's offered, costs, how to apply, bond, pets and the application form."],
    ["Events `/events`", "Headline and the message shown when there are no events. The events are under [Events](@events)."],
    ["Explore `/explore`", "Places to visit nearby."],
    ["Contact `/contact`", "Headline, form heading and intro. The contact details are in [Site settings](@settings)."],
    ["Terms `/terms`", "The booking terms. Event terms are on each event."],
    ["Privacy Policy `/privacy`", "The policy text. Leave it blank to show the built-in policy."],
  ],
};

function pages(id) {
  const photo = {
    "cooper-property-group": "Clear the photo and save. The page goes back to its built-in photo.",
    "amberley-park": "Clear the photo and save. The page goes back to the teal panel with the tree.",
  }[id] || "Clear the photo and save. The page goes back to its built-in photo.";
  const sections = {
    "cooper-property-group": "",
    "amberley-park": h("Adding or removing a section")
      + p("Living here and Residents are made of sections, each with a heading and text. In **Page sections**, use **Add Section** to add one, the menu on a row to remove it, or drag the handle to reorder."),
    "palm-meadows-village": h("Adding or removing a section")
      + p("Village life, Homes for sale and Residents are made of sections, each with a heading and text. In **Page sections**, use **Add Section** to add one, the menu on a row to remove it, or drag the handle to reorder.")
      + h("Village life photos")
      + p("Open the **Village life** page, then **Page sections**. Each highlight can have up to six photos, and the first is the large one. Leave them empty to keep the built-in photos."),
    "willowbank-caravan-park": h("Adding or removing a section")
      + p("Stay, Facilities, Long-term and Terms are made of sections, each with a heading and text. In **Page sections**, use **Add Section** to add one, the menu on a row to remove it, or drag the handle to reorder.")
      + h("Ways to stay photos")
      + p("Open the **Stay** page, then **Page sections**. Each way to stay can have up to six photos, and the first is the large one. Leave them empty to keep the built-in photos."),
  }[id];
  return h("Changing the wording") + steps([
    ["Open Pages and click the page you want"],
    ["Pick a tab", "**Headline** is the top of the page. **Page sections** is everything below it. **Call to action** is the band near the bottom. **SEO** is how it looks in Google."],
    ["Edit the field", isCpg(id) ? "" : "In longer text boxes, leave an empty line between paragraphs. Start a line with a dash and a space to make a bullet point."],
    ["Click Save", "Then check it on the website, on your phone too."],
  ])
  + note("Leaving a field blank", "If you empty a field, the website shows its built-in wording there instead of a gap.")
  + h("Changing the photo at the top of a page") + steps([
    ["Open the page and go to the Headline tab"],
    [isCpg(id) ? "Choose a Background image" : "Choose a Photo", "Pick one from Media or upload a new one. Wide photos at least 2000 pixels across work best."],
    ["Click Save"],
  ])
  + p(`To remove it: ${photo.charAt(0).toLowerCase()}${photo.slice(1)}`)
  + sections
  + h("The pages on this site") + rows(PAGE_LIST[id])
  + h("How a page looks in Google")
  + p("In the **SEO** tab, keep the title to about 60 characters and the description to about 155.")
  + note("Legal wording", id === "willowbank-caravan-park" || id === "palm-meadows-village"
    ? "Only change the terms or privacy policy with approval."
    : "Only change the privacy policy with approval.");
}

function photos(id) {
  const s = SITES[id];
  const use = {
    "cooper-property-group": "Pick it on a page, listing or project, or in Site Settings.",
    "amberley-park": "Pick it in a page's **Headline** tab.",
    "palm-meadows-village": "Pick it in a page's **Headline** tab, in a Village life highlight, or on a home for sale.",
    "willowbank-caravan-park": "Pick it in a page's **Headline** tab, or in a way to stay on the Stay page.",
  }[id];
  const good = {
    "cooper-property-group": ["Give the file a clear name before you upload it, like `estate-aerial.jpg`.", "Only use photos the company has the right to use."],
    "amberley-park": ["Use real photos of the park: the trees, lawns, pool, laundry and entrance.", "Daylight, wide and calm. No heavy filters."],
    "palm-meadows-village": ["Use real photos of the village: the gardens, pool, community hall, pavilion and ranges.", "Daylight, wide and calm. No heavy filters."],
    "willowbank-caravan-park": ["Use real photos of the park: palms and blue sky, the pool, cabins, motel rooms and gardens.", "Daylight, wide and calm. No heavy filters."],
  }[id];
  return h("Uploading a photo") + steps([
    ["Open Media and click Create New", "Or drag the file in."],
    ["Choose your photo", "JPEG, PNG, WebP, AVIF or GIF, up to 4.5 MB. Under 2 MB is best."],
    ["Fill in Photo description", "Say what's in the photo, for people using screen readers. It's required."],
    ["Click Save, then use it", use],
  ])
  + h("What makes a good photo") + dots([...good, "For the top of a page, use a wide photo at least 2000 pixels across."])
  + (isCpg(id)
    ? h("Photos marked pending") + p("Some built-in photos are marked **pending** because their licence or approval isn't finished. They're swapped for a cleared photo when the site launches. To choose the photo yourself, upload your own.")
    : note("Privacy and rights", dots([
      "Don't show anyone who can be recognised unless they've agreed in writing.",
      "Don't show site numbers, number plates or people's belongings close up.",
      `Only use photos the ${s.place} has the right to use. Don't copy them from other websites.`,
    ])))
  + h("Replacing or deleting a photo")
  + p("To change a photo on a page, choose a different one there. The old one can stay in Media. Only a super admin can edit or delete photos in Media.");
}

function settings(id) {
  const hoursLabel = id === "willowbank-caravan-park" ? "Reception hours" : "Office hours";
  const where = {
    "amberley-park": "The new hours show in the footer and on the Contact and Residents pages.",
    "palm-meadows-village": "The new hours show in the footer and on the Contact and Residents pages.",
    "willowbank-caravan-park": "The new hours show on the Contact, Facilities and Long-term pages.",
  }[id];
  const contact = isCpg(id)
    ? h("Changing the contact details") + steps([
      ["Open Site Settings and click your site"],
      ["Go to the Contact tab", "Change the address, phone or email."],
      ["Click Save", "They update in the footer and on the Contact page together."],
    ])
    : h(`Changing the ${hoursLabel.toLowerCase()}`) + steps([
      ["Open Site Settings and go to the Contact tab", "The phone, email and address are here too."],
      [`Edit ${hoursLabel}`, "Put each day or range on its own line, like \"Monday to Friday: 9 am to 4 pm\"."],
      ["Click Save", where],
    ]);
  const list = {
    "amberley-park": ["amenities", "Park", "Add Amenity"],
    "palm-meadows-village": ["facilities", "Village", "Add Facility"],
    "willowbank-caravan-park": ["facilities", "Park", "Add Facility"],
  }[id];
  const tab = {
    "cooper-property-group": [],
    "amberley-park": [["Park", "The amenities list, and an optional directions link."]],
    "palm-meadows-village": [["Village", "The facilities list, and an optional directions link."]],
    "willowbank-caravan-park": [["Park", "The online booking link, the facilities list, and an optional directions link."]],
  }[id];
  return contact
  + h("Putting a message across the top of the site") + steps([
    ["Open Site Settings and go to the Banner tab"],
    ["Tick the box to turn it on", "Add a short bold label, like \"Notice\", and your message."],
    ["Add a link if you need one", `Fill in the link text and where it goes, like ${isCpg(id) ? "`/for-lease`" : id === "willowbank-caravan-park" ? "`/events`" : "`/residents`"}.`],
    ["Click Save", "Untick the box when it's no longer needed."],
  ])
  + (list ? h(`Editing the ${list[0]} list`) + p(`In the **${list[1]}** tab, drag to reorder, add one with **${list[2]}**, or remove one from its menu. Only list what's there today.`) : "")
  + h("What each tab does") + rows([
    ["Banner", "A message across the top of every page."],
    ["Contact", isCpg(id) ? "Address, phone and email." : id === "willowbank-caravan-park" ? "Address, phone, booking and rental emails, reception hours and after-hours help." : "Address, phone, email, office hours and after-hours contact."],
    ...tab,
    ["Header", "The menu and the button at the top. If you add menu links, they replace the whole menu, so add every one you want."],
    ["Footer", "The text, social links and copyright at the bottom."],
    ["Logo & icon", isCpg(id) ? "The logo and the small browser tab icon." : "The small browser tab icon."],
    ["SEO defaults", "The description and image used when a page doesn't have its own."],
    ["Page not found", "What people see if they visit an address that doesn't exist."],
  ])
  + (isCpg(id) ? "" : note("The Cooper Property Group line", "Only change the Cooper Property Group line at the bottom of the page if Cooper Property Group asks."));
}

function enquiries(id) {
  return h("Reading a message") + steps([
    ["Open Enquiries", "The newest messages are at the top."],
    ["Click a name to open it", isCpg(id) ? "You'll see their name, email, phone, topic and message." : `You'll see their name, email, phone, message and topic (${SITES[id].topics}).`],
    ["Reply from your normal email", "You can't reply from the admin."],
  ])
  + h("Keeping track") + rows([
    ["New", "Nobody has dealt with it yet. Every message starts here."],
    ["In progress", "Someone is handling it."],
    ["Closed", "It's done."],
  ])
  + p("Use **Internal notes** to record who replied and what was agreed. They never show on the website. Click **Save** when you're done.")
  + note("Check it regularly", "Email alerts aren't switched on yet, so you won't be told when a message arrives.")
  + h("Looking after people's details")
  + p("Messages include names and contact details. Only use them to reply, and delete messages you no longer need. Deleting can't be undone.");
}

function launch(id) {
  const todo = {
    "cooper-property-group": [
      "Check the wording and photos on every page",
      "Choose or upload photos to replace any marked pending",
      "Check the properties, projects and jobs are current",
    ],
    "amberley-park": [
      "Operator name",
      "Rent and bond",
      "Pets and park rules",
      "Office hours and street number",
      "The contact email address",
      "Any other placeholder in square brackets",
    ],
    "palm-meadows-village": [
      "Home prices and site fees",
      "The comparison document (Form 16)",
      "Pet rules",
      "Operator name",
      "Any other placeholder in square brackets",
    ],
    "willowbank-caravan-park": [
      "Rates",
      "The long-term application form",
      "Bond loan details",
      "Cancellation terms, and the date on the terms page",
      "Any other placeholder in square brackets",
    ],
  }[id];
  return h(isCpg(id) ? "What to check" : "Details to confirm") + check(todo)
  + h("What gets set up at launch") + dots([
    "Your admin login",
    "Spam protection on the contact form",
    "Email alerts for new enquiries",
    "Your web address, and letting Google find the site",
  ])
  + p("The ticks are only a visual aid. They clear when you leave the page.");
}

/* ---------- Topics only some sites have ---------- */

function notices(id) {
  return h("Posting a notice") + steps([
    ["Open Notices and click Create New"],
    ["Write the notice", "**Title** is the headline, like \"Pool closed for maintenance\". **Date** sets the order, newest first. **Body** is optional."],
    ["Set an end date if you like", "**Expires** takes the notice down by itself after that day."],
    ["Click Save", "It shows on the Residents page."],
  ])
  + h("Taking a notice down")
  + p("Untick **Show on the website** and save. To remove it for good, choose **Delete** from the menu.")
  + note("Notices are public", "Never name a resident, give a site number or share anyone's personal details.")
  + p("For something urgent that everyone should see, use the [banner](@settings) instead.");
}

const EXTRA = {
  "cooper-property-group": [
    {
      id: "listings", label: "Property listings", lede: "Add, update or hide the properties for lease.",
      html: () => h("Adding a property") + steps([
        ["Open Property listings and click Create New"],
        ["Add a Title and a Slug", "The slug is the end of the web address, like `norwest-commercial`. Use lower-case letters, numbers and hyphens."],
        ["Set Transaction to For lease", "Anything set to For sale stays hidden from the website."],
        ["Choose the Property Type and Status", "Status can be Available, Under offer, Leased or Sold."],
        ["Add the details", "Location, a photo, a description, and **Facts**, which are short points like \"2,400 m²\"."],
        ["Tick Active and click Save", "It shows on the For Lease page."],
      ])
      + h("When a property is leased")
      + p("Change **Status** to Leased. To take it off the website but keep the record, untick **Active**.")
      + note("Don't change the slug once it's live", "Anyone with the old link won't be able to find the page."),
    },
    {
      id: "projects", label: "Projects", lede: "Manage the projects, and the park and village tiles on the Home page.",
      html: () => h("Two kinds of project") + rows([
        ["Place", "A park, village or estate. Shows as a photo tile on the Home page."],
        ["Project", "Shows on the Projects page."],
      ])
      + h("Adding or editing one") + steps([
        ["Open Projects", "Click one to edit it, or **Create New**."],
        ["Fill in the details", "Title, slug, kind, category, location and a summary of one or two sentences."],
        ["Choose a photo", "Pick your own in **Image**, or use a **Built-in photo**."],
        ["For a place, add its Website address", "Start it with `https://`. The tile will link there."],
        ["Tick Active and click Save"],
      ])
      + h("Changing the order")
      + p("Change the **Order** number on each one. Lower numbers show first, so start from 1.")
      + p("If a project is still a design, add a **Tag** that says **Concept** to put a badge on its photo."),
    },
    {
      id: "jobs", label: "Jobs", lede: "Advertise vacancies on the Employment page.",
      html: () => note("Turn it on first", "Jobs only show once a super admin has ticked **Job listings** on the site's record under **Sites**.")
      + h("Adding a vacancy") + steps([
        ["Open Sites and click Cooper Property Group"],
        ["In the Jobs section, click Add new"],
        ["Fill in the role", "Title, slug, location and employment type."],
        ["Set a Closing Date if you like", "The job comes down by itself after that day."],
        ["Add How to apply", "A web address, or an email address starting with `mailto:`."],
        ["Tick Active and click Save"],
      ])
      + h("Taking a job down")
      + p("Untick **Active** and save. When there are no jobs, the page says so and invites people to get in touch."),
    },
  ],
  "amberley-park": [
    { id: "notices", label: "Notices", title: "Residents' notices", lede: "Post short notices on the Residents page.", html: notices },
  ],
  "palm-meadows-village": [
    {
      id: "homes", label: "Homes for sale", lede: "List the homes for sale in the village.",
      html: () => h("Adding a home") + steps([
        ["Open Homes for sale and click Create New"],
        ["Fill in the details", "Title, model, bedrooms, bathrooms, a short summary and features."],
        ["Add the price", "Write it as it should read, like \"From $480,000\". Set **Price last confirmed** to the day you checked it, because the website shows that date."],
        ["Add photos and the floor plan", "Up to eight photos. The first is the main one."],
        ["Click Save", "To choose which home shows first, change its **Order** number. Lower numbers come first."],
      ])
      + h("When a home sells")
      + p("Change **Status** to Under offer or Sold. To take it off the website, untick **Show on the website**.")
      + note("Prices and fees", "Only publish a price the office has confirmed. Anything about site fees, entry or exit fees, or capital growth needs management approval first."),
    },
    { id: "notices", label: "Notices", title: "Residents' notices", lede: "Post short notices on the Residents page.", html: notices },
    {
      id: "documents", label: "Documents", lede: "Upload PDFs for people to download, like the comparison document.",
      html: () => h("Replacing the comparison document") + steps([
        ["Open Documents and click Create New"],
        ["Upload the PDF", "Up to 4.5 MB. Give it a title, like \"2026 comparison document (Form 16)\"."],
        ["Click Save"],
        ["Open Pages, then Homes for sale", "In **Page sections**, pick the new file under **Comparison document (PDF)**."],
        ["Click Save", "The website now offers the new version."],
      ])
      + p("Only a super admin can edit or delete a document."),
    },
  ],
  "willowbank-caravan-park": [
    {
      id: "events", label: "Events", lede: "Set up event weekends, like CMC Rocks.",
      html: () => p("Events show on the Events page, and the next one shows on the Home page too. Each one comes down by itself the day after its **Last day**.")
      + h("Setting up next year's event") + steps([
        ["Open this year's event and choose Duplicate", "It's in the menu at the top. This keeps the packages, rules and terms."],
        ["Change the title and dates"],
        ["Update the packages", "Each has an area, name, price and details, with one fact per line."],
        ["Update the rules and terms", "Check every date and fee, and set **Terms last updated**."],
        ["Add a Booking button if you have one", "Without it, the event shows the park's phone and email."],
        ["Click Save"],
      ])
      + h("Hiding an event")
      + p("Untick **Show on the website** and save.")
      + note("Before you publish", dots([
        "Prices and terms are a promise to guests, so confirm them first.",
        "Use the festival's name in plain words. Don't upload its logo or artwork.",
      ])),
    },
    {
      id: "documents", label: "Documents", lede: "Upload PDFs for people to download, like the application form.",
      html: () => h("Replacing the long-term application form") + steps([
        ["Open Documents and click Create New"],
        ["Upload the PDF", "Up to 4.5 MB. Give it a title, like \"Long-term rental application form\"."],
        ["Click Save"],
        ["Open Pages, then Long-term rental", "In **Page sections**, go to **Application form** and pick the new file."],
        ["Click Save", "The website now offers the new version."],
      ])
      + p("Only a super admin can edit or delete a document."),
    },
  ],
};

/* ---------- Puts each site's guide together ---------- */

function topicsFor(id) {
  linkSite = id;
  return [
    { id: "overview", label: "Overview", html: overview },
    { id: "start", label: "Getting started", lede: "Log in, find your way around and make your first change.", html: start },
    { id: "pages", label: "Pages", lede: "Change the wording and photos on each page.", html: pages },
    { id: "photos", label: "Photos", lede: "Upload photos and use them on the website.", html: photos },
    ...EXTRA[id],
    { id: "settings", label: "Site settings", lede: "Contact details, the banner, the menu and the footer.", html: settings },
    { id: "enquiries", label: "Enquiries", lede: "Read and follow up messages from the contact form.", html: enquiries },
    { id: "launch", label: "Before launch", lede: "What still needs doing before this website opens to the public.", html: launch },
  ].map((t) => ({ ...t, html: t.html(id) }));
}
