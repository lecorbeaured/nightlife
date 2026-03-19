import { meta as clubs } from '../posts/best-clubs-las-vegas'
import { meta as pools } from '../posts/las-vegas-pool-parties'
import { meta as nightlifeItinerary } from '../posts/ultimate-las-vegas-nightlife-itinerary'
import { meta as vipGuide } from '../posts/las-vegas-vip-table-guide'
import { meta as rooftopGuide } from '../posts/best-rooftop-bars-las-vegas'

export interface PostMeta {
  slug: string
  title: string
  description: string
  date: string
  image: string
  category: string
  ctaUrl?: string
  ctaText?: string
}

export const posts: PostMeta[] = [
  clubs,
  pools,
  nightlifeItinerary,
  vipGuide,
  rooftopGuide,
]
