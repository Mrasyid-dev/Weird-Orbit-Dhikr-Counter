# Form Patterns

## Basic Form with Validation

```tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email"),
  role: z.enum(["user", "admin"]),
  bio: z.string().max(500).optional(),
});

type FormData = z.infer<typeof schema>;

export function UserForm({ onSubmit }: { onSubmit: (data: FormData) => Promise<void> }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: "user" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" {...register("name")} aria-invalid={!!errors.name} />
        {errors.name && <span role="alert">{errors.name.message}</span>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" {...register("email")} aria-invalid={!!errors.email} />
        {errors.email && <span role="alert">{errors.email.message}</span>}
      </div>

      <div>
        <label htmlFor="role">Role</label>
        <select id="role" {...register("role")}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
```

## Multi-Step Form

```tsx
"use client";
import { useState } from "react";

type Step = "info" | "address" | "confirm";
const steps: Step[] = ["info", "address", "confirm"];

export function MultiStepForm() {
  const [step, setStep] = useState<Step>("info");
  const [data, setData] = useState({});
  const currentIndex = steps.indexOf(step);

  const next = (stepData: object) => {
    setData((prev) => ({ ...prev, ...stepData }));
    setStep(steps[currentIndex + 1]);
  };

  const back = () => setStep(steps[currentIndex - 1]);

  return (
    <div>
      {/* Progress indicator */}
      <div role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemax={steps.length}>
        Step {currentIndex + 1} of {steps.length}
      </div>

      {step === "info" && <InfoStep onNext={next} />}
      {step === "address" && <AddressStep onNext={next} onBack={back} />}
      {step === "confirm" && <ConfirmStep data={data} onBack={back} />}
    </div>
  );
}
```

## File Upload

```tsx
"use client";
import { useCallback, useState } from "react";

export function FileUpload({ accept = "image/*", maxSize = 5_000_000, onUpload }) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    if (file.size > maxSize) {
      setError(`File too large. Max ${maxSize / 1_000_000}MB`);
      return;
    }
    setError(null);
    onUpload(file);
  }, [maxSize, onUpload]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={(e) => { e.preventDefault(); setDragActive(false); handleFile(e.dataTransfer.files[0]); }}
      className={dragActive ? "drop-zone active" : "drop-zone"}
    >
      <input type="file" accept={accept} onChange={(e) => handleFile(e.target.files![0])} hidden id="file-input" />
      <label htmlFor="file-input">Drop file here or click to browse</label>
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
```

## Error Display Patterns

```tsx
// Inline field error
<div className="field">
  <label htmlFor="email">Email</label>
  <input id="email" aria-invalid={!!error} aria-describedby="email-error" />
  {error && <p id="email-error" role="alert" className="error">{error}</p>}
</div>

// Form-level error banner
{formError && (
  <div role="alert" className="error-banner">
    <strong>Error:</strong> {formError}
  </div>
)}

// Success message
{success && (
  <div role="status" className="success-banner">
    Changes saved successfully.
  </div>
)}
```
