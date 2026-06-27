import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function ForgotPasswordPage() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Reset password</CardTitle>
        <CardDescription>Wire this page to your email recovery endpoint.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-[hsl(var(--muted-foreground))]">
        Password recovery is optional in this core template.
      </CardContent>
    </Card>
  )
}
