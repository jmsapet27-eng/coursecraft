COURSECRAFT – HOW TO PUBLISH AND UPDATE
=======================================

FILES (keep them together in this folder)
  index.html            the app
  sw.js                 handles offline use + live updates
  manifest.webmanifest  makes it installable
  icons/                app icons

1) PUBLISH (one time, free, ~2 minutes)
  Option A – Netlify Drop (easiest)
    - Go to https://app.netlify.com/drop  and drag this whole folder onto the page.
    - You get a link like https://something.netlify.app  -> that is your app address.
    - Create a free account afterwards so the site isn't deleted, and (optional) rename it
      under Site settings > Change site name.
  Option B – GitHub Pages
    - Put these files in a GitHub repository, then Settings > Pages > deploy from the main branch.
  (Any web host works as long as it uses https.)

2) SEND IT TO USERS
  Just send them the link. They open it, then:
    - Windows/Mac/Android (Chrome or Edge): click the "Install" icon in the address bar
      (or menu > "Install CourseCraft"). It then opens like a normal app in its own window.
    - iPhone/iPad (Safari): Share button > "Add to Home Screen".
  After the first visit the app also works offline.

3) PUSH A LIVE UPDATE TO EVERYONE
  a) Edit index.html as you like.
  b) Open sw.js and change   const VERSION = '1.0.0';   to a new number, e.g. '1.0.1'.
  c) Re-upload the folder to the SAME site (Netlify: drag it onto Deploys; GitHub: commit/push).
  Every user gets a "A new version is ready – Update now" bar next time they open the app
  (or within ~30 minutes if it is already open). Their courses are kept.

IMPORTANT
  - Never change the site address once people use it. Saved courses are stored per address;
    a new address means a new, empty app. If you must move, users can use Export JSON / Import JSON.
  - Don't rename the storage key ("coursecraft.data.v1") in index.html unless you add migration code.
  - Users' data stays on their own device (nothing is uploaded). Clearing browser/site data erases it,
    so remind people to use Export JSON occasionally as a backup.
