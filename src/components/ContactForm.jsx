import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const ContactForm = () => {
    const form = useRef();
    const [status, setStatus] = useState(''); // 'sending', 'success', 'error'

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        emailjs.sendForm(
            'service_hoakheb',
            'template_a5tta65', // Replace with your actual Template ID
            form.current,
            '4TTdxe8E1dbkCugeS'
        )
            .then((result) => {
                console.log(result.text);
                setStatus('success');
                form.current.reset();
                setTimeout(() => setStatus(''), 5000);
            }, (error) => {
                console.log(error.text);
                setStatus('error');
                setTimeout(() => setStatus(''), 5000);
            });
    };

    return (
        <div className="w-full">
            <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    LET'S CONNECT <span className="text-zinc-500">TOGETHER</span>
                </h2>
                <p className="text-zinc-400">Have a project in mind? Send me a message.</p>
            </div>
            <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-medium ml-1">Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="Your Name"
                            className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-white/20 transition-colors w-full"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-medium ml-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="Your@email.com"
                            className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-white/20 transition-colors w-full"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-zinc-500 text-sm font-medium ml-1">Message</label>
                    <textarea
                        name="message"
                        required
                        placeholder="Message"
                        rows="6"
                        className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-white/20 transition-colors resize-none w-full"
                    ></textarea>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className={`bg-[#f25f4c] text-white font-bold py-4 rounded-xl hover:bg-[#d14d3b] transition-colors text-lg w-full mt-2 shadow-lg shadow-[#fb523b]/20 disabled:opacity-70 disabled:cursor-not-allowed`}
                    >
                        {status === 'sending' ? 'Sending...' : 'Submit'}
                    </button>

                    {status === 'success' && (
                        <p className="text-green-400 font-medium">Message sent successfully!</p>
                    )}
                    {status === 'error' && (
                        <p className="text-red-400 font-medium">Failed to send message. Please try again.</p>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
