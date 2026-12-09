// ============================================================
//  AUCTION NIGHT — settings you edit
// ============================================================
window.AUCTION_CONFIG = {

  // 1) Supabase connection (live sync between phones).
  //    Paste the project's "Publishable key" (starts with sb_publishable_)
  //    or the legacy "anon public" key in place of PASTE_KEY_HERE.
  supabase: {
    url: "https://vglwbylqrhzjzjkjzhil.supabase.co",
    anonKey: "sb_publishable_…"
  },

  // 2) PINs — change these if you like.
  pins: {
    admin:  "9999",   // you, the auctioneer
    susi:   "1111",   // Captain Susi
    dinesh: "2222"    // Captain Dinesh
  },

  // 3) Room name. Change it to start a completely separate auction.
  room: "main"
};
