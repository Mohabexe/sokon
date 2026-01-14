'use client';

import { Star } from 'lucide-react';

const ReviewUs = () => {
  return (
    <section className="py-24 px-12 w-screen mx-auto flex flex-col items-center bg-white">
      <div className="max-w-4xl w-full">
        
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-5 h-0.5 bg-gray-400"></div>
            <p className="uppercase tracking-[0.3em] text-[11px] text-gray-400 font-medium">
              Let's always improve better
            </p>
          </div>
          <h2 className="text-6xl font-light text-dark-slate-gray">
            Review Us
          </h2>
        </div>
        
        <form className="space-y-6">
          
          <div>
            <label className="block text-cadetblue text-sm mb-3 font-bold">Your overall rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="transition-colors"
                >
                  <Star
                    size={32}
                    className="fill-none stroke-wheat"
                    strokeWidth={2}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-cadetblue text-sm mb-2 font-bold">Title of your review</label>
            <input
              type="text"
              placeholder="Summarize your review or highlight an interesting detail"
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-cadetblue transition-colors text-black"
            />
          </div>

          <div>
            <label className="block text-cadetblue text-sm mb-2 font-bold">Your review</label>
            <textarea
              placeholder="Tell people your review"
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-cadetblue transition-colors resize-none text-black"
            />
          </div>

          <div>
            <label className="block text-cadetblue text-sm mb-2 font-bold">Your name</label>
            <input
              type="text"
              placeholder="Tell us your name"
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-cadetblue transition-colors text-black"
            />
          </div>

          <div>
            <label className="block text-cadetblue text-sm mb-2 font-bold">Your email</label>
            <input
              type="email"
              placeholder="Tell us your email"
              className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-cadetblue transition-colors text-black"
            />
          </div>

          <div className="flex items-start gap-3">
            
            <p className="text-cadetblue ">
              This review is based on my own experience and is my genuine opinion.
            </p>
          </div>

          <button
            type="submit"
            className="bg-tan text-white px-8 py-3 uppercase tracking-[0.2em] text-sm font-medium hover:bg-[#7d6a48] transition-colors"
          >
            Submit Review
          </button>
        </form>
        
      </div>
    </section>
  );
};

export default ReviewUs;
