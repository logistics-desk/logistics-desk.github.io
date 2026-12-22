// Connects the page to Firebase: sign-in per role, and a shared live database.
// The page only talks to window.claude, so nothing here is needed inside claude.ai.
(() => {
  const cfg = window.TDS_CONFIG;
  if (!cfg || !cfg.firebase.apiKey) return; // not set up yet: the page runs in try-out mode and saves nothing
  const V = "https://www.gstatic.com/firebasejs/13.4.0/";
  const roleOf = u => (u && Object.keys(cfg.accounts).find(k => cfg.accounts[k].toLowerCase() === (u.email || "").toLowerCase())) || null;
  let signedIn;
  const whenSignedIn = new Promise(f => (signedIn = f));

  const boot = (async () => {
    const [A, U, F] = await Promise.all(["app", "auth", "firestore"].map(x => import(V + "firebase-" + x + ".js")));
    const app = A.initializeApp(cfg.firebase);
    const auth = U.getAuth(app);
    const fs = F.initializeFirestore(app, { ignoreUndefinedProperties: true });
    await auth.authStateReady();
    const db = {
      doc: path => {
        const r = F.doc(fs, path);
        return { set: d => F.setDoc(r, d), update: d => F.updateDoc(r, d).catch(fix), delete: () => F.deleteDoc(r).catch(fix) };
      },
      collection: path => ({
        onSnapshot: (next, error) => F.onSnapshot(F.collection(fs, path), { includeMetadataChanges: true }, next, error)
      })
    };
    if (roleOf(auth.currentUser)) signedIn(roleOf(auth.currentUser));
    return { U, auth, db };
  })();
  const fix = e => { throw ["permission-denied", "not-found"].includes(e.code) ? { code: "invalid_argument" } : e; };

  window.claude = {
    async session() {
      try { const r = roleOf((await boot).auth.currentUser); return r ? { role: r } : null; } catch { return null; }
    },
    async signIn(role, password, remember) {
      try {
        const { U, auth } = await boot;
        await U.setPersistence(auth, remember ? U.browserLocalPersistence : U.browserSessionPersistence);
        await U.signInWithEmailAndPassword(auth, cfg.accounts[role], password);
        signedIn(role);
        return "";
      } catch (e) {
        const c = e.code || "";
        return /invalid-credential|wrong-password|user-not-found/.test(c) ? "pw" : /too-many/.test(c) ? "many" : "net";
      }
    },
    async signOut() { const { U, auth } = await boot; await U.signOut(auth); },
    async use(name) {
      if (name === "downloads") return {
        async save({ filename, data }) {
          const a = document.createElement("a"), url = URL.createObjectURL(new Blob([data], { type: "text/csv;charset=utf-8" }));
          a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
        }
      };
      if (name === "user") {
        const role = await whenSignedIn;
        return { isOwner: async () => false, canEdit: async () => false, can: async () => role === "disp" || role === "wh" };
      }
      if (name === "db") { await whenSignedIn; return (await boot).db; }
      return null;
    }
  };
})();
