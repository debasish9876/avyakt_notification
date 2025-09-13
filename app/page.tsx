"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, AlertCircle, Send } from "lucide-react"

export default function NotificationAdmin() {
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [targetEmail, setTargetEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error" | "">("")

  const sendNotification = async () => {
    if (!title.trim() || !body.trim()) {
      setMessage("Title and Body are required!")
      setMessageType("error")
      return
    }

    setIsLoading(true)
    setMessage("")

    try {
      const endpoint = targetEmail.trim() ? "/api/sendToUser" : "/api/sendToAll"
      const payload = {
        title: title.trim(),
        body: body.trim(),
        ...(imageUrl.trim() && { imageUrl: imageUrl.trim() }),
        ...(targetEmail.trim() && { email: targetEmail.trim() }),
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const result = await response.json()

      if (response.ok) {
        setMessage(result.message || "Notification sent successfully!")
        setMessageType("success")
        // Clear form
        setTitle("")
        setBody("")
        setImageUrl("")
        setTargetEmail("")
      } else {
        setMessage(result.error || "Failed to send notification")
        setMessageType("error")
      }
    } catch (error) {
      setMessage("Network error. Please try again.")
      setMessageType("error")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">Avyakt App Notification Admin</CardTitle>
            <CardDescription>Send push notifications to your app users</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {message && (
              <Alert
                className={messageType === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}
              >
                {messageType === "success" ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-600" />
                )}
                <AlertDescription className={messageType === "success" ? "text-green-800" : "text-red-800"}>
                  {message}
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Notification Title *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter notification title"
                  maxLength={100}
                />
              </div>

              <div>
                <Label htmlFor="body">Notification Body *</Label>
                <Textarea
                  id="body"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Enter notification message"
                  rows={4}
                  maxLength={500}
                />
              </div>

              <div>
                <Label htmlFor="imageUrl">Image URL (Optional)</Label>
                <Input
                  id="imageUrl"
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <Label htmlFor="targetEmail">Target User Email (Optional)</Label>
                <Input
                  id="targetEmail"
                  type="email"
                  value={targetEmail}
                  onChange={(e) => setTargetEmail(e.target.value)}
                  placeholder="user@example.com (leave empty to send to all users)"
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Leave empty to send to all users, or enter specific email for individual user
                </p>
              </div>

              <Button onClick={sendNotification} disabled={isLoading} className="w-full" size="lg">
                <Send className="mr-2 h-4 w-4" />
                {isLoading ? "Sending..." : "Send Notification"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
