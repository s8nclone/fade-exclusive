"use client";

import * as React from "react";
import {
  CheckCircle2,
  Scissors,
  ShieldCheck,
  Sparkles,
  MapPin,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  usePublicForm,
  useSubmitPublicFormMutation,
} from "@/services/forms/forms.hooks";
import { buildDynamicFormZodSchema } from "@/services/forms/forms.schema";
import { mediaService } from "@/services/media/media.service";
import { FormRenderer } from "@/components/modules/FormRenderer";
import { AtelierFaqSection } from "@/components/modules/AtelierFaqSection";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

function DynamicFormSection({
  slug,
  defaultValues = {},
}: {
  slug: "contact" | "custom-fit";
  defaultValues?: Record<string, unknown>;
}) {
  const { data: formConfig, isLoading } = usePublicForm(slug);
  const submitMutation = useSubmitPublicFormMutation(slug);

  const [values, setValues] = React.useState<Record<string, unknown>>(defaultValues);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [submittedRef, setSubmittedRef] = React.useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);

  if (isLoading || !formConfig) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (submittedRef) {
    return (
      <div className="bg-surface p-8 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
        <p className="text-xs font-semibold tracking-[0.01em] text-accent">
          REFERENCE: {submittedRef.referenceNumber}
        </p>
        <h3 className="font-serif text-2xl font-normal">
          Inquiry Received by the Atelier
        </h3>
        <p className="mx-auto max-w-md text-sm text-muted-foreground">
          {submittedRef.message}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSubmittedRef(null);
            setValues({});
          }}
        >
          Submit Another Request
        </Button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const dynamicSchema = buildDynamicFormZodSchema(formConfig.fields);
    const parsed = dynamicSchema.safeParse(values);

    if (!parsed.success) {
      const errs: Record<string, string[]> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        errs[key] = [...(errs[key] ?? []), issue.message];
      }
      setFieldErrors(errs);
      return;
    }

    submitMutation.mutate(
      { answers: parsed.data, turnstileToken: "demo-turnstile-ok" },
      {
        onSuccess: (res) => {
          setSubmittedRef({
            referenceNumber: res.customRequestNumber ?? res.submissionId,
            message: res.message,
          });
        },
      },
    );
  };

  return (
    <div>
      {formConfig.description && (
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          {formConfig.description}
        </p>
      )}
      <FormRenderer
        fields={formConfig.fields}
        values={values}
        fieldErrors={fieldErrors}
        onChange={(key, val) =>
          setValues((prev) => ({
            ...prev,
            [key]: val,
          }))
        }
        onUploadPrivateImage={async (file) => {
          const mimeType =
            file.type === "image/png" || file.type === "image/webp"
              ? file.type
              : "image/jpeg";
          const signed = await mediaService.signUpload({
            mimeType,
            sizeBytes: file.size || 10240,
            bucketKind: "private",
            altText: file.name,
          });
          await mediaService.confirmUpload({
            bucketKind: "private",
            objectKey: signed.objectKey,
            publicUrl: signed.publicUrl,
            mimeType,
            sizeBytes: file.size || 10240,
            altText: file.name,
          });
          return signed.publicUrl;
        }}
        onSubmit={handleSubmit}
        isSubmitting={submitMutation.isPending}
        submitLabel={
          slug === "custom-fit"
            ? "Send my request"
            : "Send message"
        }
      />
    </div>
  );
}

export function CustomFitContainer() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 lg:space-y-6">
          <p className="text-[10px] font-semibold tracking-[0.01em] text-accent">
            ATELIER BESPOKE SERVICE
          </p>
          <h1 className="font-serif text-3xl font-normal sm:text-5xl">
            Custom fit
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Tell us what you need. Our master tailor checks every measurement.
          </p>

          <ol className="grid grid-cols-3 gap-2 border-t border-border pt-5 lg:grid-cols-1 lg:gap-4 lg:pt-6">
            {[
              [Scissors, "Send your details", "Measurements and the piece you want."],
              [Sparkles, "Get your quote", "We reply within 24 hours."],
              [ShieldCheck, "We make it", "Track it from cutting to delivery."],
            ].map(([Icon, t, d], i) => {
              const I = Icon as typeof Scissors;
              return (
                <li key={i} className="bg-surface p-3 lg:flex lg:items-start lg:gap-3 lg:bg-transparent lg:p-0">
                  <I className="h-4 w-4 shrink-0 text-accent lg:mt-0.5" />
                  <div>
                    <h3 className="mt-2 text-xs font-medium leading-tight lg:mt-0 lg:text-sm">
                      <span className="tabular text-accent">{i + 1}. </span>
                      {t as string}
                    </h3>
                    <p className="mt-1 hidden text-xs text-muted-foreground lg:block">{d as string}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="lg:col-span-8 border-t border-foreground pt-6 sm:pt-10">
          <h2 className="mb-2 font-serif text-2xl font-normal">
            Bespoke Commission Form
          </h2>
          <DynamicFormSection slug="custom-fit" />
        </div>
      </div>

      <div className="mt-16 border-t border-border/60 pt-4">
        <AtelierFaqSection
          eyebrow="CUSTOM FIT & BESPOKE FAQ"
          title="Questions on"
          accentWord="bespoke sizing?"
          className="py-12 sm:py-16"
        />
      </div>
    </div>
  );
}

export function ContactContainer() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[10px] font-semibold tracking-[0.01em] text-accent">
            CLIENT CONCIERGE &amp; SHOWROOM
          </p>
          <h1 className="font-serif text-4xl font-normal sm:text-5xl">
            Contact The Atelier
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Fittings, press, stockists or order help.
          </p>

          <div className="space-y-4 border-t border-border pt-6 text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="font-semibold tracking-wider">
                  Abuja Flagship Atelier
                </p>
                <p className="mt-1 text-muted-foreground">
                  Abuja, Nigeria
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="font-semibold tracking-wider">
                  Direct Concierge Email
                </p>
                <p className="mt-1 text-muted-foreground">
                  atelier@fadeexclusive.com
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 text-accent" />
              <div>
                <p className="font-semibold tracking-wider">
                  WhatsApp Concierge
                </p>
                <p className="mt-1 text-muted-foreground">+234 809 000 3233</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 border-t border-foreground pt-6 sm:pt-10">
          <h2 className="mb-4 font-serif text-2xl font-normal">
            Send an Inquiry
          </h2>
          <DynamicFormSection slug="contact" />
        </div>
      </div>
    </div>
  );
}
