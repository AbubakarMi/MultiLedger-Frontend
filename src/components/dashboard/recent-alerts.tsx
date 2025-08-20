import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { recentAlerts } from "@/data/mock-data"

export function RecentAlerts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
        <CardDescription>
          Unusual activities and important notifications.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8">
        {recentAlerts.map((alert, index) => (
          <div key={index} className="flex items-center gap-4">
            <Avatar className="hidden h-9 w-9 sm:flex">
              <AvatarImage src={`https://placehold.co/100x100.png`} alt="Avatar" data-ai-hint="avatar user"/>
              <AvatarFallback>{alert.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">{alert.name}</p>
              <p className="text-sm text-muted-foreground">{alert.description}</p>
            </div>
            <div className="ml-auto font-medium">{alert.time}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
