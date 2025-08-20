"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useAuth } from "@/hooks/use-auth"
import { ThemeCustomizer } from "@/components/admin/theme-customizer"
import { useToast } from "@/hooks/use-toast"
import { Bot } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [aiTemp, setAiTemp] = useState(() => {
     if (typeof window !== "undefined") {
      const savedTemp = localStorage.getItem('ai_temperature');
      return savedTemp ? parseFloat(savedTemp) : 0.3;
    }
    return 0.3;
  })

  const handleTempChange = (value: number[]) => {
    setAiTemp(value[0]);
  };

  const saveAiSettings = () => {
    localStorage.setItem('ai_temperature', aiTemp.toString());
    toast({
      title: "AI Settings Saved",
      description: "The new AI sensitivity will be used for future analysis.",
    })
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            Manage your account settings and personal information.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" defaultValue={user?.displayName || ""} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue={user?.email || ""} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Input id="role" defaultValue={user?.role || ""} disabled />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>

      {user?.role === 'Super Admin' && (
        <>
          <ThemeCustomizer />
          <Card>
            <CardHeader>
                <CardTitle>AI Settings</CardTitle>
                <CardDescription>
                    Control the sensitivity of the AI-powered anomaly detection for the entire system.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="ai-temp">AI Creativity (Temperature)</Label>
                    <div className="flex gap-4 items-center">
                        <Slider
                            id="ai-temp"
                            min={0}
                            max={1}
                            step={0.1}
                            value={[aiTemp]}
                            onValueChange={handleTempChange}
                        />
                        <span className="text-sm font-medium w-12 text-center">{aiTemp.toFixed(1)}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Lower values (e.g., 0.2) make the AI more conservative, flagging only clear anomalies. Higher values (e.g., 0.8) make it more creative, flagging more subtle patterns.
                    </p>
                </div>
            </CardContent>
            <CardFooter>
                 <div className="flex justify-between items-center w-full">
                    <Button onClick={saveAiSettings}>Save AI Settings</Button>
                     <div className="text-xs text-muted-foreground flex items-center gap-2">
                        <Bot className="h-4 w-4" />
                        <span>Changes are applied globally.</span>
                    </div>
                </div>
            </CardFooter>
          </Card>
        </>
      )}
    </div>
  )
}
