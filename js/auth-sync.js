// Kurzgesagt Firebase Authentication (Google, Email/Password, Phone SMS OTP)
// + Automatic Cross-Device Cloud Firestore Progress Sync ("users/{uid}")

import { FIREBASE_CONFIG, isFirebaseConfigured } from './firebase-config.js?v=1';

const FB_VERSION = '11.6.0';
const PASSPORT_KEY = 'history_of_life_passport_stamps_v1';
const CUSTOM_KEY = 'history_of_life_custom_milestone_v2';
const RUNNER_KEY = 'history_of_life_runner_best_v2';

function injectAuthStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-auth-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-auth-styles';
  style.textContent = `
    .kz-auth-modal {
      position: fixed;
      inset: 0;
      z-index: 1290;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(4, 9, 24, 0.86);
      backdrop-filter: blur(12px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-auth-modal[hidden] { display: none; }
    .kz-auth-card {
      width: min(440px, 100%);
      max-height: 92vh;
      overflow-y: auto;
      padding: 22px 24px;
      border-radius: 24px;
      background: linear-gradient(158deg, #171044 0%, #0b1636 60%, #071024 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.22), 0 28px 72px rgba(0, 0, 0, 0.7);
    }
    .kz-auth-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      padding: 4px;
      border-radius: 12px;
      background: rgba(5, 10, 26, 0.72);
      margin: 14px 0;
    }
    .kz-auth-tab {
      border: 0;
      cursor: pointer;
      padding: 8px 10px;
      border-radius: 9px;
      background: transparent;
      color: #a9bde6;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.85rem;
      font-weight: 700;
    }
    .kz-auth-tab.is-active {
      background: linear-gradient(135deg, #ffc857, #ff8f4a);
      color: #160c36;
    }
    .kz-auth-google {
      width: 100%;
      border: 0;
      cursor: pointer;
      padding: 10px 14px;
      border-radius: 12px;
      background: #fff7dc;
      color: #160c36;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.92rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-bottom: 12px;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
      transition: transform 0.15s ease;
    }
    .kz-auth-google:hover { transform: translateY(-1px); }
    .kz-auth-divider {
      text-align: center;
      font-size: 0.75rem;
      color: #8fa6d4;
      margin: 10px 0;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    .kz-auth-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-bottom: 10px;
    }
    .kz-auth-field label {
      font-size: 0.74rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #7dd3fc;
    }
    .kz-auth-field input {
      border: 1px solid rgba(160, 195, 255, 0.22);
      border-radius: 10px;
      padding: 10px 12px;
      background: rgba(6, 12, 32, 0.82);
      color: #fff7dc;
      font-size: 0.92rem;
      font-family: inherit;
    }
    .kz-auth-submit {
      width: 100%;
      border: 0;
      cursor: pointer;
      padding: 10px 14px;
      border-radius: 12px;
      background: linear-gradient(135deg, #4dc7eb, #3b82f6);
      color: #07142b;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.92rem;
      font-weight: 700;
      margin-top: 4px;
    }
    .kz-auth-link {
      border: 0;
      background: none;
      color: #7dd3fc;
      cursor: pointer;
      font-size: 0.8rem;
      padding: 4px 0;
      text-decoration: underline;
    }
    .kz-auth-msg {
      margin: 10px 0 0;
      padding: 9px 12px;
      border-radius: 10px;
      font-size: 0.82rem;
      background: rgba(255, 94, 126, 0.16);
      color: #ffb4c4;
    }
    .kz-auth-msg.is-ok {
      background: rgba(0, 224, 122, 0.16);
      color: #9bf6cb;
    }
    .kz-auth-msg[hidden] { display: none; }
    .kz-auth-profile-box {
      padding: 14px;
      border-radius: 16px;
      background: rgba(8, 16, 40, 0.72);
      margin: 12px 0;
      display: grid;
      gap: 6px;
    }
    .kz-auth-sync-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #00e07a;
      margin-right: 4px;
    }
  `;
  document.head.appendChild(style);
}

function friendlyAuthError(err) {
  const code = err?.code || '';
  if (code.includes('invalid-credential') || code.includes('wrong-password')) return 'Incorrect email or password.';
  if (code.includes('user-not-found')) return 'No account found with that email. Try Create Account!';
  if (code.includes('email-already-in-use')) return 'That email already has an account—switch to Sign In.';
  if (code.includes('weak-password')) return 'Please choose a password with at least 6 characters.';
  if (code.includes('invalid-phone-number')) return 'Use international format, e.g. +919876543210 or +14155552671.';
  if (code.includes('invalid-verification-code')) return 'That 6-digit SMS code was incorrect. Try again.';
  if (code.includes('unauthorized-domain')) return 'Add this domain to Firebase Console -> Authentication -> Settings -> Authorized domains.';
  if (code.includes('popup-closed-by-user')) return 'Sign-in popup was closed before finishing.';
  return err?.message || 'Sign-in failed. Please try again.';
}

export function createFirebaseAuthSync({
  authBtnEl = null,
  getLocalProgress = () => ({}),
  applyMergedProgress = () => {},
  audio = null
} = {}) {
  injectAuthStyles();

  let fb = null; // { auth, db, authMod, fsMod }
  let currentUser = null;
  let activeTab = 'email'; // 'email' | 'phone'
  let isSignUp = false;
  let phoneConfirmation = null;
  let recaptchaVerifier = null;
  let syncTimer = null;
  let lastSyncText = 'Not synced yet';

  const modal = document.createElement('div');
  modal.className = 'kz-auth-modal';
  modal.hidden = true;
  document.body.appendChild(modal);

  async function initSDK() {
    if (fb) return fb;
    if (!isFirebaseConfigured()) return null;
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VERSION}/firebase-firestore.js`)
    ]);
    const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
    const auth = authMod.getAuth(app);
    await authMod.setPersistence(auth, authMod.browserLocalPersistence).catch(() => {});
    const db = fsMod.getFirestore(app);
    fb = { app, auth, db, authMod, fsMod };
    return fb;
  }

  function updateHeaderButton() {
    if (!authBtnEl) return;
    if (!currentUser) {
      authBtnEl.innerHTML = '&#128100; Sign In';
      authBtnEl.title = 'Sign in with Google, Email, or Phone to sync progress across devices';
      return;
    }
    const label =
      (currentUser.displayName && currentUser.displayName.split(' ')[0]) ||
      (currentUser.email && currentUser.email.split('@')[0]) ||
      currentUser.phoneNumber ||
      'Explorer';
    authBtnEl.innerHTML = `<span class="kz-auth-sync-dot"></span>${label.slice(0, 12)}`;
    authBtnEl.title = `Signed in as ${currentUser.email || currentUser.phoneNumber || label} — Cloud Sync Active`;
  }

  function collectFullLocalState() {
    const core = getLocalProgress() || {};
    let passportStamps = {};
    let customMilestone = null;
    let runnerBest = 0;
    try { passportStamps = JSON.parse(localStorage.getItem(PASSPORT_KEY) || '{}') || {}; } catch {}
    try { customMilestone = localStorage.getItem(CUSTOM_KEY) || null; } catch {}
    try { runnerBest = Number(localStorage.getItem(RUNNER_KEY) || 0) || 0; } catch {}
    return {
      explored: Array.from(core.explored || []).map((id) => String(id)).slice(0, 250),
      foundEggs: Array.from(core.foundEggs || []).map((id) => String(id)).slice(0, 250),
      favorites: Array.from(core.favorites || []).map((id) => String(id)).slice(0, 250),
      passportStamps,
      customMilestone: customMilestone ? String(customMilestone).slice(0, 1500) : null,
      runnerBest: Math.max(0, Math.min(1000000000, Number(runnerBest || 0)))
    };
  }

  async function pullAndMergeCloud(user) {
    if (!fb || !user) return;
    try {
      const ref = fb.fsMod.doc(fb.db, 'users', user.uid);
      const snap = await fb.fsMod.getDoc(ref);
      const local = collectFullLocalState();
      const cloud = snap.exists() ? snap.data() : {};

      const toStrArr = (a) => (Array.isArray(a) ? a.map((x) => String(x)) : []);
      const merged = {
        explored: Array.from(new Set([...toStrArr(local.explored), ...toStrArr(cloud.explored)])).slice(0, 250),
        foundEggs: Array.from(new Set([...toStrArr(local.foundEggs), ...toStrArr(cloud.foundEggs)])).slice(0, 250),
        favorites: Array.from(new Set([...toStrArr(local.favorites), ...toStrArr(cloud.favorites)])).slice(0, 250),
        passportStamps: { ...(cloud.passportStamps || {}), ...(local.passportStamps || {}) },
        customMilestone: local.customMilestone || cloud.customMilestone || null,
        runnerBest: Math.max(Number(local.runnerBest || 0), Number(cloud.runnerBest || 0))
      };

      // Write merged auxiliary keys back to localStorage
      try {
        localStorage.setItem(PASSPORT_KEY, JSON.stringify(merged.passportStamps));
        if (merged.customMilestone) localStorage.setItem(CUSTOM_KEY, merged.customMilestone);
        localStorage.setItem(RUNNER_KEY, String(merged.runnerBest));
      } catch {}

      applyMergedProgress(merged);

      await fb.fsMod.setDoc(
        ref,
        {
          ...merged,
          displayName: (user.displayName || user.email || user.phoneNumber || 'Explorer').slice(0, 80),
          updatedAt: fb.fsMod.serverTimestamp()
        },
        { merge: true }
      );
      lastSyncText = `Synced at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
      if (!modal.hidden) render();
    } catch (err) {
      lastSyncText = `Sync issue: ${err?.code || 'check Firestore rules'}`;
    }
  }

  function scheduleSync() {
    if (!currentUser || !fb) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      if (!currentUser || !fb) return;
      try {
        const local = collectFullLocalState();
        const ref = fb.fsMod.doc(fb.db, 'users', currentUser.uid);
        await fb.fsMod.setDoc(
          ref,
          {
            ...local,
            displayName: (currentUser.displayName || currentUser.email || currentUser.phoneNumber || 'Explorer').slice(0, 80),
            updatedAt: fb.fsMod.serverTimestamp()
          },
          { merge: true }
        );
        lastSyncText = `Synced at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
      } catch {
        // Silent retry on next action
      }
    }, 1200);
  }

  function showMsg(text, isOk = false) {
    const el = modal.querySelector('#kz-auth-msg');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-ok', isOk);
    el.hidden = false;
  }

  function render() {
    if (!isFirebaseConfigured()) {
      modal.innerHTML = `
        <div class="kz-auth-card" role="dialog" aria-modal="true" aria-label="Connect Firebase">
          <div class="kz-pass-head">
            <div>
              <h2 class="kz-pass-title">☁️ Cloud Sign-In Ready!</h2>
              <p class="kz-pass-sub">Paste your Firebase web config to activate cross-device sync.</p>
            </div>
            <button type="button" class="kz-pass-btn is-close" id="kz-auth-close">Close</button>
          </div>
          <div class="kz-auth-profile-box" style="font-size:0.86rem;color:#c8daf8;line-height:1.5">
            <div><strong>1.</strong> Create a free project at <code>console.firebase.google.com</code></div>
            <div><strong>2.</strong> Enable <strong>Authentication</strong> (Google, Email/Password, Phone) &amp; <strong>Firestore Database</strong></div>
            <div><strong>3.</strong> Paste your <code>firebaseConfig</code> into <code>js/firebase-config.js</code></div>
            <div><strong>4.</strong> Publish <code>firestore.rules</code> in Firestore &rarr; Rules</div>
          </div>
        </div>
      `;
      modal.querySelector('#kz-auth-close').addEventListener('click', close);
      return;
    }

    if (currentUser) {
      const local = collectFullLocalState();
      modal.innerHTML = `
        <div class="kz-auth-card" role="dialog" aria-modal="true" aria-label="Explorer Account">
          <div class="kz-pass-head">
            <div>
              <h2 class="kz-pass-title">☁️ Explorer Cloud Account</h2>
              <p class="kz-pass-sub">${currentUser.email || currentUser.phoneNumber || currentUser.displayName || 'Signed In'}</p>
            </div>
            <button type="button" class="kz-pass-btn is-close" id="kz-auth-close">Close</button>
          </div>
          <div class="kz-auth-profile-box">
            <div><span class="kz-auth-sync-dot"></span><strong>${lastSyncText}</strong></div>
            <div style="font-size:0.86rem;color:#b8cdf2">
              Explored: <strong>${local.explored.length}</strong> • Eggs: <strong>${local.foundEggs.length}</strong> • Saved: <strong>${local.favorites.length}</strong> • Runner Best: <strong>${local.runnerBest}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">
            <button type="button" class="kz-pass-btn" id="kz-auth-sync-now">🔄 Sync Now</button>
            <button type="button" class="kz-pass-btn is-close" id="kz-auth-signout">Sign Out</button>
          </div>
          <div class="kz-auth-msg" id="kz-auth-msg" hidden></div>
        </div>
      `;
      modal.querySelector('#kz-auth-close').addEventListener('click', close);
      modal.querySelector('#kz-auth-sync-now').addEventListener('click', async () => {
        await pullAndMergeCloud(currentUser);
        showMsg('All progress synced to your cloud account!', true);
      });
      modal.querySelector('#kz-auth-signout').addEventListener('click', async () => {
        if (fb) await fb.authMod.signOut(fb.auth);
        currentUser = null;
        updateHeaderButton();
        render();
      });
      return;
    }

    modal.innerHTML = `
      <div class="kz-auth-card" role="dialog" aria-modal="true" aria-label="Sign In">
        <div class="kz-pass-head">
          <div>
            <h2 class="kz-pass-title">👤 Sync Your Journey</h2>
            <p class="kz-pass-sub">Sign in once to remember progress, eggs &amp; stamps on every device.</p>
          </div>
          <button type="button" class="kz-pass-btn is-close" id="kz-auth-close">Close</button>
        </div>

        <button type="button" class="kz-auth-google" id="kz-auth-google-btn">
          <span>🌐</span> Continue with Google
        </button>

        <div class="kz-auth-divider">or use email / phone</div>

        <div class="kz-auth-tabs">
          <button type="button" class="kz-auth-tab ${activeTab === 'email' ? 'is-active' : ''}" data-auth-tab="email">✉️ Email</button>
          <button type="button" class="kz-auth-tab ${activeTab === 'phone' ? 'is-active' : ''}" data-auth-tab="phone">📱 Phone SMS</button>
        </div>

        ${activeTab === 'email' ? `
          <form id="kz-auth-email-form">
            <div class="kz-auth-field">
              <label for="kz-auth-email">Email Address</label>
              <input id="kz-auth-email" type="email" required placeholder="you@example.com" autocomplete="email" />
            </div>
            <div class="kz-auth-field">
              <label for="kz-auth-pass">Password</label>
              <input id="kz-auth-pass" type="password" required minlength="6" placeholder="At least 6 characters" autocomplete="${isSignUp ? 'new-password' : 'current-password'}" />
            </div>
            <button type="submit" class="kz-auth-submit">${isSignUp ? 'Create Account & Sync' : 'Sign In & Sync'}</button>
          </form>
          <div style="display:flex;justify-content:space-between;margin-top:8px">
            <button type="button" class="kz-auth-link" id="kz-auth-toggle-mode">
              ${isSignUp ? 'Already have an account? Sign In' : 'New here? Create Account'}
            </button>
            ${!isSignUp ? '<button type="button" class="kz-auth-link" id="kz-auth-reset">Forgot password?</button>' : ''}
          </div>
        ` : `
          <form id="kz-auth-phone-form">
            <div class="kz-auth-field">
              <label for="kz-auth-phone">Phone Number (with country code)</label>
              <input id="kz-auth-phone" type="tel" required placeholder="+91 98765 43210" autocomplete="tel" />
            </div>
            ${phoneConfirmation ? `
              <div class="kz-auth-field">
                <label for="kz-auth-otp">6-Digit SMS Code</label>
                <input id="kz-auth-otp" type="text" inputmode="numeric" maxlength="6" required placeholder="123456" />
              </div>
              <button type="submit" class="kz-auth-submit" id="kz-auth-verify-otp">Verify Code &amp; Sign In</button>
            ` : `
              <button type="submit" class="kz-auth-submit" id="kz-auth-send-otp">Send SMS Verification Code</button>
            `}
            <div id="kz-recaptcha-anchor"></div>
          </form>
        `}

        <div class="kz-auth-msg" id="kz-auth-msg" hidden></div>
      </div>
    `;

    modal.querySelector('#kz-auth-close').addEventListener('click', close);
    modal.querySelectorAll('[data-auth-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-auth-tab');
        phoneConfirmation = null;
        render();
      });
    });

    modal.querySelector('#kz-auth-google-btn').addEventListener('click', async () => {
      try {
        const sdk = await initSDK();
        const provider = new sdk.authMod.GoogleAuthProvider();
        await sdk.authMod.signInWithPopup(sdk.auth, provider);
      } catch (err) {
        showMsg(friendlyAuthError(err));
      }
    });

    const emailForm = modal.querySelector('#kz-auth-email-form');
    if (emailForm) {
      emailForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = modal.querySelector('#kz-auth-email').value.trim();
        const pass = modal.querySelector('#kz-auth-pass').value;
        try {
          const sdk = await initSDK();
          if (isSignUp) {
            await sdk.authMod.createUserWithEmailAndPassword(sdk.auth, email, pass);
          } else {
            await sdk.authMod.signInWithEmailAndPassword(sdk.auth, email, pass);
          }
        } catch (err) {
          showMsg(friendlyAuthError(err));
        }
      });
      modal.querySelector('#kz-auth-toggle-mode')?.addEventListener('click', () => {
        isSignUp = !isSignUp;
        render();
      });
      modal.querySelector('#kz-auth-reset')?.addEventListener('click', async () => {
        const email = modal.querySelector('#kz-auth-email').value.trim();
        if (!email) {
          showMsg('Enter your email address above first, then click Forgot password.');
          return;
        }
        try {
          const sdk = await initSDK();
          await sdk.authMod.sendPasswordResetEmail(sdk.auth, email);
          showMsg('Password reset link sent to your inbox!', true);
        } catch (err) {
          showMsg(friendlyAuthError(err));
        }
      });
    }

    const phoneForm = modal.querySelector('#kz-auth-phone-form');
    if (phoneForm) {
      phoneForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const sdk = await initSDK();
          if (!phoneConfirmation) {
            const rawPhone = modal.querySelector('#kz-auth-phone').value.replace(/\s+/g, '');
            if (!recaptchaVerifier) {
              recaptchaVerifier = new sdk.authMod.RecaptchaVerifier(sdk.auth, 'kz-recaptcha-anchor', { size: 'invisible' });
            }
            phoneConfirmation = await sdk.authMod.signInWithPhoneNumber(sdk.auth, rawPhone, recaptchaVerifier);
            render();
            showMsg('SMS code sent! Enter the 6-digit code above.', true);
          } else {
            const code = modal.querySelector('#kz-auth-otp').value.trim();
            await phoneConfirmation.confirm(code);
            phoneConfirmation = null;
          }
        } catch (err) {
          phoneConfirmation = null;
          recaptchaVerifier = null;
          showMsg(friendlyAuthError(err));
        }
      });
    }
  }

  function open() {
    render();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (audio?.playModalOpen) audio.playModalOpen();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (audio?.playModalClose) audio.playModalClose();
  }

  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

  if (authBtnEl) {
    authBtnEl.addEventListener('click', open);
  }

  // Auto-restore login session on page load if Firebase config is filled in
  if (isFirebaseConfigured()) {
    initSDK()
      .then((sdk) => {
        if (!sdk) return;
        sdk.authMod.onAuthStateChanged(sdk.auth, async (user) => {
          currentUser = user || null;
          updateHeaderButton();
          if (user) {
            await pullAndMergeCloud(user);
            if (!modal.hidden) render();
          }
        });
      })
      .catch(() => {});
  }

  return { open, close, scheduleSync, getUser: () => currentUser };
}
