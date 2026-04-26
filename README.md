# Wondi Mobile

Application mobile Expo (React Native + TypeScript) pour les **clients** et **chauffeurs** Wondi.

## Démarrage

```bash
cd mobile
npm install
npx expo start
```

Ensuite, scannez le QR code avec **Expo Go** (Android/iOS) ou lancez un simulateur.

## Structure

```
mobile/
├── App.tsx                    # Entrée
├── app.json                   # Config Expo
├── assets/                    # Icônes, splash, logo
└── src/
    ├── context/AuthContext.tsx   # Auth (AsyncStorage)
    ├── navigation/AppNavigator.tsx
    ├── screens/
    │   ├── WelcomeScreen.tsx     # Choix du rôle
    │   ├── LoginScreen.tsx       # Connexion
    │   ├── RegisterScreen.tsx    # Inscription (champs adaptés au rôle)
    │   └── HomeScreen.tsx        # Accueil après connexion
    └── theme/colors.ts
```

## Rôles

- **Client** — couleurs marron, commande de livraisons
- **Chauffeur** — couleurs jaune, champs supplémentaires (véhicule, plaque)

## Tech

- Expo SDK 51
- React Navigation (native-stack)
- AsyncStorage pour la session
- lucide-react-native pour les icônes
