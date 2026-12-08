# StayWeb Studio

A responsive, multi-page agency website for hotel, hostel, dormitory, villa and holiday-home website services.

## Pages
- `index.html` — agency homepage
- `services.html` — services and packages
- `portfolio.html` — concept work and concept portfolio
- `contact.html` — enquiry form
- `demos/harbor-nest.html` — hotel concept demo
- `demos/common-ground-hostel.html` — hostel concept demo
- `demos/cityline-rooms.html` — budget hotel concept demo
- `demos/rest-stop-dorms.html` — dormitory concept demo
- `demos/villa-solara.html` — villa and holiday-home concept demo

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server.

## Configure before launch
Edit `assets/js/config.js` and add your real WhatsApp number (digits only, with country code) and/or business email. Enquiry forms prepare a message and open WhatsApp or the email app once configured. Without those details, the form displays a copyable preview. This static demo does not store enquiries, manage inventory, accept payments or confirm reservations.

## Deploy with GitHub Pages
A GitHub Actions workflow is included at `.github/workflows/deploy.yml`. In GitHub, open **Settings → Pages**, set the build and deployment source to **GitHub Actions**, then save. Pushes to `main` will trigger deployment. GitHub will show the published URL in the Pages settings and Actions deployment.

## Canva sales deck
The footer links to the editable StayWeb Studio Canva sales presentation. Update `salesDeckUrl` in `assets/js/config.js` if the presentation URL changes.

## Before launch
- Replace sample property names, images, room rates and locations with client-approved details.
- Add your actual WhatsApp number and email in `assets/js/config.js`.
- Test all forms after configuring the contact destination.
- Add the real domain, privacy notice and any applicable business details.
- Check that the client owns or has permission to use all supplied photos, logos and text.

All portfolio entries and property prices are illustrative concepts, not real clients or live inventory. OYO affiliation or endorsement is not implied.
