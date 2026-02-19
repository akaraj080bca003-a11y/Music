# 📱 Build Your APK - Step-by-Step Guide

## Option 1: Easiest Way (Web Dashboard) ⭐ RECOMMENDED

### Step 1: Open Expo Dashboard
- **Go to:** https://expo.dev/projects/ekraj111/music-player
- You should see your "music-player" project

### Step 2: Start Build
1. Look for **"Build"** button (top right area)
2. Click it

### Step 3: Choose Platform
- Select **"Android"**

### Step 4: Choose Build Type
- Select **"APK"** (not AAB)
- This creates an installable file

### Step 5: Credentials Setup
When asked about credentials:
- Choose: **"Let Expo manage credentials"**
- Then: **"Generate new"**
- (This creates signing keys automatically)

### Step 6: Start Build
- Click **"Build"** 
- Watch the progress bar
- **Wait: 10-15 minutes**

### Step 7: Download
- When done, dashboard shows download link
- Or scan QR code with phone camera
- APK downloads (~50-60 MB)

### Step 8: Install on Phone
**Via USB:**
1. Connect Android phone to PC
2. Copy APK to phone
3. Tap APK → Install

**Via Direct Link:**
1. Get link from dashboard
2. Send to phone
3. Tap → Install (may need to allow unknown sources)

---

## Option 2: Terminal Method (If Dashboard Doesn't Work)

Run this command:
```bash
cd c:\Users\NIshanee\Desktop\music
$env:EAS_NO_VCS=1; eas build --platform android
```

When prompted:
- "Generate a new Android Keystore?" → **Press Y, then Enter**
- "Keystore display name?" → **Just press Enter**

Then wait for build to complete.

---

## Option 3: Manual APK Build (Advanced)

If EAS isn't working, use Expo Go:

```bash
cd c:\Users\NIshanee\Desktop\music
npm install -g expo-cli
expo build:android --type apk
```

This also builds in cloud but older method.

---

## ✅ Troubleshooting

**Problem: Can't see Build button**
- Refresh the page (F5)
- Make sure you're logged in
- Clear browser cache

**Problem: Build fails**
- Check internet connection
- Try again (usually works 2nd time)
- Check email for error details

**Problem: Can't install APK**
- Go to: Settings → Security → Unknown Sources → Enable
- Try installing from Chrome/file manager
- Restart phone and try again

---

## 📥 What to Do When APK is Ready

1. **Download** from dashboard
2. **Send to phone** via:
   - Email
   - Google Drive
   - USB cable
   - QR code scan
3. **Install** by tapping APK file
4. **Launch** app → See music player!

---

## 🎵 Your App Includes

✅ Home screen with albums & playlists
✅ Song list with 6 tracks
✅ Full-screen player with controls
✅ Mini player that expands
✅ Play/pause/skip/shuffle/repeat
✅ Beautiful blue theme
✅ Smooth animations
✅ 60fps performance

---

**Need help? Let me know which step you're stuck on!**
