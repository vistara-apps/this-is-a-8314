import React, { useState } from 'react'
import { Heart, Play, Share2, TrendingUp, Clock } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

const genres = [
  { id: 'lofi', name: 'Lo-fi Hip Hop', tracks: 1247, subscribers: 892 },
  { id: 'synthwave', name: 'Synthwave', tracks: 634, subscribers: 445 },
  { id: 'ambient', name: 'Ambient', tracks: 987, subscribers: 623 },
  { id: 'trap', name: 'Trap', tracks: 2103, subscribers: 1567 },
  { id: 'house', name: 'House', tracks: 1789, subscribers: 1234 },
  { id: 'dnb', name: 'Drum & Bass', tracks: 756, subscribers: 567 }
]

const mockTracks = [
  {
    id: 1,
    title: 'Midnight Cafe',
    artist: 'LofiProducer',
    genre: 'lofi',
    upvotes: 47,
    plays: 892,
    isPlaying: false,
    waveform: Array.from({ length: 60 }, () => Math.random() * 100)
  },
  {
    id: 2,
    title: 'Neon Dreams',
    artist: 'SynthWave80',
    genre: 'synthwave',
    upvotes: 32,
    plays: 654,
    isPlaying: false,
    waveform: Array.from({ length: 60 }, () => Math.random() * 100)
  },
  {
    id: 3,
    title: 'Rain on Glass',
    artist: 'AmbientChill',
    genre: 'ambient',
    upvotes: 28,
    plays: 423,
    isPlaying: false,
    waveform: Array.from({ length: 60 }, () => Math.random() * 100)
  }
]

export function GenreFeed() {
  const [selectedGenre, setSelectedGenre] = useState('lofi')
  const [sortBy, setSortBy] = useState('trending')
  const [playingTrack, setPlayingTrack] = useState(null)
  
  const currentGenre = genres.find(g => g.id === selectedGenre)
  const filteredTracks = mockTracks.filter(t => t.genre === selectedGenre)
  
  const togglePlay = (trackId) => {
    setPlayingTrack(playingTrack === trackId ? null : trackId)
  }
  
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Genre Selection */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Genre Communities</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => setSelectedGenre(genre.id)}
              className={`p-4 rounded-lg border transition-all text-left ${
                selectedGenre === genre.id
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-surface hover:border-primary/50'
              }`}
            >
              <div className="font-medium">{genre.name}</div>
              <div className="text-sm text-textMuted">
                {genre.tracks} tracks • {genre.subscribers} followers
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {/* Feed Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">{currentGenre?.name}</h3>
          <p className="text-textMuted">
            {currentGenre?.tracks} tracks from {currentGenre?.subscribers} producers
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={sortBy === 'trending' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setSortBy('trending')}
          >
            <TrendingUp className="w-4 h-4 mr-1" />
            Trending
          </Button>
          <Button
            variant={sortBy === 'new' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setSortBy('new')}
          >
            <Clock className="w-4 h-4 mr-1" />
            New
          </Button>
        </div>
      </div>
      
      {/* Track Feed */}
      <div className="space-y-4">
        {filteredTracks.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            isPlaying={playingTrack === track.id}
            onTogglePlay={() => togglePlay(track.id)}
          />
        ))}
      </div>
    </div>
  )
}

function TrackCard({ track, isPlaying, onTogglePlay }) {
  const [isLiked, setIsLiked] = useState(false)
  
  return (
    <Card className="p-4">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onTogglePlay}
          className="w-12 h-12 rounded-full flex-shrink-0"
        >
          <Play className="w-5 h-5" />
        </Button>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-medium">{track.title}</h4>
              <p className="text-sm text-textMuted">by {track.artist}</p>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-textMuted">
              <span>{track.plays} plays</span>
              <span>•</span>
              <span>{track.upvotes} upvotes</span>
            </div>
          </div>
          
          {/* Waveform */}
          <div className="flex items-center space-x-1 h-12 mb-3">
            {track.waveform.map((height, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all ${
                  isPlaying && i < 30 ? 'bg-primary' : 'bg-textMuted/30'
                }`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center space-x-1 text-sm ${
                  isLiked ? 'text-accent' : 'text-textMuted hover:text-text'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span>{track.upvotes + (isLiked ? 1 : 0)}</span>
              </button>
              
              <button className="flex items-center space-x-1 text-sm text-textMuted hover:text-text">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
            
            <Button variant="ghost" size="sm">
              Add to Library
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}