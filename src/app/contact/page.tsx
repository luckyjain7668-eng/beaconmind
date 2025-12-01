import { ContactForm } from '@/components/contact-form';

export default function Contact() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-10.5rem)] items-center justify-center px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <ContactForm />
    </div>
  );
}
