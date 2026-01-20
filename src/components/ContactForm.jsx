import React from 'react';

const ContactForm = () => {
    return (
        <div className="w-full">
            <form className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-medium ml-1">Name</label>
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-white/20 transition-colors w-full"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-zinc-500 text-sm font-medium ml-1">Email</label>
                        <input
                            type="email"
                            placeholder="Your@email.com"
                            className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-white/20 transition-colors w-full"
                        />
                    </div>
                </div>



                <div className="flex flex-col gap-2">
                    <label className="text-zinc-500 text-sm font-medium ml-1">Message</label>
                    <textarea
                        placeholder="Message"
                        rows="6"
                        className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 text-white placeholder-zinc-600 focus:outline-none focus:border-white/20 transition-colors resize-none w-full"
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="bg-[#f25f4c] text-white font-bold py-4 rounded-xl hover:bg-[#d14d3b] transition-colors text-lg w-full mt-2 shadow-lg shadow-[#fb523b]/20"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
