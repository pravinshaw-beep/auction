// ============================================================
//  AUCTION NIGHT — settings you edit
// ============================================================
window.AUCTION_CONFIG = {

  // 1) Paste your Firebase web app config here (see README step 1).
  //    Until you do, the page runs in DEMO MODE (only works across
  //    tabs on one device — good for practising).
  firebase: {
    apiKey: "PASTE_API_KEY",
    authDomain: "PASTE.firebaseapp.com",
    databaseURL: "https://PASTE-default-rtdb.firebaseio.com",
    projectId: "PASTE",
    appId: "PASTE"
  },

  // 2) PINs — CHANGE THESE before sharing the links.
  pins: {
    admin:  "9999",   // you, the auctioneer
    susi:   "1111",   // Captain Susi
    dinesh: "2222"    // Captain Dinesh
  },

  // 3) Room name. Change it to start a completely separate auction.
  room: "main"
};
