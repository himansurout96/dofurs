import GoogleFormEmbed from './GoogleFormEmbed';

const providerFormUrl =
  process.env.NEXT_PUBLIC_PROVIDER_FORM_URL ??
  'https://docs.google.com/forms/d/e/1FAIpQLScV2Ew_Bdo5ijIL-wYFeQn4Mf_em2U3UCX1QSWRAEh88bYcxA/viewform';

export default function ProviderForm() {
  return (
    <GoogleFormEmbed
      title="Partner With dofurs"
      description="If you are a trusted pet-care professional, apply to join the dofurs partner network."
      formUrl={providerFormUrl}
    />
  );
}
