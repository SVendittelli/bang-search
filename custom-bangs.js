/** Custom bangs to be merged with DuckDuckGo bangs. */
export const customBangs = [
  // Use UK Google
  {
    d: "www.google.co.uk",
    s: "Google",
    t: "g",
    u: "https://www.google.co.uk/search?q={{{s}}}",
  },
  {
    d: "www.google.co.uk",
    s: "Google - Only Websites",
    t: "gweb",
    u: "https://www.google.co.uk/search?q={{{s}}}&udm=web",
  },
  {
    d: "www.google.co.uk",
    s: "Google No AI - Only Websites",
    t: "gretro",
    u: "https://www.google.co.uk/search?q={{{s}}}+-ai&udm=web",
  },
  {
    d: "www.google.co.uk",
    s: "Google No AI",
    t: "gnoai",
    u: "https://www.google.co.uk/search?q={{{s}}}+-ai",
  },
  {
    d: "www.google.co.uk/maps",
    s: "Google Maps",
    t: ["m", "gm", "maps"],
    u: "https://www.google.co.uk/maps?q={{{s}}}",
  },
  // Work
  {
    d: "github.com",
    s: "Starling Bank GitHub Code Search",
    t: "sb",
    u: "https://github.com/search?q=org%3Astarlingbank+{{{s}}}&type=code",
  },
  {
    d: "github.com",
    s: "Starling Bank GitHub Pull Request Search",
    t: "sbpr",
    u: "https://github.com/search?q=org%3Astarlingbank+{{{s}}}&type=pullrequests",
  },
  {
    d: "github.com",
    s: "Starling Bank GitHub Repo",
    t: "sbr",
    u: "https://github.com/starlingbank/{{{s}}}",
  },
  {
    d: "github.com",
    s: "Starling Bank GitHub Repo Search",
    t: "sbrs",
    u: "https://github.com/search?q=org%3Astarlingbank+{{{s}}}&type=repositories",
  },
  {
    d: "starlingbank.atlassian.net",
    s: "Starling Bank Confluence",
    t: "sbw",
    u: "https://starlingbank.atlassian.net/wiki/search?text={{{s}}}",
  },
  {
    d: "demo-management.possiblefs.com",
    s: "Demo Management Portal",
    t: ["mp", "dmp"],
    u: "https://demo-management.possiblefs.com/session/{{{s}}}",
  },
  {
    d: "admin.starlingbank.com",
    s: "Prod Management Portal",
    t: "pmp",
    u: "https://admin.starlingbank.com/session/{{{s}}}",
  },
  {
    d: "demo-engineering.possiblefs.com",
    s: "Demo Engineering Portal",
    t: "dep",
    u: "https://demo-engineering.possiblefs.com/{{{s}}}",
  },
  {
    d: "admin.starlingbank.com",
    s: "Prod Engineering Portal",
    t: ["ep", "pep"],
    u: "https://engineering-admin.starlingbank.com/{{{s}}}",
  },
  // Use UK amazon
  {
    d: "www.amazon.co.uk",
    s: "Amazon.co.uk",
    t: ["a", "am"],
    u: "https://www.amazon.co.uk/s?k={{{s}}}",
  },
  {
    d: "www.amazon.co.uk",
    s: "Amazon.co.uk order history",
    t: "amazonorders",
    u: "https://www.amazon.co.uk/gp/your-account/order-history/ref=oh_aui_search?opt=ab&search={{{s}}} ",
  },
  {
    d: "www.audible.co.uk",
    s: "Audible UK",
    t: ["au", "audible"],
    u: "https://www.audible.co.uk/search/?advsearchKeywords={{{s}}}&filterby=field-keywords&x=0&y=0",
  },
  // Use UK justwatch
  {
    d: "www.justwatch.com",
    s: "JustWatch UK",
    t: ["j", "jw", "justwatch"],
    u: "https://www.justwatch.com/uk/search?q={{{s}}}",
  },
  {
    d: "www.bbfc.co.uk",
    s: "British Board of Film Classification",
    t: "bbfc",
    u: "https://www.bbfc.co.uk/search?q={{{s}}}",
  },
  // Add npmx
  {
    d: "npmx",
    s: "npmx",
    t: "npmx",
    u: "https://npmx.dev/search?q={{{s}}}",
  },
  // Cloud storage (fix OneDrive)
  {
    d: "onedrive.live.com",
    s: "OneDrive",
    t: ["onedrive", "od", "1d"],
    u: "https://onedrive.live.com/?q={{{s}}}&view=7",
  },
  // AI
  {
    d: "claude.ai",
    s: "Claude",
    t: ["ai", "c"],
    u: "https://claude.ai/new?q={{{s}}}",
  },
  // Translate
  {
    d: "translate.google.com",
    s: "Google Translate",
    t: "tr",
    u: "https://translate.google.com/?sl=auto&tl={{{l}}}&text={{{s}}}&op=translate",
  },
  {
    d: "translate.google.com",
    s: "Google Translate",
    t: "enit",
    u: "https://translate.google.com/?sl=auto&tl=en&text=it&op=translate",
  },
  {
    d: "translate.google.com",
    s: "Google Translate",
    t: "iten",
    u: "https://translate.google.com/?sl=auto&tl=it&text=en&op=translate",
  },
  // eBay UK
  {
    d: "www.ebay.co.uk",
    s: "eBay",
    t: ["e", "eb", "ebay"],
    u: "https://www.ebay.co.uk/sch/i.html?_nkw={{{s}}}&LH_PrefLoc=1",
  },
  {
    d: "www.ebay.co.uk",
    s: "eBay Sold",
    t: "ebaysold",
    u: "https://www.ebay.co.uk/sch/i.html?isRefine=true&_nkw={{{s}}}&LH_Sold=1",
  },
  // D&D Beyond
  {
    d: "www.dndbeyond.com",
    s: "D&D Beyond",
    t: "ddb",
    u: "https://www.dndbeyond.com/search?q={{{s}}}",
  },
  // Etsy UK location
  {
    d: "www.etsy.com",
    s: "Etsy",
    t: ["et", "etsy"],
    u: "https://www.etsy.com/search?q={{{s}}}&locationQuery=2635167",
  },
  // Local library
  {
    d: "rbwm.spydus.co.uk",
    s: "RBWM Library",
    t: ["lib", "library"],
    u: "https://rbwm.spydus.co.uk/cgi-bin/spydus.exe/ENQ/OPAC/BIBENQ?ENTRY={{{s}}}&ENTRY_NAME=BS&ENTRY_TYPE=K&SORTS=SQL_REL_BIB&GQ={{{s}}}&ISGLB=0&NRECS=10&QRY=&QRYTEXT=Full+catalogue&_SPQ=2",
  },
  // Government & Law
  {
    d: "www.gov.uk",
    s: "GOV.UK",
    t: ["gov", "gov.uk", "govuk"],
    u: "https://www.gov.uk/search?q={{{s}}}",
  },
  {
    d: "www.electoralcommission.org.uk",
    s: "The Electoral Commission Upcoming Elections",
    t: ["elec", "electoralcommission"],
    u: "https://www.electoralcommission.org.uk/polling-stations?postcode-search={{{s}}}",
  },
  {
    d: "www.legislation.gov.uk",
    s: "UK Legislation (Official Archive)",
    t: ["law", "laws"],
    u: "https://www.legislation.gov.uk/all?title={{{s}}}",
  },
  {
    d: "www.rbwm.gov.uk",
    s: "RBWM Council",
    t: "rbwm",
    u: "https://scripts.rbwm.gov.uk/scripts/search/?zoom_query=Bins&zoom_cat=3&op=Search",
  },
  // Royal Mail
  {
    d: "www.royalmail.com",
    s: "Royal Mail Tracking ID",
    t: "rm",
    u: "https://www.royalmail.com/track-your-item#/tracking-results/{{{s}}}",
  },
  // Facebook
  {
    d: "www.facebook.com",
    s: "Facebook",
    t: ["facebook", "fb"],
    u: "https://www.facebook.com/search/top?q={{{s}}}",
  },
  // Food Standards Agency
  {
    d: "ratings.food.gov.uk",
    s: "Food Hygiene Rating Scheme (FSA)",
    t: "fhrs",
    u: "https://ratings.food.gov.uk/business-search?business-name-search={{{s}}}",
  },
  // Vinted UK
  {
    d: "www.vinted.co.uk",
    s: "Vinted",
    t: ["vint", "vinted"],
    u: "https://www.vinted.co.uk/catalog?search_text={{{s}}}",
  },
  // WeTrakr
  {
    d: "wetrakr.com",
    s: "WeTrakr",
    t: ["wt", "wetrakr"],
    u: "https://wetrakr.com/search?q={{{s}}}",
  },
  {
    d: "wetrakr.com",
    s: "WeTrakr Movies",
    t: ["wtm", "wetrakrmovies"],
    u: "https://wetrakr.com/search/movies?q={{{s}}}",
  },
  {
    d: "wetrakr.com",
    s: "WeTrakr Shows",
    t: ["wts", "wetrakrshows"],
    u: "https://wetrakr.com/search/shows?q={{{s}}}",
  },
  {
    d: "wetrakr.com",
    s: "WeTrakr People",
    t: ["wtp", "wetrakrpeople"],
    u: "https://wetrakr.com/search/people?q={{{s}}}",
  },
  // Hardcover
  {
    d: "hardcover.app",
    s: "Hardcover",
    t: "hardcover",
    u: "https://hardcover.app/search?q={{{s}}}",
  },
];
