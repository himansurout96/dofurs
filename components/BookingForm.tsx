import GoogleFormEmbed from './GoogleFormEmbed';

const bookingFormUrl =
  process.env.NEXT_PUBLIC_BOOKING_FORM_URL ??
  'https://docs.google.com/forms/d/e/1FAIpQLSenGg1wIlXDjsvRtFhStnMYTetVRXcB6zz-cz60Aa7nwSjXUw/viewform';

export default function BookingForm() {
  return (
    <section id="booking">
      <GoogleFormEmbed
        title="Book a Service"
        description="Choose your preferred service and submit your request directly through our booking form."
        formUrl={bookingFormUrl}
      />
    </section>
  );
}
