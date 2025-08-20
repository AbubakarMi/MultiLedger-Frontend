import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet } from "lucide-react";

export default function ResetPasswordPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
       <div className="w-full max-w-md">
        <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Wallet className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">
                Reset Password
            </h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Enter your email to receive a reset link
            </p>
        </div>
        <Card>
            <CardContent className="pt-6">
                <form className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="name@company.com" required />
                    </div>
                    <Button type="submit" className="w-full">
                        Send Reset Link
                    </Button>
                    <Button variant="link" className="w-full" asChild>
                        <Link href="/login">Back to Login</Link>
                    </Button>
                </form>
            </CardContent>
        </Card>
       </div>
    </main>
  );
}
