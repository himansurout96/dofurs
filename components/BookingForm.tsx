'use client';

import { FormEvent, useState } from 'react';
import Button from './ui/Button';

type BookingPayload = {
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  preferredDate: string;
  address: string;
  notes: string;
};

const initialState: BookingPayload = {
  fullName: '',
  phone: '',
  email: '',
  serviceType: 'Grooming',
  preferredDate: '',
  address: '',
  notes: '',
};

export default function BookingForm() {
  const [formState, setFormState] = useState<BookingPayload>(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const formUrl =
    process.env.NEXT_PUBLIC_BOOKING_FORM_URL ??
    'https://docs.google.com/forms/d/e/your-form-id/formResponse';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage('');

    const payload = new URLSearchParams({
      // Replace each entry.<id> with the real field ID from your Google Form.
      'entry.1111111111': formState.fullName,
      'entry.2222222222': formState.phone,
      'entry.3333333333': formState.email,
      'entry.4444444444': formState.serviceType,
      'entry.5555555555': formState.preferredDate,
      'entry.6666666666': formState.address,
      'entry.7777777777': formState.notes,
    });

    try {
      // Replace NEXT_PUBLIC_BOOKING_FORM_URL with your live Google Form POST endpoint.
      await fetch(formUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      setFormState(initialState);
      setMessage('Thank you! Your booking request has been submitted.');
    } catch {
      setMessage('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="booking" className="separator">
      <div className="section-shell space-y-10">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Book a Service</h2>
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-black/10 p-6 shadow-soft">
          <Input label="Full Name" value={formState.fullName} onChange={(value) => setFormState({ ...formState, fullName: value })} />
          <Input label="Phone Number" value={formState.phone} onChange={(value) => setFormState({ ...formState, phone: value })} />
          <Input label="Email" type="email" value={formState.email} onChange={(value) => setFormState({ ...formState, email: value })} />
          <Select
            label="Service Type"
            value={formState.serviceType}
            onChange={(value) => setFormState({ ...formState, serviceType: value })}
            options={['Grooming', 'Veterinary Assistance', 'Pet Boarding', 'Training']}
          />
          <Input
            label="Preferred Date"
            type="date"
            value={formState.preferredDate}
            onChange={(value) => setFormState({ ...formState, preferredDate: value })}
          />
          <Input label="Address" value={formState.address} onChange={(value) => setFormState({ ...formState, address: value })} />
          <TextArea label="Notes" value={formState.notes} onChange={(value) => setFormState({ ...formState, notes: value })} />
          <div className="pt-2">
            <Button type="submit" disabled={isLoading} className="disabled:cursor-not-allowed disabled:opacity-60">
              {isLoading ? 'Submitting...' : 'Submit Booking'}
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
