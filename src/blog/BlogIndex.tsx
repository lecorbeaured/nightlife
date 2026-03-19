import { Link } from 'react-router-dom'
import { posts } from './posts'
import { ArrowRight, Star } from 'lucide-react'

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-[#03010A] text-white">
      {/* Hero */}
      <header className="relative py-24 px-4 text-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#120020] via-[#03010A] to-black opacity-90" />
          <img
            src="/images/night-tour.jpg"
            alt="Las Vegas nightlife skyline"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6 text-neon-cyan">
            <Star className="w-6 h-6" />
            <span className="text-xs tracking-[0.3em] uppercase">Vegas Nightlife</span>
            <Star className="w-6 h-6" />
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
            Vegas Nightlife Blog
          </h1>
          <p className="text-white/70 text-lg md:text-xl">
            The latest club reports, dayclub intel, VIP strategy, and after-dark itineraries for 2026.
          </p>
        </div>
      </header>

      {/* Posts */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-neon-pink/60"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/night-tour.jpg'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent" />
                <span className="absolute top-4 left-4 bg-neon-pink text-black text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-white/40 text-xs mb-2">
                  {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
                <h2 className="text-xl font-semibold mb-2 group-hover:text-neon-pink transition">
                  {post.title}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed line-clamp-3">
                  {post.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-neon-cyan text-sm font-semibold">
                  Read article
                  <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="text-center pb-16">
        <Link to="/" className="text-white/50 hover:text-white text-sm">
          ← Back to VegasNightlife.guide
        </Link>
      </div>
    </div>
  )
}
