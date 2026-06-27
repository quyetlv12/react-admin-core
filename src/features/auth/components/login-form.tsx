import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FormInput } from '@/components/form/form-input'
import { loginSchema, type LoginFormValues } from '../schemas/login.schema'
import { useLogin } from '../hooks/use-auth'

export function LoginForm() {
  const login = useLogin()
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@example.com',
      password: 'password',
    },
  })

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Sign in</CardTitle>
        <CardDescription>Use demo credentials or your configured auth endpoint later.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={form.handleSubmit((values) => login.mutate(values))}>
          <FormInput name="email" register={form.register} label="Email" required error={form.formState.errors.email?.message} disabled={login.isPending} />
          <FormInput name="password" type="password" register={form.register} label="Password" required error={form.formState.errors.password?.message} disabled={login.isPending} />
          <Button className="w-full" type="submit" disabled={login.isPending}>
            {login.isPending ? 'Signing in...' : 'Sign in'}
          </Button>
          <div className="flex justify-between text-sm text-[hsl(var(--muted-foreground))]">
            <Link to="/register" className="hover:text-[hsl(var(--foreground))]">Create account</Link>
            <Link to="/forgot-password" className="hover:text-[hsl(var(--foreground))]">Forgot password</Link>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
