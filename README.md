<p align="center">
  <img src="assets/logo-header.png" alt="Svara Yoga" width="520">
</p>

<p align="center">
  <b>Which nostril should be flowing right now, and what is this hour good for?</b><br>
  A daily Swara Yoga companion for Android, based on the Shiva Svarodaya.
</p>

<p align="center">
  <a href="https://play.google.com/store/apps/details?id=com.ocsike.svarayoga"><img src="https://img.shields.io/badge/Get_it_on-Google_Play-0b5c63?style=for-the-badge&logo=googleplay&logoColor=white" alt="Get it on Google Play"></a>
</p>

---

Swara Yoga (also written Svara Yoga) is the traditional practice of observing which nostril the breath flows through and choosing activities to match. Svara calculates the expected nadi, tattva and tithi from **sunrise at your own location**, so you can compare them with your breath.

## The three nadis

| <img src="assets/ida.png" width="110" alt="Ida"> | <img src="assets/pingala.png" width="110" alt="Pingala"> | <img src="assets/shushumna.png" width="110" alt="Sushumna"> |
| :---: | :---: | :---: |
| **Ida** | **Pingala** | **Sushumna** |
| Left nostril | Right nostril | Both nostrils |
| Lunar, cooling | Solar, warming | Central, rare |

## The five tattvas

| <img src="assets/Prithvi.png" width="80" alt="Prithvi"> | <img src="assets/apas.png" width="80" alt="Apas"> | <img src="assets/tejas.png" width="80" alt="Tejas"> | <img src="assets/vayu.png" width="80" alt="Vayu"> | <img src="assets/akasha.png" width="80" alt="Akasha"> |
| :---: | :---: | :---: | :---: | :---: |
| **Prithvi** | **Apas** | **Tejas** | **Vayu** | **Akasha** |
| Earth | Water | Fire | Air | Ether |

## What the app shows

- **Active nadi**, with the time of the next change
- **Current tattva**, and a timeline of the ones that follow
- **Lunar guide** with the tithi, its nadi and what the tradition favours or avoids that day
- **Two tattva systems:** Classic (4 to 20 minutes per element) and Ghatika (24 minutes each)
- **Notifications** when the nadi or the tattva changes, if you want them
- **Your location** by GPS, from a list of cities or entered by hand
- **A short breath check** to see which nostril is active for you now
- **Short teachings** from the Shiva Svarodaya tradition, in plain English

## Price

Every feature is free for 10 days. After that, a **single payment** unlocks premium, with no subscription. Without it, the app still shows the active nadi and tattva.

[**Try it on Google Play →**](https://play.google.com/store/apps/details?id=com.ocsike.svarayoga)

## For developers

Built with Expo SDK 54 and React Native 0.81. Sunrise times come from [SunCalc](https://github.com/mourner/suncalc).

```bash
npm install
npx expo run:android
```

Purchases use native code, so the app needs a development build and does not run fully in Expo Go. Signed builds are made by the **Build Android APK** workflow in GitHub Actions.

## Feedback

Found a mistake, or do you practise Swara Yoga and see something differently? [Open an issue](https://github.com/ocsikesz/svara-yoga/issues).

---

<sub>Svara is made for spiritual study and personal practice. It is not medical advice.</sub>
