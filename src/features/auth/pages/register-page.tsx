import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function RegisterPage() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create account</CardTitle>
        <CardDescription>Connect this screen to your auth provider when registration is enabled.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-[hsl(var(--muted-foreground))]">
        Registration is optional in this core template.
      </CardContent>
    </Card>
  )
}
