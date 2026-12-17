// Copy this file to config.js and fill it in to turn on group voting.
// Find the URL and the publishable/anon key in Supabase: Project Settings → API.
// The anon key is meant to be public; never put the service_role key here.
window.TRIP_CONFIG = {
  supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
  supabaseKey: 'YOUR-ANON-OR-PUBLISHABLE-KEY',
  // Optional. Better: leave it out and share the link as ...?trip=<long random string>
  // tripId: 'thai27-k3v9x2m7q8w4'
};
