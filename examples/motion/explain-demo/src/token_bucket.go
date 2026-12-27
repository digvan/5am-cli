// Package ratelimit implements a minimal token-bucket rate limiter used as a
// self-contained source input for the `5am motion explain` example.
package ratelimit

import (
	"sync"
	"time"
)

// Bucket refills at Rate tokens per second up to Capacity tokens.
type Bucket struct {
	mu       sync.Mutex
	capacity float64
	tokens   float64
	rate     float64
	last     time.Time
}

// New creates a full token bucket with the given capacity and refill rate.
func New(capacity, ratePerSec float64) *Bucket {
	return &Bucket{
		capacity: capacity,
		tokens:   capacity,
		rate:     ratePerSec,
		last:     time.Now(),
	}
}

// Allow consumes one token and reports whether the request may proceed.
func (b *Bucket) Allow(now time.Time) bool {
	b.mu.Lock()
	defer b.mu.Unlock()

	elapsed := now.Sub(b.last).Seconds()
	if elapsed > 0 {
		b.tokens = min(b.capacity, b.tokens+elapsed*b.rate)
		b.last = now
	}
	if b.tokens < 1 {
		return false
	}
	b.tokens -= 1
	return true
}
