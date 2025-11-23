# 3D Animated Background Guide

## Overview
Each emotion page now features an interactive 3D Canvas-based animation that visually expresses the emotion and responds to user interactions. The animations are smooth, performant, and create an immersive emotional experience.

## Animation Details by Emotion

### 🎃 Frisson (Fear/Shivers)
**Visual:** Eerie floating orbs with 3D depth effect
- **Interaction:** Move your mouse to repel the particles
- **Effect:** Particles flee from your cursor within a 150px radius
- **Color Scheme:** Cool gray tones with subtle glows
- **Mood:** Creates an unsettling, interactive tension

### 😂 Rire (Laughter)
**Visual:** Explosive colorful particles bursting outward
- **Interaction:** Click and drag to spawn particles
- **Effect:** Creates bursts of vibrant confetti-like particles that follow gravity
- **Color Scheme:** Bright, cheerful colors (#FF6B6B, #4ECDC4, #FFE66D, #A8E6CF, #FF8B94)
- **Mood:** Playful, joyful, and energetic

### 🎉 Surprise
**Visual:** Expanding rings and sparkling energy bursts
- **Interaction:** Click anywhere to create ripples
- **Effect:** Each click generates expanding wave rings that emanate from the click point
- **Features:** Automatic center waves every 2 seconds + user-triggered waves
- **Color Scheme:** Pink with gold sparkling points
- **Mood:** Explosive, attention-grabbing, and dynamic

### 🔍 Curiosité (Curiosity)
**Visual:** Rotating geometric patterns and polygons
- **Interaction:** Passive observation of hypnotic patterns
- **Effect:** Multiple layers of rotating polygons with varying speeds and directions
- **Features:** Hexagons, heptagons, octagons rotating at different speeds
- **Color Scheme:** Blue and purple gradients
- **Mood:** Mesmerizing, thought-provoking, and intellectual

### 🌅 Nostalgie (Nostalgia)
**Visual:** Floating dust particles with sepia-toned atmosphere
- **Interaction:** Passive drift simulation
- **Effect:** 80 particles float gently with horizontal drift and subtle wave motion
- **Features:** Creates a dreamy, vintage film aesthetic
- **Color Scheme:** Warm browns and tans (sepia tones)
- **Mood:** Peaceful, contemplative, and wistful

### ✨ Jour (Daily Emotion)
**Visual:** Dynamic light particles adapting to time of day
- **Interaction:** Passive light effects
- **Effect:** Particles spawn and fade naturally throughout the day
- **Features:** Colors change based on time of day (dawn, day, sunset, night)
- **Color Scheme:** Varies from cool blues to warm oranges and purples
- **Mood:** Dynamic and ever-changing

## Technical Implementation

### Canvas API
- Uses 2D Canvas context for efficient particle rendering
- Requestanimationframe for smooth 60fps animation
- Optimized drawing with minimal redraw overhead

### Performance Features
- Efficient particle lifecycle management
- GPU-accelerated rendering when available
- Responsive to window resize events
- Mobile-friendly touch interaction support

### Interactivity
- Mouse movement tracking for real-time responsiveness
- Click/tap detection for triggering events
- Touch support for mobile devices
- Smooth physics simulations (gravity, velocity, acceleration)

### Visual Polish
- Depth perception through scaling and opacity
- Smooth color gradients and transitions
- Particle rotation and transformation
- Layered effects for visual complexity

## User Experience

### Desktop
- Move mouse: Repel particles (Frisson)
- Click: Create waves (Surprise)
- Drag: Spawn particles (Rire)
- Watch: Hypnotic patterns (Curiosité)

### Mobile
- Touch and drag: Spawn particles (Rire)
- Tap: Create waves (Surprise)
- Auto-play: All animations work without interaction

## Performance Optimization

- Canvas is positioned absolutely behind content
- Animations use requestAnimationFrame for optimal timing
- Event listeners are properly cleaned up on unmount
- Particles are efficiently culled when off-screen or expired

## Browser Compatibility

Works on all modern browsers supporting:
- HTML5 Canvas 2D Context
- requestAnimationFrame
- Touch Events API
- ES6+ JavaScript

Tested on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)
