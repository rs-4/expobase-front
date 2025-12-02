import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle, XCircle } from 'lucide-react';
import { LegalPageLayout } from '@/components/layout/LegalPageLayout';
import { TemplateBanner } from '@/components/ui/TemplateBanner'; // DELETE THIS LINE when using template
import { useForm } from '@tanstack/react-form';
import type { FieldApi } from '@tanstack/react-form';
import { useState } from 'react';

export const Route = createFileRoute('/support')({
  component: Support,
  head: () => ({
    meta: [
      {
        title: 'Support - Expobase',
        description: 'Contact Expobase support for help with calorie tracking, account management, and technical issues. Our team is here to assist you.',
      },
    ],
  }),
});

function FieldInfo({ field }: { field: any }) {
  return (
    <>
      {field.state.meta.isTouched && field.state.meta.errors.length > 0 ? (
        <p className="mt-1 text-sm text-destructive">{field.state.meta.errors.join(', ')}</p>
      ) : null}
    </>
  );
}

function Support() {
  const { t } = useTranslation();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    onSubmit: async ({ //Your form values
    }) => {
      setSubmitStatus('idle');

      // Simulate API call
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Simulate success
        setSubmitStatus('success');
        form.reset();
      } catch (error) {
        setSubmitStatus('error');
      } finally {
        // Reset status after 5 seconds
        setTimeout(() => {
          setSubmitStatus('idle');
        }, 5000);
      }
    },
  });

  return (
    <>
      <LegalPageLayout
        titleKey="support.title"
        lastUpdatedKey="support.last_updated"
      >
        <div className="max-w-2xl mx-auto">
          <p className="text-xl text-muted-foreground mb-12 text-center">
            {t('support.subtitle')}
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-6"
          >
            {/* Name Field */}
            <form.Field
              name="name"
              validators={{
                onChange: ({ value }) =>
                  !value.trim()
                    ? t('support.validation.name_required')
                    : undefined,
              }}
              children={(field) => (
                <div>
                  <label htmlFor={field.name} className="block text-sm font-medium text-foreground mb-2">
                    {t('support.form.name')}
                  </label>
                  <input
                    type="text"
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder={t('support.form.name_placeholder')}
                    className={`w-full px-4 py-3 rounded-lg border ${field.state.meta.errors.length > 0 ? 'border-destructive' : 'border-border'
                      } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors`}
                    disabled={form.state.isSubmitting}
                  />
                  <FieldInfo field={field} />
                </div>
              )}
            />

            {/* Email Field */}
            <form.Field
              name="email"
              validators={{
                onChange: ({ value }) => {
                  if (!value.trim()) {
                    return t('support.validation.email_required');
                  }
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailRegex.test(value)) {
                    return t('support.validation.email_invalid');
                  }
                  return undefined;
                },
              }}
              children={(field) => (
                <div>
                  <label htmlFor={field.name} className="block text-sm font-medium text-foreground mb-2">
                    {t('support.form.email')}
                  </label>
                  <input
                    type="email"
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder={t('support.form.email_placeholder')}
                    className={`w-full px-4 py-3 rounded-lg border ${field.state.meta.errors.length > 0 ? 'border-destructive' : 'border-border'
                      } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors`}
                    disabled={form.state.isSubmitting}
                  />
                  <FieldInfo field={field} />
                </div>
              )}
            />

            {/* Subject Field */}
            <form.Field
              name="subject"
              validators={{
                onChange: ({ value }) =>
                  !value.trim()
                    ? t('support.validation.subject_required')
                    : undefined,
              }}
              children={(field) => (
                <div>
                  <label htmlFor={field.name} className="block text-sm font-medium text-foreground mb-2">
                    {t('support.form.subject')}
                  </label>
                  <input
                    type="text"
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder={t('support.form.subject_placeholder')}
                    className={`w-full px-4 py-3 rounded-lg border ${field.state.meta.errors.length > 0 ? 'border-destructive' : 'border-border'
                      } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors`}
                    disabled={form.state.isSubmitting}
                  />
                  <FieldInfo field={field} />
                </div>
              )}
            />

            {/* Message Field */}
            <form.Field
              name="message"
              validators={{
                onChange: ({ value }) => {
                  if (!value.trim()) {
                    return t('support.validation.message_required');
                  }
                  if (value.trim().length < 10) {
                    return t('support.validation.message_min');
                  }
                  return undefined;
                },
              }}
              children={(field) => (
                <div>
                  <label htmlFor={field.name} className="block text-sm font-medium text-foreground mb-2">
                    {t('support.form.message')}
                  </label>
                  <textarea
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder={t('support.form.message_placeholder')}
                    rows={6}
                    className={`w-full px-4 py-3 rounded-lg border ${field.state.meta.errors.length > 0 ? 'border-destructive' : 'border-border'
                      } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none`}
                    disabled={form.state.isSubmitting}
                  />
                  <FieldInfo field={field} />
                </div>
              )}
            />

            {/* Submit Button */}
            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full px-6 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      {t('support.form.sending')}
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      {t('support.form.submit')}
                    </>
                  )}
                </button>
              )}
            />

            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4">
                <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-green-700 dark:text-green-300">
                  {t('support.form.success')}
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4">
                <XCircle className="text-destructive flex-shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-destructive">
                  {t('support.form.error')}
                </p>
              </div>
            )}
          </form>
        </div>
      </LegalPageLayout>
      {/* DELETE THIS COMPONENT - Template demo banner */}
      <TemplateBanner />
    </>
  );
}
