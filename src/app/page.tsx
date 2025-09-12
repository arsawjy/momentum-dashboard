import React from "react";
// import Image from "next/image";

const ChartBarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="mx-auto w-8 h-8 mb-4 text-blue-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
);
const BoltIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="mx-auto w-8 h-8 mb-4 text-blue-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
);
const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="mx-auto w-8 h-8 mb-4 text-blue-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.553L16.5 21.75l-.398-1.197a3.375 3.375 0 00-2.455-2.455L12.75 18l1.197-.398a3.375 3.375 0 002.455-2.455L16.5 14.25l.398 1.197a3.375 3.375 0 002.455 2.455L20.25 18l-1.197.398a3.375 3.375 0 00-2.455 2.455z" />
    </svg>
);

export default function LandingPage() {
  return (
    // {Navbar}
    <div className="w-full">
      <nav className="bg-white border-gray-200 dark:bg-gray-900">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a
            href="#"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            {/* <Image
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-8"
              alt="Flowbite Logo"
            /> */}
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              Momentum
            </span>
          </a>
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <button
              type="button"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Login
            </button>
            <button
              data-collapse-toggle="navbar-cta"
              type="button"
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              aria-controls="navbar-cta"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
              >
                {/* <path
                  strokeWidth="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  // eslint-disable-next-line react/jsx-no-duplicate-props
                  strokeWidth="2"
                  d="M1 1h15M1 7h15M1 13h15"
                /> */}
              </svg>
            </button>
          </div>
          <div
            className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
            id="navbar-cta"
          >
            <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
              <li>
                <a
                  href="#"
                  className="block py-2 px-3 md:p-0 text-white bg-blue-700 rounded-sm md:bg-transparent md:text-blue-700 md:dark:text-blue-500"
                  aria-current="page"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="block py-2 px-3 md:p-0 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="text-center py-20 md:py-32">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Go Beyond the Numbers.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Understand Your Performance.
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-8">
            Momentum is a personal athletic dashboard that syncs with Strava to
            turn your activity data into actionable, AI-powered insights.
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-200 transition-transform hover:scale-105">
            Join Now
          </button>
        </div>
      </section>

      {/* --- NEW: Bento Grid Features Section --- */}
      <section id="features" className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            A Smarter Way to Train
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 text-center">
            {/* Main Feature Card */}
            <div className="md:col-span-2 md:row-span-2 p-8 border border-gray-800 rounded-lg bg-black flex flex-col items-center justify-center transition-all duration-300 hover:border-blue-500/50 hover:bg-gray-900/50">
              <ChartBarIcon />
              <h3 className="text-xl font-semibold text-white mb-2">
                Visual Dashboard
              </h3>
              <p className="text-gray-400 max-w-sm">
                See your week at a glance. Track distance, time, and elevation
                with beautiful, easy-to-read charts.
              </p>
              {/* You could add a small visual/image here */}
            </div>
            
            {/* Secondary Feature Card 1 */}
            <div className="p-8 border border-gray-800 rounded-lg bg-black flex flex-col items-center justify-center transition-all duration-300 hover:border-blue-500/50 hover:bg-gray-900/50">
              <BoltIcon />
              <h3 className="text-xl font-semibold text-white mb-2">
                Seamless Sync
              </h3>
              <p className="text-gray-400">
                Connect your Strava account once. New activities are
                synced automatically.
              </p>
            </div>

            {/* Secondary Feature Card 2 */}
            <div className="p-8 border border-gray-800 rounded-lg bg-black flex flex-col items-center justify-center transition-all duration-300 hover:border-blue-500/50 hover:bg-gray-900/50">
              <BrainIcon />
              <h3 className="text-xl font-semibold text-white mb-2">
                AI-Powered Insights
              </h3>
              <p className="text-gray-400">
                Our AI analyzes your trends and provides personalized feedback to prevent overtraining.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW: Testimonials Section --- */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Loved by Athletes Everywhere
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Testimonial Card 1 */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
              <p className="text-gray-300 italic mb-6">
                &quot;Momentum&apos;s AI insights helped me realize I was pushing too hard on my recovery days. It&apos;s completely changed how I approach my training.&quot;
              </p>
              <div className="flex items-center">
                {/* <Image className="w-12 h-12 rounded-full object-cover" src="https://placehold.co/100x100/313131/FFFFFF?text=AV" alt="Avatar of Alex Johnson" /> */}
                <div className="ml-4">
                  <p className="font-semibold text-white">Alex Johnson</p>
                  <p className="text-sm text-gray-400">Marathon Runner</p>
                </div>
              </div>
            </div>

            {/* Testimonial Card 2 */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
              <p className="text-gray-300 italic mb-6">
                &quot;As a data nerd, I love seeing all my stats in one place. The dashboard is clean, intuitive, and gives me exactly the overview I need.&quot;
              </p>
              <div className="flex items-center">
                {/* <Image className="w-12 h-12 rounded-full object-cover" src="https://placehold.co/100x100/313131/FFFFFF?text=MJ" alt="Avatar of Maria Garcia" /> */}
                <div className="ml-4">
                  <p className="font-semibold text-white">Maria Garcia</p>
                  <p className="text-sm text-gray-400">Cyclist & Triathlete</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="text-center py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Unlock Your Potential?
          </h2>
          <p className="max-w-xl mx-auto text-gray-400 mb-8">
            Start your journey with Momentum today. It&apos;s free.
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-200 transition-transform hover:scale-105">
            Get Started for Free
          </button>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <p className="text-xl font-bold text-white">Momentum</p>
                <p className="text-sm text-gray-400">Understand Your Performance.</p>
              </div>
              <div className="flex space-x-6 text-sm text-gray-400">
                  <a href="#features" className="hover:text-white transition-colors">Features</a>
                  <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
                  <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              </div>
            </div>
            <div className="mt-8 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} Momentum. All Rights Reserved.</p>
            </div>
          </div>
      </footer>
    </div>
  );
}