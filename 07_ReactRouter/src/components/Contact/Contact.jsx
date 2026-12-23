export default function Contact() {
  return (
    <main className="flex min-h-[700px] items-center justify-center bg-white px-4 sm:pt-0">
      <div className="mx-auto mt-8 grid w-full max-w-6xl grid-cols-1 overflow-hidden md:grid-cols-2">
        <section className="bg-gray-100 p-6 sm:rounded-lg">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-800 sm:text-4xl">
            Get in touch
          </h1>
          <p className="mt-2 text-lg font-medium text-gray-600">
            Fill in the form to start a conversation.
          </p>
          <address className="mt-8 space-y-4 not-italic text-gray-600">
            <p>Acme Inc, Street, State, Postal Code</p>
            <p>+44 1234567890</p>
            <p>info@acme.org</p>
          </address>
        </section>

        <form className="flex flex-col justify-center p-6">
          <label className="sr-only" htmlFor="contact-name">Full name</label>
          <input
            className="mt-2 rounded-lg border border-gray-400 bg-white px-3 py-3 font-semibold text-gray-800 focus:border-orange-500 focus:outline-none"
            id="contact-name"
            name="name"
            placeholder="Full Name"
            type="text"
          />

          <label className="sr-only" htmlFor="contact-email">Email</label>
          <input
            className="mt-2 rounded-lg border border-gray-400 bg-white px-3 py-3 font-semibold text-gray-800 focus:border-orange-500 focus:outline-none"
            id="contact-email"
            name="email"
            placeholder="Email"
            type="email"
          />

          <label className="sr-only" htmlFor="contact-phone">Telephone number</label>
          <input
            className="mt-2 rounded-lg border border-gray-400 bg-white px-3 py-3 font-semibold text-gray-800 focus:border-orange-500 focus:outline-none"
            id="contact-phone"
            name="tel"
            placeholder="Telephone Number"
            type="tel"
          />

          <button
            className="mt-3 rounded-lg bg-orange-700 px-6 py-3 font-bold text-white transition duration-300 hover:bg-orange-600 md:w-32"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    </main>
  )
}
