# Firestore Security Rules (Owner-only write access)

Use these rules so only your account can create/update/delete restaurant data.

Replace `your-email@example.com` with your real owner email.

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() {
      return request.auth != null;
    }

    function isOwner() {
      return signedIn()
        && request.auth.token.email == "your-email@example.com";
    }

    match /restaurants/{docId} {
      allow read: if true;
      allow create, update, delete: if isOwner();
    }

    // Keep existing behavior for bookings if needed.
    match /bookings/{bookingId} {
      allow read, create: if signedIn();
      allow update, delete: if isOwner();
    }
  }
}
```

## Why this matters

- Hiding admin UI is useful, but not enough.
- These rules enforce security on backend, so other users cannot edit your restaurant data even if they inspect app requests.
