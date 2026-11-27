import React, { useState } from 'react';
import { sendEmail } from '../services/emailService';
import { Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus('sending');

    const formData = new FormData(event.target);
    const { success, data, error } = await sendEmail(formData);

    if (success) {
      setStatus('success');
      event.target.reset();
    } else {
      console.error('Error', data || error);
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition placeholder-zinc-400 dark:placeholder-zinc-600 text-base sm:text-sm';

  return (
    <div className="w-full max-w-lg mx-auto p-6 sm:p-8 bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-[#27272a] rounded-3xl shadow-xl shadow-zinc-200/50 dark:shadow-none transition-colors duration-300">

      <div className="mb-7">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-1">
          Send a message
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-500">I'll get back to you within a day.</p>
      </div>

      {status === 'success' ? (
        <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
          <div className="p-4 bg-emerald-100 dark:bg-emerald-500/10 rounded-2xl">
            <CheckCircle size={32} className="text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="font-semibold text-zinc-900 dark:text-zinc-100 text-base">Message sent!</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">Thanks for reaching out — I'll reply soon.</p>
          </div>
          <button
            onClick={() => setStatus('idle')}
            className="mt-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className={inputClass}
          />
          <input
            type="email"
            name="email"
            required
            placeholder="your@email.com"
            className={inputClass}
          />
          <textarea
            name="message"
            required
            placeholder="What's on your mind?"
            rows={5}
            className={`${inputClass} resize-none`}
          />

          {status === 'error' && (
            <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl px-4 py-3">
              <AlertCircle size={16} className="shrink-0" />
              Failed to send. Please try again or email me directly.
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-black dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 font-medium py-3.5 rounded-xl text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <>
                <Loader size={16} className="animate-spin" />
                Sending…
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
