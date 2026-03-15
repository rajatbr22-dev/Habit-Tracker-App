# Habit Tracker Setup Instructions

Follow these steps to build and run the Habit Tracker mobile app on iOS and Android.

## Prerequisites
- Node.js (>= 22.x recommended)
- Ruby (for iOS CocoaPods)
- Android Studio with Android SDK (API 34)
- Xcode (for iOS build)
- CocoaPods (`sudo gem install cocoapods`)

## 1. Install Dependencies
Run the following command at the root of the project to install all required Node modules:
\`\`\`bash
npm install
\`\`\`

## 2. iOS Setup
Navigate to the `ios` directory and install the necessary Pods for the native modules:
\`\`\`bash
cd ios
bundle install
bundle exec pod install
cd ..
\`\`\`

## 3. Environment Variables
Create a `.env` file in the root directory. Add the following values:
\`\`\`env
STRIPE_PUBLISHABLE_KEY=pk_test_sample
API_BASE_URL=https://api.habittracker.example.com/v1
\`\`\`

*(Note: Ensure your `apiClient` is configured to read from `react-native-dotenv` or similar if you implement `react-native-dotenv` later; for now, it uses a hardcoded dummy URL).*

## 4. Android Configuration
Ensure your `local.properties` file exists in `android/` pointing to your SDK path (e.g. `sdk.dir=/Users/YOUR_USER/Library/Android/sdk`).
React Native CLI automatically handles most Gradle configurations, but double-check `android/build.gradle` to ensure `minSdkVersion` is at least 26 for modern library compatibility.

## 5. Running the Application

### iOS
Start the Metro bundler and compile for the iOS simulator in two separate terminal windows:
\`\`\`bash
npm start
\`\`\`
\`\`\`bash
npm run ios
\`\`\`

### Android
Start the Metro bundler and compile for the Android emulator:
\`\`\`bash
npm start
\`\`\`
\`\`\`bash
npm run android
\`\`\`

## Deep Linking Verification
To test deep links (like a Stripe checkout redirect):
- **iOS Simulator:** `xcrun simctl openurl booted "habittracker://payment/success"`
- **Android Emulator:** `adb shell am start -W -a android.intent.action.VIEW -d "habittracker://payment/success" com.habittracker`
