import { type NextRequest, NextResponse } from "next/server"
import admin from "firebase-admin"

// Initialize Firebase Admin SDK
if (!admin.apps.length) {
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n")

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID,
      privateKey: privateKey,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      clientId: process.env.FIREBASE_CLIENT_ID,
      clientCertUrl: process.env.FIREBASE_CLIENT_CERT_URL,
    }),
  })
}

const db = admin.firestore()

export async function POST(request: NextRequest) {
  try {
    const { title, body, imageUrl, email } = await request.json()

    if (!title || !body || !email) {
      return NextResponse.json({ error: "Title, body, and email are required" }, { status: 400 })
    }

    let userRecord
    try {
      userRecord = await admin.auth().getUserByEmail(email)
    } catch (authError) {
      return NextResponse.json({ error: `User with email ${email} not found in Firebase Auth` }, { status: 404 })
    }

    const uid = userRecord.uid

    const userDocRef = db.collection("users").doc(uid)
    const userDoc = await userDocRef.get()

    if (!userDoc.exists) {
      return NextResponse.json({ error: `User document not found for ${email}` }, { status: 404 })
    }

    const userData = userDoc.data()

    const fcmToken = userData?.fcmToken

    if (!fcmToken) {
      return NextResponse.json({ error: `No valid FCM token found for user ${email}` }, { status: 404 })
    }

    // Prepare notification payload
    const payload: admin.messaging.Message = {
      token: fcmToken,
      notification: {
        title,
        body,
        ...(imageUrl && { imageUrl }),
      },
      data: {
        title,
        body,
        ...(imageUrl && { imageUrl }),
      },
    }

    // Send notification
    const response = await admin.messaging().send(payload)

    return NextResponse.json({
      message: `Notification sent successfully to ${email}`,
      messageId: response,
      userEmail: email,
    })
  } catch (error) {
    console.error("Error sending notification:", error)

    if (error instanceof Error && error.message.includes("registration-token-not-registered")) {
      return NextResponse.json({ error: "FCM token is invalid or expired" }, { status: 400 })
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
