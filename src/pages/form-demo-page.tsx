import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import { FormCheckbox } from '@/components/form/form-checkbox'
import { FormCurrencyInput } from '@/components/form/form-currency-input'
import { FormDatePicker } from '@/components/form/form-date-picker'
import { FormInput } from '@/components/form/form-input'
import { FormReactSelect } from '@/components/form/form-react-select'
import { FormSelect } from '@/components/form/form-select'
import { FormSwitch } from '@/components/form/form-switch'
import { FormTextarea } from '@/components/form/form-textarea'
import { FormUpload } from '@/components/form/form-upload'
import { PageHeader } from '@/components/common/page-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const schema = z.object({
  name: z.string().min(2),
  type: z.enum(['internal', 'external']),
  price: z.number({ error: 'Price is required' }).min(0, 'Price must be positive'),
  currencyEuro: z.number().optional(),
  releaseDate: z.string().min(1, 'Release date is required'),
  focusAreas: z.array(z.string()),
  enabled: z.boolean(),
  notifyOwner: z.boolean(),
  attachment: z.instanceof(File).optional(),
  notes: z.string().optional(),
})

type Values = z.infer<typeof schema>

export function FormDemoPage() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      type: 'internal',
      price: 2500.99,
      currencyEuro: 3000.5,
      releaseDate: new Date().toISOString().slice(0, 10),
      focusAreas: [],
      enabled: true,
      notifyOwner: false,
      attachment: undefined,
      notes: '',
    },
  })

  return (
    <div className="flex flex-col gap-[var(--layout-gap)]">
      <PageHeader title="Form Components" description="Internal form library: shadcn fields, React Select, currency, date, upload, RHF, and Zod." />
      <Card>
        <CardContent className="pt-[var(--card-padding)]">
          <form className="flex flex-col gap-4" onSubmit={form.handleSubmit((values) => toast.success(`Submitted price: ${values.price}`))}>
            <div className="grid gap-4 md:grid-cols-2">
              <FormInput name="name" register={form.register} label="Input" required error={form.formState.errors.name?.message} placeholder="Product name" />
              <FormSelect
                control={form.control}
                name="type"
                label="Select"
                required
                options={[
                  { label: 'Internal', value: 'internal' },
                  { label: 'External', value: 'external' },
                ]}
                error={form.formState.errors.type?.message}
              />
              <FormReactSelect
                control={form.control}
                name="focusAreas"
                label="React Select"
                isMulti
                placeholder="Choose focus areas"
                options={[
                  { label: 'Billing', value: 'billing' },
                  { label: 'Operations', value: 'operations' },
                  { label: 'Security', value: 'security' },
                ]}
              />
              <FormDatePicker name="releaseDate" register={form.register} label="DatePicker" required error={form.formState.errors.releaseDate?.message} />
              <FormCurrencyInput
                name="price"
                control={form.control}
                label="Currency Input"
                required
                prefix="$ "
                placeholder="$ 2,500.99"
                decimalScale={2}
                helperText="Stored as number, not formatted string."
              />
              <FormCurrencyInput
                name="currencyEuro"
                control={form.control}
                label="Euro format"
                prefix="€ "
                groupSeparator="."
                decimalSeparator=","
                decimalScale={2}
                placeholder="€ 3.000,50"
              />
            </div>
            <FormTextarea name="notes" register={form.register} label="Textarea" error={form.formState.errors.notes?.message} placeholder="Write notes" />
            <FormUpload control={form.control} name="attachment" label="Upload" />
            <div className="grid gap-4 md:grid-cols-2">
              <FormCheckbox control={form.control} name="notifyOwner" label="Checkbox: notify owner" />
              <FormSwitch control={form.control} name="enabled" label="Switch: enabled" />
            </div>
            <Button type="submit">Submit</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
