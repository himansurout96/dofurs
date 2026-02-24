'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import Button from './ui/Button';

type ProviderPayload = {
  fullName: string;
  phone: string;
  email: string;
  category: string;
  experience: string;
  city: string;
  licenseFileName: string;
};

const initialState: ProviderPayload = {
  fullName: '',
  phone: '',
  email: '',
  category: 'Grooming',
  experience: '',
  city: '',
  licenseFileName: '',
};

export default function ProviderForm() {
  const [formState, setFormState] = useState<ProviderPayload>(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const formUrl =
    process.env.NEXT_PUBLIC_PROVIDER_FORM_URL ??
    'https://docs.google.com/forms/d/e/your-form-id/formResponse';

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const fileName = event.target.files?.[0]?.name ?? '';
    setFormState({ ...formState, licenseFileName: fileName });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage('');

    const payload = new URLSearchParams({
      // Replace each entry.<id> with the real field ID from your provider Google Form.
      'entry.8888888888': formState.fullName,
      'entry.9999999999': formState.phone,
      'entry.1010101010': formState.email,
      'entry.1212121212': formState.category,
      'entry.1313131313': formState.experience,
      'entry.1414141414': formState.city,
      // Placeholder: Google Forms file uploads require authentication and custom handling.
      'entry.1515151515': formState.licenseFileName,
    });

    try {
      // Replace NEXT_PUBLIC_PROVIDER_FORM_URL with your live provider onboarding form endpoint.
      await fetch(formUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      setFormState(initialState);
      setMessage('Thanks! Your partnership request has been submitted.');
    } catch {
      setMessage('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="separator">
      <div className="section-shell space-y-10">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Partner With dofurs</h2>
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-black/10 p-6 shadow-soft">
          <Input label="Full Name" value={formState.fullName} onChange={(value) => setFormState({ ...formState, fullName: value })} />
          <Input label="Phone Number" value={formState.phone} onChange={(value) => setFormState({ ...formState, phone: value })} />
          <Input label="Email" type="email" value={formState.email} onChange={(value) => setFormState({ ...formState, email: value })} />
          <Select
            label="Service Category"
            value={formState.category}
            onChange={(value) => setFormState({ ...formState, category: value })}
            options={['Grooming', 'Veterinary Assistance', 'Pet Boarding', 'Training']}
          />
          <TextArea
            label="Experience"
            value={formState.experience}
            onChange={(value) => setFormState({ ...formState, experience: value })}
          />
          <Input label="City" value={formState.city} onChange={(value) => setFormState({ ...formState, city: value })} />
          <label className="grid gap-2 text-sm font-medium text-ink">
            Upload License/Certification
            <input
              type="file"
              onChange={handleFileChange}
              className="rounded-2xl border border-dashed border-black/20 px-4 py-3 text-base outline-none"
            />
          </label>
          <div className="pt-2">
            <Button type="submit" disabled={isLoading} className="disabled:cursor-not-allowed disabled:opacity-60">
              {isLoading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
          {message ? <p className="text-sm text-slate">{message}</p> : null}
        </form>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
};

function Input({ label, value, onChange, type = 'text' }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
        className="rounded-2xl border border-black/10 px-4 py-3 text-base outline-none transition focus:border-black/40"
      />
    </label>
  );
}

function Select({ label, value, onChange, options }: FieldProps & { options: string[] }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-2xl border border-black/10 px-4 py-3 text-base outline-none transition focus:border-black/40"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextArea({ label, value, onChange }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="rounded-2xl border border-black/10 px-4 py-3 text-base outline-none transition focus:border-black/40"
      />
    </label>
  );
}
