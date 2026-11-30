export const NOTES = "code-notes/site/realtime-stub.js.md";
export class RealtimeClient {
  setAuth() {}
  getChannels() { return []; }
  removeChannel() { return Promise.resolve('ok'); }
  removeAllChannels() { return Promise.resolve([]); }
  channel() {
    throw new Error(
      'Realtime is stubbed out in this build (see site/realtime-stub.js). ' +
      'Restore the real @supabase/realtime-js in site/build.js before using channels.'
    );
  }
}
