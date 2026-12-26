/* Sign up with Google for lesson update emails (signup.html).
   Google sign-in and storage are Firebase (Authentication + Firestore, free Spark plan).
   One document per person: signups/{uid} = {email, createdAt, adult:true, updates:true}.
   Nothing else is kept. "Stop updates" deletes the document. */
import { firebaseConfig } from './signup-config.js';

const V = '13.5.1', CDN = `https://www.gstatic.com/firebasejs/${V}/`;
const $ = s => document.querySelector(s);
const box = $('#su'), msg = $('#su-msg');
const show = (state, email) => {
  box.dataset.state = state;
  document.querySelectorAll('[data-email]').forEach(e => e.textContent = email || '');
};
const say = t => { msg.textContent = t || ''; msg.hidden = !t; };

/* ?preview=soon|out|in|done|stopped shows a state without signing in (for checking the page) */
const pv = new URLSearchParams(location.search).get('preview');
if (pv) { show(pv, 'instructor@example.com'); }
else if (!firebaseConfig.apiKey || firebaseConfig.apiKey === 'PASTE') { show('soon'); }
else start().catch(() => { show('out'); say('Sign-up did not load. Refresh the page to try again.'); });

async function start() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(CDN + 'firebase-app.js'), import(CDN + 'firebase-auth.js'), import(CDN + 'firebase-firestore.js')]);
  const app = initializeApp(firebaseConfig), auth = A.getAuth(app), db = F.getFirestore(app);
  const ref = u => F.doc(db, 'signups', u.uid);
  const age = $('#su-age');
  let user = null;

  async function refresh(u) {
    user = u; say('');
    if (!u) return show('out');
    try { show((await F.getDoc(ref(u))).exists() ? 'done' : 'in', u.email); }
    catch (e) { show('in', u.email); }
  }
  A.onAuthStateChanged(auth, refresh);

  async function signIn() {
    const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
    try { return (await A.signInWithPopup(auth, p)).user; }
    catch (e) {
      if (e.code === 'auth/popup-blocked') say('Your browser blocked the Google window. Allow pop-ups for this site and try again.');
      else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') say('Google sign-in did not work. Try again.');
      return null;
    }
  }
  async function join() {
    if (!age.checked) { say('Tick the box to confirm you are 18 or older.'); age.focus(); return; }
    const u = user || await signIn(); if (!u) return;
    if (!u.email) { say('Your Google account has no email address to send updates to.'); return; }
    try {
      await F.setDoc(ref(u), { email: u.email, createdAt: F.serverTimestamp(), adult: true, updates: true });
      user = u; say(''); show('done', u.email);
    } catch (e) { say('You signed in, but the sign-up did not save. Try again.'); }
  }
  async function stop() {
    if (!user) return;
    try { await F.deleteDoc(ref(user)); await A.signOut(auth); show('stopped'); }
    catch (e) { say('Updates were not stopped. Try again.'); }
  }

  document.querySelectorAll('.gbtn').forEach(b => b.onclick = join);
  $('#su-manage').onclick = async () => { const u = await signIn(); if (u) refresh(u); };
  $('#su-stop').onclick = stop;
  document.querySelectorAll('.su-out').forEach(b => b.onclick = () => A.signOut(auth));
  $('#su-again').onclick = () => show(user ? 'in' : 'out', user && user.email);
}
