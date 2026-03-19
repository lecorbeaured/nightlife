import { Link, Navigate, useParams } from 'react-router-dom'
import { Calendar, Tag, ArrowLeft, ExternalLink } from 'lucide-react'
import { posts } from './posts'

import ClubsPost from '../posts/best-clubs-las-vegas'
import PoolPartiesPost from '../posts/las-vegas-pool-parties'
import NightlifeItineraryPost from '../posts/ultimate-las-vegas-nightlife-itinerary'
import VipGuidePost from '../posts/las-vegas-vip-table-guide'
import RooftopGuidePost from '../posts/best-rooftop-bars-las-vegas'

const postComponents: Record<string, React.ComponentType> = {
  'best-clubs-las-vegas': ClubsPost,
  'las-vegas-pool-parties': PoolPartiesPost,
  'ultimate-las-vegas-nightlife-itinerary': NightlifeItineraryPost,
  'las-vegas-vip-table-guide': VipGuidePost,
  'best-rooftop-bars-las-vegas': RooftopGuidePost,
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const meta = posts.find((post) => post.slug === slug)

  if (!slug || !meta || !postComponents[slug]) {
    return <Navigate to="/blog" replace />
  }

  const Content = postComponents[slug]

  return (
    <div className="min-h-screen bg-[#03000B] text-white">
      <div className="relative h-72 md:h-[420px] overflow-hidden">
        <img
          src={meta.image}
          alt={meta.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/night-tour.jpg'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 bg-neon-pink text-black uppercase text-xs font-bold px-3 py-1 rounded-full tracking-wide">
            <Tag className="w-3 h-3" />
            {meta.category}
          </span>
          <h1 className="mt-4 text-3xl md:text-5xl font-display font-bold">
            {meta.title}
          </h1>
          <div className="mt-3 flex items-center gap-2 text-white/70 text-sm">
            <Calendar className="w-4 h-4" />
            <span>{new Date(meta.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 py-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-white/80">
          <Content />
        </div>

        <div className="mt-16 p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-neon-cyan/10 to-neon-pink/5 text-center">
          <h3 className="text-2xl font-semibold mb-3">Ready to lock in your night?</h3>
          <p className="text-white/70 mb-6">Book table service, guest list, or hosted entry through trusted partners and skip the line stress.</p>
          <a
            href={meta.ctaUrl || 'https://www.viator.com/searchResults/all?text=las+vegas+nightlife'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-neon-pink text-black font-semibold px-8 py-3 rounded-full hover:opacity-90 transition"
          >
            {meta.ctaText || 'Book Vegas Nightlife Tickets'}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-12 text-center">
          <Link to="/" className="text-white/50 hover:text-white text-sm">
            ← Return to VegasNightlife.guide
          </Link>
        </div>
      </article>
    </div>
  )
}
