// Single Google Apps Script Web App that both the Contact and Early
// Access forms post to. It routes each submission to its own sheet tab
// by the "form" field each form sends. See CONTACT_FORM_SETUP.md for the
// script and deployment steps. Leave blank and both forms fall back to
// a prefilled mailto instead of failing silently.
export const GOOGLE_SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbxgXbHiZRrr2gyQ4J7RrVUAfgDZwnX0op7Z7BM_FnMrbBNjJyatkQXLtVCMWgiif82juw/exec";
