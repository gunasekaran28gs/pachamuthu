import Form from 'next/form';
import ContactHome from '../components/ContactHome';

export default function Contact() {
  return (
    <>
    <div className="flex flex-1 justify-center bg-mist px-4 py-10 md:py-16">
      <main className="w-full max-w-3xl bg-white px-6 py-10 sm:px-14 sm:py-14">
        <h1 className="heading-lg text-navy">Contact Us</h1>
        <p className="mt-5 text-lg leading-relaxed">
          We would love to hear from you! If you have any questions, comments, or inquiries, please feel free to reach out to us. Our team is here to assist you and provide the information you need.
        </p>
        <p className="mt-5 text-lg leading-relaxed">
          You can contact us via email at <a href="mailto:info@pachamuthu.edu.in" className="text-brand underline">info@pachamuthu.edu.in</a>
        </p>
        <Form action="/api/contact" method="POST" className="mt-6 w-full max-w-md">
          <div className="mb-4">
            <label htmlFor="name" className="block text-base">Name</label>
            <input type="text" id="name" name="name" required className="mt-1 block min-h-11 w-full rounded-md border border-ink/50 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-base">Email</label>
            <input type="email" id="email" name="email" required className="mt-1 block min-h-11 w-full rounded-md border border-ink/50 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30" />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block text-base">Message</label>
            <textarea id="message" name="message" rows={4} required className="mt-1 block min-h-11 w-full rounded-md border border-ink/50 px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30" />
          </div>
          <button type="submit" className="btn-brand cursor-pointer">
            Send Message
          </button>
        </Form>
      </main>
    </div>
    <ContactHome />
    </>
  );
}
