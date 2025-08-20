"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Paintbrush } from "lucide-react"

const themes = [
  { name: "Default", primary: "283 54% 35%", accent: "165 100% 39%" },
  { name: "Ocean", primary: "221 83% 53%", accent: "194 92% 53%" },
  { name: "Forest", primary: "142 76% 36%", accent: "84 60% 51%" },
  { name: "Sunset", primary: "24 94% 53%", accent: "356 91% 64%" },
  { name: "Rose", primary: "347 79% 60%", accent: "291 78% 65%" },
];


export function ThemeCustomizer() {
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleThemeChange = (primary: string, accent: string) => {
    if (typeof window !== "undefined") {
      document.documentElement.style.setProperty('--primary', primary);
      document.documentElement.style.setProperty('--chart-1', primary);
      document.documentElement.style.setProperty('--ring', primary);
      document.documentElement.style.setProperty('--accent', accent);
      document.documentElement.style.setProperty('--chart-2', accent);
      
      toast({
        title: "Theme Updated",
        description: "The application theme has been changed for all users.",
      });
    }
  };

  if (!mounted) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Theme Customizer</CardTitle>
        <CardDescription>
          As a Super Admin, you can change the primary color scheme for the entire application.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Label>Select a Theme</Label>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {themes.map((theme) => (
            <Button
              key={theme.name}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2"
              onClick={() => handleThemeChange(theme.primary, theme.accent)}
            >
              <div className="flex gap-2">
                <div className="h-8 w-8 rounded-full" style={{ backgroundColor: `hsl(${theme.primary})` }}></div>
                <div className="h-8 w-8 rounded-full" style={{ backgroundColor: `hsl(${theme.accent})` }}></div>
              </div>
              <span className="text-xs">{theme.name}</span>
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <div className="text-xs text-muted-foreground flex items-center gap-2">
            <Paintbrush className="h-4 w-4" />
            <span>Changes are applied globally and in real-time.</span>
        </div>
      </CardFooter>
    </Card>
  )
}
