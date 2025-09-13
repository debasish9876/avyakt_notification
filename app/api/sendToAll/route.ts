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

// Helper function to get the latest FCM token
function getLatestToken(userData: any): string | null {
  const tokenKeys = Object.keys(userData).filter((key) => !isNaN(Number(key)))
  if (tokenKeys.length === 0) return null

  const highestKey = Math.max(...tokenKeys.map(Number)).toString()
  return userData[highestKey] || null
}

export async function POST(request: NextRequest) {
  try {
    const { title, body, imageUrl } = await request.json()

    if (!title || !body) {
      return NextResponse.json({ error: "Title and body are required" }, { status: 400 })
    }

    // Get all users from Firestore
    const usersSnapshot = await db.collection("users").get()

    if (usersSnapshot.empty) {
      return NextResponse.json({ error: "No users found in database" }, { status: 404 })
    }

    const tokens: string[] = []
    const invalidUsers: string[] = []

    // Extract latest FCM token for each user
    usersSnapshot.forEach((doc) => {
      const userData = doc.data()
      const fcmToken = userData?.fcmToken

      if (fcmToken) {
        tokens.push(fcmToken)
      } else {
        invalidUsers.push(doc.id) // Use UID as identifier
      }
    })

    if (tokens.length === 0) {
      return NextResponse.json({ error: "No valid FCM tokens found" }, { status: 404 })
    }

    // Prepare notification payload
    const payload: admin.messaging.MulticastMessage = {
      tokens,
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
    const response = await admin.messaging().sendEachForMulticast(payload)

    const successCount = response.successCount
    const failureCount = response.failureCount

    let message = `Notification sent successfully to ${successCount} users`
    if (failureCount > 0) {
      message += `, failed for ${failureCount} users`
    }
    if (invalidUsers.length > 0) {
      message += `. ${invalidUsers.length} users have no valid tokens`
    }

    return NextResponse.json({
      message,
      successCount,
      failureCount,
      totalUsers: usersSnapshot.size,
      invalidUsers: invalidUsers.length,
    })
  } catch (error) {
    console.error("Error sending notification:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
