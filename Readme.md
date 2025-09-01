# 0) (optional) pick a node version

nvm use 20

# 1) install deps (clean install recommended)

rm -rf node_modules package-lock.json
npm install

# 2) ensure compatible core versions (Expo SDK 51)

npx expo install react@18.2.0 react-dom@18.2.0 react-native@0.74.5 react-native-web@~0.19.10

# 3) start the app (clean cache first if you’ve had errors)

npx expo start -c
